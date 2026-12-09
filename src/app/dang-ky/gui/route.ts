import { scanUpload } from '../../../lib/fileScan'
import { sheetConfigured } from '../../../components/sheetConfig'
import {
  clean, fileExt, filesError, HOSO_BATCH_BYTES, isUploadId, isVnPhone, normalizePhone, sheetPayload, signatureOk, validate,
} from '../../../components/registration'

/**
 * Nhận form đăng ký trên /lien-he và ghi vào Google Sheet qua Google Apps Script (ứng dụng web, mã ở
 * docs/google-sheet/Code.gs). Luồng: trình duyệt → POST /dang-ky/gui (máy chủ này) → GOOGLE_SCRIPT_URL → Sheet.
 * Form gửi dạng multipart, có thể kèm tệp hồ sơ (ảnh/PDF/Word). Cả bộ tối đa 100MB / 60 tệp, trình duyệt chia thành
 * nhiều đợt (mỗi đợt ≤ 14MB vì Nginx cho 20MB/yêu cầu): các đợt `step=files` + `uploadId` gửi trước, lần cuối gửi form đầy đủ.
 * Tệp mã hóa base64, Apps Script lưu vào thư mục Google Drive riêng của học viên (gom theo uploadId) và ghi link vào Sheet.
 * Không gửi email. Đặt ngoài /api và /admin vì Nginx trên VPS chặn hai đường dẫn đó.
 * Biến môi trường chỉ máy chủ: GOOGLE_SCRIPT_URL (bắt buộc, URL kết thúc /exec), GOOGLE_SCRIPT_SECRET (tùy chọn).
 * Chưa đặt GOOGLE_SCRIPT_URL thì trả 503 `not-configured` (form báo thật, không giả vờ thành công).
 * Chống spam: ô bẫy `website` (trả thành công giả, không gửi đi), 5 lần/giờ mỗi IP (bộ nhớ trong tiến trình),
 * giới hạn độ dài, làm sạch ký tự điều khiển. Không lưu, không ghi log dữ liệu cá nhân.
 */

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const LIMIT = 5 // đăng ký / giờ / IP
const BATCH_LIMIT = 40 // đợt tệp / giờ / IP
const WINDOW = 60 * 60 * 1000
const MAX_BODY = 10_000 // phần chữ (không tính tệp)
const hits = new Map<string, number[]>()

function rateLimited(ip: string, limit = LIMIT) {
  const now = Date.now()
  const key = limit === LIMIT ? ip : `batch:${ip}`
  const recent = (hits.get(key) ?? []).filter(time => now - time < WINDOW)
  if (recent.length >= limit) { hits.set(key, recent); return true }
  recent.push(now)
  hits.set(key, recent)
  if (hits.size > 5000) for (const [key, times] of hits) if (times.every(time => now - time >= WINDOW)) hits.delete(key)
  return false
}

const mimeOf: Record<string, string> = {
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', pdf: 'application/pdf',
  doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
}

/** Làm sạch một đoạn tên (thư mục hoặc tệp): bỏ ký tự lạ, giới hạn độ dài. */
const segment = (text: string) => text.normalize('NFC').replace(/[^\p{L}\p{N} _\-().]/gu, '').replace(/\s+/g, ' ').replace(/^\.+/, '').trim().slice(0, 60)

/**
 * Tên lưu trên Drive. Tệp lẻ: đánh số `01_tên.ext`. Chọn cả thư mục: giữ đường dẫn tương đối
 * (`Thu muc/con/tep.pdf`, tối đa 4 cấp) để Apps Script dựng lại thư mục con.
 */
function safeName(name: string, relative: string, index: number) {
  const ext = fileExt(name)
  const base = segment(name.replace(/\.[^.]*$/, '')) || 'tep'
  const folders = relative.split('/').slice(0, -1).slice(0, 4).map(segment).filter(Boolean)
  if (!folders.length) return `${String(index + 1).padStart(2, '0')}_${base}.${ext}`
  return `${folders.join('/')}/${base}.${ext}`
}

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

/** POST sang Apps Script, theo redirect 302 (script.googleusercontent.com), chờ tối đa 15 giây (120 giây khi có tệp), thử lại 1 lần nếu lỗi mạng. */
async function postToSheet(url: string, body: string, timeout: number) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fetch(url, {
        method: 'POST', redirect: 'follow', cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body, signal: AbortSignal.timeout(timeout),
      })
    } catch (error) {
      if (attempt >= 1 || timeout > 15_000) throw error
    }
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  try {
    if (origin && host && new URL(origin).host !== host) return json({ ok: false, error: 'Yêu cầu không hợp lệ.' }, 403)
  } catch {
    return json({ ok: false, error: 'Yêu cầu không hợp lệ.' }, 403)
  }
  if (Number(request.headers.get('content-length') ?? 0) > HOSO_BATCH_BYTES + 512 * 1024) return json({ ok: false, error: 'Đợt tệp quá lớn, bạn hãy chọn ít tệp hơn.' }, 413)

  let input: Record<string, unknown> = {}
  let files: File[] = []
  let paths: string[] = []
  try {
    const form = await request.formData()
    let textLength = 0
    form.forEach((value, key) => {
      if (typeof value === 'string') { input[key] = value; textLength += value.length + key.length }
    })
    if (textLength > MAX_BODY) return json({ ok: false, error: 'Nội dung quá dài.' }, 413)
    files = form.getAll('files').filter((item): item is File => typeof item !== 'string')
    paths = form.getAll('paths').map(item => typeof item === 'string' ? item.slice(0, 400) : '')
    input.consent = form.get('consent') === 'on'
  } catch {
    return json({ ok: false, error: 'Dữ liệu không hợp lệ.' }, 400)
  }

  // Ô bẫy: người thật không thấy ô này. Trả thành công giả, không gửi đi.
  if (typeof input.website === 'string' && input.website.trim()) return json({ ok: true })

  const ip = (request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown').trim()
  // Mã phiên tải hồ sơ do trình duyệt tạo; các đợt tệp cùng mã được gom vào một thư mục Drive.
  const uploadId = isUploadId(input.uploadId) ? input.uploadId : ''
  // `step=files`: đợt tệp gửi trước, chưa ghi dòng Sheet (dòng được ghi ở lần gửi cuối cùng, kèm form đầy đủ).
  const filesOnly = input.step === 'files'
  let values: Record<string, string> = {}
  if (filesOnly) {
    if (rateLimited(ip, BATCH_LIMIT)) return json({ ok: false, error: 'Bạn đã tải tệp nhiều lần trong một giờ. Vui lòng thử lại sau hoặc gọi 0972 669 883.' }, 429)
    const name = clean(input.name)
    const phone = clean(input.phone)
    if (!uploadId || name.length < 2 || name.length > 80 || !isVnPhone(phone) || !files.length) return json({ ok: false, error: 'Dữ liệu không hợp lệ.' }, 400)
    const problem = filesError(files, true)
    if (problem) return json({ ok: false, errors: { files: problem } }, 400)
    values = { name, phone }
  } else {
    if (rateLimited(ip)) return json({ ok: false, error: 'Bạn đã gửi nhiều lần trong một giờ. Vui lòng thử lại sau hoặc gọi 0972 669 883.' }, 429)
    const checked = validate('tu-van', input)
    const fileProblem = filesError(files, true)
    if (fileProblem) checked.errors.files = fileProblem
    if (Object.keys(checked.errors).length) return json({ ok: false, errors: checked.errors }, 400)
    values = checked.values
  }

  const url = process.env.GOOGLE_SCRIPT_URL?.trim()
  if (!url || !sheetConfigured()) return json({ ok: false, reason: 'not-configured' }, 503)

  const encoded: { name: string; mime: string; data: string }[] = []
  for (const [index, file] of files.entries()) {
    const buffer = Buffer.from(await file.arrayBuffer())
    const ext = fileExt(file.name)
    if (!signatureOk(ext, buffer.subarray(0, 12))) return json({ ok: false, errors: { files: `Nội dung tệp "${clean(file.name)}" không đúng định dạng ${ext.toUpperCase()}.` } }, 400)
    const verdict = await scanUpload(ext, buffer)
    if (verdict === 'blocked') {
      console.error('[dang-ky] chặn tệp có dấu hiệu độc hại') // không ghi tên tệp, không ghi dữ liệu
      return json({ ok: false, errors: { files: `Tệp "${clean(file.name)}" bị chặn vì có dấu hiệu virus hoặc mã độc (macro, mã tự chạy). Bạn hãy chụp ảnh hoặc xuất lại tệp PDF sạch rồi gửi lại.` } }, 400)
    }
    if (verdict === 'unavailable') return json({ ok: false, error: `Hệ thống kiểm tra virus đang bận, bạn vui lòng thử lại sau ít phút hoặc gọi 0972 669 883.` }, 503)
    encoded.push({ name: safeName(file.name, paths[index] ?? '', index), mime: mimeOf[ext], data: buffer.toString('base64') })
  }

  const page = clean(input.trang)
  const payload: Record<string, unknown> = filesOnly
    ? { step: 'files', hoTen: values.name, soDienThoai: normalizePhone(values.phone) }
    : sheetPayload(values, page.startsWith('/') ? page.slice(0, 200) : '/lien-he')
  if (uploadId) payload.uploadId = uploadId
  if (encoded.length) payload.files = encoded
  const secret = process.env.GOOGLE_SCRIPT_SECRET?.trim()
  if (secret) payload.secret = secret

  try {
    const response = await postToSheet(url, JSON.stringify(payload), encoded.length ? 120_000 : 15_000)
    const result = await response.json().catch(() => null) as { ok?: boolean; error?: string } | null
    if (response.ok && result?.ok) return json({ ok: true })
    // Chỉ ghi mã lỗi kỹ thuật, không ghi dữ liệu form.
    console.error('[dang-ky] Apps Script từ chối:', response.status, result?.error ?? 'no-json')
  } catch (error) {
    console.error('[dang-ky] không gọi được Apps Script:', (error as Error).name)
  }
  return json({ ok: false, reason: 'send-failed' }, 502)
}
