import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight, BadgeCheck, Building2, Bus, Car, ClipboardList, Cog, Factory, GraduationCap,
  HandCoins, Handshake, MapPin, MessagesSquare, Phone, School, Wallet, Wrench, Zap,
} from 'lucide-react'
import { PhotoGallery } from './PhotoGallery'
import { Reveal } from './Reveal'
import { photo, photoList } from './photos'
import { email, phone, phoneDisplay } from './site'

const hero = photo('a21')
const aboutMain = photo('a4')
const aboutSide = photo('c26')
const timelinePhoto = photo('a18')
const ctaPhoto = photo('a14')
const gallery = photoList('c1', 'a16', 'a7', 'a12', 'c5', 'a20', 'a26', 'a3', 'c7')

const headline = ['Kết', 'nối', 'đào', 'tạo', 'với', 'doanh', 'nghiệp']

const linkedSchools = [
  'Trường Cao đẳng nghề số 1 – Bộ Quốc phòng',
  'Trường Cao đẳng nghề Việt Nam – Hàn Quốc (Đông Anh, Hà Nội)',
]
const activitySchools = [
  'Trường Cao đẳng Bách khoa Việt Nam',
  'Trường Cao đẳng Công nghệ Hà Nội',
  'Trường Cao đẳng Viglacera',
  'Trường Cao đẳng GTVT Trung ương II',
  'Trường THPT Giáp Hải, Bắc Ninh',
]

const reasons = [
  { icon: School, title: 'Đào tạo kép hai địa điểm', text: 'Học lý thuyết và nền tảng chuyên môn tại trường, rèn tay nghề trong môi trường sản xuất tại doanh nghiệp.' },
  { icon: HandCoins, title: 'Hỗ trợ học phí theo đề án', text: 'Đề án nêu tỷ lệ 70% từ chính sách hỗ trợ của Nhà nước và 30% do doanh nghiệp tham gia chi trả.' },
  { icon: Bus, title: 'Ăn ở, đi lại được bố trí', text: 'Ở ký túc xá khi học tại trường. Khi thực hành có suất ăn ca, xe đưa đón hoặc hỗ trợ chỗ ở tùy đơn vị.' },
  { icon: Wallet, title: 'Tiền thực hành vào tài khoản', text: 'Doanh nghiệp chi trả tiền thực hành trực tiếp vào tài khoản sinh viên theo vị trí và thời gian thực tế.' },
]

const majors = [
  { icon: Zap, name: 'Điện công nghiệp' },
  { icon: Car, name: 'Công nghệ ô tô' },
  { icon: Wrench, name: 'Kỹ thuật cơ khí' },
  { icon: Cog, name: 'Cắt gọt kim loại' },
]

const steps = [
  { icon: MessagesSquare, title: 'Tư vấn', text: 'Chọn ngành muốn học và địa bàn có thể thực hành.' },
  { icon: ClipboardList, title: 'Chuẩn bị hồ sơ', text: 'Hoàn thiện giấy tờ theo danh mục của chương trình.' },
  { icon: GraduationCap, title: 'Nhập học', text: 'Làm thủ tục như sinh viên hệ cao đẳng thông thường.' },
  { icon: Factory, title: 'Thực hành tại doanh nghiệp', text: 'Rèn tay nghề, tác phong trong môi trường sản xuất.' },
  { icon: BadgeCheck, title: 'Tốt nghiệp và làm việc', text: 'Tiếp tục tích lũy kinh nghiệm tại doanh nghiệp.' },
]

const years = [
  { year: 'Năm thứ nhất', title: 'Làm quen với nghề', text: 'Làm quen với môi trường doanh nghiệp, rèn kỹ năng cơ bản và tác phong làm việc.' },
  { year: 'Năm thứ hai', title: 'Thực hành chuyên sâu', text: 'Vận dụng kiến thức chuyên ngành vào công việc thực tế và nâng dần mức độ thành thạo.' },
  { year: 'Năm thứ ba', title: 'Hoàn thiện tay nghề', text: 'Đảm nhận công việc thực tế tại doanh nghiệp, củng cố kỹ năng và chuẩn bị làm việc chính thức.' },
  { year: 'Sau tốt nghiệp', title: 'Làm việc tại doanh nghiệp', text: 'Theo đề án, sinh viên cam kết làm việc cho doanh nghiệp ít nhất một năm để tiếp tục phát triển chuyên môn.' },
]

const areas = ['KCN An Phát, Hải Dương', 'KCN Tràng Duệ, Hải Phòng', 'Khu vực Quế Võ, Bắc Ninh', 'Nam Sơn – Hạp Lĩnh, Bắc Ninh', 'Các KCN tại Vĩnh Phúc']

export default function VWorldHome() {
  return <>
    {/* HERO */}
    <section className="home-hero" aria-labelledby="hero-title">
      <div className="home-hero-media" aria-hidden="true">
        <Image src={hero.src} alt="" fill priority sizes="100vw" />
      </div>
      <div className="wrap home-hero-content">
        <p className="eyebrow eyebrow-light"><span />Chương trình Sinh viên và Doanh nghiệp</p>
        <h1 id="hero-title" className="hero-title" aria-label={headline.join(' ')}>
          {headline.map((word, i) => <span key={i} aria-hidden="true" style={{ animationDelay: `${0.15 + i * 0.07}s` }}>{word} </span>)}
        </h1>
        <p className="hero-lead">Học chuyên môn tại trường cao đẳng, rèn tay nghề tại nhà máy và tiếp cận công việc sau khi tốt nghiệp. Dành cho người trẻ từ 18 đến 27 tuổi.</p>
        <div className="actions">
          <Link className="btn btn-gold btn-lg" href="/lien-he">Nhận tư vấn<ArrowRight aria-hidden="true" size={20} /></Link>
          <Link className="btn btn-ghost btn-lg" href="/chuong-trinh">Khám phá chương trình</Link>
        </div>
        <ul className="hero-facts">
          <li><strong>18–27</strong><span>độ tuổi tham gia</span></li>
          <li><strong>3 năm</strong><span>lộ trình đào tạo kép</span></li>
          <li><strong>4 ngành</strong><span>kỹ thuật trọng điểm</span></li>
        </ul>
      </div>
      <p className="hero-credit">{hero.caption}</p>
    </section>

    {/* TRƯỜNG */}
    <section className="schools-band" aria-label="Mạng lưới trường">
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

    {/* GIỚI THIỆU */}
    <section className="section">
      <div className="wrap about">
        <Reveal className="about-media">
          <figure className="about-main">
            <Image src={aboutMain.src} alt={aboutMain.caption} width={aboutMain.width} height={aboutMain.height} sizes="(max-width: 900px) 90vw, 560px" />
          </figure>
          <figure className="about-side">
            <Image src={aboutSide.src} alt={aboutSide.caption} width={aboutSide.width} height={aboutSide.height} sizes="(max-width: 900px) 50vw, 280px" />
            <figcaption>{aboutSide.caption}</figcaption>
          </figure>
          <div className="about-badge"><Handshake aria-hidden="true" size={22} /><span>Nhà trường<br />Doanh nghiệp<br />Sinh viên</span></div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow"><span />Về V World Group</p>
          <h2>Cầu nối giữa <em>đào tạo</em> và <em>việc làm</em></h2>
          <p className="lead">Từ Bắc Ninh, V World Group cùng các trường nghề và doanh nghiệp tiếp nhận xây dựng lộ trình để người trẻ học chuyên môn tại trường, rèn tay nghề tại nhà máy và tiếp cận công việc sau khi tốt nghiệp.</p>
          <div className="mission">
            <p><strong>Sứ mệnh</strong>Kết nối – Đào tạo – Phát triển. Đưa sinh viên đến gần hơn với môi trường doanh nghiệp.</p>
            <p><strong>Tầm nhìn</strong>Xây dựng hệ sinh thái Nhà trường – Doanh nghiệp – Sinh viên, góp phần phát triển nguồn nhân lực kỹ thuật.</p>
          </div>
          <Link className="link-arrow" href="/gioi-thieu">Tìm hiểu về công ty<ArrowRight aria-hidden="true" size={18} /></Link>
        </Reveal>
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
            <p className="eyebrow"><span />Lộ trình ba năm</p>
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

    {/* HOẠT ĐỘNG */}
    <section className="section section-tint">
      <div className="wrap">
        <Reveal className="section-head split-head">
          <div>
            <p className="eyebrow"><span />Hoạt động thực tế</p>
            <h2>Hình ảnh thật từ các trường và sinh viên</h2>
          </div>
          <Link className="link-arrow" href="/hoat-dong">Xem toàn bộ thư viện<ArrowRight aria-hidden="true" size={18} /></Link>
        </Reveal>
        <Reveal><PhotoGallery photos={gallery} /></Reveal>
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
