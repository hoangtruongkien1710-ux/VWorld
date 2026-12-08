import { sheetConfigured } from '../../../components/sheetConfig'
import { clean, sheetPayload, validate } from '../../../components/registration'

/**
 * Nhận form đăng ký trên /lien-he và ghi vào Google Sheet qua Google Apps Script (ứng dụng web, mã ở
 * docs/google-sheet/Code.gs). Luồng: trình duyệt → POST /dang-ky/gui (máy chủ này) → GOOGLE_SCRIPT_URL → Sheet.
 * Không gửi email. Đặt ngoài /api và /admin vì Nginx trên VPS chặn hai đường dẫn đó.
 * Biến môi trường chỉ máy chủ: GOOGLE_SCRIPT_URL (bắt buộc, URL kết thúc /exec), GOOGLE_SCRIPT_SECRET (tùy chọn).
 * Chưa đặt GOOGLE_SCRIPT_URL thì trả 503 `not-configured` (form báo thật, không giả vờ thành công).
 * Chống spam: ô bẫy `website` (trả thành công giả, không gửi đi), 5 lần/giờ mỗi IP (bộ nhớ trong tiến trình),
 * giới hạn độ dài, làm sạch ký tự điều khiển. Không lưu, không ghi log dữ liệu cá nhân.
 */

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const LIMIT = 5
const WINDOW = 60 * 60 * 1000
const MAX_BODY = 10_000
const hits = new Map<string, number[]>()

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter(time => now - time < WINDOW)
  if (recent.length >= LIMIT) { hits.set(ip, recent); return true }
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) for (const [key, times] of hits) if (times.every(time => now - time >= WINDOW)) hits.delete(key)
  return false
}

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

/** POST sang Apps Script, theo redirect 302 (script.googleusercontent.com), chờ tối đa 15 giây, thử lại 1 lần nếu lỗi mạng. */
async function postToSheet(url: string, body: string) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fetch(url, {
        method: 'POST', redirect: 'follow', cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body, signal: AbortSignal.timeout(15_000),
      })
    } catch (error) {
      if (attempt >= 1) throw error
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
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY) return json({ ok: false, error: 'Nội dung quá dài.' }, 413)

  let input: Record<string, unknown>
  try {
    const raw = await request.text()
    if (raw.length > MAX_BODY) return json({ ok: false, error: 'Nội dung quá dài.' }, 413)
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('bad body')
    input = parsed as Record<string, unknown>
  } catch {
    return json({ ok: false, error: 'Dữ liệu không hợp lệ.' }, 400)
  }

  // Ô bẫy: người thật không thấy ô này. Trả thành công giả, không gửi đi.
  if (typeof input.website === 'string' && input.website.trim()) return json({ ok: true })

  const ip = (request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown').trim()
  if (rateLimited(ip)) return json({ ok: false, error: 'Bạn đã gửi nhiều lần trong một giờ. Vui lòng thử lại sau hoặc gọi 0972 669 883.' }, 429)

  const { values, errors } = validate('tu-van', input)
  if (Object.keys(errors).length) return json({ ok: false, errors }, 400)

  const url = process.env.GOOGLE_SCRIPT_URL?.trim()
  if (!url || !sheetConfigured()) return json({ ok: false, reason: 'not-configured' }, 503)

  const page = clean(input.trang)
  const payload: Record<string, string> = sheetPayload(values, page.startsWith('/') ? page.slice(0, 200) : '/lien-he')
  const secret = process.env.GOOGLE_SCRIPT_SECRET?.trim()
  if (secret) payload.secret = secret

  try {
    const response = await postToSheet(url, JSON.stringify(payload))
    const result = await response.json().catch(() => null) as { ok?: boolean; error?: string } | null
    if (response.ok && result?.ok) return json({ ok: true })
    // Chỉ ghi mã lỗi kỹ thuật, không ghi dữ liệu form.
    console.error('[dang-ky] Apps Script từ chối:', response.status, result?.error ?? 'no-json')
  } catch (error) {
    console.error('[dang-ky] không gọi được Apps Script:', (error as Error).name)
  }
  return json({ ok: false, reason: 'send-failed' }, 502)
}
