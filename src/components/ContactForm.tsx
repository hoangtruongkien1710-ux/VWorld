'use client'

import { useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import { email } from './site'

const purposes = {
  'tu-van': 'Tư vấn chương trình Sinh viên và Doanh nghiệp',
  'hop-tac': 'Trao đổi hợp tác với V World Group',
} as const
type Purpose = keyof typeof purposes

/**
 * Form liên hệ chưa có backend: khi gửi sẽ mở ứng dụng email của người dùng
 * với nội dung soạn sẵn. Không gửi dữ liệu đi đâu khác.
 */
export function ContactForm({ initialPurpose = 'tu-van' }: { initialPurpose?: Purpose }) {
  const [purpose, setPurpose] = useState<Purpose>(initialPurpose)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const field = (name: string) => String(data.get(name) ?? '').trim()
    const lines = purpose === 'hop-tac'
      ? [`Họ và tên: ${field('name')}`, `Đơn vị: ${field('org')}`, `Điện thoại: ${field('phone')}`, '', field('message')]
      : [`Họ và tên: ${field('name')}`, `Điện thoại: ${field('phone')}`, `Ngành quan tâm: ${field('major')}`, `Địa bàn có thể thực hành: ${field('area')}`, '', field('message')]
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(purposes[purpose])}&body=${encodeURIComponent(lines.join('\n'))}`
  }

  return <form className="contact-form" onSubmit={submit}>
    <fieldset className="purpose-switch">
      <legend>Bạn cần</legend>
      {(Object.keys(purposes) as Purpose[]).map(key => <label key={key} className={purpose === key ? 'is-active' : undefined}>
        <input type="radio" name="purpose" value={key} checked={purpose === key} onChange={() => setPurpose(key)} />
        {key === 'tu-van' ? 'Tư vấn chương trình' : 'Hợp tác'}
      </label>)}
    </fieldset>
    <div className="form-grid">
      <label>Họ và tên<input name="name" required autoComplete="name" /></label>
      <label>Số điện thoại<input name="phone" type="tel" required autoComplete="tel" inputMode="tel" /></label>
      {purpose === 'hop-tac'
        ? <label className="full">Tên nhà trường / doanh nghiệp<input name="org" required autoComplete="organization" /></label>
        : <>
          <label>Ngành quan tâm
            <select name="major" defaultValue="">
              <option value="" disabled>Chọn ngành</option>
              <option>Điện công nghiệp</option>
              <option>Cơ khí cắt gọt kim loại</option>
              <option>Công nghệ lắp ráp và sửa chữa ô tô</option>
              <option>Hàn / Điện lạnh</option>
              <option>Chưa xác định</option>
            </select>
          </label>
          <label>Địa bàn có thể thực hành<input name="area" placeholder="Ví dụ: Bắc Ninh" /></label>
        </>}
      <label className="full">Nội dung<textarea name="message" rows={4}
        placeholder={purpose === 'hop-tac' ? 'Nhu cầu phối hợp đào tạo hoặc tiếp nhận sinh viên thực hành' : 'Câu hỏi về trường tiếp nhận, lịch học, điều kiện hỗ trợ…'} /></label>
    </div>
    <button type="submit" className="btn btn-gold btn-lg"><Send aria-hidden="true" size={18} />Soạn email gửi V World Group</button>
    <p className="form-note">Nút gửi sẽ mở ứng dụng email trên máy của bạn với nội dung đã điền sẵn. Trang web không lưu thông tin này.</p>
  </form>
}
