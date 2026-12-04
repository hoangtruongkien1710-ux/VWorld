import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { SiteFooter, SiteHeader } from '../../components/site'
import '../../components/vworld.css'

export const metadata: Metadata = {
  title: { default: 'V World Group | Sinh viên và Doanh nghiệp', template: '%s | V World Group' },
  description: 'V World Group kết nối trường cao đẳng và doanh nghiệp sản xuất qua chương trình Sinh viên và Doanh nghiệp.',
  robots: { index: false, follow: false },
  icons: { icon: '/assets/logo.png' },
}

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="vi"><body><SiteHeader /><main id="main" tabIndex={-1}>{children}</main><SiteFooter /></body></html>
}
