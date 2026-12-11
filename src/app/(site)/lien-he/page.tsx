import type { Metadata } from 'next'
import Image from 'next/image'
import { BreadcrumbLd } from '../../../components/BreadcrumbLd'
import { CirclePlay, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { PageHero } from '../../../components/blocks'
import { ContactForm } from '../../../components/ContactForm'
import { Reveal } from '../../../components/Reveal'
import { photo } from '../../../components/photos'
import { address, company, email, facebookUrl, phone, phoneDisplay, youtubeUrl } from '../../../components/site'

export const metadata: Metadata = {
  title: 'Liên hệ tư vấn, đăng ký tham gia',
  description: `Liên hệ V World Group qua điện thoại ${phoneDisplay} hoặc để lại thông tin để được tư vấn chương trình Sinh viên và Doanh nghiệp. Gửi hồ sơ online ngay trên website.`,
}

export default function Contact() {
  const sideA = photo('a23')
  const sideB = photo('a13')

  return <>
    <BreadcrumbLd name="Liên hệ" path="/lien-he" />
    <PageHero title="Liên hệ V World Group" eyebrow="Tư vấn và hồ sơ" photo={photo('c3')}>
      Trao đổi về ngành học, địa bàn thực hành, hồ sơ tham gia, hoặc gửi hồ sơ online cho công ty.
    </PageHero>

    <section className="section" id="dang-ky">
      <div className="wrap contact">
        <Reveal className="contact-main">
          <p className="eyebrow"><span />Form đăng ký</p>
          <h2>Đăng ký tham gia chương trình Sinh viên và Doanh nghiệp</h2>
          <ContactForm />
        </Reveal>

        <Reveal as="div" className="contact-side" delay={0.1}>
          <div className="contact-card">
            <p className="contact-card-title">{company}</p>
            <a className="contact-line big" href={`tel:${phone}`}><span><Phone aria-hidden="true" size={22} /></span><div><small>Điện thoại</small>{phoneDisplay}</div></a>
            <a className="contact-line" href={`mailto:${email}`}><span><Mail aria-hidden="true" size={22} /></span><div><small>Email</small>{email}</div></a>
            <div className="contact-line"><span><MapPin aria-hidden="true" size={22} /></span><div><small>Địa chỉ</small>{address}</div></div>
            <a className="contact-line" href={facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook của V World Group (mở tab mới)"><span><MessageCircle aria-hidden="true" size={22} /></span><div><small>Facebook</small>Trang Facebook V World Group</div></a>
            <a className="contact-line" href={youtubeUrl} target="_blank" rel="noopener noreferrer" aria-label="Video V World Group trên YouTube (mở tab mới)"><span><CirclePlay aria-hidden="true" size={22} /></span><div><small>YouTube</small>Video chương trình Sinh viên và Doanh nghiệp</div></a>          </div>
          <div className="contact-photos">
            <figure><Image src={sideA.src} alt={sideA.caption} width={sideA.width} height={sideA.height} sizes="(max-width: 900px) 45vw, 220px" /></figure>
            <figure><Image src={sideB.src} alt={sideB.caption} width={sideB.width} height={sideB.height} sizes="(max-width: 900px) 45vw, 220px" /></figure>
          </div>
          <p className="contact-photos-caption">{sideA.caption} · {sideB.caption}</p>
        </Reveal>
      </div>
    </section>

    <section className="map-section" aria-label="Bản đồ">
      <iframe title={`Bản đồ: ${address}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
        src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=15&output=embed`} />
    </section>
  </>
}
