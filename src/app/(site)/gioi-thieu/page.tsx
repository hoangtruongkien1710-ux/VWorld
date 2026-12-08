import type { Metadata } from 'next'
import { AutoSlides } from '../../../components/AutoSlides'
import Link from 'next/link'
import { ArrowRight, Eye, GraduationCap, Handshake, Network, Sprout, Target } from 'lucide-react'
import { CtaBand, PageHero, SectionHead } from '../../../components/blocks'
import { Reveal } from '../../../components/Reveal'
import { photo, photoList } from '../../../components/photos'
import { address, company } from '../../../components/site'

export const metadata: Metadata = { title: 'Giới thiệu', description: 'Sứ mệnh, tầm nhìn và vai trò kết nối Nhà trường – Doanh nghiệp – Sinh viên của Công ty Cổ phần V-World Group.' }

const pillars = [
  { icon: Network, title: 'Kết nối', text: 'Đưa sinh viên cao đẳng đến gần hơn với doanh nghiệp sản xuất qua chương trình Sinh viên và Doanh nghiệp.' },
  { icon: GraduationCap, title: 'Đào tạo', text: 'Cùng các trường nghề xây dựng lộ trình học chuyên môn tại trường và rèn tay nghề tại nhà máy.' },
  { icon: Sprout, title: 'Phát triển', text: 'Giúp người học nâng cao tay nghề, mở rộng cơ hội nghề nghiệp và tiếp cận công việc sau tốt nghiệp.' },
]

const audiences = [
  { title: 'Sinh viên và gia đình', photos: photoList('a10', 'a13', 'a25'), text: 'Chương trình giúp gia đình hình dung con sẽ học nghề gì, thực hành ở đâu và được hỗ trợ những khoản nào trong từng giai đoạn. Sinh viên có cơ hội làm quen với công việc trước khi chọn hướng đi lâu dài.' },
  { title: 'Nhà trường', photos: photoList('a29', 'a7', 'c26'), text: 'V World Group kết nối các trường cao đẳng với đơn vị tiếp nhận thực hành để sinh viên có môi trường vận dụng kiến thức nghề đã học.' },
  { title: 'Doanh nghiệp', photos: photoList('a9', 'thuchanh1', 'a4'), text: 'Thông qua tiếp nhận sinh viên thực hành, doanh nghiệp có thời gian hướng dẫn tác phong, theo dõi sự tiến bộ về tay nghề và tiếp cận nhân sự phù hợp cho nhu cầu tuyển dụng.' },
]

export default function Company() {
  return <>
    <PageHero title="Giới thiệu V World Group" eyebrow="Về công ty" photo={photo('a6')}>
      Công ty Cổ phần V-World Group kết nối sinh viên với doanh nghiệp thông qua chương trình “Sinh viên và Doanh nghiệp”.
    </PageHero>

    {/* Giới thiệu */}
    <section className="section">
      <div className="wrap split-feature">
        <Reveal>
          <p className="eyebrow"><span />Chúng tôi là ai</p>
          <h2>Công ty Cổ phần <em>V-World Group</em></h2>
          <p className="lead">Đơn vị tiên phong trong lĩnh vực cung ứng nhân lực chất lượng cao và đào tạo gắn liền thực tiễn doanh nghiệp — Kiến tạo giải pháp nhân sự toàn diện, bền vững cho các tập đoàn sản xuất và người lao động.</p>
          <dl className="facts-list">
            <div><dt>Tên công ty</dt><dd>{company}</dd></div>
            <div><dt>Địa chỉ</dt><dd>{address}</dd></div>
            <div><dt>Chương trình</dt><dd>Sinh viên và Doanh nghiệp</dd></div>
          </dl>
        </Reveal>
        <Reveal delay={0.1}>
          {/* Khung thẳng, slide ảnh hoạt động thật (chủ dự án yêu cầu 09/12/2026: bỏ nghiêng, có slide). */}
          <div className="framed about-slides">
            <AutoSlides photos={photoList('a5', 'a21', 'hoc3', 'thuchanh3', 'a18')} className="image-box-media" label="Ảnh hoạt động của V World Group" sizes="(max-width: 960px) 90vw, 560px" controls />
          </div>
        </Reveal>
      </div>
    </section>

    {/* Sứ mệnh – Tầm nhìn */}
    <section className="section mv-section">
      <div className="wrap">
        <div className="mv-grid">
          <Reveal as="article" className="mv-card">
            <span className="mv-icon"><Target aria-hidden="true" size={28} /></span>
            <p className="eyebrow"><span />Sứ mệnh</p>
            <h2>Kết nối – Đào tạo – Phát triển</h2>
            <p>Chúng tôi đưa sinh viên đến gần hơn với môi trường doanh nghiệp, giúp người học nâng cao tay nghề và mở rộng cơ hội nghề nghiệp.</p>
          </Reveal>
          <Reveal as="article" className="mv-card" delay={0.1}>
            <span className="mv-icon"><Eye aria-hidden="true" size={28} /></span>
            <p className="eyebrow"><span />Tầm nhìn</p>
            <h2>Hệ sinh thái Nhà trường – Doanh nghiệp – Sinh viên</h2>
            <p>V World Group hướng tới trở thành cầu nối uy tín giữa đào tạo và việc làm, góp phần phát triển nguồn nhân lực kỹ thuật chất lượng cao.</p>
          </Reveal>
        </div>
        <ul className="pillars">
          {pillars.map(({ icon: Icon, title, text }, i) => <Reveal as="li" key={title} delay={i * 0.08}>
            <Icon aria-hidden="true" size={24} />
            <div><h3>{title}</h3><p>{text}</p></div>
          </Reveal>)}
        </ul>
      </div>
    </section>

    {/* Đối tượng */}
    <section className="section section-tint">
      <div className="wrap">
        <SectionHead eyebrow="Vai trò kết nối" title="V World Group kết nối những ai?" center />
        <div className="audience-grid">
          {audiences.map(({ title, text, photos }, i) => <Reveal as="article" className="image-box" key={title} delay={i * 0.08}>
            <AutoSlides photos={photos} className="image-box-media" label={`Ảnh: ${title}`} sizes="(max-width: 740px) 90vw, 380px" />
            <div className="image-box-body">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </Reveal>)}
        </div>
        <Reveal className="center more-link">
          <Link className="link-arrow" href="/lien-he?muc-dich=hop-tac"><Handshake aria-hidden="true" size={18} />Trao đổi về hợp tác<ArrowRight aria-hidden="true" size={18} /></Link>
        </Reveal>
      </div>
    </section>

    <CtaBand photo={photo('a28')} title="Tìm hiểu thêm về chương trình Sinh viên và Doanh nghiệp">
      Nhà trường và doanh nghiệp quan tâm hợp tác có thể trao đổi về ngành đào tạo, địa điểm thực hành và nhu cầu tiếp nhận sinh viên.
    </CtaBand>
  </>
}
