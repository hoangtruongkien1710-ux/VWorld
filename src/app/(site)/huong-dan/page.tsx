import type { Metadata } from 'next'
import Link from 'next/link'
import { IconBadge, PageIntro, Photo, photos } from '../../../components/site'

export const metadata: Metadata = { title: 'Hồ sơ và hỗ trợ', description: 'Danh mục hồ sơ, thời điểm hỗ trợ học phí, chế độ ăn ở và thực hành theo đề án.' }

const documents = [
  'Sơ yếu lý lịch',
  'Lý lịch học sinh theo mẫu',
  'Bản sao căn cước công dân',
  'Bản sao học bạ THPT',
  'Bản sao bằng tốt nghiệp THPT hoặc giấy chứng nhận tốt nghiệp',
  'Bản sao giấy khai sinh',
  'Giấy xác nhận thông tin về cư trú',
  'Phiếu đăng ký dự tuyển có chữ ký học sinh và phụ huynh',
  '03 ảnh thẻ 4 × 6 cm',
]

export default function Guide() {
  return <>
    <PageIntro title="Hồ sơ và hỗ trợ">Thông tin để học sinh và gia đình chuẩn bị hồ sơ, tìm hiểu thời điểm nhận hỗ trợ và điều kiện thực hành.</PageIntro>
    <div className="wrap section grid two">
      <section>
        <IconBadge name="documents" /><h2>Hồ sơ tham gia</h2>
        <p>Đề án ghi số lượng 03 cho từng mục. Xác nhận với trường về mẫu đơn và yêu cầu chứng thực trước khi nộp.</p>
        <ul className="documents">{documents.map(document => <li key={document}>{document}</li>)}</ul>
      </section>
      <section>
        <IconBadge name="chat" /><h2>Chính sách hỗ trợ</h2>
        <details open><summary>Học phí được hỗ trợ khi nào?</summary><p>Đề án nêu phương án hỗ trợ 70% từ chính sách Nhà nước và 30% từ doanh nghiệp. Theo kế hoạch, công ty trao hỗ trợ sau mỗi học kỳ. Gia đình có thể liên hệ để xác nhận diện hưởng, lịch nhận và điều kiện hỗ trợ theo đợt.</p></details>
        <details><summary>Ăn ở và đi lại được bố trí thế nào?</summary><p>Khi học tại trường, sinh viên ở ký túc xá và được hỗ trợ tiền ăn theo ngày thực học, trừ Chủ nhật và ngày lễ, Tết. Khi thực hành, doanh nghiệp hỗ trợ suất ăn ca. Xe đưa đón, chỗ ở hoặc hỗ trợ bằng tiền tùy đơn vị tiếp nhận.</p></details>
        <details><summary>Tiền thực hành và các chế độ áp dụng ra sao?</summary><p>Doanh nghiệp chi trả tiền thực hành trực tiếp vào tài khoản sinh viên theo vị trí, thời gian thực tế và chính sách đơn vị. Khi nhận vị trí, sinh viên cần được thông tin về bảo hiểm theo diện áp dụng, an toàn lao động, phụ cấp và cách tính tiền khi có làm thêm.</p></details>
        <div className="guide-photo"><Photo photo={photos.schools} /></div><Link className="text-link" href="/lien-he">Liên hệ tư vấn hồ sơ</Link>
      </section>
    </div>
  </>
}

