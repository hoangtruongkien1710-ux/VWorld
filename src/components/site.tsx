import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import { SiteIcon } from './SiteIcon'
import { photo, type AlbumPhoto } from './photos'

export const navigation = [
  ['/', 'Trang chủ'],
  ['/gioi-thieu', 'Giới thiệu'],
  ['/chuong-trinh', 'Chương trình'],
  ['/hoat-dong', 'Hoạt động'],
  ['/huong-dan', 'Hồ sơ & hỗ trợ'],
  ['/lien-he', 'Liên hệ'],
] as const

export const phone = '0355584522'
export const phoneDisplay = '0355 584 522'
export const email = 'hoangtruongkien1710@gmail.com'
export const company = 'Công ty Cổ phần V-World Group'
export const address = 'Số 02, phường Tiên Du, thành phố Bắc Ninh'

export function SiteFooter() {
  const mapQuery = encodeURIComponent(`${address}`)
  return <footer className="site-footer">
    <div className="wrap footer-grid">
      <div className="footer-brand">
        <Image className="footer-logo" src="/assets/logo-light.png" alt="V-World Group" width={992} height={366} sizes="150px" />
        <p>Kết nối sinh viên cao đẳng với doanh nghiệp sản xuất qua chương trình Sinh viên và Doanh nghiệp.</p>
        <p className="footer-motto">Kết nối · Đào tạo · Phát triển</p>
      </div>
      <nav aria-label="Điều hướng cuối trang">
        <p className="footer-title">Danh mục</p>
        {navigation.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <div>
        <p className="footer-title">Liên hệ</p>
        <address className="footer-contact">
          <strong>{company}</strong>
          <span><MapPin aria-hidden="true" size={18} />{address}</span>
          <a href={`tel:${phone}`}><Phone aria-hidden="true" size={18} />{phoneDisplay}</a>
          <a href={`mailto:${email}`}><Mail aria-hidden="true" size={18} />{email}</a>
        </address>
      </div>
      <div className="footer-map">
        <iframe title={`Bản đồ: ${address}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          src={`https://maps.google.com/maps?q=${mapQuery}&z=14&output=embed`} />
      </div>
    </div>
    <div className="footer-bottom">
      <div className="wrap">© {new Date().getFullYear()} {company}</div>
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

/** Ảnh dùng ở các trang con, lấy từ album.json theo tên tệp. */
export const photos = {
  students: photo('a16'),
  partners: photo('a4'),
  schools: photo('c3'),
  viglacera: photo('a12'),
  hanoi: photo('a21'),
}

export function Photo({ photo, priority = false }: { photo: AlbumPhoto; priority?: boolean }) {
  return <figure className="photo">
    <Image src={photo.src} alt={photo.caption} width={photo.width} height={photo.height}
      priority={priority} sizes="(max-width: 700px) 90vw, (max-width: 1100px) 50vw, 650px" />
    <figcaption>{photo.caption}</figcaption>
  </figure>
}

export function IconBadge({ name }: { name: Parameters<typeof SiteIcon>[0]['name'] }) {
  return <span className="icon-badge"><SiteIcon name={name} /></span>
}
