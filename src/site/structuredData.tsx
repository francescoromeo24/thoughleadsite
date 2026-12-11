import React from 'react'
import type { SiteArticle } from '@/site/SiteApp'
import {
  AUTHOR_NAME,
  AUTHOR_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  articlePath,
} from '@/lib/site'

export function absoluteAsset(src: string): string {
  return /^https?:\/\//.test(src) ? src : `${SITE_URL}${src.startsWith('/') ? '' : '/'}${src}`
}

export const personSchema = {
  '@type': 'Person',
  '@id': `${SITE_URL}/about#alan-gulino`,
  name: AUTHOR_NAME,
  jobTitle: 'Director of Business Development & Chief Sales Officer',
  worksFor: { '@type': 'Organization', name: '2BM Software', url: 'https://2bmsoftware.com' },
  url: absoluteUrl('/about'),
  image: absoluteAsset('/Alan_Gulino-cropped-1.png'),
  sameAs: [AUTHOR_URL],
}

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: 'en',
  author: { '@id': personSchema['@id'] },
}

export function articleSchema(article: SiteArticle) {
  const url = absoluteUrl(articlePath(article))
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: article.title,
    description: article.excerpt,
    image: [absoluteAsset(article.image)],
    datePublished: article.isoDate,
    dateModified: article.updatedAt || article.isoDate,
    author: personSchema,
    publisher: { '@id': personSchema['@id'] },
    mainEntityOfPage: url,
    isPartOf: { '@id': websiteSchema['@id'] },
    ...(article.category ? { articleSection: article.category } : {}),
    ...(article.audioUrl
      ? { audio: { '@type': 'AudioObject', contentUrl: absoluteAsset(article.audioUrl), encodingFormat: 'audio/mpeg' } }
      : {}),
  }
}

// Server-rendered JSON-LD block. `<` is escaped so article text can never
// close the script tag.
export function JsonLd({ data }: { data: object | object[] }) {
  const graph = { '@context': 'https://schema.org', '@graph': Array.isArray(data) ? data : [data] }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }}
    />
  )
}
