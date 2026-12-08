import type { MetadataRoute } from 'next'
import { siteRoutes, siteUrl } from '../components/siteEnv'
import { newsCategories, newsPosts } from '../data/news'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = siteRoutes.map(route => ({
    url: `${siteUrl}${route === '/' ? '' : route}`,
    changeFrequency: 'monthly',
    priority: route === '/' ? 1 : 0.7,
  }))
  const news: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/tin-tuc`, changeFrequency: 'weekly', priority: 0.6 },
    ...newsCategories.map(item => ({ url: `${siteUrl}/tin-tuc/danh-muc/${item.slug}`, changeFrequency: 'weekly' as const, priority: 0.5 })),
    ...newsPosts.map(post => ({ url: `${siteUrl}/tin-tuc/${post.slug}`, changeFrequency: 'monthly' as const, priority: 0.5, ...(post.date ? { lastModified: post.date } : {}) })),
  ]
  return [...pages, ...news]
}
