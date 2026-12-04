import Link from 'next/link'
import { Photo, photos } from './site'
import { PhotoSlides } from './PhotoSlides'
import { MovingPhotoBand } from './MovingPhotoBand'
import { SiteIcon } from './SiteIcon'
import album from './album.json'

const coverPhotos = [album.bachKhoa[0], album.partners[0], album.schools[0], album.haNoi[0], album.viglacera[0]]
const movingPhotos = [album.schools[1], album.partners[2], album.bachKhoa[2], album.haNoi[2], album.viglacera[1], album.schools[4], album.partners[4]]

export default function VWorldHome() {
  return <>
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <p className="label">V WORLD GROUP</p>
          <h1>Kết nối đào tạo<br />với doanh nghiệp</h1>
          <p className="intro">Học chuyên môn tại trường và rèn tay nghề trong môi trường sản xuất qua chương trình Sinh viên và Doanh nghiệp.</p>
          <div className="actions">
            <Link className="btn" href="/chuong-trinh">Khám phá chương trình</Link>
            <Link className="btn outline" href="/gioi-thieu">Về V World Group</Link>
          </div>
        </div>
        <PhotoSlides photos={coverPhotos} label="Ảnh nổi bật của V World Group" priority />
      </div>
    </section>
    <div className="quick-links">
      <div className="wrap quick-grid">
        <Link href="/chuong-trinh"><SiteIcon name="study" /><div><strong>Ngành và lộ trình đào tạo</strong><span>Xem chương trình ba năm</span></div></Link>
        <Link href="/huong-dan"><SiteIcon name="documents" /><div><strong>Hồ sơ và chính sách hỗ trợ</strong><span>Chuẩn bị trước khi đăng ký</span></div></Link>
        <Link href="/lien-he"><SiteIcon name="chat" /><div><strong>Tư vấn và hợp tác</strong><span>Trao đổi trực tiếp với V World Group</span></div></Link>
      </div>
    </div>
    <section className="wrap section split">
      <Photo photo={photos.partners} />
      <div>
        <p className="label">VỀ CÔNG TY</p>
        <h2>Cầu nối giữa nhà trường và doanh nghiệp</h2>
        <p>Từ Bắc Ninh, V World Group phối hợp với các trường cao đẳng và doanh nghiệp sản xuất để sinh viên có môi trường vận dụng kiến thức nghề đã học.</p>
        <Link className="text-link" href="/gioi-thieu">Tìm hiểu về công ty</Link>
      </div>
    </section>
    <MovingPhotoBand photos={movingPhotos} />
    <section className="light">
      <div className="wrap section">
        <div className="section-heading"><h2>Hoạt động thực tế</h2><Link className="text-link" href="/hoat-dong">Xem thư viện ảnh</Link></div>
        <div className="grid gallery"><Photo photo={photos.schools} /><Photo photo={photos.partners} /><Photo photo={photos.viglacera} /></div>
      </div>
    </section>
  </>
}

