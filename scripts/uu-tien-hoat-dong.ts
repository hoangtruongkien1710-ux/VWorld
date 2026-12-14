/**
 * Đưa các bài hoạt động của công ty (không thuộc Hướng nghiệp/Tuyển sinh) lên đầu danh sách Tin tức.
 * Website xếp theo ngày tạo, nên script này đặt lại ngày tạo của các bài đó thành mới hơn bài Hướng nghiệp,
 * giữ nguyên thứ tự tương đối giữa chúng. Chạy lại không hại: npx payload run scripts/uu-tien-hoat-dong.ts
 */
import config from '@payload-config'
import { getPayload } from 'payload'

const payload = await getPayload({ config })
const all = await payload.find({ collection: 'news', limit: 500, pagination: false, sort: '-createdAt', depth: 0, draft: false })
const company = all.docs.filter(d => d.category !== 'huong-nghiep' && d.category !== 'tuyen-sinh')
const start = Date.now()
// company đang sắp mới → cũ; gán ngày giảm dần, cách nhau 1 phút, đều sau bài Hướng nghiệp
for (const [i, doc] of company.entries()) {
  await payload.update({
    collection: 'news', id: doc.id, depth: 0, overrideAccess: true,
    data: { createdAt: new Date(start - i * 60_000).toISOString() } as never,
  })
}
console.log(`Đã đưa ${company.length} bài hoạt động lên đầu.`)
process.exit(0)
