import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight, BadgeCheck, Briefcase, BookOpen, CalendarDays, ChevronRight, Compass, Factory, HeartPulse, Mail,
  MapPin, Phone, Plane, School, ShieldCheck, UserCheck, Users,
} from 'lucide-react'
import { AutoSlides } from '../../../components/AutoSlides'
import { PhotoCarousel } from '../../../components/PhotoCarousel'
import { BreadcrumbLd } from '../../../components/BreadcrumbLd'
import { SectionHead } from '../../../components/blocks'
import { Reveal } from '../../../components/Reveal'
import { photo, photoList } from '../../../components/photos'
import { address, company, email, phone, phoneDisplay } from '../../../components/site'

export const metadata: Metadata = {
  title: 'Chương trình Sinh viên và Doanh nghiệp, học nghề vừa học vừa làm',
  description: 'Học cao đẳng nghề vừa học vừa làm, 18–30 tuổi: Điện công nghiệp, Cơ khí cắt gọt kim loại, Công nghệ lắp ráp và sửa chữa ô tô, Hàn / Điện lạnh. 30% lý thuyết tại trường, 70% thực hành tại doanh nghiệp, toàn khóa 03 năm.',
}

/* Nội dung lấy nguyên theo tài liệu chương trình công ty gửi (file Word 08/12/2026). Không thêm số liệu, cam kết. */

const audience = [
  { icon: Users, photo: photo('hoc3'), title: 'Đối tượng và trình độ', items: [
    'Học sinh đã tốt nghiệp: THCS, THPT, Sơ cấp hoặc Trung cấp nghề.',
    'Quân nhân, công an đã hoàn thành nghĩa vụ quân sự (bộ đội xuất ngũ, công an xuất ngũ).',
  ] },
  { icon: HeartPulse, photo: photo('thuchanh5'), title: 'Độ tuổi và thể lực', items: [
    'Nam, nữ trong độ tuổi từ 18 – 30 tuổi.',
    'Chiều cao, cân nặng cân đối, sức khỏe tốt.',
  ] },
  { icon: ShieldCheck, photo: photo('hoc8'), title: 'Phẩm chất', items: [
    'Hạnh kiểm khá trở lên.',
    'Không mắc các bệnh truyền nhiễm hoặc các bệnh thuộc diện không được tuyển dụng theo quy định của doanh nghiệp sản xuất.',
  ] },
]

const majors = [
  { photo: photo('s-dien-cong-nghiep'), name: 'Điện công nghiệp' },
  { photo: photo('s-cat-got-kim-loai'), name: 'Cơ khí cắt gọt kim loại' },
  { photo: photo('s-cong-nghe-o-to'), name: 'Công nghệ lắp ráp và sửa chữa ô tô' },
  { photo: photo('s-han-dien-lanh'), name: 'Hàn / Điện lạnh' },
]

const stages = [
  { label: 'Tại trường', title: 'Học lý thuyết và nền tảng chuyên môn', text: 'Tập trung các đợt theo niên học/quy chế của cơ sở giáo dục nghề nghiệp.' },
  { label: 'Tại nhà máy', title: 'Thực tập và thực hành sản xuất', text: 'Tích lũy mô-đun/tín chỉ thực hành tốt nghiệp và thực tập sản xuất theo chương trình hợp tác Nhà trường – Doanh nghiệp, tuân thủ đúng luật lao động và thời gian làm việc tiêu chuẩn.' },
  { label: '03 năm', title: 'Hoàn thành toàn khóa', text: 'Thời gian toàn khóa 03 năm theo mô hình 30% lý thuyết tại trường, 70% thực hành và trải nghiệm thực tế tại doanh nghiệp.' },
  { label: 'Sau tốt nghiệp', title: 'Định hướng việc làm', text: 'Được giới thiệu và sắp xếp việc làm ổn định với hợp đồng dài hạn tại các doanh nghiệp FDI nếu sinh viên đạt yêu cầu tuyển dụng.' },
]

const careers = [
  { icon: Briefcase, title: 'Việc làm tại doanh nghiệp FDI', text: 'Được giới thiệu và sắp xếp việc làm ổn định với hợp đồng dài hạn tại các doanh nghiệp FDI nếu sinh viên đạt yêu cầu tuyển dụng.' },
  { icon: Compass, title: 'Chủ động lựa chọn hướng đi', text: 'Sau khi hoàn thành cam kết công việc, sinh viên hoàn toàn chủ động lựa chọn tiếp tục gắn bó thăng tiến tại doanh nghiệp hoặc phát triển hướng đi mới phù hợp.' },
  { icon: Plane, title: 'Cơ hội tu nghiệp nước ngoài', text: 'Sinh viên có thành tích học tập tốt và năng lực ngoại ngữ đạt chuẩn sẽ được xem xét đề cử tham gia các chương trình tu nghiệp, làm việc tại Đức, Úc, Nhật Bản, Hàn Quốc, Đài Loan... theo nguyện vọng và năng lực thực tế.' },
]

const linkedSchools = ['Trường Cao đẳng nghề số 1 – Bộ Quốc phòng', 'Trường Cao đẳng nghề Việt Nam – Hàn Quốc']
const areas = [
  { name: 'KCN An Phát', place: 'Hải Dương' },
  { name: 'KCN Tràng Duệ', place: 'Hải Phòng' },
  { name: 'Khu vực Quế Võ', place: 'Bắc Ninh' },
  { name: 'Nam Sơn – Hạp Lĩnh', place: 'Bắc Ninh' },
  { name: 'Các khu công nghiệp', place: 'Vĩnh Phúc' },
]

// Slide ảnh lớn: tiêu đề/mô tả theo chú thích album (đúng sự thật).
const gallery = [
  { photo: photo('a22'), title: 'Lễ khai giảng tại Trường CĐ Công nghệ Hà Nội', text: 'Sinh viên chương trình Sinh viên và Doanh nghiệp trong ngày khai giảng.' },
  { photo: photo('thuchanh3'), title: 'Thực hành tại doanh nghiệp', text: 'Sinh viên được hướng dẫn tại dây chuyền sản xuất.' },
  { photo: photo('ht-viet-han'), title: 'Hợp tác với nhà trường', text: 'Làm việc với Trường Cao đẳng nghề Việt Nam – Hàn Quốc thành phố Hà Nội.' },
  { photo: photo('hoc7'), title: 'Học tại trường', text: 'Sinh viên học tập, làm việc nhóm trên lớp.' },
  { photo: photo('a11'), title: 'Chào mừng tân sinh viên ĐCN K26', text: 'Lễ khai giảng tại Trường Cao đẳng Viglacera.' },
  { photo: photo('ht-kinh-te-du-lich-ha-noi'), title: 'Giới thiệu chương trình tại trường', text: 'Trường Trung cấp Kinh tế và Du lịch Hà Nội.' },
]

export default function Program() {
  return <>
    <BreadcrumbLd name="Chương trình" path="/chuong-trinh" />
    {/* Đầu trang: chữ trái, slide ảnh phải */}
    <section className="prog-hero" aria-labelledby="page-title">
      <div className="wrap prog-hero-grid">
        <div className="prog-hero-text">
          <nav className="crumbs" aria-label="Đường dẫn">
            <Link href="/">Trang chủ</Link><ChevronRight aria-hidden="true" size={14} /><span aria-current="page">Chương trình</span>
          </nav>
          <p className="eyebrow"><span />Chương trình đào tạo</p>
          <h1 id="page-title" className="prog-title">
            <span className="prog-title-main">Chương trình Sinh viên và Doanh nghiệp</span>{' '}
            <span className="prog-title-accent">“Danh hiệu Kỹ sư thực hành”</span>
          </h1>
          <p className="page-hero-lead">Mô hình học nghề thực chiến (vừa học vừa làm): đào tạo hệ cao đẳng nghề gắn liền với doanh nghiệp.</p>
          <div className="actions">
            <Link className="btn btn-lg" href="/lien-he">Đăng ký tư vấn<ArrowRight aria-hidden="true" size={20} /></Link>
            <a className="btn btn-outline-blue btn-lg" href="#lo-trinh">Xem lộ trình</a>
          </div>
        </div>
        <div className="prog-hero-visual">
          <AutoSlides photos={photoList('a18', 'thuchanh4', 'hoc1')} className="prog-hero-photo" priority effect="slide" pauseOnHover={false} controls
            label="Ảnh chương trình Sinh viên và Doanh nghiệp" sizes="(max-width: 960px) 120vw, 760px" />
        </div>
      </div>
    </section>

    {/* Dải thông tin nhanh */}
    <section className="prog-facts" aria-label="Thông tin chính">
      <div className="wrap">
        <ul className="prog-facts-list">
          <li><strong>18 – 30</strong><span>tuổi, nam và nữ</span></li>
          <li><strong>03 năm</strong><span>thời gian toàn khóa</span></li>
          <li><strong>4 ngành</strong><span>nghề đào tạo chính</span></li>
          <li className="prog-facts-ratio">
            <Reveal className="ratio" as="div">
              <div className="ratio-bar" aria-hidden="true">
                <span className="ratio-school">30%</span>
                <span className="ratio-factory">70%</span>
              </div>
              <span className="ratio-legend">Lý thuyết tại trường – thực hành tại doanh nghiệp</span>
            </Reveal>
          </li>
        </ul>
      </div>
    </section>

    {/* Giới thiệu chương trình */}
    <section className="section">
      <div className="wrap prog-intro">
        <Reveal className="prog-intro-text">
          <p className="eyebrow"><span />Giới thiệu chương trình</p>
          <h2>Học nghề thực chiến, <em>vừa học vừa làm</em></h2>
          <p>Công ty Cổ phần V-World Group xin trân trọng thông báo đến học sinh, phụ huynh và các đơn vị “Chương trình Sinh viên và Doanh nghiệp”. Đây là chương trình hỗ trợ giáo dục nghề nghiệp đặc biệt dựa trên chủ trương, chính sách của Đảng, Nhà nước và các cơ quan quản lý nhà nước về giáo dục nghề nghiệp.</p>
          <p>Thông qua mô hình đào tạo hệ cao đẳng nghề gắn liền với doanh nghiệp, chương trình trang bị nền tảng kỹ năng thực tiễn vững chắc, phát triển toàn diện năng lực, tư duy và định hướng việc làm ổn định cho thế hệ trẻ.</p>
          <p>Đây là mô hình học nghề thực chiến (vừa học vừa làm) được áp dụng sáng tạo tại Việt Nam nhằm đáp ứng nhu cầu việc làm chất lượng cao cho học sinh, sinh viên trên toàn quốc, đồng thời cung ứng nguồn nhân lực tay nghề cao cho các tập đoàn, doanh nghiệp trong và ngoài nước.</p>
        </Reveal>
        <Reveal className="prog-intro-media" delay={0.1}>
          <AutoSlides photos={photoList('a12', 'a24', 'a20')} className="prog-intro-main" interval={3500}
            label="Ảnh lễ khai giảng của sinh viên chương trình" sizes="(max-width: 960px) 110vw, 640px" />
          <AutoSlides photos={photoList('ht-cong-nghe-cao-ha-noi', 'ht-gtvt-tw2', 'ht-viet-han-2')} className="prog-intro-side" interval={4000}
            label="Ảnh hợp tác với các trường" sizes="(max-width: 960px) 50vw, 260px" />
        </Reveal>
      </div>
    </section>

    {/* Đối tượng tham gia */}
    <section className="section section-tint">
      <div className="wrap">
        <SectionHead eyebrow="Đối tượng tham gia" title="Ai có thể tham gia chương trình?" center />
        <div className="audience-grid">
          {audience.map(({ icon: Icon, photo: item, title, items }, i) => <Reveal as="article" className="image-box prog-audience" key={title} delay={i * 0.08}>
            <div className="prog-audience-media">
              <Image src={item.src} alt={item.caption} fill quality={85} sizes="(max-width: 1080px) 90vw, 380px" />
              <span className="prog-audience-icon"><Icon aria-hidden="true" size={22} /></span>
            </div>
            <div className="image-box-body">
              <p className="prog-audience-num">0{i + 1}</p>
              <h3>{title}</h3>
              <ul className="tick-list">{items.map(text => <li key={text}><BadgeCheck aria-hidden="true" size={18} /><span>{text}</span></li>)}</ul>
            </div>
          </Reveal>)}
        </div>
      </div>
    </section>

    {/* Ngành */}
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow="Danh mục ngành nghề" title="Bốn ngành nghề đào tạo chính" center />
        <div className="major-grid">
          {majors.map(({ photo: item, name }, i) => <Reveal as="article" className="major-card prog-major" key={name} delay={i * 0.07}>
            <div className="major-photo">
              <Image src={item.src} alt={item.caption} fill quality={85} sizes="(max-width: 740px) 90vw, (max-width: 1080px) 45vw, 290px" />
            </div>
            <div className="major-body">
              <p className="major-tag">Ngành 0{i + 1}</p>
              <h3>{name}</h3>
            </div>
          </Reveal>)}
        </div>
      </div>
    </section>

    {/* Mô hình đào tạo */}
    <section className="section section-tint">
      <div className="wrap">
        <SectionHead eyebrow="Mô hình đào tạo" title={<span className="title-lines"><span>Học tại trường,</span> <span>rèn nghề tại doanh nghiệp</span></span>} center>
          Kết hợp linh hoạt: 30% lý thuyết tại trường, 70% thực hành và trải nghiệm thực tế tại doanh nghiệp.
        </SectionHead>
        <Reveal className="ratio ratio-wide">
          <div className="ratio-bar" aria-hidden="true">
            <span className="ratio-school">30% lý thuyết</span>
            <span className="ratio-factory">70% thực hành</span>
          </div>
        </Reveal>
        <div className="dual">
          <Reveal as="article" className="dual-card">
            <AutoSlides photos={photoList('hoc2', 'hoc6', 'hoc9', 'hoc4')} className="dual-slides" controls label="Ảnh sinh viên học tại trường" sizes="(max-width: 960px) 120vw, 720px" />
            <div className="dual-body">
              <span className="dual-icon"><BookOpen aria-hidden="true" size={24} /></span>
              <p className="dual-share">30%</p>
              <h3>Học tập tại trường</h3>
              <ul className="tick-list">
                <li><BadgeCheck aria-hidden="true" size={18} /><span>Học lý thuyết và nền tảng chuyên môn.</span></li>
                <li><CalendarDays aria-hidden="true" size={18} /><span>Tập trung các đợt theo niên học/quy chế của cơ sở giáo dục nghề nghiệp.</span></li>
              </ul>
            </div>
          </Reveal>
          <div className="dual-plus" aria-hidden="true">+</div>
          <Reveal as="article" className="dual-card" delay={0.1}>
            <AutoSlides photos={photoList('thuchanh2', 'thuchanh10', 'thuchanh1', 'thuchanh9')} className="dual-slides" controls label="Ảnh sinh viên thực hành tại doanh nghiệp" sizes="(max-width: 960px) 120vw, 720px" />
            <div className="dual-body">
              <span className="dual-icon gold"><Factory aria-hidden="true" size={24} /></span>
              <p className="dual-share gold">70%</p>
              <h3>Thực tập tại nhà máy</h3>
              <ul className="tick-list">
                <li><BadgeCheck aria-hidden="true" size={18} /><span>Tích lũy mô-đun/tín chỉ thực hành tốt nghiệp và thực tập sản xuất theo chương trình hợp tác Nhà trường – Doanh nghiệp.</span></li>
                <li><UserCheck aria-hidden="true" size={18} /><span>Tuân thủ đúng luật lao động và thời gian làm việc tiêu chuẩn.</span></li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>

    {/* Lộ trình */}
    <section className="section" id="lo-trinh">
      <div className="wrap roadmap">
        <div>
          <SectionHead eyebrow="Lộ trình toàn khóa" title="03 năm từ lớp học đến nhà máy" />
          <ol className="timeline">
            {stages.map((item, i) => <Reveal as="li" key={item.label} delay={i * 0.08}>
              <p className="timeline-year">{item.label}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>)}
          </ol>
        </div>
        <Reveal className="roadmap-stack" delay={0.15}>
          {photoList('a25', 'a26', 'a23', 'a28', 'a27').map((item, i) => <figure key={item.id} className={`stack-photo stack-${i + 1}`}>
            <Image src={item.src} alt={item.caption} width={item.width} height={item.height} quality={85} sizes="(max-width: 900px) 70vw, 400px" />
          </figure>)}
        </Reveal>
      </div>
    </section>

    {/* Cơ hội sau tốt nghiệp */}
    <section className="section section-navy">
      <div className="wrap prog-career">
        <div>
          <Reveal className="section-head">
            <p className="eyebrow eyebrow-light"><span />Sau tốt nghiệp</p>
            <h2>Cơ hội sau tốt nghiệp và phát triển sự nghiệp</h2>
          </Reveal>
          <ul className="career-list">
            {careers.map(({ icon: Icon, title, text }, i) => <Reveal as="li" key={title} delay={i * 0.08}>
              <span className="career-icon"><Icon aria-hidden="true" size={24} /></span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </Reveal>)}
          </ul>
        </div>
        <Reveal className="prog-career-media" delay={0.12}>
          <AutoSlides photos={photoList('thuchanh6', 'thuchanh8', 'thuchanh7')} className="prog-career-photo" interval={3500} controls
            label="Ảnh sinh viên chương trình" sizes="(max-width: 960px) 120vw, 640px" />
        </Reveal>
      </div>
    </section>

    {/* Thư viện slide lớn */}
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow="Hình ảnh chương trình" title="Từ lễ khai giảng đến xưởng sản xuất" center />
        <Reveal><PhotoCarousel slides={gallery} label="Ảnh chương trình Sinh viên và Doanh nghiệp" /></Reveal>
      </div>
    </section>

    {/* Trường và địa bàn */}
    <section className="section section-tint">
      <div className="wrap network network-light">
        <Reveal>
          <p className="eyebrow"><span />Mạng lưới trường</p>
          <h2>Trường liên kết theo đề án</h2>
          <ul className="school-list">
            {linkedSchools.map(name => <li key={name}><School aria-hidden="true" size={22} /><span>{name}</span><BadgeCheck aria-hidden="true" size={20} className="check" /></li>)}
          </ul>
          <p className="network-note">Các trường trong thư viện ảnh là nơi V World Group đã cùng tổ chức hoạt động với sinh viên. <Link href="/hoat-dong">Xem hoạt động</Link></p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow"><span />Địa bàn thực hành</p>
          <h2>Thực hành và kết nối việc làm</h2>
          <ul className="area-grid">
            {areas.map(area => <li key={area.name + area.place}><MapPin aria-hidden="true" size={20} /><strong>{area.name}</strong><span>{area.place}</span></li>)}
          </ul>
          <p className="network-note">Vị trí thực hành cụ thể cần đối chiếu với thông tin của từng đợt tiếp nhận.</p>
        </Reveal>
      </div>
    </section>

    {/* Liên hệ tư vấn và đăng ký */}
    <section className="cta prog-contact" aria-labelledby="prog-contact-title">
      <div className="cta-media" aria-hidden="true"><Image src={photo('a17').src} alt="" fill quality={80} sizes="100vw" /></div>
      <Reveal className="wrap cta-inner">
        <div>
          <p className="eyebrow eyebrow-light"><span />Liên hệ tư vấn và đăng ký</p>
          <h2 id="prog-contact-title">Văn phòng {company}</h2>
          <ul className="prog-contact-list">
            <li><BadgeCheck aria-hidden="true" size={20} /><span>Chương trình Sinh viên và Doanh nghiệp</span></li>
            <li><MapPin aria-hidden="true" size={20} /><span>Trụ sở: {address}</span></li>
            <li><Phone aria-hidden="true" size={20} /><a href={`tel:${phone}`}>{phoneDisplay}</a></li>
            <li><Mail aria-hidden="true" size={20} /><a href={`mailto:${email}`}>{email}</a></li>
          </ul>
        </div>
        <div className="cta-actions">
          <a className="btn btn-gold btn-lg" href={`tel:${phone}`}><Phone aria-hidden="true" size={20} />Gọi {phoneDisplay}</a>
          <a className="btn btn-ghost btn-lg" href={`mailto:${email}`}><Mail aria-hidden="true" size={20} />Gửi email tư vấn</a>
          <Link className="link-arrow link-light" href="/lien-he">Đăng ký tư vấn trực tuyến<ArrowRight aria-hidden="true" size={18} /></Link>
        </div>
      </Reveal>
    </section>
  </>
}
