'use client'

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { CheckCircle2, Phone, Send } from 'lucide-react'
import { company, email, phone, phoneDisplay, SocialLinks } from './site'
import {
  collegeOptions, genderOptions, mailBody, mailSubject, majorOptions, validate,
  type FormErrors, type FormValues, type Purpose,
} from './registration'

const purposes: Record<Purpose, string> = {
  'tu-van': 'Đăng ký tham gia',
  'hop-tac': 'Hợp tác',
}

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'inactive'

const INACTIVE = `Chức năng gửi đăng ký đang được kích hoạt, vui lòng gọi ${phoneDisplay} để được tư vấn.`
const FAILED = `Chưa gửi được đăng ký, bạn vui lòng thử lại sau ít phút hoặc gọi ${phoneDisplay} để được tư vấn.`

type SendResult = { status: 'sent' | 'inactive' | 'error'; errors?: FormErrors; message?: string }

/**
 * Gửi đăng ký tới route máy chủ POST /dang-ky/gui, route chuyển tiếp sang Google Apps Script để ghi vào
 * Google Sheet (docs/google-sheet/). Máy chủ chưa đặt GOOGLE_SCRIPT_URL thì trả 503 'not-configured',
 * form báo thật "đang được kích hoạt". Không mailto, không email, không ghi log dữ liệu cá nhân.
 */
async function sendRegistration(input: Record<string, unknown>): Promise<SendResult> {
  try {
    const response = await fetch('/dang-ky/gui', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...input, trang: window.location.pathname }),
    })
    const result = await response.json().catch(() => ({})) as { ok?: boolean; errors?: FormErrors; error?: string; reason?: string }
    if (response.ok && result.ok) return { status: 'sent' }
    if (result.errors) return { status: 'error', errors: result.errors }
    if (result.reason === 'not-configured') return { status: 'inactive' }
    return { status: 'error', message: result.error }
  } catch {
    return { status: 'error' }
  }
}

/**
 * Form Liên hệ: đăng ký tham gia chương trình hoặc trao đổi hợp tác.
 * Kiểm tra dữ liệu ngay trên trình duyệt (lỗi tiếng Việt cạnh từng ô, focus ô lỗi đầu tiên).
 * Đăng ký tham gia: sau khi hợp lệ gọi `sendRegistration` (→ /dang-ky/gui → Apps Script → Google Sheet).
 *   Thành công: "Đã gửi đăng ký, Công ty sẽ liên hệ với bạn sớm". Lỗi: thông báo kèm nút gọi điện.
 * Hợp tác: mở ứng dụng email của người dùng với nội dung soạn sẵn (mailto) như trước.
 */
export function ContactForm({ initialPurpose = 'tu-van' }: { initialPurpose?: Purpose }) {
  const [purpose, setPurpose] = useState<Purpose>(initialPurpose)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [notice, setNotice] = useState('')
  const busy = useRef(false)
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
    const { values, errors: found } = validate(purpose, input)
    setErrors(found)
    setNotice('')
    const first = Object.keys(found)[0]
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    if (purpose === 'hop-tac') {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(mailSubject(purpose, values.name))}&body=${encodeURIComponent(mailBody(purpose, values))}`
      return
    }
    busy.current = true
    setStatus('sending')
    try {
      const result = await sendRegistration(input)
      if (result.status === 'sent') {
        setLockedHeight(form.offsetHeight)
        setStatus('sent')
        form.reset()
        return
      }
      if (result.errors) {
        setErrors(result.errors)
        setStatus('idle')
        const key = Object.keys(result.errors)[0]
        if (key) form.querySelector<HTMLElement>(`[name="${key}"]`)?.focus()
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
    <fieldset className="purpose-switch">
      <legend>Bạn cần</legend>
      {(Object.keys(purposes) as Purpose[]).map(key => <label key={key} className={purpose === key ? 'is-active' : undefined}>
        <input type="radio" name="purpose" value={key} checked={purpose === key} onChange={() => { setPurpose(key); setErrors({}); setNotice(''); setStatus('idle') }} />
        {purposes[key]}
      </label>)}
    </fieldset>

    {/* Ô bẫy cho máy spam, người dùng không thấy. */}
    <div className="hp-field" aria-hidden="true">
      <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>

    {purpose === 'hop-tac'
      ? <div className="form-grid">
        {field('name', 'Họ và tên', <input id="f-name" {...fieldProps('name')} required maxLength={80} autoComplete="name" />)}
        {field('phone', 'Số điện thoại', <input id="f-phone" {...fieldProps('phone')} type="tel" required maxLength={20} autoComplete="tel" inputMode="tel" />)}
        {field('org', 'Tên nhà trường / doanh nghiệp', <input id="f-org" {...fieldProps('org')} required maxLength={160} autoComplete="organization" />, true)}
        {field('message', 'Nội dung', <textarea id="f-message" {...fieldProps('message')} rows={4} maxLength={2000} placeholder="Nhu cầu phối hợp đào tạo hoặc tiếp nhận sinh viên thực hành" />, true)}
      </div>
      : <div className="form-grid">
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
        <div className="form-field full">
          <label className="consent">
            <input type="checkbox" {...fieldProps('consent')} />
            <span>Tôi đồng ý để {company} liên hệ tư vấn theo thông tin đã cung cấp</span>
          </label>
          {errors.consent ? <p className="field-error" id="consent-error">{errors.consent}</p> : null}
        </div>
      </div>}

    {notice ? <p className="form-alert" role="alert">{notice}</p> : null}
    <div className="form-actions">
      <button type="submit" className="btn btn-gold btn-lg" disabled={status === 'sending'}>
        <Send aria-hidden="true" size={18} />{status === 'sending' ? 'Đang gửi…' : purpose === 'hop-tac' ? 'Gửi thông tin hợp tác' : 'Gửi đăng ký'}
      </button>
      {(status === 'error' || status === 'inactive')
        ? <a className="btn btn-outline-blue" href={`tel:${phone}`}><Phone aria-hidden="true" size={18} />Gọi {phoneDisplay}</a>
        : null}
    </div>
    <p className="form-note">
      {purpose === 'hop-tac' ? `Nút gửi sẽ mở ứng dụng email trên máy bạn với nội dung soạn sẵn tới ${email}. ` : null}
      Thông tin chỉ dùng để liên hệ tư vấn chương trình, không chia sẻ cho bên khác.
    </p>
  </form>
}
