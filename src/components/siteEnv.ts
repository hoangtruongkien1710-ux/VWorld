/**
 * Cấu hình theo môi trường (đọc lúc build, đổi giá trị thì phải build lại).
 * SITE_URL: địa chỉ gốc của website, ví dụ http://103.180.134.181 hoặc https://ten-mien.vn.
 * SITE_INDEXING=on: cho Google lập chỉ mục. Mặc định tắt (noindex) để dev/thử nghiệm an toàn.
 */
export const siteUrl = (process.env.SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
export const allowIndexing = process.env.SITE_INDEXING === 'on'

export const siteRoutes = ['/', '/gioi-thieu', '/chuong-trinh', '/hoat-dong', '/huong-dan', '/lien-he']
