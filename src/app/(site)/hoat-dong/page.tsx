import type { Metadata } from 'next'
import { AlbumGallery, type Album } from '../../../components/AlbumGallery'
import { CtaBand, PageHero, SectionHead } from '../../../components/blocks'
import { RevealCard } from '../../../components/RevealCard'
import { Reveal } from '../../../components/Reveal'
import { albums, photo } from '../../../components/photos'

export const metadata: Metadata = { title: 'Hoạt động', description: 'Thư viện ảnh tư vấn hướng nghiệp tại trường THPT, hợp tác với các trường, lễ khai giảng, sinh viên học tại trường và thực hành tại doanh nghiệp.' }

const albumList: Album[] = [
  { key: 'schools', name: 'Tư vấn tại trường THPT', photos: albums.schools },
  { key: 'partners', name: 'Hợp tác với nhà trường', photos: albums.partners },
  { key: 'bachKhoa', name: 'Khai giảng: CĐ Bách khoa Việt Nam', photos: albums.bachKhoa },
  { key: 'haNoi', name: 'Khai giảng: CĐ Công nghệ Hà Nội', photos: albums.haNoi },
  { key: 'viglacera', name: 'Khai giảng: CĐ Viglacera', photos: albums.viglacera },
  { key: 'hocTaiTruong', name: 'Sinh viên học tại trường', photos: albums.hocTaiTruong },
  { key: 'thucHanh', name: 'Thực hành tại doanh nghiệp', photos: albums.thucHanh },
]

const themes = [
  { photo: photo('c7'), title: 'Tư vấn hướng nghiệp', text: 'Giới thiệu chương trình cho học sinh khối THPT, trong đó có Chương trình tư vấn, hướng nghiệp năm 2026 tại Trường THPT Giáp Hải, Bắc Ninh.' },
  { photo: photo('ht-gtvt-tw2'), title: 'Hợp tác với nhà trường', text: 'Làm việc với các trường cao đẳng, trung cấp như Trường Cao đẳng GTVT Trung ương II, Trường Cao đẳng nghề Việt Nam – Hàn Quốc thành phố Hà Nội, Trường Cao đẳng Công nghệ cao Hà Nội về đào tạo và tiếp nhận sinh viên thực hành.' },
  { photo: photo('a12'), title: 'Lễ khai giảng cùng sinh viên', text: 'Có mặt trong lễ khai giảng của sinh viên chương trình Sinh viên và Doanh nghiệp tại Trường CĐ Bách khoa Việt Nam, CĐ Công nghệ Hà Nội và CĐ Viglacera.' },
  { photo: photo('hoc5'), title: 'Sinh viên học tại trường', text: 'Sinh viên học lý thuyết, làm việc nhóm tại trường: phần 30% lý thuyết của chương trình.' },
  { photo: photo('thuchanh8'), title: 'Thực hành tại doanh nghiệp', text: 'Sinh viên đến doanh nghiệp tiếp nhận, làm quen với nhà xưởng và dây chuyền sản xuất: phần 70% thực hành của chương trình.' },
]

export default function Activities() {
  return <>
    <PageHero title="Hoạt động" eyebrow="Hình ảnh thực tế" photo={photo('c6')}>
      Hình ảnh tư vấn tại trường THPT, hợp tác với các trường, lễ khai giảng, sinh viên học tại trường và thực hành tại doanh nghiệp.
    </PageHero>

    <section className="section section-tint">
      <div className="wrap">
        <SectionHead eyebrow="Năm nhóm hoạt động" title="V World Group đã làm gì?" center />
        <div className="reveal-grid">
          {themes.map(({ photo: item, title, text }, i) => <Reveal key={title} delay={i * 0.08}>
            <RevealCard photo={item} title={title} text={text} sizes="(max-width: 960px) 90vw, 380px" />
          </Reveal>)}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow="Thư viện ảnh" title="Duyệt ảnh theo từng album">
          Ảnh do V World Group ghi lại tại các hoạt động. Tên trường trong album là nơi diễn ra lễ khai giảng.
        </SectionHead>
        <AlbumGallery albums={albumList} />
      </div>
    </section>

    <CtaBand photo={photo('a22')} title="Muốn tổ chức tư vấn hướng nghiệp tại trường?">
      Nhà trường quan tâm có thể trao đổi với V World Group về chương trình Sinh viên và Doanh nghiệp, ngành đào tạo và địa điểm thực hành.
    </CtaBand>
  </>
}
