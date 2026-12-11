import type { MetadataRoute } from 'next'
import { getPublishedArticles } from '@/lib/articles'
import { PAGE_PATHS, absoluteUrl, articlePath } from '@/lib/site'

export const revalidate = 300

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getPublishedArticles()
  const latest = articles[0]?.updatedAt ? new Date(articles[0].updatedAt) : new Date()
  const pages: MetadataRoute.Sitemap = Object.values(PAGE_PATHS).map((path) => ({
    url: absoluteUrl(path),
    lastModified: path === '/' || path === '/articles' ? latest : undefined,
    changeFrequency: path === '/' || path === '/articles' ? 'weekly' : 'yearly',
    priority: path === '/' ? 1 : path === '/articles' ? 0.8 : 0.3,
  }))
  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
    url: absoluteUrl(articlePath(article)),
    lastModified: new Date(article.updatedAt || article.isoDate),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))
  return [...pages, ...articleEntries]
}
