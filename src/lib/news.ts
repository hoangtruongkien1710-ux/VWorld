import { cache } from 'react'
import config from '@payload-config'
import { getPayload } from 'payload'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import type { Media, News } from '../payload-types'
import type { AlbumPhoto } from '../components/photos'
import { photo } from '../components/photos'
import { newsCategories, newsPosts as mockPosts, type NewsBlock } from '../data/news'

/**
 * Nguồn dữ liệu Tin tức & sự kiện (09/12/2026): đọc bài ĐÃ XUẤT BẢN từ Payload CMS (collection `news`).
 * Máy dev không có cơ sở dữ liệu (hoặc đặt NEWS_SOURCE=static) thì dùng bài mẫu trong src/data/news.ts để
 * vẫn sửa được giao diện. Trên máy chủ thật (production) lỗi cơ sở dữ liệu thì trả danh sách rỗng, không hiện bài mẫu.
 */

export type NewsBody = { kind: 'blocks'; blocks: NewsBlock[] } | { kind: 'lexical'; data: SerializedEditorState }

export type NewsItem = {
  slug: string
  title: string
  excerpt: string
  category: string
  /** yyyy-mm-dd, chỉ khi biết chắc. */
  date?: string
  readingMinutes: number
  cover: AlbumPhoto
  /** Ảnh đầu bài: ảnh đại diện + ảnh thêm (chạy slide khi ≥ 2 ảnh). */
  slides: AlbumPhoto[]
  body: NewsBody
}

const words = (text: string) => text.split(/\s+/).filter(Boolean).length
const minutes = (count: number) => Math.max(1, Math.round(count / 200))

function lexicalText(node: unknown): string {
  if (!node || typeof node !== 'object') return ''
  const item = node as { text?: unknown; children?: unknown[] }
  return [typeof item.text === 'string' ? item.text : '', ...(item.children ?? []).map(lexicalText)].join(' ')
}

export function mediaPhoto(media: number | Media | null | undefined): AlbumPhoto | null {
  if (!media || typeof media !== 'object' || !media.url) return null
  return { id: media.filename ?? String(media.id), src: media.url, width: media.width || 1600, height: media.height || 1000, caption: media.alt ?? '' }
}

function fromPayload(doc: News): NewsItem | null {
  const cover = mediaPhoto(doc.cover)
  if (!cover) return null
  const extra = (doc.gallery ?? []).flatMap(item => mediaPhoto(item.image) ?? [])
  const data = doc.content as unknown as SerializedEditorState
  return {
    slug: doc.slug,
    title: doc.title,
    excerpt: doc.excerpt,
    category: doc.category,
    date: doc.date ? doc.date.slice(0, 10) : undefined,
    readingMinutes: minutes(words(`${doc.title} ${doc.excerpt} ${lexicalText(data?.root)}`)),
    cover,
    slides: [cover, ...extra],
    body: { kind: 'lexical', data },
  }
}

function fromMock(): NewsItem[] {
  return mockPosts.map(post => {
    const inline = new Set(post.content.flatMap(block => block.type === 'image' ? [block.id] : []))
    const cover = photo(post.cover)
    const slides = post.gallery.filter(id => !inline.has(id)).map(photo)
    return {
      slug: post.slug, title: post.title, excerpt: post.excerpt, category: post.category, date: post.date,
      readingMinutes: post.readingMinutes, cover, slides: slides.length ? slides : [cover],
      body: { kind: 'blocks', blocks: post.content },
    }
  })
}

/** Tất cả bài đã xuất bản, mới đăng trước. Gộp lời gọi trong cùng một lần dựng trang. */
export const getNewsPosts = cache(async (): Promise<NewsItem[]> => {
  if (process.env.NEWS_SOURCE === 'static') return fromMock()
  try {
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'news', depth: 2, limit: 500, pagination: false, sort: '-createdAt',
      where: { _status: { equals: 'published' } }, overrideAccess: false,
    })
    return result.docs.flatMap(doc => fromPayload(doc) ?? [])
  } catch (error) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[tin-tuc] không đọc được Payload, dùng bài mẫu:', (error as Error).message?.slice(0, 120))
      return fromMock()
    }
    console.error('[tin-tuc] không đọc được Payload:', (error as Error).name)
    return []
  }
})

export const getNewsPost = async (slug: string) => (await getNewsPosts()).find(post => post.slug === slug)
export const postsInCategory = async (slug: string) => (await getNewsPosts()).filter(post => post.category === slug)

export const categoryName = (slug: string) => newsCategories.find(item => item.slug === slug)?.name ?? ''
export const formatDate = (iso?: string) => iso ? iso.split('-').reverse().join('/') : ''
