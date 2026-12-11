import type { Metadata } from 'next'
import { AlbumGallery, type Album } from '../../../components/AlbumGallery'
import { CtaBand, PageHero, SectionHead } from '../../../components/blocks'
import { RevealCard } from '../../../components/RevealCard'
import { Reveal } from '../../../components/Reveal'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { NewsCard, NewsChips, NewsFeatured } from '../../../components/news'
import { BreadcrumbLd } from '../../../components/BreadcrumbLd'
import { newsCategories } from '../../../data/news'
import { getNewsPosts } from '../../../lib/news'
import { albums, photo, photoList } from '../../../components/photos'

export const metadata: Metadata = {
  title: 'Hoạt động và tin tức',
  description: 'Hình ảnh và tin tức hoạt động của V World Group: tư vấn hướng nghiệp tại trường THPT, hợp tác với các trường cao đẳng, lễ khai giảng, sinh viên thực hành tại doanh nghiệp.',
}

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
  { photos: photoList('c4', 'c5', 'c3'), title: 'Tư vấn hướng nghiệp', text: 'Giới thiệu chương trình cho học sinh khối THPT, trong đó có Chương trình tư vấn, hướng nghiệp năm 2026 tại Trường THPT Giáp Hải, Bắc Ninh.' },
  { photos: photoList('ht-viet-han', 'ht-cong-nghe-cao-ha-noi', 'c26'), title: 'Hợp tác với nhà trường', text: 'Làm việc với các trường cao đẳng, trung cấp như Trường Cao đẳng GTVT Trung ương II, Trường Cao đẳng nghề Việt Nam – Hàn Quốc thành phố Hà Nội, Trường Cao đẳng Công nghệ cao Hà Nội về đào tạo và tiếp nhận sinh viên thực hành.' },
  { photos: photoList('a12', 'a10', 'a21'), title: 'Lễ khai giảng cùng sinh viên', text: 'Có mặt trong lễ khai giảng của sinh viên chương trình Sinh viên và Doanh nghiệp tại Trường CĐ Bách khoa Việt Nam, CĐ Công nghệ Hà Nội và CĐ Viglacera.' },
  { photos: photoList('hoc5', 'hoc2', 'hoc7'), title: 'Sinh viên học tại trường', text: 'Sinh viên học lý thuyết, làm việc nhóm tại trường: phần 30% lý thuyết của chương trình.' },
  { photos: photoList('thuchanh8', 'thuchanh2', 'thuchanh9'), title: 'Thực hành tại doanh nghiệp', text: 'Sinh viên đến doanh nghiệp tiếp nhận, làm quen với nhà xưởng và dây chuyền sản xuất: phần 70% thực hành của chương trình.' },
]

// Tin tức đọc từ Payload mỗi lần mở trang, để bài vừa xuất bản/sửa/xóa hiện ngay.
export const dynamic = 'force-dynamic'

export default async function Activities() {
  // Tin tức (Payload): 1 bài nổi bật (mới nhất) + bài mới nhất của từng danh mục.
  const newsPosts = await getNewsPosts()
  const featured = newsPosts[0]
  const newsPicks = newsCategories.flatMap(item => newsPosts.find(post => post.category === item.slug && post !== featured) ?? [])
  return <>
    <BreadcrumbLd name="Hoạt động" path="/hoat-dong" />
    <PageHero title="Hoạt động" eyebrow="Hình ảnh thực tế" photo={photo('c6')}>
      Hình ảnh tư vấn tại trường THPT, hợp tác với các trường, lễ khai giảng, sinh viên học tại trường và thực hành tại doanh nghiệp.
    </PageHero>

    <section className="section section-tint">
      <div className="wrap">
        <SectionHead eyebrow="Năm nhóm hoạt động" title="V World Group đã làm gì?" center />
        <div className="reveal-grid">
          {themes.map(({ photos, title, text }, i) => <Reveal key={title} delay={i * 0.08}>
            <RevealCard photos={photos} title={title} text={text} startDelay={i * 600} sizes="(max-width: 960px) 90vw, 600px" />
          </Reveal>)}
        </div>
      </div>
    </section>

    <section className="section" id="tin-tuc" aria-labelledby="tin-tuc-title">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow"><span />Cập nhật</p>
          <h2 id="tin-tuc-title">Tin tức &amp; sự kiện</h2>
        </Reveal>
        <NewsChips />
        {featured ? <NewsFeatured post={featured} /> : <p className="news-empty">Tin tức đang được cập nhật.</p>}
        <div className="news-grid">{newsPicks.map(post => <NewsCard key={post.slug} post={post} />)}</div>
        <div className="news-section-foot">
          <Link className="link-arrow" href="/tin-tuc">Xem tất cả tin tức <ChevronRight aria-hidden="true" size={18} /></Link>
        </div>
      </div>
    </section>

    <section className="section section-tint">
      <div className="wrap">
        <h2 className="sr-only">Thư viện ảnh</h2>
        <AlbumGallery albums={albumList} />
      </div>
    </section>

    <CtaBand photo={photo('a22')} title="Muốn tổ chức tư vấn hướng nghiệp tại trường?">
      Nhà trường quan tâm có thể trao đổi với V World Group về chương trình Sinh viên và Doanh nghiệp, ngành đào tạo và địa điểm thực hành.
    </CtaBand>
  </>
}
