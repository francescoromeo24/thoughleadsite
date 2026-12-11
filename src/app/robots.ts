import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// All crawlers, AI crawlers included, may read the public site, including
// article images and MP3s (served under /api/media). The CMS and the editor
// dashboard stay out of search results.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/dashboard', '/dashboard-api'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
