/**
 * Đăng 20 bài danh mục "Hướng nghiệp" (viết sẵn trong scripts/huong-nghiep/part*.ts) vào Payload.
 * Chạy một lần sau `payload migrate` (máy dev hoặc VPS):  npx payload run scripts/seed-huong-nghiep.ts
 * Bỏ qua bài đã có (theo đường dẫn) và ảnh đã có (theo tên tệp), nên chạy lại không bị trùng.
 * Ảnh nằm ở public/assets/huong-nghiep (Wikimedia Commons, ghi công cuối mỗi bài, chi tiết trong kehoach.md).
 * Chỉ ghi nội dung hướng nghiệp chung; không số liệu, không cam kết. Bài được tạo ở trạng thái Đã xuất bản.
 */
import config from '@payload-config'
import { getPayload } from 'payload'
import path from 'node:path'
import { hnImages } from './huong-nghiep/images'
import { part1 } from './huong-nghiep/part1'
import { part2 } from './huong-nghiep/part2'
import { part3 } from './huong-nghiep/part3'
import { part4 } from './huong-nghiep/part4'
import type { Article, Block } from './huong-nghiep/types'

const articles: Article[] = [...part1, ...part2, ...part3, ...part4]
const payload = await getPayload({ config })

const base = { direction: 'ltr' as const, format: '' as const, indent: 0, version: 1 }
const text = (value: string, format = 0) => ({ type: 'text', text: value, format, detail: 0, mode: 'normal', style: '', version: 1 })
const link = (label: string, url: string) => ({
  type: 'link', version: 3, format: '', indent: 0, direction: 'ltr', id: Math.random().toString(36).slice(2, 12),
  fields: { linkType: 'custom', newTab: /^https?:/.test(url), url }, children: [text(label)],
})

/** Đổi "[chữ](đường dẫn)" trong đoạn văn thành nút liên kết của trình soạn thảo. */
function inline(value: string) {
  const out: unknown[] = []
  let last = 0
  for (const match of value.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) {
    if (match.index > last) out.push(text(value.slice(last, match.index)))
    out.push(link(match[1], match[2]))
    last = match.index + match[0].length
  }
  if (last < value.length) out.push(text(value.slice(last)))
  return out
}

function node(block: Block) {
  switch (block[0]) {
    case 'h2': return { ...base, type: 'heading', tag: 'h2', children: [text(block[1])] }
    case 'ul': return { ...base, type: 'list', listType: 'bullet', tag: 'ul', start: 1, children: block[1].map((item, i) => ({ ...base, type: 'listitem', value: i + 1, children: inline(item) })) }
    case 'quote': return { ...base, type: 'quote', children: [text(block[1])] }
    default: return { ...base, type: 'paragraph', textFormat: 0, textStyle: '', children: inline(block[1]) }
  }
}

/** Dòng ghi công ảnh theo giấy phép, in nghiêng cuối bài. */
function credit(article: Article) {
  const info = hnImages[article.image]
  const label = info.credit.replace(/, Wikimedia Commons$/, '')
  return { ...base, type: 'paragraph', textFormat: 2, textStyle: '', children: [text(`${label}, `, 2), link('Wikimedia Commons', info.page)] }
}

const mediaIds = new Map<string, number>()
async function media(article: Article) {
  const info = hnImages[article.image]
  if (mediaIds.has(info.file)) return mediaIds.get(info.file)!
  const found = await payload.find({ collection: 'media', where: { filename: { equals: info.file } }, limit: 1 })
  const doc = found.docs[0] ?? await payload.create({
    collection: 'media', data: { alt: article.alt },
    filePath: path.resolve('public/assets/huong-nghiep', info.file),
  })
  mediaIds.set(info.file, doc.id)
  return doc.id
}

let created = 0
// Tạo từ bài cuối lên bài đầu để bài số 1 là bài mới nhất (website sắp xếp mới đăng trước).
for (const article of [...articles].reverse()) {
  const exists = await payload.find({ collection: 'news', where: { slug: { equals: article.slug } }, limit: 1, draft: true })
  if (exists.docs.length) continue
  const children = [...article.body.map(node), credit(article)]
  await payload.create({
    collection: 'news',
    data: {
      title: article.title, slug: article.slug, category: 'huong-nghiep', excerpt: article.excerpt,
      cover: await media(article), gallery: [], _status: 'published',
      content: { root: { ...base, type: 'root', children } } as never,
    },
  })
  created++
  await new Promise(resolve => setTimeout(resolve, 50))
}
console.log(`Đã tạo ${created}/${articles.length} bài Hướng nghiệp.`)
process.exit(0)
