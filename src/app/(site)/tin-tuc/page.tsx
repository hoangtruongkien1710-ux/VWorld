import type { Metadata } from 'next'
import { NewsCard, NewsChips, NewsHero } from '../../../components/news'
import { NewsMore } from '../../../components/NewsMore'
import { newsPosts } from '../../../data/news'

export const metadata: Metadata = {
  title: 'Tin tức & sự kiện',
  description: 'Tin tức, sự kiện của V World Group: tư vấn hướng nghiệp, hợp tác với nhà trường, lễ khai giảng, sinh viên học tại trường và thực hành tại doanh nghiệp.',
  alternates: { canonical: '/tin-tuc' },
}

export default function NewsIndex() {
  return <>
    <NewsHero title="Tin tức & sự kiện" crumbs={[{ href: '/hoat-dong', label: 'Hoạt động' }]}>
      Hoạt động của V World Group, sinh viên tại trường và sinh viên tại doanh nghiệp.
    </NewsHero>
    <section className="section">
      <div className="wrap">
        <NewsChips />
        <NewsMore>{newsPosts.map(post => <NewsCard key={post.slug} post={post} />)}</NewsMore>
      </div>
    </section>
  </>
}
