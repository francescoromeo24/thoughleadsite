// Public site constants and URL helpers. Shared by server routes (metadata,
// sitemap, redirects) and the client app (links and history navigation), so
// it must stay free of server-only imports.

// Canonical origin for every absolute URL (canonical tags, sitemap, JSON-LD).
// Hard-coded on purpose: FIGMA_PUBLIC_URL can be a figma.site preview host,
// and search engines must only ever see the real domain.
export const SITE_URL = 'https://alangulino.com'

export const SITE_NAME = 'Mobile Workforce'
export const SITE_TITLE = 'Mobile Workforce – SAP frontline and industrial AI briefings by Alan Gulino'
export const SITE_DESCRIPTION =
  'Briefings by Alan Gulino on SAP EAM, AI for frontline operations, maintenance excellence, asset management and digital supply chain.'
export const AUTHOR_NAME = 'Alan Gulino'
export const AUTHOR_URL = 'https://www.linkedin.com/in/alangulino/'

export const PAGE_PATHS = {
  home: '/',
  articles: '/articles',
  topics: '/topics',
  about: '/about',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
  cookies: '/cookies',
} as const

export type SitePage = keyof typeof PAGE_PATHS

export function pagePath(page: string): string {
  return PAGE_PATHS[page as SitePage] ?? '/'
}

export function pageFromPath(pathname: string): SitePage {
  const clean = pathname.replace(/\/+$/, '') || '/'
  const match = (Object.keys(PAGE_PATHS) as SitePage[]).find((p) => PAGE_PATHS[p] === clean)
  return match ?? 'home'
}

// Article URLs are /articles/<number>-<title-slug>. The number is the stable
// key (it never changes, so old ?article=N links keep resolving); the title part
// is for readers and search engines. If a title is edited, the old URL
// redirects to the new one.
export function slugify(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/g, '')
}

export function articleSlug(article: { id: number; title: string }): string {
  const titlePart = slugify(article.title)
  return titlePart ? `${article.id}-${titlePart}` : String(article.id)
}

export function articlePath(article: { id: number; title: string }): string {
  return `/articles/${articleSlug(article)}`
}

export function articleNumberFromSlug(slug: string): number | null {
  const match = /^(\d+)(?:-|$)/.exec(slug)
  return match ? Number(match[1]) : null
}

export function absoluteUrl(path: string): string {
  return path === '/' ? SITE_URL : `${SITE_URL}${path}`
}
