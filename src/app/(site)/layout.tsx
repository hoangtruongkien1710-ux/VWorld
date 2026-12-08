import type { Metadata } from 'next'
import { Be_Vietnam_Pro } from 'next/font/google'
import type { ReactNode } from 'react'
import { SiteFooter } from '../../components/site'
import { SiteHeader } from '../../components/SiteHeader'
import { KeepPhrases } from '../../components/KeepPhrases'
import { allowIndexing, siteUrl } from '../../components/siteEnv'
import '../../components/vworld.css'

const font = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: { default: 'V World Group | Sinh viên và Doanh nghiệp', template: '%s | V World Group' },
  description: 'V World Group kết nối trường cao đẳng và doanh nghiệp sản xuất qua chương trình Sinh viên và Doanh nghiệp.',
  metadataBase: new URL(siteUrl),
  robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  icons: { icon: '/assets/logo.png' },
}

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="vi" className={font.variable} suppressHydrationWarning>
    <head>
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('reveal-ready')" }} />
    </head>
    <body><SiteHeader /><main id="main" tabIndex={-1}>{children}</main><SiteFooter /><KeepPhrases /></body>
  </html>
}
