/**
 * Kiểm tra dữ liệu form Liên hệ (ContactForm). Viết để dùng chung được cho route máy chủ sau này.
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

export type Purpose = 'tu-van' | 'hop-tac'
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
export const cooperationFields: [string, string][] = [
  ['name', 'Họ và tên'],
  ['phone', 'Số điện thoại'],
  ['org', 'Tên nhà trường / doanh nghiệp'],
  ['message', 'Nội dung'],
]

const maxLength: Record<string, number> = { name: 80, address: 200, highschool: 120, parent: 80, org: 160, message: 2000 }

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
  const fields = purpose === 'hop-tac' ? cooperationFields : registerFields
  const values: FormValues = {}
  for (const [key] of fields) values[key] = clean(input[key], key === 'message')
  const errors: FormErrors = {}
  const need = (key: string, message: string) => { if (!values[key]) errors[key] = message }

  need('name', 'Vui lòng nhập họ và tên.')
  if (values.name && values.name.length < 2) errors.name = 'Họ và tên quá ngắn.'
  need('phone', 'Vui lòng nhập số điện thoại.')
  if (values.phone && !isVnPhone(values.phone)) errors.phone = 'Số điện thoại chưa đúng (ví dụ 0972 669 883).'

  if (purpose === 'hop-tac') {
    need('org', 'Vui lòng nhập tên nhà trường hoặc doanh nghiệp.')
  } else {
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

/** Nội dung email (văn bản thuần). Ngày sinh đổi sang dd/mm/yyyy. */
export function mailBody(purpose: Purpose, values: FormValues) {
  const fields = purpose === 'hop-tac' ? cooperationFields : registerFields
  return fields.map(([key, label]) => {
    const value = key === 'birth' && values.birth ? values.birth.split('-').reverse().join('/') : values[key]
    return key === 'message' ? `${label}:\n${value || '(trống)'}` : `${label}: ${value || '(không ghi)'}`
  }).join('\n')
}

export const mailSubject = (purpose: Purpose, name: string) =>
  purpose === 'hop-tac' ? `[Website] Trao đổi hợp tác - ${name}` : `[Website] Đăng ký tư vấn - ${name}`

/** (Dùng sau, khi kích hoạt gửi form) Dữ liệu gửi sang Google Apps Script (docs/google-sheet/Code.gs). Khóa phải khớp FIELDS trong Code.gs. */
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
