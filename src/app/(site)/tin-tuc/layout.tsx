import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { allowIndexing, newsIndexable } from '../../../components/siteEnv'

// Tin tức hiện là dữ liệu MẪU (src/data/news.ts): không cho Google lập chỉ mục cho tới khi thay bằng bài thật
// và đặt NEWS_INDEXING=on (xem siteEnv.ts). Vẫn cho đi theo liên kết (follow).
export const metadata: Metadata = { robots: { index: allowIndexing && newsIndexable, follow: true } }

export default function NewsLayout({ children }: { children: ReactNode }) {
  return children
}
