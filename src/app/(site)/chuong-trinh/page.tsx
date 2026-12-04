import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BadgeCheck, BookOpen, Car, Cog, Factory, HardHat, MapPin, School, Wrench, Zap } from 'lucide-react'
import { CtaBand, FramedPhoto, PageHero, SectionHead } from '../../../components/blocks'
import { Reveal } from '../../../components/Reveal'
import { photo } from '../../../components/photos'

export const metadata: Metadata = { title: 'Sinh viên và Doanh nghiệp', description: 'Mô hình đào tạo kép, ngành học, lộ trình ba năm, trường liên kết và địa bàn thực hành của chương trình Sinh viên và Doanh nghiệp.' }

const majors = [
  { icon: Zap, name: 'Điện công nghiệp', tag: 'Lĩnh vực trọng điểm' },
  { icon: Car, name: 'Công nghệ ô tô', tag: 'Lĩnh vực trọng điểm' },
  { icon: Wrench, name: 'Kỹ thuật cơ khí', tag: 'Lĩnh vực trọng điểm' },
  { icon: Cog, name: 'Cắt gọt kim loại', tag: 'Trong danh mục đào tạo' },
]

const years = [
  { year: 'Năm thứ nhất', title: 'Làm quen với nghề', text: 'Sinh viên bắt đầu làm quen với môi trường doanh nghiệp, rèn kỹ năng cơ bản và tác phong làm việc.' },
  { year: 'Năm thứ hai', title: 'Thực hành chuyên sâu', text: 'Sinh viên vận dụng kiến thức chuyên ngành vào công việc thực tế và nâng dần mức độ thành thạo.' },
  { year: 'Năm thứ ba', title: 'Hoàn thiện tay nghề', text: 'Sinh viên đảm nhận công việc thực tế tại doanh nghiệp, củng cố kỹ năng và chuẩn bị chuyển sang làm việc chính thức sau tốt nghiệp.' },
  { year: 'Sau tốt nghiệp', title: 'Tiếp tục tại doanh nghiệp', text: 'Theo đề án, sinh viên tham gia cam kết làm việc cho doanh nghiệp ít nhất một năm. Đây là giai đoạn tiếp tục tích lũy kinh nghiệm và phát triển chuyên môn tại nơi làm việc.' },
]

const linkedSchools = ['Trường Cao đẳng nghề số 1 – Bộ Quốc phòng', 'Trường Cao đẳng nghề Việt Nam – Hàn Quốc tại Đông Anh, Hà Nội']
const areas = [
  { name: 'KCN An Phát', place: 'Hải Dương' },
  { name: 'KCN Tràng Duệ', place: 'Hải Phòng' },
  { name: 'Khu vực Quế Võ', place: 'Bắc Ninh' },
  { name: 'Nam Sơn – Hạp Lĩnh', place: 'Bắc Ninh' },
  { name: 'Các khu công nghiệp', place: 'Vĩnh Phúc' },
]

export default function Program() {
  return <>
    <PageHero title="Sinh viên và Doanh nghiệp" eyebrow="Chương trình đào tạo" photo={photo('a17')}>
      Dành cho người trẻ từ 18 đến 27 tuổi muốn theo học hệ cao đẳng và rèn nghề trong môi trường sản xuất.
    </PageHero>

    {/* Dải số liệu từ đề án */}
    <section className="stat-strip" aria-label="Thông tin chính">
      <ul className="wrap">
        <li><strong>18–27</strong><span>độ tuổi tham gia</span></li>
        <li><strong>Hệ cao đẳng</strong><span>đào tạo kép hai địa điểm</span></li>
        <li><strong>3 năm</strong><span>lộ trình học và thực hành</span></li>
        <li><strong>4 ngành</strong><span>kỹ thuật trong danh mục</span></li>
      </ul>
    </section>

    {/* Mô hình đào tạo kép */}
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow="Mô hình đào tạo kép" title="Học tại trường, rèn nghề tại doanh nghiệp" center>
          Mô hình đào tạo kép kết hợp hai địa điểm học tập để người học vừa có nền tảng chuyên môn vừa quen với công việc thực tế.
        </SectionHead>
        <div className="dual">
          <Reveal as="article" className="dual-card">
            <FramedPhoto photo={photo('a19')} sizes="(max-width: 900px) 90vw, 560px" />
            <div className="dual-body">
              <span className="dual-icon"><BookOpen aria-hidden="true" size={24} /></span>
              <h3>Tại trường</h3>
              <p>Sinh viên học lý thuyết và nền tảng chuyên môn, ở ký túc xá của trường trong thời gian học.</p>
            </div>
          </Reveal>
          <div className="dual-plus" aria-hidden="true">+</div>
          <Reveal as="article" className="dual-card" delay={0.1}>
            <div className="dual-visual">
              <Factory aria-hidden="true" size={56} strokeWidth={1.25} />
              <HardHat aria-hidden="true" size={36} strokeWidth={1.25} />
            </div>
            <div className="dual-body">
              <span className="dual-icon gold"><Factory aria-hidden="true" size={24} /></span>
              <h3>Tại doanh nghiệp</h3>
              <p>Sinh viên làm quen với quy trình sản xuất, tác phong làm việc và công việc của ngành đã chọn.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>

    {/* Ngành */}
    <section className="section section-tint">
      <div className="wrap">
        <SectionHead eyebrow="Ngành nghề đào tạo" title="Bốn ngành kỹ thuật">
          Điện công nghiệp, Công nghệ ô tô và Kỹ thuật cơ khí là ba lĩnh vực trọng điểm. Danh mục đào tạo của chương trình còn có nghề Cắt gọt kim loại.
        </SectionHead>
        <div className="major-grid">
          {majors.map(({ icon: Icon, name, tag }, i) => <Reveal as="article" className="major-card" key={name} delay={i * 0.07}>
            <span className="major-icon"><Icon aria-hidden="true" size={30} /></span>
            <p className="major-tag">{tag}</p>
            <h3>{name}</h3>
          </Reveal>)}
        </div>
      </div>
    </section>

    {/* Lộ trình */}
    <section className="section">
      <div className="wrap roadmap">
        <div>
          <SectionHead eyebrow="Lộ trình ba năm" title="Tay nghề tăng dần qua từng năm" />
          <ol className="timeline">
            {years.map((item, i) => <Reveal as="li" key={item.year} delay={i * 0.08}>
              <p className="timeline-year">{item.year}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>)}
          </ol>
        </div>
        <Reveal className="roadmap-photo" delay={0.15}><FramedPhoto photo={photo('a24')} sizes="(max-width: 900px) 90vw, 520px" /></Reveal>
      </div>
    </section>

    {/* Trường và địa bàn */}
    <section className="section section-navy">
      <div className="wrap network">
        <Reveal>
          <p className="eyebrow eyebrow-light"><span />Mạng lưới trường</p>
          <h2>Trường liên kết theo đề án</h2>
          <ul className="school-list">
            {linkedSchools.map(name => <li key={name}><School aria-hidden="true" size={22} /><span>{name}</span><BadgeCheck aria-hidden="true" size={20} className="check" /></li>)}
          </ul>
          <p className="network-note">Các trường xuất hiện trong thư viện ảnh là nơi V World Group đã cùng tổ chức hoạt động với sinh viên. <Link href="/hoat-dong">Xem hoạt động</Link></p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow eyebrow-light"><span />Địa bàn thực hành</p>
          <h2>Thực hành và kết nối việc làm</h2>
          <ul className="area-grid">
            {areas.map(area => <li key={area.name + area.place}><MapPin aria-hidden="true" size={20} /><strong>{area.name}</strong><span>{area.place}</span></li>)}
          </ul>
          <p className="network-note">Vị trí thực hành cụ thể cần đối chiếu với thông tin của từng đợt tiếp nhận.</p>
        </Reveal>
      </div>
    </section>

    <section className="section">
      <div className="wrap next-step">
        <Reveal>
          <h2>Chuẩn bị hồ sơ và tìm hiểu chính sách hỗ trợ</h2>
          <p className="lead">Danh mục giấy tờ, hỗ trợ học phí, ăn ở, đi lại và chế độ khi thực hành theo đề án.</p>
        </Reveal>
        <Reveal delay={0.1}><Link className="btn btn-lg" href="/huong-dan">Xem hồ sơ và hỗ trợ<ArrowRight aria-hidden="true" size={20} /></Link></Reveal>
      </div>
    </section>

    <CtaBand photo={photo('a27')} title="Bắt đầu từ ngành muốn học và địa bàn có thể thực hành">
      Đây là cơ sở để trao đổi với V World Group về trường tiếp nhận, lịch học, điều kiện hỗ trợ và cam kết sau tốt nghiệp.
    </CtaBand>
  </>
}
