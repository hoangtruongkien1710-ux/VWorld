import type { MetadataRoute } from 'next'
import { newsIndexable, siteRoutes, siteUrl } from '../components/siteEnv'
import { newsCategories } from '../data/news'
import { getNewsPosts } from '../lib/news'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = siteRoutes.map(route => ({
    url: `${siteUrl}${route === '/' ? '' : route}`,
    changeFrequency: 'monthly',
    priority: route === '/' ? 1 : 0.7,
  }))
  if (!newsIndexable) return pages // tin mẫu/chưa bật: chưa đưa vào sơ đồ trang
  const newsPosts = await getNewsPosts()
  const news: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/tin-tuc`, changeFrequency: 'weekly', priority: 0.6 },
    ...newsCategories.map(item => ({ url: `${siteUrl}/tin-tuc/danh-muc/${item.slug}`, changeFrequency: 'weekly' as const, priority: 0.5 })),
    ...newsPosts.map(post => ({ url: `${siteUrl}/tin-tuc/${post.slug}`, changeFrequency: 'monthly' as const, priority: 0.5, ...(post.date ? { lastModified: post.date } : {}) })),
  ]
  return [...pages, ...news]
}
