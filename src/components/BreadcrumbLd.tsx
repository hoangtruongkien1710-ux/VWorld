import { siteUrl } from './siteEnv'

/** Dữ liệu có cấu trúc BreadcrumbList: Google hiện đường dẫn "Trang chủ › Tên trang" trong kết quả tìm kiếm. */
export function BreadcrumbLd({ name, path }: { name: string; path: string }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: siteUrl },
      { '@type': 'ListItem', position: 2, name, item: `${siteUrl}${path}` },
    ],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\u003c') }} />
}
