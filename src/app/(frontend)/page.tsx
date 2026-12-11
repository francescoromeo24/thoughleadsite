import SiteApp from '@/site/SiteApp'
import { getPublishedArticles } from '@/lib/articles'

// Scheduled articles appear within a minute of their publish time.
export const revalidate = 60

export default async function HomePage() {
  const articles = await getPublishedArticles()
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
  return <SiteApp articles={articles} />
}
