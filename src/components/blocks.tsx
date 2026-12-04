import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Building2, ChevronRight, Phone } from 'lucide-react'
import { Reveal } from './Reveal'
import type { AlbumPhoto } from './photos'
import { email, phone, phoneDisplay } from './site'

/** Đầu trang con: ảnh thật + lớp phủ navy + breadcrumb + h1. */
export function PageHero({ title, eyebrow, photo, children }:
  { title: string; eyebrow: string; photo: AlbumPhoto; children: ReactNode }) {
  return <section className="page-hero" aria-labelledby="page-title">
    <div className="page-hero-media" aria-hidden="true">
      <Image src={photo.src} alt="" fill priority sizes="100vw" />
    </div>
    <div className="wrap page-hero-content">
      <nav className="crumbs" aria-label="Đường dẫn">
        <Link href="/">Trang chủ</Link><ChevronRight aria-hidden="true" size={14} /><span aria-current="page">{title}</span>
      </nav>
      <p className="eyebrow eyebrow-light"><span />{eyebrow}</p>
      <h1 id="page-title">{title}</h1>
      <p className="page-hero-lead">{children}</p>
    </div>
    <p className="hero-credit">{photo.caption}</p>
  </section>
}

/** Khối kêu gọi cuối trang có ảnh nền. */
export function CtaBand({ photo, title, children }: { photo: AlbumPhoto; title: string; children: ReactNode }) {
  return <section className="cta">
    <div className="cta-media" aria-hidden="true"><Image src={photo.src} alt="" fill sizes="100vw" /></div>
    <Reveal className="wrap cta-inner">
      <div>
        <p className="eyebrow eyebrow-light"><span />Trao đổi với V World Group</p>
        <h2>{title}</h2>
        <p>{children}</p>
      </div>
      <div className="cta-actions">
        <a className="btn btn-gold btn-lg" href={`tel:${phone}`}><Phone aria-hidden="true" size={20} />{phoneDisplay}</a>
        <a className="btn btn-ghost btn-lg" href={`mailto:${email}`}>Gửi email tư vấn</a>
        <Link className="link-arrow link-light" href="/lien-he?muc-dich=hop-tac"><Building2 aria-hidden="true" size={18} />Trao đổi hợp tác</Link>
      </div>
    </Reveal>
  </section>
}

/** Ảnh có khung và chú thích, giữ đúng tỷ lệ gốc. */
export function FramedPhoto({ photo, className, sizes = '(max-width: 900px) 90vw, 560px' }:
  { photo: AlbumPhoto; className?: string; sizes?: string }) {
  return <figure className={`framed${className ? ` ${className}` : ''}`}>
    <Image src={photo.src} alt={photo.caption} width={photo.width} height={photo.height} sizes={sizes} />
    <figcaption>{photo.caption}</figcaption>
  </figure>
}

export function SectionHead({ eyebrow, title, children, center = false }:
  { eyebrow: string; title: ReactNode; children?: ReactNode; center?: boolean }) {
  return <Reveal className={`section-head${center ? ' center' : ''}`}>
    <p className="eyebrow"><span />{eyebrow}</p>
    <h2>{title}</h2>
    {children ? <p className="lead">{children}</p> : null}
  </Reveal>
}
