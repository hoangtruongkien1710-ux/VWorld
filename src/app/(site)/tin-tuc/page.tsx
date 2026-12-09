import type { Metadata } from 'next'
import { NewsCard, NewsChips, NewsHero } from '../../../components/news'
import { NewsMore } from '../../../components/NewsMore'
import { getNewsPosts } from '../../../lib/news'

// Tin tức đọc từ Payload mỗi lần mở trang, để bài vừa xuất bản/sửa/xóa hiện ngay.
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Tin tức & sự kiện',
  description: 'Tin tức, sự kiện của V World Group: tư vấn hướng nghiệp, hợp tác với nhà trường, lễ khai giảng, sinh viên học tại trường và thực hành tại doanh nghiệp.',
  alternates: { canonical: '/tin-tuc' },
}

export default async function NewsIndex() {
  const newsPosts = await getNewsPosts()
  return <>
    <NewsHero title="Tin tức & sự kiện" crumbs={[{ href: '/hoat-dong', label: 'Hoạt động' }]}>
      Hoạt động của V World Group, sinh viên tại trường và sinh viên tại doanh nghiệp.
    </NewsHero>
    <section className="section">
      <div className="wrap">
        <NewsChips />
        {newsPosts.length
          ? <NewsMore>{newsPosts.map(post => <NewsCard key={post.slug} post={post} />)}</NewsMore>
          : <p className="news-empty">Tin tức đang được cập nhật.</p>}
      </div>
    </section>
  </>
}
