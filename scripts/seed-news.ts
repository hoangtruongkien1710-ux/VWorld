/**
 * Chuyển 11 bài MẪU (src/data/news.ts) vào Payload để có sẵn nội dung khi chuyển Tin tức sang Payload.
 * Chạy một lần (máy dev hoặc VPS, sau `payload migrate`):  npx payload run scripts/seed-news.ts
 * Bỏ qua bài đã có (theo đường dẫn) và ảnh đã có (theo tên tệp), nên chạy lại không bị trùng.
 * Ảnh lấy từ public/assets/album (đã có chú thích trong album.json). Bài được tạo ở trạng thái Đã xuất bản.
 */
import config from '@payload-config'
import { getPayload } from 'payload'
import path from 'node:path'
import { newsPosts, type NewsBlock } from '../src/data/news'
import { photo } from '../src/components/photos'

const payload = await getPayload({ config })

const base = { direction: 'ltr' as const, format: '' as const, indent: 0, version: 1 }
const text = (value: string) => ({ type: 'text', text: value, format: 0, detail: 0, mode: 'normal', style: '', version: 1 })

const mediaIds = new Map<string, number>()
async function media(id: string) {
  if (mediaIds.has(id)) return mediaIds.get(id)!
  const info = photo(id)
  const filename = path.basename(info.src)
  const found = await payload.find({ collection: 'media', where: { filename: { equals: filename } }, limit: 1 })
  const doc = found.docs[0] ?? await payload.create({
    collection: 'media', data: { alt: info.caption || 'Ảnh hoạt động V World Group' },
    filePath: path.resolve('public', info.src.replace(/^\//, '')),
  })
  mediaIds.set(id, doc.id)
  return doc.id
}

async function node(block: NewsBlock) {
  switch (block.type) {
    case 'h2': return { ...base, type: 'heading', tag: 'h2', children: [text(block.text)] }
    case 'list': return { ...base, type: 'list', listType: 'bullet', tag: 'ul', start: 1, children: block.items.map((item, i) => ({ ...base, type: 'listitem', value: i + 1, children: [text(item)] })) }
    case 'highlight': return { ...base, type: 'quote', children: [text(block.text)] }
    case 'image': return { type: 'upload', version: 3, format: '', id: `seed-${block.id}`, fields: null, relationTo: 'media', value: await media(block.id) }
    default: return { ...base, type: 'paragraph', textFormat: 0, textStyle: '', children: [text(block.text)] }
  }
}

let created = 0
// Tạo từ bài cuối lên bài đầu để bài đầu danh sách là bài mới nhất (website sắp xếp mới đăng trước).
for (const post of [...newsPosts].reverse()) {
  const exists = await payload.find({ collection: 'news', where: { slug: { equals: post.slug } }, limit: 1, draft: true })
  if (exists.docs.length) continue
  const children = []
  for (const block of post.content) children.push(await node(block))
  const inline = new Set(post.content.flatMap(block => block.type === 'image' ? [block.id] : []))
  const gallery = []
  for (const id of post.gallery.filter(id => id !== post.cover && !inline.has(id))) gallery.push({ image: await media(id) })
  await payload.create({
    collection: 'news',
    data: {
      title: post.title, slug: post.slug, category: post.category, excerpt: post.excerpt,
      ...(post.date ? { date: `${post.date}T12:00:00.000Z` } : {}),
      cover: await media(post.cover), gallery, _status: 'published',
      content: { root: { ...base, type: 'root', children } } as never,
    },
  })
  created++
  await new Promise(resolve => setTimeout(resolve, 50))
}
console.log(`Đã tạo ${created} bài, ${mediaIds.size} ảnh dùng trong bài.`)
process.exit(0)
