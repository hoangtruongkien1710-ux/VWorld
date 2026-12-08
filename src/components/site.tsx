import Image from 'next/image'
import Link from 'next/link'
import { CirclePlay, FileText, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'

export const navigation = [
  ['/', 'Trang chủ'],
  ['/gioi-thieu', 'Giới thiệu'],
  ['/chuong-trinh', 'Chương trình'],
  ['/hoat-dong', 'Hoạt động'],
  ['/huong-dan', 'Hồ sơ & hỗ trợ'],
  ['/lien-he', 'Liên hệ'],
] as const

export const phone = '0972669883'
export const phoneDisplay = '0972 669 883'
export const email = 'group.vworld@gmail.com'
export const company = 'Công ty Cổ phần V-World Group'
export const address = 'Số 2 TDP. Duệ Bao, Phường Tiên Du, TP. Bắc Ninh'
// Kênh chính thức công ty gửi 08/12/2026. lucide-react 1.x không có icon thương hiệu nên dùng icon chung + chữ.
export const facebookUrl = 'https://www.facebook.com/profile.php?id=61597186807092'
export const youtubeUrl = 'https://youtu.be/-M_fQlM50Qs'
/** Giấy chứng nhận đăng ký doanh nghiệp (Google Drive, công ty gửi 08/12/2026). */
export const businessLicenseUrl = 'https://drive.google.com/file/d/1xh4p5UUtySAni57e7f4YHHNGVtwm3EQS/view'

/** Liên kết Facebook, YouTube của công ty: mở tab mới, có nhãn tiếng Việt. */
export function SocialLinks({ className }: { className?: string }) {
  return <div className={`social-links${className ? ` ${className}` : ''}`}>
    <a href={facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook của V World Group (mở tab mới)">
      <MessageCircle aria-hidden="true" size={18} />Facebook
    </a>
    <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" aria-label="Video V World Group trên YouTube (mở tab mới)">
      <CirclePlay aria-hidden="true" size={18} />YouTube
    </a>
  </div>
}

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
        <SocialLinks className="footer-social" />
        <a className="footer-legal" href={businessLicenseUrl} target="_blank" rel="noopener noreferrer"
          aria-label="Giấy chứng nhận đăng ký doanh nghiệp của V World Group (mở tab mới)">
          <FileText aria-hidden="true" size={18} /><span>Pháp lý doanh nghiệp: Giấy chứng nhận đăng ký doanh nghiệp</span>
        </a>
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
