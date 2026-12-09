import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { CalendarDays, ChevronRight, Clock } from 'lucide-react'
import { newsCategories } from '../data/news'
import { categoryName, formatDate, getNewsPosts, type NewsItem } from '../lib/news'
import { photo } from './photos'

/**
 * Các khối dùng chung cho mục Tin tức & sự kiện (bài viết đăng trong Payload CMS, xem src/lib/news.ts).
 * Tin tức là mục con của trang Hoạt động (chủ dự án yêu cầu 08/12/2026): KHÔNG đưa vào menu chính, menu mobile
 * hay footer. Lối vào: mục "Tin tức & sự kiện" trên /hoat-dong. Breadcrumb: Hoạt động > Tin tức & sự kiện;
 * menu tô mục Hoạt động khi đang ở /tin-tuc.
 */

export const newsHref = (post: NewsItem) => `/tin-tuc/${post.slug}`
export const categoryHref = (slug: string) => `/tin-tuc/danh-muc/${slug}`

/** Ngày + thời gian đọc. Bài chưa rõ ngày thì không hiện ngày. */
export function NewsMeta({ post, withCategory = false }: { post: NewsItem; withCategory?: boolean }) {
  return <p className="news-meta">
    {withCategory ? <Link className="news-cat" href={categoryHref(post.category)}>{categoryName(post.category)}</Link> : null}
    {post.date ? <span><CalendarDays aria-hidden="true" size={15} /><time dateTime={post.date}>{formatDate(post.date)}</time></span> : null}
    <span><Clock aria-hidden="true" size={15} />{post.readingMinutes} phút đọc</span>
  </p>
}

export function NewsCard({ post, sizes = '(max-width: 740px) 92vw, (max-width: 1080px) 45vw, 360px' }: { post: NewsItem; sizes?: string }) {
  const cover = post.cover
  return <article className="news-card">
    <Link href={newsHref(post)} className="news-card-media" tabIndex={-1} aria-hidden="true">
      <Image src={cover.src} alt="" fill sizes={sizes} />
    </Link>
    <div className="news-card-body">
      <p className="news-card-cat">{categoryName(post.category)}</p>
      <h3><Link href={newsHref(post)}>{post.title}</Link></h3>
      <p className="news-card-excerpt">{post.excerpt}</p>
      <NewsMeta post={post} />
    </div>
  </article>
}

export function NewsFeatured({ post }: { post: NewsItem }) {
  const cover = post.cover
  return <article className="news-featured">
    <Link href={newsHref(post)} className="news-featured-media" tabIndex={-1} aria-hidden="true">
      <Image src={cover.src} alt="" fill sizes="(max-width: 960px) 92vw, 640px" />
    </Link>
    <div className="news-featured-body">
      <p className="news-card-cat">Nổi bật · {categoryName(post.category)}</p>
      <h3><Link href={newsHref(post)}>{post.title}</Link></h3>
      <p className="news-card-excerpt">{post.excerpt}</p>
      <NewsMeta post={post} />
      <Link className="link-arrow" href={newsHref(post)}>Đọc bài viết <ChevronRight aria-hidden="true" size={18} /></Link>
    </div>
  </article>
}

/** Nút lọc nhanh theo danh mục (là liên kết tới trang danh mục). */
export async function NewsChips({ current }: { current?: string }) {
  const posts = await getNewsPosts()
  const count = (slug: string) => posts.filter(item => item.category === slug).length
  return <nav className="news-chips" aria-label="Danh mục tin tức">
    <Link href="/tin-tuc" aria-current={!current ? 'page' : undefined}>Tất cả <span>{posts.length}</span></Link>
    {newsCategories.map(item => <Link key={item.slug} href={categoryHref(item.slug)} aria-current={current === item.slug ? 'page' : undefined}>
      {item.name} <span>{count(item.slug)}</span>
    </Link>)}
  </nav>
}

/** Đầu trang tin tức: nền ảnh như PageHero, breadcrumb nhiều cấp. */
export function NewsHero({ title, crumbs, children }: { title: string; crumbs: { href: string; label: string }[]; children: ReactNode }) {
  return <section className="page-hero news-hero" aria-labelledby="page-title">
    <div className="page-hero-media" aria-hidden="true">
      <Image src={photo('a24').src} alt="" fill priority sizes="100vw" />
    </div>
    <div className="wrap page-hero-content">
      <nav className="crumbs" aria-label="Đường dẫn">
        <Link href="/">Trang chủ</Link>
        {crumbs.map(item => <span key={item.href} className="crumb-step"><ChevronRight aria-hidden="true" size={14} /><Link href={item.href}>{item.label}</Link></span>)}
        <ChevronRight aria-hidden="true" size={14} /><span aria-current="page">{title}</span>
      </nav>
      <p className="eyebrow"><span />Tin tức &amp; sự kiện</p>
      <h1 id="page-title">{title}</h1>
      <p className="page-hero-lead">{children}</p>
    </div>
  </section>
}

/** Cột phải trang chi tiết: đúng 3 danh mục kèm số bài, danh mục hiện tại được tô; thêm vài bài mới. */
export async function NewsSidebar({ current, exclude }: { current: string; exclude: string }) {
  const posts = await getNewsPosts()
  const latest = posts.filter(item => item.slug !== exclude).slice(0, 4)
  return <aside className="news-sidebar" aria-label="Danh mục bài viết">
    <div className="news-side-box">
      <h2>Danh mục bài viết</h2>
      <ul className="news-side-cats">
        {newsCategories.map(item => <li key={item.slug}>
          <Link href={categoryHref(item.slug)} aria-current={current === item.slug ? 'true' : undefined}>
            <span>{item.name}</span><span className="news-count">{posts.filter(post => post.category === item.slug).length}</span>
          </Link>
        </li>)}
      </ul>
    </div>
    <div className="news-side-box">
      <h2>Bài mới nhất</h2>
      <ul className="news-side-latest">
        {latest.map(item => <li key={item.slug}>
          <Link href={newsHref(item)}>
            <span className="news-side-thumb"><Image src={item.cover.src} alt="" fill sizes="72px" /></span>
            <span>{item.title}</span>
          </Link>
        </li>)}
      </ul>
    </div>
  </aside>
}
