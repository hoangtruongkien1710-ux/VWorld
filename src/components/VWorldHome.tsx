import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight, BadgeCheck, Building2, Bus, Car, ClipboardList, Cog, Factory, GraduationCap,
  Flame, HandCoins, Handshake, MapPin, MessagesSquare, Phone, School, Wallet, Zap,
} from 'lucide-react'
import { AutoSlides } from './AutoSlides'
import { PhotoCarousel } from './PhotoCarousel'
import { Reveal } from './Reveal'
import { photo, photoList } from './photos'
import { email, phone, phoneDisplay } from './site'

const heroSlides = photoList('a21', 'thuchanh2', 'a16')
// Thẻ nổi và dải thông số chỉ dùng thông tin trong tài liệu chương trình của công ty.
// KHÔNG dùng số liệu mẫu trong ảnh bố cục khách gửi (100%, 150+, 10.000+…) vì chưa được xác nhận.
const heroBadges = [
  { icon: GraduationCap, title: 'Cao đẳng nghề', text: 'Hệ đào tạo' },
  { icon: Factory, title: 'Vừa học vừa làm', text: 'Mô hình học nghề thực chiến' },
  { icon: Handshake, title: 'Nhà trường – Doanh nghiệp', text: 'Chương trình hợp tác' },
]
const heroStats = [
  { value: '18 – 30', label: 'Độ tuổi tham gia' },
  { value: '03 năm', label: 'Thời gian toàn khóa' },
  { value: '4 ngành', label: 'Nghề đào tạo chính' },
  { value: '30% – 70%', label: 'Lý thuyết – thực hành' },
]
const aboutMain = photo('a4')
const aboutSide = photo('a9')
const timelinePhoto = photo('a19')
const ctaPhoto = photo('a14')
const schoolsBg = photo('a15')
// Slide ảnh lớn: tiêu đề/mô tả chỉ lấy từ thông tin đã biết trong chú thích album.
const gallery = [
  { photo: photo('c5'), title: 'Tư vấn hướng nghiệp tại trường THPT', text: 'Giới thiệu chương trình Sinh viên và Doanh nghiệp tới học sinh khối THPT.' },
  { photo: photo('a12'), title: 'Chào mừng tân sinh viên ĐCN K26', text: 'Cùng tân sinh viên cao đẳng tại Trường Cao đẳng Viglacera.' },
  { photo: photo('a20'), title: 'Lễ khai giảng tại Trường CĐ Công nghệ Hà Nội', text: 'Sinh viên chương trình Sinh viên và Doanh nghiệp trong ngày khai giảng.' },
  { photo: photo('thuchanh3'), title: 'Thực hành tại doanh nghiệp', text: 'Sinh viên được hướng dẫn tại dây chuyền sản xuất.' },
  { photo: photo('c7'), title: 'Tư vấn hướng nghiệp tại trường THPT', text: 'Giúp học sinh tìm hiểu ngành nghề kỹ thuật và con đường học nghề.' },
  { photo: photo('ht-viet-han'), title: 'Hợp tác với nhà trường', text: 'Làm việc với Trường Cao đẳng nghề Việt Nam – Hàn Quốc thành phố Hà Nội.' },
]

const activities = [
  { title: 'Tư vấn hướng nghiệp tại trường THPT', photos: photoList('c1', 'c3', 'c6'),
    text: 'Giới thiệu chương trình Sinh viên và Doanh nghiệp tới học sinh khối THPT, như Chương trình tư vấn, hướng nghiệp năm 2026 tại Trường THPT Giáp Hải, Bắc Ninh.' },
  { title: 'Hợp tác với nhà trường', photos: photoList('c26', 'a29', 'a7'),
    text: 'Làm việc với các trường cao đẳng, trung cấp, trong đó có Trường Cao đẳng GTVT Trung ương II, Trường Cao đẳng Công nghệ cao Hà Nội, về đào tạo và tiếp nhận sinh viên thực hành.' },
  { title: 'Lễ khai giảng cùng sinh viên', photos: photoList('a18', 'a11', 'a22'),
    text: 'Có mặt tại lễ khai giảng của sinh viên chương trình: tân sinh viên K14 Trường CĐ Bách khoa Việt Nam, tân sinh viên ĐCN K26 Trường CĐ Viglacera và sinh viên Trường CĐ Công nghệ Hà Nội.' },
  { title: 'Thực hành tại doanh nghiệp', photos: photoList('thuchanh1', 'thuchanh4', 'thuchanh10'),
    text: 'Sinh viên làm quen với nhà xưởng, dây chuyền sản xuất và tác phong làm việc tại doanh nghiệp tiếp nhận.' },
]

const linkedSchools = [
  'Trường Cao đẳng nghề số 1 – Bộ Quốc phòng',
  'Trường Cao đẳng nghề Việt Nam – Hàn Quốc (Đông Anh, Hà Nội)',
]
const activitySchools = [
  'Trường Cao đẳng Bách khoa Việt Nam',
  'Trường Cao đẳng Công nghệ Hà Nội',
  'Trường Cao đẳng Viglacera',
  'Trường Cao đẳng GTVT Trung ương II',
  'Trường Cao đẳng Công nghệ cao Hà Nội',
  'Trường Trung cấp Kinh tế và Du lịch Hà Nội',
  'Trường THPT Giáp Hải, Bắc Ninh',
]

const reasons = [
  { icon: School, title: 'Vừa học vừa làm', text: 'Hệ cao đẳng nghề: 30% lý thuyết tại trường, 70% thực hành và trải nghiệm thực tế tại doanh nghiệp.' },
  { icon: HandCoins, title: 'Hỗ trợ học phí theo đề án', text: 'Đề án nêu tỷ lệ 70% từ chính sách hỗ trợ của Nhà nước và 30% do doanh nghiệp tham gia chi trả.' },
  { icon: Bus, title: 'Ăn ở, đi lại được bố trí', text: 'Ở ký túc xá khi học tại trường. Khi thực hành có suất ăn ca, xe đưa đón hoặc hỗ trợ chỗ ở tùy đơn vị.' },
  { icon: Wallet, title: 'Tiền thực hành vào tài khoản', text: 'Doanh nghiệp chi trả tiền thực hành trực tiếp vào tài khoản sinh viên theo vị trí và thời gian thực tế.' },
]

const majors = [
  { icon: Zap, name: 'Điện công nghiệp' },
  { icon: Cog, name: 'Cơ khí cắt gọt kim loại' },
  { icon: Car, name: 'Công nghệ lắp ráp và sửa chữa ô tô' },
  { icon: Flame, name: 'Hàn / Điện lạnh' },
]

const steps = [
  { icon: MessagesSquare, title: 'Tư vấn', text: 'Chọn ngành muốn học và địa bàn có thể thực hành.' },
  { icon: ClipboardList, title: 'Chuẩn bị hồ sơ', text: 'Hoàn thiện giấy tờ theo danh mục của chương trình.' },
  { icon: GraduationCap, title: 'Nhập học', text: 'Làm thủ tục như sinh viên hệ cao đẳng thông thường.' },
  { icon: Factory, title: 'Thực hành tại doanh nghiệp', text: 'Rèn tay nghề, tác phong trong môi trường sản xuất.' },
  { icon: BadgeCheck, title: 'Tốt nghiệp và làm việc', text: 'Tiếp tục tích lũy kinh nghiệm tại doanh nghiệp.' },
]

const years = [
  { year: 'Tại trường', title: '30% lý thuyết', text: 'Học nền tảng chuyên môn, tập trung các đợt theo niên học/quy chế của cơ sở giáo dục nghề nghiệp.' },
  { year: 'Tại nhà máy', title: '70% thực hành', text: 'Tích lũy mô-đun/tín chỉ thực hành tốt nghiệp và thực tập sản xuất theo chương trình hợp tác Nhà trường – Doanh nghiệp.' },
  { year: '03 năm', title: 'Hoàn thành toàn khóa', text: 'Thời gian toàn khóa 03 năm, tuân thủ đúng luật lao động và thời gian làm việc tiêu chuẩn khi thực tập.' },
  { year: 'Sau tốt nghiệp', title: 'Định hướng việc làm', text: 'Được giới thiệu và sắp xếp việc làm ổn định với hợp đồng dài hạn tại các doanh nghiệp FDI nếu sinh viên đạt yêu cầu tuyển dụng.' },
]

const areas = ['KCN An Phát, Hải Dương', 'KCN Tràng Duệ, Hải Phòng', 'Khu vực Quế Võ, Bắc Ninh', 'Nam Sơn – Hạp Lĩnh, Bắc Ninh', 'Các KCN tại Vĩnh Phúc']

export default function VWorldHome() {
  return <>
    {/* HERO */}
    <section className="home-hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="home-hero-content">
          <p className="hero-kicker"><GraduationCap aria-hidden="true" size={18} />Chương trình Sinh viên và Doanh nghiệp</p>
          <h1 id="hero-title" className="hero-title"><span>Công ty Cổ phần</span> <span className="hero-title-brand">V-World Group</span></h1>
          <p className="hero-highlight">Kết nối sinh viên cao đẳng với doanh nghiệp sản xuất</p>
          <p className="hero-lead">Học chuyên môn tại trường, rèn tay nghề tại nhà máy và tiếp cận công việc sau khi tốt nghiệp.</p>
          <div className="actions">
            <Link className="btn btn-lg" href="/chuong-trinh">Khám phá chương trình<ArrowRight aria-hidden="true" size={20} /></Link>
            <Link className="btn btn-outline-blue btn-lg" href="/lien-he">Nhận tư vấn</Link>
          </div>
        </div>
        <div className="hero-visual">
          <AutoSlides photos={heroSlides} className="hero-photo" sizes="(max-width: 960px) 90vw, 560px" priority label="Ảnh hoạt động của V World Group" effect="slide" pauseOnHover={false} />
          {heroBadges.map(({ icon: Icon, title, text }, i) => <p key={title} className={`hero-badge hero-badge-${i + 1}`}>
            <span className="hero-badge-icon"><Icon aria-hidden="true" size={18} /></span>
            <span><strong>{title}</strong><small>{text}</small></span>
          </p>)}
        </div>
      </div>
      <div className="wrap">
        <ul className="hero-stats" aria-label="Thông tin chương trình">
          {heroStats.map(({ value, label }) => <li key={label}><strong>{value}</strong><span>{label}</span></li>)}
        </ul>
      </div>
    </section>

    {/* GIỚI THIỆU */}
    <section className="section">
      <div className="wrap about">
        <Reveal className="about-media">
          <figure className="about-main">
            <Image src={aboutMain.src} alt={aboutMain.caption} width={aboutMain.width} height={aboutMain.height} sizes="(max-width: 900px) 90vw, 560px" />
          </figure>
          <figure className="about-side">
            <Image src={aboutSide.src} alt={aboutSide.caption} width={aboutSide.width} height={aboutSide.height} sizes="(max-width: 900px) 50vw, 280px" />
          </figure>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow"><span />Về chúng tôi</p>
          <h2 className="company-name">V-World Group</h2>
          <p className="company-tagline">Cầu nối giữa <em>đào tạo</em> và <em>việc làm</em></p>
          <p className="lead">Từ Bắc Ninh, V World Group cùng các trường nghề và doanh nghiệp tiếp nhận xây dựng lộ trình để người trẻ học chuyên môn tại trường, rèn tay nghề tại nhà máy và tiếp cận công việc sau khi tốt nghiệp.</p>
          <div className="mission">
            <p><strong>Sứ mệnh</strong>Kết nối – Đào tạo – Phát triển. Đưa sinh viên đến gần hơn với môi trường doanh nghiệp.</p>
            <p><strong>Tầm nhìn</strong>Xây dựng hệ sinh thái Nhà trường – Doanh nghiệp – Sinh viên, góp phần phát triển nguồn nhân lực kỹ thuật.</p>
          </div>
          <Link className="link-arrow" href="/gioi-thieu">Tìm hiểu về công ty<ArrowRight aria-hidden="true" size={18} /></Link>
        </Reveal>
      </div>
    </section>

    {/* HOẠT ĐỘNG CỦA CÔNG TY */}
    <section className="section section-tint">
      <div className="wrap">
        <Reveal className="section-head split-head">
          <div>
            <p className="eyebrow"><span />Hoạt động của công ty</p>
            <h2>Đồng hành cùng nhà trường và sinh viên</h2>
          </div>
          <Link className="link-arrow" href="/hoat-dong">Xem toàn bộ thư viện<ArrowRight aria-hidden="true" size={18} /></Link>
        </Reveal>
        <div className="activity-cards">
          {activities.map(({ title, text, photos }, i) => <Reveal as="article" className="activity-card" key={title} delay={i * 0.08}>
            <AutoSlides photos={photos} className="activity-slides" label={`Ảnh: ${title}`} sizes="(max-width: 900px) 90vw, 380px" />
            <div className="activity-body">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </Reveal>)}
        </div>
        <Reveal className="activity-gallery"><PhotoCarousel slides={gallery} label="Ảnh hoạt động của V World Group" /></Reveal>
      </div>
    </section>

    {/* TRƯỜNG */}
    <section className="schools-band" aria-label="Mạng lưới trường">
      <div className="schools-bg" aria-hidden="true"><Image src={schoolsBg.src} alt="" fill sizes="100vw" /></div>
      <div className="wrap schools-inner">
        <div className="schools-group">
          <p className="schools-label">Trường liên kết theo đề án</p>
          <ul>{linkedSchools.map(name => <li key={name}><BadgeCheck aria-hidden="true" size={18} />{name}</li>)}</ul>
        </div>
        <div className="schools-group schools-marquee-wrap">
          <p className="schools-label">Trường đã cùng tổ chức hoạt động</p>
          <div className="marquee">
            <ul className="marquee-track">
              {[...activitySchools, ...activitySchools].map((name, i) =>
                <li key={i} aria-hidden={i >= activitySchools.length ? true : undefined}><School aria-hidden="true" size={18} />{name}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>

    {/* VÌ SAO */}
    <section className="section section-tint">
      <div className="wrap">
        <Reveal className="section-head center">
          <p className="eyebrow"><span />Vì sao chọn chương trình</p>
          <h2>Đồng hành cùng sinh viên trong từng giai đoạn</h2>
          <p className="lead">Thông tin theo đề án Sinh viên và Doanh nghiệp. Chi tiết được xác nhận theo từng đợt tiếp nhận.</p>
        </Reveal>
        <div className="reason-grid">
          {reasons.map(({ icon: Icon, title, text }, i) => <Reveal as="article" className="reason-card" key={title} delay={i * 0.08}>
            <span className="reason-icon"><Icon aria-hidden="true" size={26} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>)}
        </div>
        <Reveal className="majors">
          <p className="majors-label">Ngành đào tạo</p>
          <ul>{majors.map(({ icon: Icon, name }) => <li key={name}><Icon aria-hidden="true" size={20} />{name}</li>)}</ul>
          <Link className="link-arrow" href="/chuong-trinh">Xem chương trình<ArrowRight aria-hidden="true" size={18} /></Link>
        </Reveal>
      </div>
    </section>

    {/* QUY TRÌNH */}
    <section className="section section-navy">
      <div className="wrap">
        <Reveal className="section-head center">
          <p className="eyebrow eyebrow-light"><span />Quy trình tham gia</p>
          <h2>5 bước từ tư vấn đến làm việc</h2>
        </Reveal>
        <ol className="steps">
          {steps.map(({ icon: Icon, title, text }, i) => <Reveal as="li" key={title} delay={i * 0.09}>
            <span className="step-icon"><Icon aria-hidden="true" size={26} /><b>{i + 1}</b></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>)}
        </ol>
        <Reveal className="areas">
          <p><MapPin aria-hidden="true" size={18} />Địa bàn thực hành được giới thiệu</p>
          <ul>{areas.map(area => <li key={area}>{area}</li>)}</ul>
        </Reveal>
      </div>
    </section>

    {/* LỘ TRÌNH */}
    <section className="section">
      <div className="wrap roadmap">
        <div>
          <Reveal className="section-head">
            <p className="eyebrow"><span />Lộ trình toàn khóa 03 năm</p>
            <h2>Học đi đôi với hành, tay nghề tăng theo từng năm</h2>
          </Reveal>
          <ol className="timeline">
            {years.map((item, i) => <Reveal as="li" key={item.year} delay={i * 0.08}>
              <p className="timeline-year">{item.year}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>)}
          </ol>
        </div>
        <Reveal className="roadmap-photo" delay={0.15}>
          <figure>
            <Image src={timelinePhoto.src} alt={timelinePhoto.caption} width={timelinePhoto.width} height={timelinePhoto.height} sizes="(max-width: 900px) 90vw, 520px" />
            <figcaption>{timelinePhoto.caption}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>

    {/* KÊU GỌI */}
    <section className="cta">
      <div className="cta-media" aria-hidden="true"><Image src={ctaPhoto.src} alt="" fill sizes="100vw" /></div>
      <Reveal className="wrap cta-inner">
        <div>
          <p className="eyebrow eyebrow-light"><span />Bắt đầu từ hôm nay</p>
          <h2>Tìm hiểu chương trình cho bản thân hoặc con em</h2>
          <p>Cho V World Group biết ngành muốn học và địa bàn có thể thực hành để được tư vấn về trường tiếp nhận, lịch học và điều kiện hỗ trợ. Nhà trường và doanh nghiệp quan tâm hợp tác cũng có thể liên hệ trực tiếp.</p>
        </div>
        <div className="cta-actions">
          <a className="btn btn-gold btn-lg" href={`tel:${phone}`}><Phone aria-hidden="true" size={20} />{phoneDisplay}</a>
          <a className="btn btn-ghost btn-lg" href={`mailto:${email}`}>Gửi email tư vấn</a>
          <Link className="link-arrow link-light" href="/lien-he?muc-dich=hop-tac"><Building2 aria-hidden="true" size={18} />Trao đổi hợp tác</Link>
        </div>
      </Reveal>
    </section>
  </>
}
