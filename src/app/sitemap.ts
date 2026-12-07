import type { MetadataRoute } from 'next'
import { siteRoutes, siteUrl } from '../components/siteEnv'

export default function sitemap(): MetadataRoute.Sitemap {
  return siteRoutes.map(route => ({
    url: `${siteUrl}${route === '/' ? '' : route}`,
    changeFrequency: 'monthly',
    priority: route === '/' ? 1 : 0.7,
  }))
}
