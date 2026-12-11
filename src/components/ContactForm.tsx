'use client'

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { CheckCircle2, Phone, Send } from 'lucide-react'
import { track } from './Analytics'
import { company, phone, phoneDisplay, SocialLinks } from './site'
import {
  collegeOptions, filesError, genderOptions, majorOptions, splitBatches, validate,
  type FormErrors,
} from './registration'
import { FilePicker, relPath } from './FilePicker'

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'inactive'

const INACTIVE = `Chức năng gửi đăng ký đang được kích hoạt, vui lòng gọi ${phoneDisplay} để được tư vấn.`
const FAILED = `Chưa gửi được đăng ký, bạn vui lòng thử lại sau ít phút hoặc gọi ${phoneDisplay} để được tư vấn.`

type SendResult = { status: 'sent' | 'inactive' | 'error'; errors?: FormErrors; message?: string }

/**
 * Gửi đăng ký tới route máy chủ POST /dang-ky/gui, route chuyển tiếp sang Google Apps Script để ghi vào
 * Google Sheet (docs/google-sheet/); kèm tệp hồ sơ (nếu có) thì Apps Script lưu vào Drive và ghi link thư mục vào
 * dòng Sheet. Gửi dạng multipart. Máy chủ chưa đặt GOOGLE_SCRIPT_URL thì trả 503 'not-configured',
 * form báo thật "đang được kích hoạt". Không mailto, không email, không ghi log dữ liệu cá nhân.
 */
type UploadSession = { id: string; key: string; done: number }

/** Mã ngẫu nhiên gom các đợt tệp của một lần đăng ký vào cùng một thư mục Drive. */
const newUploadId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('')

async function post(body: FormData): Promise<SendResult> {
  const response = await fetch('/dang-ky/gui', { method: 'POST', body })
  const result = await response.json().catch(() => ({})) as { ok?: boolean; errors?: FormErrors; error?: string; reason?: string }
  if (response.ok && result.ok) return { status: 'sent' }
  if (result.errors) return { status: 'error', errors: result.errors }
  if (result.reason === 'not-configured') return { status: 'inactive' }
  return { status: 'error', message: response.status === 413 ? 'Tệp quá lớn, bạn hãy chọn ít tệp hơn mỗi lần.' : result.error }
}

const attach = (body: FormData, batch: File[]) => {
  for (const file of batch) { body.append('files', file, file.name); body.append('paths', relPath(file)) }
}

/**
 * Cả bộ hồ sơ tối đa 100MB được chia thành các đợt ≤ 14MB (Nginx giới hạn 20MB mỗi yêu cầu). Các đợt đầu gửi với
 * `step=files` + `uploadId`; đợt cuối kèm toàn bộ form để ghi dòng Sheet và link thư mục. Gửi lại sau lỗi thì tiếp tục
 * từ đợt đang dở (giữ `session`). `progress(i, n)` báo tiến độ để hiện "Đang tải hồ sơ lên (i/n)".
 */
async function sendRegistration(form: HTMLFormElement, files: File[], session: { current?: UploadSession }, progress: (done: number, total: number) => void): Promise<SendResult> {
  try {
    const batches = splitBatches(files)
    const key = files.map(file => `${relPath(file) || file.name}|${file.size}`).join(';')
    if (!session.current || session.current.key !== key) session.current = { id: newUploadId(), key, done: 0 }
    const current = session.current
    const last = Math.max(batches.length - 1, 0)
    const data = new FormData(form)
    for (let i = current.done; i < last; i++) {
      progress(i + 1, batches.length)
      const body = new FormData()
      body.set('step', 'files')
      body.set('uploadId', current.id)
      body.set('name', String(data.get('name') ?? ''))
      body.set('phone', String(data.get('phone') ?? ''))
      attach(body, batches[i])
      const result = await post(body)
      if (result.status !== 'sent') return result
      current.done = i + 1
    }
    if (batches.length) progress(batches.length, batches.length)
    const body = new FormData(form)
    body.set('trang', window.location.pathname)
    if (batches.length) { body.set('uploadId', current.id); attach(body, batches[last]) }
    const result = await post(body)
    if (result.status === 'sent') session.current = undefined
    return result
  } catch {
    return { status: 'error' }
  }
}

/**
 * Form đăng ký tham gia chương trình (có ô tải hồ sơ đính kèm, không bắt buộc).
 * Kiểm tra dữ liệu ngay trên trình duyệt (lỗi tiếng Việt cạnh từng ô, focus ô lỗi đầu tiên), rồi gọi
 * `sendRegistration` (→ /dang-ky/gui → Apps Script → Google Sheet + Google Drive).
 * Thành công: "Đã gửi đăng ký, Công ty sẽ liên hệ với bạn sớm". Lỗi: thông báo kèm nút gọi điện.
 */
export function ContactForm() {
  const [files, setFiles] = useState<File[]>([])
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [notice, setNotice] = useState('')
  const busy = useRef(false)
  const session = useRef<UploadSession | undefined>(undefined)
  const [progress, setProgress] = useState('')
  // Giữ chiều cao khối khi đổi form ↔ màn hình thành công để trang không giật, không tự cuộn đi chỗ khác.
  const [lockedHeight, setLockedHeight] = useState<number>()
  const successRef = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    if (status === 'sent') successRef.current?.focus({ preventScroll: true })
  }, [status])

  function readForm(form: HTMLFormElement) {
    const data = new FormData(form)
    const input: Record<string, unknown> = {}
    data.forEach((value, key) => { input[key] = typeof value === 'string' ? value : '' })
    input.consent = data.get('consent') === 'on'
    return input
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy.current) return
    const form = event.currentTarget
    const input = readForm(form)
    const { errors: found } = validate('tu-van', input)
    const fileProblem = filesError(files)
    if (fileProblem) found.files = fileProblem
    setErrors(found)
    setNotice('')
    const first = Object.keys(found)[0]
    if (first) {
      form.querySelector<HTMLElement>(first === 'files' ? '#f-files' : `[name="${first}"]`)?.focus()
      return
    }
    busy.current = true
    setStatus('sending')
    try {
      const result = await sendRegistration(form, files, session, (done, total) => setProgress(total > 1 ? ` (${done}/${total})` : ''))
      if (result.status === 'sent') {
        setLockedHeight(form.offsetHeight)
        setStatus('sent')
        track('generate_lead')
        form.reset()
        setFiles([])
        return
      }
      if (result.errors) {
        setErrors(result.errors)
        setStatus('idle')
        const key = Object.keys(result.errors)[0]
        if (key) form.querySelector<HTMLElement>(key === 'files' ? '#f-files' : `[name="${key}"]`)?.focus()
        return
      }
      setStatus(result.status)
      setNotice(result.message ?? (result.status === 'inactive' ? INACTIVE : FAILED))
    } catch {
      setStatus('error')
      setNotice(FAILED)
    } finally {
      busy.current = false
    }
  }

  const fieldProps = (name: string) => ({
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })
  const field = (name: string, label: string, control: ReactNode, full = false) => <div className={`form-field${full ? ' full' : ''}`}>
    <label htmlFor={`f-${name}`}>{label}</label>
    {control}
    {errors[name] ? <p className="field-error" id={`${name}-error`}>{errors[name]}</p> : null}
  </div>

  if (status === 'sent') {
    // Màn hình thành công đứng yên tại chỗ (cùng chiều cao với form vừa gửi, nội dung nằm ở vị trí nút Gửi),
    // chỉ quay lại form khi người dùng bấm "Gửi thêm thông tin khác".
    return <div className="contact-form form-success" role="status" style={lockedHeight ? { minHeight: lockedHeight } : undefined}>
      <div className="form-success-body">
        <CheckCircle2 aria-hidden="true" size={40} />
        <p className="form-success-title" ref={successRef} tabIndex={-1}>Đã gửi đăng ký, Công ty sẽ liên hệ với bạn sớm.</p>
        <p>Cảm ơn bạn đã gửi thông tin cho {company}. Cần trao đổi ngay, bạn gọi <a href={`tel:${phone}`}>{phoneDisplay}</a>.</p>
        <p className="form-success-follow">Theo dõi V World Group:</p>
        <SocialLinks className="social-links-light" />
        <button type="button" className="btn btn-outline-blue" onClick={() => { setStatus('idle'); setLockedHeight(undefined) }}>Gửi thêm thông tin khác</button>
      </div>
    </div>
  }

  return <form className="contact-form" onSubmit={submit} noValidate>
    {/* Ô bẫy cho máy spam, người dùng không thấy. */}
    <div className="hp-field" aria-hidden="true">
      <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>

    <div className="form-grid">
        {field('name', 'Họ và tên', <input id="f-name" {...fieldProps('name')} required maxLength={80} autoComplete="name" />)}
        {field('gender', 'Giới tính', <select id="f-gender" {...fieldProps('gender')} required defaultValue="">
          <option value="" disabled>Chọn giới tính</option>
          {genderOptions.map(item => <option key={item}>{item}</option>)}
        </select>)}
        {field('birth', 'Ngày tháng năm sinh', <input id="f-birth" {...fieldProps('birth')} type="date" required autoComplete="bday" />)}
        {field('phone', 'Số điện thoại', <input id="f-phone" {...fieldProps('phone')} type="tel" required maxLength={20} autoComplete="tel" inputMode="tel" />)}
        {field('address', 'Địa chỉ', <input id="f-address" {...fieldProps('address')} required maxLength={200} autoComplete="street-address" />, true)}
        {field('highschool', 'Trường THPT', <input id="f-highschool" {...fieldProps('highschool')} maxLength={120} />)}
        {field('parent', 'Họ và tên bố hoặc mẹ', <input id="f-parent" {...fieldProps('parent')} maxLength={80} />)}
        {field('parentPhone', 'Số điện thoại (bố/mẹ)', <input id="f-parentPhone" {...fieldProps('parentPhone')} type="tel" maxLength={20} inputMode="tel" />)}
        {field('college', 'Đăng ký trường Cao đẳng nào', <select id="f-college" {...fieldProps('college')} required defaultValue="">
          <option value="" disabled>Chọn trường</option>
          {collegeOptions.map(item => <option key={item}>{item}</option>)}
        </select>)}
        {field('major', 'Đăng ký ngành gì', <select id="f-major" {...fieldProps('major')} required defaultValue="">
          <option value="" disabled>Chọn ngành</option>
          {majorOptions.map(item => <option key={item}>{item}</option>)}
        </select>, true)}
        <FilePicker files={files} onChange={next => { setFiles(next); setErrors(current => { const { files: _drop, ...rest } = current; return rest }) }} error={errors.files} />
        <div className="form-field full">
          <label className="consent">
            <input type="checkbox" {...fieldProps('consent')} />
            <span>Tôi đồng ý để {company} liên hệ tư vấn và lưu hồ sơ theo thông tin đã cung cấp</span>
          </label>
          {errors.consent ? <p className="field-error" id="consent-error">{errors.consent}</p> : null}
        </div>
    </div>

    {notice ? <p className="form-alert" role="alert">{notice}</p> : null}
    <div className="form-actions">
      <button type="submit" className="btn btn-gold btn-lg" disabled={status === 'sending'}>
        <Send aria-hidden="true" size={18} />{status === 'sending' ? (files.length ? `Đang tải hồ sơ lên${progress}…` : 'Đang gửi…') : 'Gửi đăng ký'}
      </button>
      {(status === 'error' || status === 'inactive')
        ? <a className="btn btn-outline-blue" href={`tel:${phone}`}><Phone aria-hidden="true" size={18} />Gọi {phoneDisplay}</a>
        : null}
    </div>
    <p className="form-note">
      Thông tin và hồ sơ chỉ dùng để tư vấn, tiếp nhận đăng ký, lưu riêng trong thư mục của công ty và không chia sẻ cho bên khác. Không gửi ảnh thẻ ngân hàng hoặc mật khẩu.
    </p>
  </form>
}
