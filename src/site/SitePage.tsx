import React from 'react'
import SiteApp, { type SiteArticle } from '@/site/SiteApp'
import { getPublishedArticles } from '@/lib/articles'
import type { SitePage as SitePageName } from '@/lib/site'

// Server entry for every public view. Rendering SiteApp with the right
// starting view means the HTML sent to the browser (and to crawlers that do
// not run JavaScript) already contains that view's content.
export default async function SitePage({
  page = 'home',
  articleId = null,
  articles: preloaded,
  children,
}: {
  page?: SitePageName
  articleId?: number | null
  articles?: SiteArticle[]
  children?: React.ReactNode
}) {
  const articles = preloaded ?? (await getPublishedArticles())
  if (articles.length === 0) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6 text-center">
        <div>
          <h1 className="text-2xl font-bold">No articles published yet</h1>
          <p className="mt-2 text-gray-600">Check back soon.</p>
        </div>
      </main>
    )
  }
  return (
    <>
      {children}
      <SiteApp articles={articles} initialPage={page} initialArticleId={articleId} />
    </>
  )
}
