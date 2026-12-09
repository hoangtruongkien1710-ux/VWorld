import type { CollectionConfig } from 'payload'
import path from 'node:path'

/** Thư mục lưu ảnh tải lên (ngoài `public/`). Website phát ảnh qua route /media/[...path]. */
export const mediaDir = process.env.MEDIA_DIR ? path.resolve(process.env.MEDIA_DIR) : path.resolve('media')

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Ảnh', plural: 'Thư viện ảnh' },
  admin: { useAsTitle: 'alt', group: 'Tin tức' },
  upload: {
    staticDir: mediaDir,
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
    // Giới hạn ảnh tải lên 12MB (ảnh chụp điện thoại). Website tự thu nhỏ khi hiển thị (next/image).
  },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'alt', type: 'text', required: true, label: 'Chú thích ảnh', admin: { description: 'Ghi ngắn ảnh nói về gì (hiện dưới ảnh và đọc cho người khiếm thị). Ghi rõ trường/sự kiện nếu biết chắc.' } },
  ],
  hooks: {
    afterRead: [({ doc }) => {
      // Địa chỉ ảnh công khai do route /media phát, không đi qua /api (Nginx có thể chặn /api).
      if (doc?.filename) doc.url = `/media/${encodeURIComponent(doc.filename)}`
      return doc
    }],
  },
}
