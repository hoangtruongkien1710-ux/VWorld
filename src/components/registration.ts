/**
 * Kiểm tra dữ liệu form đăng ký (ContactForm) và tệp hồ sơ đính kèm, dùng chung cho route máy chủ.
 * Thông báo lỗi tiếng Việt. Không lưu, không ghi log dữ liệu cá nhân.
 */

export const collegeOptions = [
  'Trường Cao đẳng nghề số 1 – Bộ Quốc phòng',
  'Trường Cao đẳng nghề Việt Nam – Hàn Quốc thành phố Hà Nội',
  'Trường Cao đẳng Bách khoa Việt Nam',
  'Trường Cao đẳng Công nghệ Hà Nội',
  'Trường Cao đẳng Viglacera',
  'Cần tư vấn thêm',
]
export const majorOptions = [
  'Điện công nghiệp',
  'Cơ khí cắt gọt kim loại',
  'Công nghệ lắp ráp và sửa chữa ô tô',
  'Hàn / Điện lạnh',
  'Cần tư vấn thêm',
]
export const genderOptions = ['Nam', 'Nữ']

export type Purpose = 'tu-van'
export type FormValues = Record<string, string>
export type FormErrors = Record<string, string>

/** Thứ tự trường + nhãn dùng trong email. */
export const registerFields: [string, string][] = [
  ['name', 'Họ và tên'],
  ['gender', 'Giới tính'],
  ['birth', 'Ngày tháng năm sinh'],
  ['address', 'Địa chỉ'],
  ['phone', 'Số điện thoại'],
  ['highschool', 'Trường THPT'],
  ['parent', 'Họ và tên bố hoặc mẹ'],
  ['parentPhone', 'Số điện thoại bố hoặc mẹ'],
  ['college', 'Đăng ký trường Cao đẳng'],
  ['major', 'Đăng ký ngành'],
]

const maxLength: Record<string, number> = { name: 80, address: 200, highschool: 120, parent: 80 }

/** Bỏ ký tự điều khiển (chống chèn header), gộp khoảng trắng; `multiline` giữ xuống dòng cho ô Nội dung. */
export function clean(value: unknown, multiline = false) {
  const text = typeof value === 'string' ? value : ''
  const stripped = multiline
    ? text.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '')
    : text.replace(/[\u0000-\u001F\u007F]+/g, ' ').replace(/\s+/g, ' ')
  return stripped.trim()
}

export const normalizePhone = (value: string) => value.replace(/[\s.\-()]/g, '')
/** Số di động Việt Nam: 0 hoặc +84/84, đầu số 3/5/7/8/9, tổng 10 số (dạng 0xxxxxxxxx). */
export const isVnPhone = (value: string) => /^(?:0|\+?84)(?:3|5|7|8|9)\d{8}$/.test(normalizePhone(value))

function birthError(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return 'Vui lòng chọn ngày tháng năm sinh.'
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])]
  const date = new Date(Date.UTC(year, month - 1, day))
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return 'Ngày sinh không hợp lệ.'
  const now = new Date()
  let age = now.getUTCFullYear() - year
  if (now.getUTCMonth() + 1 < month || (now.getUTCMonth() + 1 === month && now.getUTCDate() < day)) age -= 1
  if (date.getTime() > now.getTime()) return 'Ngày sinh không được ở tương lai.'
  if (age < 14 || age > 45) return 'Ngày sinh chưa hợp lý, vui lòng kiểm tra lại năm sinh.'
  return ''
}

/** Trả về dữ liệu đã làm sạch và danh sách lỗi theo tên trường (rỗng = hợp lệ). */
export function validate(purpose: Purpose, input: Record<string, unknown>): { values: FormValues; errors: FormErrors } {
  const values: FormValues = {}
  for (const [key] of registerFields) values[key] = clean(input[key])
  const errors: FormErrors = {}
  const need = (key: string, message: string) => { if (!values[key]) errors[key] = message }

  need('name', 'Vui lòng nhập họ và tên.')
  if (values.name && values.name.length < 2) errors.name = 'Họ và tên quá ngắn.'
  need('phone', 'Vui lòng nhập số điện thoại.')
  if (values.phone && !isVnPhone(values.phone)) errors.phone = 'Số điện thoại chưa đúng (ví dụ 0972 669 883).'

  if (purpose === 'tu-van') {
    if (!genderOptions.includes(values.gender)) errors.gender = 'Vui lòng chọn giới tính.'
    const birth = birthError(values.birth)
    if (birth) errors.birth = birth
    need('address', 'Vui lòng nhập địa chỉ.')
    if (values.parentPhone && !isVnPhone(values.parentPhone)) errors.parentPhone = 'Số điện thoại chưa đúng (ví dụ 0972 669 883).'
    if (!collegeOptions.includes(values.college)) errors.college = 'Vui lòng chọn trường cao đẳng.'
    if (!majorOptions.includes(values.major)) errors.major = 'Vui lòng chọn ngành.'
    if (input.consent !== true && input.consent !== 'on' && input.consent !== 'true') errors.consent = 'Vui lòng đồng ý để V-World Group liên hệ tư vấn.'
  }
  for (const [key, limit] of Object.entries(maxLength)) {
    if (values[key] && values[key].length > limit) errors[key] = `Tối đa ${limit} ký tự.`
  }
  return { values, errors }
}

/** Dữ liệu gửi sang Google Apps Script (docs/google-sheet/Code.gs). Khóa phải khớp FIELDS trong Code.gs. */
export function sheetPayload(values: FormValues, page: string) {
  return {
    hoTen: values.name,
    gioiTinh: values.gender,
    ngaySinh: values.birth ? values.birth.split('-').reverse().join('/') : '',
    diaChi: values.address,
    soDienThoai: normalizePhone(values.phone),
    truongThpt: values.highschool,
    tenPhuHuynh: values.parent,
    sdtPhuHuynh: values.parentPhone ? normalizePhone(values.parentPhone) : '',
    truongCaoDang: values.college,
    nganh: values.major,
    trang: page,
    website: '',
  }
}

// ---------- Hồ sơ đính kèm trong form đăng ký (09/12/2026): tệp lưu vào Google Drive qua Apps Script ----------

// Tổng cả bộ hồ sơ tối đa 100MB, 60 tệp. Trình duyệt chia thành nhiều đợt (mỗi đợt tối đa 14MB, 15 tệp) vì Nginx trên VPS
// cho 20MB mỗi yêu cầu; các đợt cùng `uploadId` được Apps Script gom vào một thư mục Drive.
export const HOSO_MAX_FILES = 60
export const HOSO_MAX_FILE = 12 * 1024 * 1024
export const HOSO_MAX_TOTAL = 100 * 1024 * 1024
export const HOSO_BATCH_BYTES = 14 * 1024 * 1024
export const HOSO_BATCH_FILES = 15
export const HOSO_ACCEPT = '.jpg,.jpeg,.png,.webp,.pdf,.doc,.docx'
export const hosoTypes = ['jpg', 'jpeg', 'png', 'webp', 'pdf', 'doc', 'docx']

export const fileExt = (name: string) => (name.split('.').pop() ?? '').toLowerCase()
export const formatSize = (bytes: number) => bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`

/**
 * Kiểm tra danh sách tệp (tên + dung lượng); dùng ở trình duyệt (cả bộ) và máy chủ (`batch`: một đợt gửi).
 * Không có tệp là hợp lệ (hồ sơ không bắt buộc). Trả thông báo lỗi tiếng Việt hoặc ''.
 */
export function filesError(files: { name: string; size: number }[], batch = false) {
  if (!files.length) return ''
  const maxFiles = batch ? HOSO_BATCH_FILES : HOSO_MAX_FILES
  const maxTotal = batch ? HOSO_BATCH_BYTES : HOSO_MAX_TOTAL
  if (files.length > maxFiles) return `Tối đa ${maxFiles} tệp${batch ? ' mỗi đợt gửi' : ' mỗi lần đăng ký'}.`
  for (const file of files) {
    if (!hosoTypes.includes(fileExt(file.name))) return `Tệp "${file.name}" chưa đúng định dạng. Chỉ nhận ảnh JPG, PNG, WebP, PDF, Word (DOC, DOCX).`
    if (file.size <= 0) return `Tệp "${file.name}" đang trống.`
    if (file.size > HOSO_MAX_FILE) return `Tệp "${file.name}" lớn hơn ${formatSize(HOSO_MAX_FILE)}. Bạn hãy chụp/nén nhỏ lại hoặc chia thành nhiều tệp.`
  }
  if (files.reduce((sum, file) => sum + file.size, 0) > maxTotal) return `Tổng dung lượng tối đa ${formatSize(maxTotal)}${batch ? ' mỗi đợt gửi' : ''}.`
  return ''
}

/** Chia danh sách tệp thành các đợt gửi (mỗi đợt không quá HOSO_BATCH_BYTES / HOSO_BATCH_FILES). */
export function splitBatches<T extends { size: number }>(files: T[]): T[][] {
  const batches: T[][] = []
  let current: T[] = []
  let bytes = 0
  for (const file of files) {
    if (current.length && (bytes + file.size > HOSO_BATCH_BYTES || current.length >= HOSO_BATCH_FILES)) { batches.push(current); current = []; bytes = 0 }
    current.push(file)
    bytes += file.size
  }
  if (current.length) batches.push(current)
  return batches
}

export const isUploadId = (value: unknown): value is string => typeof value === 'string' && /^[a-f0-9-]{16,40}$/.test(value)

/** Nhận diện nhanh nội dung tệp theo vài byte đầu, chặn tệp đổi đuôi (máy chủ dùng). */
export function signatureOk(ext: string, head: Uint8Array) {
  const at = (...bytes: number[]) => bytes.every((byte, i) => head[i] === byte)
  if (ext === 'jpg' || ext === 'jpeg') return at(0xff, 0xd8, 0xff)
  if (ext === 'png') return at(0x89, 0x50, 0x4e, 0x47)
  if (ext === 'pdf') return at(0x25, 0x50, 0x44, 0x46)
  if (ext === 'docx') return at(0x50, 0x4b)
  if (ext === 'doc') return at(0xd0, 0xcf, 0x11, 0xe0)
  if (ext === 'webp') return at(0x52, 0x49, 0x46, 0x46) && head[8] === 0x57 && head[9] === 0x45
  return false
}
