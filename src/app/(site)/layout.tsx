import type { Metadata } from 'next'
import { Be_Vietnam_Pro } from 'next/font/google'
import type { ReactNode } from 'react'
import { company, email, facebookUrl, phone, SiteFooter, youtubeUrl } from '../../components/site'
import { SiteHeader } from '../../components/SiteHeader'
import { KeepPhrases } from '../../components/KeepPhrases'
import { Analytics } from '../../components/Analytics'
import { allowIndexing, gaId, siteUrl } from '../../components/siteEnv'
import '../../components/vworld.css'

const font = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: { default: 'V World Group | Học nghề vừa học vừa làm cùng doanh nghiệp', template: '%s | V World Group' },
  description: 'V World Group kết nối sinh viên với doanh nghiệp qua chương trình Sinh viên và Doanh nghiệp hệ cao đẳng nghề: 4 ngành, 30% lý thuyết tại trường, 70% thực hành tại doanh nghiệp.',
  metadataBase: new URL(siteUrl),
  robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  icons: { icon: '/assets/logo.png' },
  alternates: { canonical: './' },
  // Xác minh quyền sở hữu với Google Search Console (mã công khai, không phải bí mật).
  verification: { google: 'cKqIPzlqztLBHhW9XkMmwOzazX1tgw1e3keSSPa8JVw' },
  openGraph: {
    type: 'website', locale: 'vi_VN', siteName: 'V World Group',
    title: 'V World Group | Học nghề vừa học vừa làm cùng doanh nghiệp',
    description: 'Chương trình Sinh viên và Doanh nghiệp hệ cao đẳng nghề: học lý thuyết tại trường, thực hành tại doanh nghiệp.',
    images: [{ url: '/assets/og-vworld.jpg', width: 1200, height: 630, alt: 'Hoạt động của V World Group' }],
  },
  twitter: { card: 'summary_large_image', title: 'V World Group | Học nghề vừa học vừa làm cùng doanh nghiệp', images: ['/assets/og-vworld.jpg'] },
}

/** Dữ liệu có cấu trúc cho Google (chỉ thông tin công khai đã có trên website, không thêm số liệu). */
const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: company,
  alternateName: 'V World Group',
  url: siteUrl,
  logo: `${siteUrl}/assets/logo.png`,
  email,
  telephone: `+84${phone.replace(/^0/, '')}`,
  address: { '@type': 'PostalAddress', streetAddress: 'Số 2 TDP. Duệ Bao', addressLocality: 'Phường Tiên Du, TP. Bắc Ninh', addressCountry: 'VN' },
  sameAs: [facebookUrl, youtubeUrl],
}

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="vi" className={font.variable} suppressHydrationWarning>
    <head>
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('reveal-ready')" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }} />
    </head>
    <body><SiteHeader /><main id="main" tabIndex={-1}>{children}</main><SiteFooter /><KeepPhrases /><Analytics id={gaId} /></body>
  </html>
}
