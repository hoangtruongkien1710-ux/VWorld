import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight, Bus, CloudUpload, ClipboardCheck, FileCheck2, GraduationCap, HandCoins, Info, MessagesSquare, ShieldCheck, Utensils, Wallet,
} from 'lucide-react'
import { BreadcrumbLd } from '../../../components/BreadcrumbLd'
import { CtaBand, FramedPhoto, PageHero, SectionHead } from '../../../components/blocks'
import { Reveal } from '../../../components/Reveal'
import { photo } from '../../../components/photos'

export const metadata: Metadata = {
  title: 'Hồ sơ nhập học và hỗ trợ sinh viên',
  description: 'Các bước tham gia chương trình Sinh viên và Doanh nghiệp, danh mục hồ sơ cần chuẩn bị, ăn ở, đi lại và chế độ khi thực hành tại doanh nghiệp. Gửi hồ sơ online.',
}

const steps = [
  { icon: MessagesSquare, title: 'Tìm hiểu và tư vấn', text: 'Bắt đầu từ ngành muốn học và địa bàn có thể thực hành.' },
  { icon: ClipboardCheck, title: 'Chuẩn bị hồ sơ', text: 'Đối chiếu mẫu đơn, bản sao chứng thực với trường tiếp nhận.' },
  { icon: GraduationCap, title: 'Nhập học', text: 'Làm thủ tục như sinh viên hệ cao đẳng thông thường.' },
  { icon: HandCoins, title: 'Nhận hỗ trợ theo học kỳ', text: 'Công ty trao các khoản hỗ trợ đã thông báo sau mỗi học kỳ.' },
]

const documents = [
  'Sơ yếu lý lịch',
  'Lý lịch học sinh theo mẫu trong bộ hồ sơ',
  'Bản sao căn cước công dân',
  'Bản sao học bạ',
  'Bản sao bằng tốt nghiệp (THCS, THPT, Sơ cấp hoặc Trung cấp nghề) hoặc giấy chứng nhận tốt nghiệp (học sinh mới tốt nghiệp)',
  'Bản sao giấy khai sinh',
  'Giấy xác nhận thông tin về cư trú',
  'Phiếu đăng ký dự tuyển vào giáo dục nghề nghiệp, có chữ ký của học sinh và phụ huynh',
  'Ảnh thẻ 4 × 6 cm (03 ảnh)',
]

const faqs = [
  { icon: HandCoins, q: 'Các khoản hỗ trợ được trao khi nào?', a: ['Khi nhập học, sinh viên làm thủ tục như sinh viên hệ thông thường. Theo kế hoạch của chương trình, công ty trao các khoản hỗ trợ đã thông báo sau mỗi học kỳ.'] },
  { icon: Utensils, q: 'Ăn ở trong thời gian học tại trường thế nào?', a: ['Sinh viên ở ký túc xá của trường. Hỗ trợ tiền ăn tính theo ngày thực học, trừ Chủ nhật và các ngày lễ, Tết.'] },
  { icon: Bus, q: 'Khi thực hành tại doanh nghiệp, ăn ở và đi lại ra sao?', a: ['Doanh nghiệp hỗ trợ suất ăn trưa hoặc ăn ca tại nhà ăn công ty.', 'Phương án đi lại và chỗ ở gồm xe đưa đón, ký túc xá nội bộ hoặc khoản hỗ trợ bằng tiền, tùy cách bố trí của đơn vị tiếp nhận.'] },
  { icon: Wallet, q: 'Tiền thực hành được trả như thế nào?', a: ['Doanh nghiệp hoặc nhà máy chi trả tiền thực hành trực tiếp vào tài khoản sinh viên. Mức chi trả phụ thuộc vị trí, thời gian thực tế và chính sách của đơn vị tiếp nhận.'] },
  { icon: ShieldCheck, q: 'Sinh viên cần được thông tin những chế độ nào khi nhận vị trí?', a: ['Bảo hiểm y tế, bảo hiểm xã hội theo diện áp dụng, an toàn lao động, trợ cấp, phụ cấp và thưởng chuyên cần.', 'Khi có làm thêm, sinh viên cần biết cách tính tiền theo ca ngày, ca đêm, ngày nghỉ hoặc ngày lễ tại nơi làm việc.'] },
]

export default function Guide() {
  return <>
    <BreadcrumbLd name="Hồ sơ và hỗ trợ" path="/huong-dan" />
    <PageHero title="Hồ sơ và hỗ trợ" eyebrow="Hướng dẫn tham gia" photo={photo('c4')}>
      Thông tin để học sinh và gia đình chuẩn bị hồ sơ, tìm hiểu thời điểm nhận hỗ trợ và điều kiện khi thực hành.
    </PageHero>

    {/* Các bước */}
    <section className="section section-tint">
      <div className="wrap">
        <SectionHead eyebrow="Các bước tham gia" title="Từ tư vấn đến nhận hỗ trợ" center />
        <ol className="flow">
          {steps.map(({ icon: Icon, title, text }, i) => <Reveal as="li" key={title} delay={i * 0.08}>
            <span className="flow-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="reason-icon"><Icon aria-hidden="true" size={26} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>)}
        </ol>
      </div>
    </section>

    {/* Hồ sơ */}
    <section className="section">
      <div className="wrap docs">
        <div>
          <SectionHead eyebrow="Hồ sơ tham gia" title="Danh mục giấy tờ cần chuẩn bị">
            Đối chiếu yêu cầu về mẫu đơn, bản sao chứng thực với trường tiếp nhận trước khi nộp. Danh mục trong đề án ghi số lượng 03 cho từng mục.
          </SectionHead>
          <ol className="checklist">
            {documents.map((item, i) => <Reveal as="li" key={item} delay={Math.min(i * 0.04, 0.3)}>
              <FileCheck2 aria-hidden="true" size={20} /><span>{item}</span><b>× 03</b>
            </Reveal>)}
          </ol>
          <Reveal className="hoso-cta">
            <p>Đã chuẩn bị xong? Điền form đăng ký và tải ảnh chụp hoặc bản quét giấy tờ lên ngay trong form, công ty nhận hồ sơ online.</p>
            <Link className="btn btn-gold btn-lg" href="/lien-he"><CloudUpload aria-hidden="true" size={20} />Gửi hồ sơ online</Link>
          </Reveal>
        </div>
        <Reveal className="docs-side" delay={0.1}>
          <FramedPhoto photo={photo('a25')} sizes="(max-width: 900px) 90vw, 460px" />
          <div className="callout">
            <Info aria-hidden="true" size={22} />
            <p><strong>Trước khi đăng ký</strong>Gia đình nên đề nghị xác nhận bằng văn bản về diện được hưởng, thời điểm nhận hỗ trợ và điều kiện thu hồi khoản hỗ trợ trong thời gian thực hành.</p>
          </div>
        </Reveal>
      </div>
    </section>

    {/* Chính sách */}
    <section className="section section-tint">
      <div className="wrap docs reverse">
        <Reveal className="docs-side"><FramedPhoto photo={photo('a11')} sizes="(max-width: 900px) 90vw, 460px" /></Reveal>
        <div>
          <SectionHead eyebrow="Chính sách đồng hành" title="Câu hỏi thường gặp về hỗ trợ" />
          <div className="faq">
            {faqs.map(({ icon: Icon, q, a }, i) => <details key={q} open={i === 0}>
              <summary><Icon aria-hidden="true" size={22} /><span>{q}</span></summary>
              {a.map(text => <p key={text}>{text}</p>)}
            </details>)}
          </div>
          <Link className="link-arrow more-link" href="/lien-he">Hỏi thêm về hồ sơ và hỗ trợ<ArrowRight aria-hidden="true" size={18} /></Link>
        </div>
      </div>
    </section>

    <CtaBand photo={photo('a15')} title="Cần tư vấn về hồ sơ hoặc điều kiện hỗ trợ?">
      Liên hệ V World Group để được giải đáp về trường tiếp nhận, lịch học, diện được hưởng và thời điểm nhận hỗ trợ theo từng đợt.
    </CtaBand>
  </>
}
