import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import path from 'node:path'
import { Readable } from 'node:stream'
import { mediaDir } from '../../../collections/Media'

/**
 * Phát ảnh tải lên qua Payload (collection `media`) tại /media/<tên tệp>. Ảnh nằm ở MEDIA_DIR (mặc định ./media),
 * ngoài `public/` vì Next không phát tệp thêm vào `public/` sau khi build. Chỉ trả ảnh, chặn đường dẫn ra ngoài thư mục.
 */
export const runtime = 'nodejs'

const types: Record<string, string> = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' }

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const parts = (await params).path.map(part => decodeURIComponent(part))
  const file = path.resolve(mediaDir, ...parts)
  const type = types[path.extname(file).toLowerCase()]
  if (!type || !file.startsWith(mediaDir + path.sep)) return new Response('Not found', { status: 404 })
  try {
    const info = await stat(file)
    if (!info.isFile()) throw new Error('not file')
    return new Response(Readable.toWeb(createReadStream(file)) as ReadableStream, {
      headers: {
        'Content-Type': type,
        'Content-Length': String(info.size),
        'Cache-Control': 'public, max-age=604800, stale-while-revalidate=86400',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch {
    return new Response('Not found', { status: 404 })
  }
}
