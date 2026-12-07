import type { Metadata } from 'next'
import { AlbumGallery, type Album } from '../../../components/AlbumGallery'
import { CtaBand, PageHero, SectionHead } from '../../../components/blocks'
import { FlipCard } from '../../../components/FlipCard'
import { Reveal } from '../../../components/Reveal'
import { albums, photo } from '../../../components/photos'

export const metadata: Metadata = { title: 'Hoạt động', description: 'Thư viện ảnh tư vấn hướng nghiệp tại trường THPT, hợp tác với các trường và đồng hành cùng sinh viên của V World Group.' }

const albumList: Album[] = [
  { key: 'schools', name: 'Tư vấn tại trường THPT', photos: albums.schools },
  { key: 'partners', name: 'Hợp tác với nhà trường', photos: albums.partners },
  { key: 'bachKhoa', name: 'CĐ Bách khoa Việt Nam', photos: albums.bachKhoa },
  { key: 'haNoi', name: 'CĐ Công nghệ Hà Nội', photos: albums.haNoi },
  { key: 'viglacera', name: 'CĐ Viglacera', photos: albums.viglacera },
]

const themes = [
  { photo: photo('c7'), title: 'Tư vấn hướng nghiệp', text: 'Giới thiệu chương trình cho học sinh khối THPT, trong đó có Chương trình tư vấn, hướng nghiệp năm 2026 tại Trường THPT Giáp Hải, Bắc Ninh.' },
  { photo: photo('a5'), title: 'Hợp tác với nhà trường', text: 'Làm việc với các trường cao đẳng, đại học về đào tạo và tiếp nhận sinh viên thực hành.' },
  { photo: photo('a12'), title: 'Đồng hành cùng sinh viên', text: 'Có mặt trong các buổi chào mừng tân sinh viên tại Trường CĐ Bách khoa Việt Nam, CĐ Công nghệ Hà Nội và CĐ Viglacera.' },
]

export default function Activities() {
  return <>
    <PageHero title="Hoạt động" eyebrow="Hình ảnh thực tế" photo={photo('c6')}>
      Hình ảnh tư vấn tại trường THPT, hợp tác với các trường và đồng hành cùng sinh viên sau nhập học.
    </PageHero>

    <section className="section section-tint">
      <div className="wrap">
        <SectionHead eyebrow="Ba nhóm hoạt động" title="V World Group đã làm gì?" center>
          Rê chuột hoặc chạm vào từng thẻ để xem mô tả hoạt động.
        </SectionHead>
        <div className="flip-grid">
          {themes.map(({ photo: item, title, text }, i) => <Reveal key={title} delay={i * 0.08}>
            <FlipCard photo={item} title={title} text={text} sizes="(max-width: 960px) 90vw, 380px" />
          </Reveal>)}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow="Thư viện ảnh" title="Duyệt ảnh theo từng album">
          Ảnh do V World Group ghi lại tại các hoạt động. Tên trường trong album là nơi diễn ra hoạt động.
        </SectionHead>
        <AlbumGallery albums={albumList} />
      </div>
    </section>

    <CtaBand photo={photo('a22')} title="Muốn tổ chức tư vấn hướng nghiệp tại trường?">
      Nhà trường quan tâm có thể trao đổi với V World Group về chương trình Sinh viên và Doanh nghiệp, ngành đào tạo và địa điểm thực hành.
    </CtaBand>
  </>
}
