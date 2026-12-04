import type { Metadata } from 'next'
import Link from 'next/link'
import { IconBadge, PageIntro, Photo, photos } from '../../../components/site'

export const metadata: Metadata = { title: 'Sinh viên và Doanh nghiệp', description: 'Ngành học, lộ trình ba năm, trường liên kết và địa bàn thực hành theo đề án Sinh viên và Doanh nghiệp.' }

const years = [
  ['Năm thứ nhất', 'Làm quen với nghề', 'Làm quen với môi trường doanh nghiệp, rèn kỹ năng cơ bản và tác phong làm việc.'],
  ['Năm thứ hai', 'Thực hành chuyên sâu', 'Vận dụng kiến thức chuyên ngành vào công việc thực tế và nâng dần mức độ thành thạo.'],
  ['Năm thứ ba', 'Hoàn thiện tay nghề', 'Đảm nhận công việc thực tế tại doanh nghiệp và chuẩn bị làm việc sau tốt nghiệp.'],
]

export default function Program() {
  return <>
    <PageIntro title="Sinh viên và Doanh nghiệp">Chương trình dành cho người trẻ từ 18 đến 27 tuổi muốn học cao đẳng và thực hành trong môi trường sản xuất.</PageIntro>
    <section className="wrap section split">
      <div><h2>Học tại trường, thực hành tại doanh nghiệp</h2><p>Tại trường, sinh viên học lý thuyết và nền tảng chuyên môn. Tại doanh nghiệp, sinh viên làm quen với quy trình sản xuất, tác phong làm việc và công việc của ngành đã chọn.</p></div>
      <Photo photo={photos.students} />
    </section>
    <section className="light"><div className="wrap section">
      <h2>Ngành đào tạo</h2>
      <div className="course-grid">
        <article className="card icon-card"><IconBadge name="bolt" /><h3>Điện công nghiệp</h3></article>
        <article className="card icon-card"><IconBadge name="car" /><h3>Công nghệ ô tô</h3></article>
        <article className="card icon-card"><IconBadge name="tools" /><h3>Kỹ thuật cơ khí</h3></article>
        <article className="card icon-card"><IconBadge name="metal" /><h3>Cắt gọt kim loại</h3></article>
      </div>
    </div>
    </section>
    <section className="blue"><div className="wrap section">
      <h2>Lộ trình ba năm</h2>
      <div className="grid">{years.map(([year, title, description]) => <article className="card" key={year}><p className="label">{year}</p><h3>{title}</h3><p>{description}</p></article>)}</div>
      <p className="note">Theo đề án, sinh viên tham gia cam kết làm việc cho doanh nghiệp ít nhất một năm sau tốt nghiệp.</p>
    </div></section>
    <section className="wrap section split">
      <div className="card icon-card"><IconBadge name="school" /><h2>Trường liên kết theo đề án</h2><ul><li>Trường Cao đẳng nghề số 1 – Bộ Quốc phòng</li><li>Trường Cao đẳng nghề Việt Nam – Hàn Quốc tại Đông Anh, Hà Nội</li></ul></div>
      <div className="card icon-card"><IconBadge name="pin" /><h2>Địa bàn thực hành</h2><p>Các địa bàn được giới thiệu gồm KCN An Phát, KCN Tràng Duệ, khu vực Quế Võ, Nam Sơn – Hạp Lĩnh và các khu công nghiệp tại Vĩnh Phúc. Vị trí cụ thể theo từng đợt tiếp nhận.</p><Link className="btn" href="/huong-dan">Xem hồ sơ và hỗ trợ</Link></div>
    </section>
  </>
}

