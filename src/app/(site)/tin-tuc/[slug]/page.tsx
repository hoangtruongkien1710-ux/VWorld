import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import { AutoSlides } from '../../../../components/AutoSlides'
import { FramedPhoto, SectionHead } from '../../../../components/blocks'
import { categoryHref, NewsCard, NewsMeta, NewsSidebar } from '../../../../components/news'
import { photo, photoList } from '../../../../components/photos'
import { company } from '../../../../components/site'
import { siteUrl } from '../../../../components/siteEnv'
import { categoryName, coverOf, findPost, newsPosts } from '../../../../data/news'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => newsPosts.map(post => ({ slug: post.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = findPost(slug)
  if (!post) return {}
  const cover = coverOf(post)
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/tin-tuc/${post.slug}` },
    openGraph: {
      type: 'article', title: post.title, description: post.excerpt, url: `/tin-tuc/${post.slug}`,
      images: [{ url: cover.src, width: cover.width, height: cover.height, alt: cover.caption }],
      ...(post.date ? { publishedTime: post.date } : {}),
    },
  }
}

export default async function NewsDetail({ params }: Props) {
  const { slug } = await params
  const post = findPost(slug)
  if (!post) notFound()
  const inline = new Set(post.content.flatMap(block => block.type === 'image' ? [block.id] : []))
  const slides = photoList(...post.gallery.filter(id => !inline.has(id)))
  const related = newsPosts.filter(item => item.category === post.category && item.slug !== post.slug).slice(0, 3)
  const cover = coverOf(post)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: [`${siteUrl}${cover.src}`],
    ...(post.date ? { datePublished: post.date } : {}),
    author: { '@type': 'Organization', name: company },
    publisher: { '@type': 'Organization', name: company, logo: { '@type': 'ImageObject', url: `${siteUrl}/assets/logo.png` } },
    mainEntityOfPage: `${siteUrl}/tin-tuc/${post.slug}`,
  }

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    <section className="news-article-head">
      <div className="wrap">
        <nav className="crumbs" aria-label="Đường dẫn">
          <Link href="/">Trang chủ</Link><ChevronRight aria-hidden="true" size={14} />
          <Link href="/hoat-dong">Hoạt động</Link><ChevronRight aria-hidden="true" size={14} />
          <Link href="/tin-tuc">Tin tức &amp; sự kiện</Link><ChevronRight aria-hidden="true" size={14} />
          <Link href={categoryHref(post.category)}>{categoryName(post.category)}</Link><ChevronRight aria-hidden="true" size={14} />
          <span aria-current="page">{post.title}</span>
        </nav>
      </div>
    </section>
    <section className="section news-detail-section">
      <div className="wrap news-layout">
        <article className="news-article">
          <header>
            <h1>{post.title}</h1>
            <NewsMeta post={post} withCategory />
          </header>
          {slides.length > 1
            ? <AutoSlides photos={slides} className="news-cover" sizes="(max-width: 960px) 92vw, 760px" priority controls label={`Ảnh: ${post.title}`} />
            : <div className="news-cover-single"><FramedPhoto photo={slides[0] ?? cover} sizes="(max-width: 960px) 92vw, 760px" /></div>}
          <p className="news-lead">{post.excerpt}</p>
          <div className="news-content">
            {post.content.map((block, i) => {
              switch (block.type) {
                case 'h2': return <h2 key={i}>{block.text}</h2>
                case 'image': return <FramedPhoto key={i} photo={photo(block.id)} sizes="(max-width: 960px) 92vw, 760px" />
                case 'list': return <ul key={i} className="news-list">{block.items.map(item => <li key={item}>{item}</li>)}</ul>
                case 'highlight': return <p key={i} className="news-highlight">{block.text}</p>
                default: return <p key={i}>{block.text}</p>
              }
            })}
          </div>
        </article>
        <NewsSidebar current={post.category} exclude={post.slug} />
      </div>
    </section>
    {related.length
      ? <section className="section section-tint">
        <div className="wrap">
          <SectionHead eyebrow={categoryName(post.category)} title="Bài viết liên quan" />
          <div className="news-grid">{related.map(item => <NewsCard key={item.slug} post={item} />)}</div>
        </div>
      </section>
      : null}
  </>
}
