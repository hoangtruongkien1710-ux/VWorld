import { RichText, LinkJSXConverter, type JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'
import type { SerializedUploadNode } from '@payloadcms/richtext-lexical'
import type { Media } from '../payload-types'
import { FramedPhoto } from './blocks'
import { photo } from './photos'
import { mediaPhoto, type NewsBody } from '../lib/news'

const sizes = '(max-width: 960px) 92vw, 760px'

/** Ảnh chèn trong bài và liên kết tới bài khác dùng giao diện của website (khung ảnh + chú thích). */
const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...LinkJSXConverter({
    internalDocToHref: ({ linkNode }) => {
      const doc = linkNode.fields.doc?.value as { slug?: string } | undefined
      return linkNode.fields.doc?.relationTo === 'news' && doc?.slug ? `/tin-tuc/${doc.slug}` : '/tin-tuc'
    },
  }),
  upload: ({ node }: { node: SerializedUploadNode }) => {
    const image = mediaPhoto(node.value as Media)
    return image ? <FramedPhoto photo={image} sizes={sizes} /> : null
  },
  // Trích dẫn trong trình soạn thảo hiện thành câu nhấn của bài.
  quote: ({ node, nodesToJSX }) => <p className="news-highlight">{nodesToJSX({ nodes: node.children })}</p>,
})

/** Thân bài: bài mẫu (khối p/h2/ảnh/danh sách/câu nhấn) hoặc nội dung soạn trong Payload (Lexical). */
export function NewsContent({ body }: { body: NewsBody }) {
  if (body.kind === 'lexical') return <RichText className="news-content" data={body.data} converters={converters} disableIndent disableTextAlign />
  return <div className="news-content">
    {body.blocks.map((block, i) => {
      switch (block.type) {
        case 'h2': return <h2 key={i}>{block.text}</h2>
        case 'image': return <FramedPhoto key={i} photo={photo(block.id)} sizes={sizes} />
        case 'list': return <ul key={i} className="news-list">{block.items.map(item => <li key={item}>{item}</li>)}</ul>
        case 'highlight': return <p key={i} className="news-highlight">{block.text}</p>
        default: return <p key={i}>{block.text}</p>
      }
    })}
  </div>
}
