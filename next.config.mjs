import { withPayload } from '@payloadcms/next/withPayload'

// NEXT_DIST_DIR cho phép build bản xem thử ra thư mục riêng (ví dụ .next-preview)
// để không đụng .next của dev server đang chạy.
export default withPayload({ devIndicators: false, distDir: process.env.NEXT_DIST_DIR || '.next' })
