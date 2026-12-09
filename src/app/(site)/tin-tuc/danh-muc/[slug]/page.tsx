import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { NewsCard, NewsChips, NewsHero } from '../../../../../components/news'
import { NewsMore } from '../../../../../components/NewsMore'
import { newsCategories } from '../../../../../data/news'
import { postsInCategory } from '../../../../../lib/news'

type Props = { params: Promise<{ slug: string }> }

// Tin tức đọc từ Payload mỗi lần mở trang, để bài vừa xuất bản/sửa/xóa hiện ngay.
export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const category = newsCategories.find(item => item.slug === slug)
  if (!category) return {}
  return {
    title: `${category.name} | Tin tức`,
    description: `Bài viết thuộc danh mục ${category.name} của V World Group.`,
    alternates: { canonical: `/tin-tuc/danh-muc/${slug}` },
  }
}

export default async function NewsCategory({ params }: Props) {
  const { slug } = await params
  const category = newsCategories.find(item => item.slug === slug)
  if (!category) notFound()
  const posts = await postsInCategory(slug)
  return <>
    <NewsHero title={category.name} crumbs={[{ href: '/hoat-dong', label: 'Hoạt động' }, { href: '/tin-tuc', label: 'Tin tức & sự kiện' }]}>
      {posts.length} bài viết trong danh mục {category.name}.
    </NewsHero>
    <section className="section">
      <div className="wrap">
        <NewsChips current={slug} />
        {posts.length
          ? <NewsMore>{posts.map(post => <NewsCard key={post.slug} post={post} />)}</NewsMore>
          : <p className="news-empty">Danh mục này đang được cập nhật.</p>}
      </div>
    </section>
  </>
}
