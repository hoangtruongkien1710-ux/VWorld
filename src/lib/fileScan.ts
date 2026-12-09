import net from 'node:net'

/**
 * Chống tệp độc hại cho hồ sơ tải lên (chỉ chạy phía máy chủ, route /dang-ky/gui).
 * Hai lớp:
 *  1. `inspectFile`: kiểm tra nội dung ngay trong tiến trình Node, không cần cài thêm gì (VPS chỉ có 1GB RAM):
 *     chuỗi thử virus EICAR, macro/đối tượng nhúng trong Word (.doc, .docx), mã chạy tự động trong PDF (JavaScript, Launch,
 *     tệp nhúng), tệp thực thi giấu trong .docx, bom nén. Đây là kiểm tra theo dấu hiệu, không thay được phần mềm diệt virus.
 *  2. `scanWithClamd`: nếu đặt CLAMD_SOCKET hoặc CLAMD_HOST (+ CLAMD_PORT, mặc định 3310) thì gửi từng tệp tới ClamAV
 *     (clamd, giao thức INSTREAM). Đặt AV_REQUIRED=1 để từ chối tệp khi ClamAV không trả lời (an toàn hơn, nhưng ClamAV
 *     chết thì không ai tải được hồ sơ). Không đặt CLAMD_* thì bỏ qua lớp này.
 * Không ghi log tên tệp hay nội dung; chỉ trả mã lý do.
 */

export type ScanResult = { ok: true } | { ok: false; reason: string }

const EICAR = 'EICAR-STANDARD-ANTIVIRUS-TEST-FILE'
const dangerousNames = /\.(exe|dll|scr|com|bat|cmd|ps1|vbs|vbe|js|jse|wsf|msi|jar|lnk|hta|cpl|pif)$/i

/** PDF: bỏ mã hóa tên kiểu `/J#61vaScript` rồi tìm từ khóa nguy hiểm. */
// Không chặn /OpenAction, /AA (nhiều PDF hợp lệ dùng để đặt kiểu xem); hành động nguy hiểm đi kèm sẽ vướng /JavaScript hoặc /Launch.
const pdfBad = ['/JavaScript', '/JS', '/Launch', '/EmbeddedFile', '/RichMedia']

function inspectPdf(buffer: Buffer): string | null {
  const text = buffer.toString('latin1').replace(/#([0-9a-fA-F]{2})/g, (_, hex: string) => String.fromCharCode(parseInt(hex, 16)))
  for (const key of pdfBad) {
    const at = text.indexOf(key)
    if (at === -1) continue
    // `/JS` không được trùng đầu một tên dài hơn (ví dụ /JSON).
    if (key === '/JS' && /[A-Za-z0-9]/.test(text[at + key.length] ?? '')) continue
    return 'pdf-active-content'
  }
  return null
}

/** .docx là tệp zip: đọc danh sách tên trong "central directory", không giải nén. */
function inspectZip(buffer: Buffer): string | null {
  const tailStart = Math.max(0, buffer.length - 66_000)
  let eocd = -1
  for (let i = buffer.length - 22; i >= tailStart; i--) {
    if (buffer.readUInt32LE(i) === 0x06054b50) { eocd = i; break }
  }
  if (eocd === -1) return 'zip-broken'
  const entries = buffer.readUInt16LE(eocd + 10)
  let offset = buffer.readUInt32LE(eocd + 16)
  if (entries > 3000) return 'zip-too-many-entries'
  let unpacked = 0
  for (let n = 0; n < entries; n++) {
    if (offset + 46 > buffer.length || buffer.readUInt32LE(offset) !== 0x02014b50) return 'zip-broken'
    unpacked += buffer.readUInt32LE(offset + 24)
    const nameLength = buffer.readUInt16LE(offset + 28)
    const extraLength = buffer.readUInt16LE(offset + 30)
    const commentLength = buffer.readUInt16LE(offset + 32)
    const name = buffer.toString('utf8', offset + 46, offset + 46 + nameLength)
    if (/vbaProject|vbaData|activeX|embeddings\//i.test(name) || dangerousNames.test(name) || /^\/|\.\.\//.test(name)) return 'docx-macro-or-embedded'
    offset += 46 + nameLength + extraLength + commentLength
  }
  if (unpacked > 300 * 1024 * 1024) return 'zip-bomb'
  return null
}

/** .doc (OLE): tên luồng lưu bằng UTF-16, tìm luồng macro và đối tượng nhúng. */
function inspectOle(buffer: Buffer): string | null {
  for (const name of ['_VBA_PROJECT', 'Macros', 'ObjectPool', 'Ole10Native']) {
    if (buffer.includes(Buffer.from(name, 'utf16le'))) return 'doc-macro-or-embedded'
  }
  return null
}

/** Kiểm tra nội dung tệp theo đuôi. Trả `{ ok: false, reason }` nếu có dấu hiệu độc hại. */
export function inspectFile(ext: string, buffer: Buffer): ScanResult {
  if (buffer.includes(Buffer.from(EICAR))) return { ok: false, reason: 'eicar' }
  let reason: string | null = null
  if (ext === 'pdf') reason = inspectPdf(buffer)
  else if (ext === 'docx') reason = inspectZip(buffer)
  else if (ext === 'doc') reason = inspectOle(buffer)
  return reason ? { ok: false, reason } : { ok: true }
}

const clamdConfigured = () => Boolean(process.env.CLAMD_SOCKET?.trim() || process.env.CLAMD_HOST?.trim())
export const avRequired = () => process.env.AV_REQUIRED === '1'

/** Gửi tệp tới clamd bằng INSTREAM. `error` nghĩa là không hỏi được ClamAV (khác với tìm thấy virus). */
export function scanWithClamd(buffer: Buffer): Promise<ScanResult | { ok: false; reason: 'av-error' }> {
  if (!clamdConfigured()) return Promise.resolve({ ok: true })
  return new Promise(resolve => {
    const socketPath = process.env.CLAMD_SOCKET?.trim()
    const socket = socketPath
      ? net.connect({ path: socketPath })
      : net.connect({ host: process.env.CLAMD_HOST!.trim(), port: Number(process.env.CLAMD_PORT) || 3310 })
    let answer = ''
    let done = false
    const finish = (result: ScanResult | { ok: false; reason: 'av-error' }) => { if (!done) { done = true; socket.destroy(); resolve(result) } }
    socket.setTimeout(60_000, () => finish({ ok: false, reason: 'av-error' }))
    socket.on('error', () => finish({ ok: false, reason: 'av-error' }))
    socket.on('data', chunk => { answer += chunk.toString('utf8') })
    socket.on('end', () => {
      const text = answer.replace(/\0/g, '').trim()
      if (/ OK$/.test(text)) finish({ ok: true })
      else if (/ FOUND$/.test(text)) finish({ ok: false, reason: 'virus' })
      else finish({ ok: false, reason: 'av-error' })
    })
    socket.on('connect', () => {
      socket.write('zINSTREAM\0')
      for (let i = 0; i < buffer.length; i += 65_536) {
        const part = buffer.subarray(i, i + 65_536)
        const size = Buffer.alloc(4)
        size.writeUInt32BE(part.length)
        socket.write(size)
        socket.write(part)
      }
      socket.write(Buffer.alloc(4)) // độ dài 0 = hết dữ liệu
    })
  })
}

/** Cả hai lớp. Trả `blocked` (bị chặn vì nội dung) hoặc `unavailable` (cần ClamAV nhưng không hỏi được). */
export async function scanUpload(ext: string, buffer: Buffer): Promise<'clean' | 'blocked' | 'unavailable'> {
  if (!inspectFile(ext, buffer).ok) return 'blocked'
  const av = await scanWithClamd(buffer)
  if (av.ok) return 'clean'
  if (av.reason === 'virus') return 'blocked'
  return avRequired() ? 'unavailable' : 'clean'
}
