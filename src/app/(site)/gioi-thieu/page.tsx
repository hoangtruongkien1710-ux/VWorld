import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Eye, Factory, GraduationCap, Handshake, Network, School, Sprout, Target, Users } from 'lucide-react'
import { CtaBand, FramedPhoto, PageHero, SectionHead } from '../../../components/blocks'
import { Reveal } from '../../../components/Reveal'
import { photo } from '../../../components/photos'
import { address, company } from '../../../components/site'

export const metadata: Metadata = { title: 'Giới thiệu', description: 'Sứ mệnh, tầm nhìn và vai trò kết nối Nhà trường – Doanh nghiệp – Sinh viên của Công ty Cổ phần V-World Group.' }

const pillars = [
  { icon: Network, title: 'Kết nối', text: 'Đưa sinh viên cao đẳng đến gần hơn với doanh nghiệp sản xuất qua chương trình Sinh viên và Doanh nghiệp.' },
  { icon: GraduationCap, title: 'Đào tạo', text: 'Cùng các trường nghề xây dựng lộ trình học chuyên môn tại trường và rèn tay nghề tại nhà máy.' },
  { icon: Sprout, title: 'Phát triển', text: 'Giúp người học nâng cao tay nghề, mở rộng cơ hội nghề nghiệp và tiếp cận công việc sau tốt nghiệp.' },
]

const audiences = [
  { icon: Users, title: 'Sinh viên và gia đình', photo: photo('a10'), text: 'Chương trình giúp gia đình hình dung con sẽ học nghề gì, thực hành ở đâu và được hỗ trợ những khoản nào trong từng giai đoạn. Sinh viên có cơ hội làm quen với công việc trước khi chọn hướng đi lâu dài.' },
  { icon: School, title: 'Nhà trường', photo: photo('a29'), text: 'V World Group kết nối các trường cao đẳng với đơn vị tiếp nhận thực hành để sinh viên có môi trường vận dụng kiến thức nghề đã học.' },
  { icon: Factory, title: 'Doanh nghiệp', photo: photo('a9'), text: 'Thông qua tiếp nhận sinh viên thực hành, doanh nghiệp có thời gian hướng dẫn tác phong, theo dõi sự tiến bộ về tay nghề và tiếp cận nhân sự phù hợp cho nhu cầu tuyển dụng.' },
]

export default function Company() {
  return <>
    <PageHero title="Giới thiệu V World Group" eyebrow="Về công ty" photo={photo('a6')}>
      Công ty Cổ phần V-World Group kết nối sinh viên cao đẳng với doanh nghiệp sản xuất thông qua chương trình “Sinh viên và Doanh nghiệp”.
    </PageHero>

    {/* Giới thiệu */}
    <section className="section">
      <div className="wrap split-feature">
        <Reveal>
          <p className="eyebrow"><span />Chúng tôi là ai</p>
          <h2>Từ Bắc Ninh, cùng nhà trường và doanh nghiệp <em>xây dựng lộ trình nghề</em></h2>
          <p className="lead">V World Group cùng các trường nghề và doanh nghiệp tiếp nhận xây dựng lộ trình để người trẻ học chuyên môn tại trường, rèn tay nghề tại nhà máy và tiếp cận công việc sau khi tốt nghiệp.</p>
          <dl className="facts-list">
            <div><dt>Tên công ty</dt><dd>{company}</dd></div>
            <div><dt>Địa chỉ</dt><dd>{address}</dd></div>
            <div><dt>Chương trình</dt><dd>Sinh viên và Doanh nghiệp</dd></div>
          </dl>
        </Reveal>
        <Reveal delay={0.1}><FramedPhoto photo={photo('a5')} className="tilt" /></Reveal>
      </div>
    </section>

    {/* Sứ mệnh – Tầm nhìn */}
    <section className="section section-navy">
      <div className="wrap">
        <div className="mv-grid">
          <Reveal as="article" className="mv-card">
            <span className="mv-icon"><Target aria-hidden="true" size={28} /></span>
            <p className="eyebrow eyebrow-light"><span />Sứ mệnh</p>
            <h2>Kết nối – Đào tạo – Phát triển</h2>
            <p>Chúng tôi đưa sinh viên đến gần hơn với môi trường doanh nghiệp, giúp người học nâng cao tay nghề và mở rộng cơ hội nghề nghiệp.</p>
          </Reveal>
          <Reveal as="article" className="mv-card" delay={0.1}>
            <span className="mv-icon"><Eye aria-hidden="true" size={28} /></span>
            <p className="eyebrow eyebrow-light"><span />Tầm nhìn</p>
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
          {audiences.map(({ icon: Icon, title, text, photo: item }, i) => <Reveal as="article" className="audience-card" key={title} delay={i * 0.08}>
            <div className="audience-photo">
              <Image src={item.src} alt={item.caption} width={item.width} height={item.height} sizes="(max-width: 740px) 90vw, 380px" />
              <span className="audience-icon"><Icon aria-hidden="true" size={22} /></span>
            </div>
            <div className="audience-body">
              <h3>{title}</h3>
              <p>{text}</p>
              <p className="audience-caption">{item.caption}</p>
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
