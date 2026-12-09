import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vi } from '@payloadcms/translations/languages/vi'
import { buildConfig } from 'payload'
import path from 'node:path'
import sharp from 'sharp'
import { Media } from './collections/Media'
import { News } from './collections/News'

/**
 * Payload CMS của V World Group (09/12/2026): CHỈ dùng để đăng Tin tức & sự kiện.
 * Các trang còn lại (Trang chủ, Giới thiệu, Chương trình…) vẫn nằm trong code.
 * Collections: users (đăng nhập), media (ảnh), news (bài viết, có nháp/xuất bản).
 */
export default buildConfig({
  admin: { user: 'users', importMap: { baseDir: path.resolve('src') }, meta: { titleSuffix: ' | V World Group' } },
  secret: process.env.PAYLOAD_SECRET || '',
  db: postgresAdapter({ pool: { connectionString: process.env.DATABASE_URI }, push: process.env.NODE_ENV === 'development' && process.env.LOCAL_SCHEMA_PUSH === 'true' }),
  editor: lexicalEditor(),
  // Trang quản trị tiếng Việt.
  i18n: { supportedLanguages: { vi }, fallbackLanguage: 'vi' },
  // Ảnh tải lên tối đa 12MB (Nginx cho 20MB mỗi yêu cầu).
  upload: { limits: { fileSize: 12 * 1024 * 1024 } },
  sharp,
  collections: [
    {
      slug: 'users',
      labels: { singular: 'Tài khoản', plural: 'Tài khoản' },
      auth: { maxLoginAttempts: 5, lockTime: 10 * 60 * 1000, tokenExpiration: 60 * 60 * 12 },
      admin: { useAsTitle: 'email' },
      access: {
        create: ({ req }) => Boolean(req.user),
        read: ({ req }) => Boolean(req.user),
        update: ({ req }) => Boolean(req.user),
        delete: ({ req }) => Boolean(req.user),
      },
      fields: [],
    },
    Media,
    News,
  ],
  typescript: { outputFile: path.resolve('src/payload-types.ts') },
})
