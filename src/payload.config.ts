import { postgresAdapter } from '@payloadcms/db-postgres'
import { buildConfig } from 'payload'
import path from 'node:path'

export default buildConfig({
  admin: { user: 'users', importMap: { baseDir: path.resolve('src') } },
  secret: process.env.PAYLOAD_SECRET || '',
  db: postgresAdapter({ pool: { connectionString: process.env.DATABASE_URI }, push: process.env.NODE_ENV === 'development' && process.env.LOCAL_SCHEMA_PUSH === 'true' }),
  collections: [{
    slug: 'users',
    auth: true,
    access: {
      create: ({ req }) => Boolean(req.user),
      read: ({ req }) => Boolean(req.user),
      update: ({ req }) => Boolean(req.user),
      delete: ({ req }) => Boolean(req.user),
    },
    fields: [],
  }],
  typescript: { outputFile: path.resolve('src/payload-types.ts') },
})

