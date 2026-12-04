import type { Metadata } from 'next'
import { email, IconBadge, PageIntro, phone, Photo, photos } from '../../../components/site'

import { SiteIcon } from '../../../components/SiteIcon'

export const metadata: Metadata = { title: 'Liên hệ', description: 'Thông tin liên hệ V World Group để tư vấn chương trình hoặc trao đổi hợp tác.' }

export default async function Contact({ searchParams }: { searchParams: Promise<{ 'muc-dich'?: string }> }) {
  const cooperation = (await searchParams)['muc-dich'] === 'hop-tac'
  const subject = cooperation ? 'Trao đổi hợp tác với V World Group' : 'Tư vấn chương trình Sinh viên và Doanh nghiệp'

  return <>
    <PageIntro title="Liên hệ V World Group">Trao đổi về ngành học, địa bàn thực hành, hồ sơ tham gia hoặc nhu cầu hợp tác.</PageIntro>
    <div className="wrap section grid two">
      <section className="card">
        <IconBadge name="pin" /><h2>Thông tin liên hệ</h2>
        <address><strong>Công ty Cổ phần V-World Group</strong><br />Số 02, phường Tiên Du, thành phố Bắc Ninh</address>
        <a className="contact-phone" href={`tel:${phone}`}><SiteIcon name="phone" />0355 584 522</a>
        <a href={`mailto:${email}`}>{email}</a>
      </section>
      <section>
        <IconBadge name="chat" /><h2>{cooperation ? 'Trao đổi hợp tác' : 'Gửi yêu cầu tư vấn'}</h2>
        <p>{cooperation ? 'Cho biết tên đơn vị và nhu cầu phối hợp đào tạo hoặc tiếp nhận sinh viên thực hành.' : 'Cho biết ngành anh/chị quan tâm và địa bàn có thể thực hành để V World Group tư vấn.'}</p>
        <a className="btn" href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}><SiteIcon name="mail" />Soạn email</a><div className="guide-photo"><Photo photo={cooperation ? photos.partners : photos.schools} /></div>
      </section>
    </div>
  </>
}


