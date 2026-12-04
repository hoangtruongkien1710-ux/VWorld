import { SiteIcon } from './SiteIcon'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

export const navigation = [
  ['/', 'Trang chủ'],
  ['/gioi-thieu', 'Giới thiệu'],
  ['/chuong-trinh', 'Chương trình'],
  ['/hoat-dong', 'Hoạt động'],
  ['/huong-dan', 'Hồ sơ & hỗ trợ'],
  ['/lien-he', 'Liên hệ'],
] as const

export const phone = '0355584522'
export const email = 'hoangtruongkien1710@gmail.com'

export function SiteHeader() {
  return <header className="site-header">
    <a className="skip" href="#main">Đến nội dung chính</a>
    <div className="wrap bar">
      <Link href="/" aria-label="V World Group, trang chủ">
        <Image className="logo" src="/assets/logo.png" alt="V-World Group" width={992} height={366} sizes="132px" />
      </Link>
      <nav aria-label="Điều hướng chính">
        {navigation.slice(1, -1).map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <Link className="btn" href="/lien-he">Liên hệ</Link>
    </div>
  </header>
}

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="wrap footer-grid">
      <div><p className="footer-title">V World Group</p><p>Công ty Cổ phần V-World Group<br />Số 02, phường Tiên Du, thành phố Bắc Ninh</p></div>
      <nav aria-label="Điều hướng cuối trang">
        {navigation.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <div><p className="footer-title">Liên hệ</p><a href={`tel:${phone}`}>0355 584 522</a><br /><a href={`mailto:${email}`}>{email}</a></div>
    </div>
  </footer>
}

export function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return <section className="page-intro">
    <div className="wrap">
      <nav className="breadcrumbs" aria-label="Đường dẫn">
        <Link href="/">Trang chủ</Link><span aria-hidden="true">/</span><span aria-current="page">{title}</span>
      </nav>
      <h1>{title}</h1>
      <p className="intro">{children}</p>
    </div>
  </section>
}

export const photos = {
  students: { file: 'sinh-vien', height: 800, caption: 'Cùng sinh viên Trường Cao đẳng Bách khoa Việt Nam' },
  partners: { file: 'hop-tac', height: 900, caption: 'Hoạt động hợp tác với các trường cao đẳng, đại học' },
  schools: { file: 'tu-van', height: 899, caption: 'Tư vấn hướng nghiệp tại trường THPT' },
  viglacera: { file: 'viglacera', height: 751, caption: 'Cùng sinh viên Trường Cao đẳng Viglacera' },
  hanoi: { file: 'ha-noi', height: 900, caption: 'Cùng sinh viên Trường Cao đẳng Công nghệ Hà Nội' },
}

export function Photo({ photo, priority = false }: { photo: typeof photos[keyof typeof photos]; priority?: boolean }) {
  return <figure className="photo">
    <Image src={`/assets/${photo.file}.webp`} alt={photo.caption} width={1200} height={photo.height}
      priority={priority} sizes="(max-width: 700px) 90vw, (max-width: 1100px) 50vw, 650px" />
    <figcaption>{photo.caption}</figcaption>
  </figure>
}

export function IconBadge({ name }: { name: Parameters<typeof SiteIcon>[0]['name'] }) {
  return <span className="icon-badge"><SiteIcon name={name} /></span>
}

