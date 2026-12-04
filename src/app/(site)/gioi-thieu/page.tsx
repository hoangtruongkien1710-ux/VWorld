import type { Metadata } from 'next'
import Link from 'next/link'
import { IconBadge, PageIntro, Photo, photos } from '../../../components/site'

export const metadata: Metadata = { title: 'Giới thiệu', description: 'Sứ mệnh, tầm nhìn và vai trò kết nối của Công ty Cổ phần V-World Group.' }

export default function Company() {
  return <>
    <PageIntro title="Giới thiệu V World Group">Công ty Cổ phần V-World Group kết nối đào tạo nghề với nhu cầu thực hành tại doanh nghiệp sản xuất.</PageIntro>
    <section className="wrap section split">
      <div>
        <h2>Sứ mệnh</h2>
        <p>Đưa sinh viên đến gần hơn với môi trường doanh nghiệp để nâng cao tay nghề và mở rộng cơ hội nghề nghiệp.</p>
        <h2>Tầm nhìn</h2>
        <p>Xây dựng hệ sinh thái Nhà trường – Doanh nghiệp – Sinh viên và góp phần phát triển nguồn nhân lực kỹ thuật chất lượng cao.</p>
      </div>
      <Photo photo={photos.partners} />
    </section>
    <section className="light"><div className="wrap section">
      <h2>V World Group kết nối những ai?</h2>
      <div className="grid">
        <article className="card icon-card"><IconBadge name="study" /><h3>Sinh viên và gia đình</h3><p>Tìm hiểu ngành học, nơi thực hành và các chính sách hỗ trợ theo từng giai đoạn.</p></article>
        <article className="card icon-card"><IconBadge name="school" /><h3>Nhà trường</h3><p>Kết nối với các đơn vị tiếp nhận thực hành để sinh viên vận dụng kiến thức chuyên môn.</p></article>
        <article className="card icon-card"><IconBadge name="factory" /><h3>Doanh nghiệp</h3><p>Hướng dẫn tay nghề, theo dõi sự tiến bộ và tiếp cận nhân sự phù hợp với nhu cầu tuyển dụng.</p></article>
      </div>
      <Link className="text-link" href="/lien-he?muc-dich=hop-tac">Trao đổi về hợp tác</Link>
    </div></section>
  </>
}

