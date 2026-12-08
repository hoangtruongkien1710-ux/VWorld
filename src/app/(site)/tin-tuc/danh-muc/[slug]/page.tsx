import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { NewsCard, NewsChips, NewsHero } from '../../../../../components/news'
import { NewsMore } from '../../../../../components/NewsMore'
import { newsCategories, postsIn } from '../../../../../data/news'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => newsCategories.map(item => ({ slug: item.slug }))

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
  const posts = postsIn(slug)
  return <>
    <NewsHero title={category.name} crumbs={[{ href: '/hoat-dong', label: 'Hoạt động' }, { href: '/tin-tuc', label: 'Tin tức & sự kiện' }]}>
      {posts.length} bài viết trong danh mục {category.name}.
    </NewsHero>
    <section className="section">
      <div className="wrap">
        <NewsChips current={slug} />
        <NewsMore>{posts.map(post => <NewsCard key={post.slug} post={post} />)}</NewsMore>
      </div>
    </section>
  </>
}
