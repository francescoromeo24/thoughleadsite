import { unstable_cache } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'
import { ARTICLES_TAG } from '@/collections/Articles'
import type { SiteArticle } from '@/site/SiteApp'

const fmt = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})

// Published articles whose publish time has passed, newest first. Cached and
// tagged; the Articles collection hooks invalidate the tag on every write and
// the short window below lets scheduled articles go live on time.
export const getPublishedArticles = unstable_cache(
  async (): Promise<SiteArticle[]> => {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'articles',
      // Trusted server read; visibility is enforced by the explicit filter below.
      overrideAccess: true,
      draft: false,
      where: {
        and: [
          { _status: { equals: 'published' } },
          { publishAt: { less_than_equal: new Date().toISOString() } },
        ],
      },
      sort: '-publishAt',
      limit: 500,
      depth: 1,
      pagination: false,
    })
    const docs = result.docs
    return docs.flatMap((doc, i) => {
      const image = typeof doc.image === 'object' && doc.image ? doc.image.url : null
      if (!image || doc.number == null) return []
      const audio = typeof doc.audio === 'object' && doc.audio ? doc.audio.url : null
      return [
        {
          id: doc.number,
          title: doc.title,
          excerpt: doc.excerpt,
          image,
          date: fmt.format(new Date(doc.publishAt)),
          isoDate: new Date(doc.publishAt).toISOString(),
          updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : new Date(doc.publishAt).toISOString(),
          readTime: doc.readTime ?? '',
          category: doc.category ?? '',
          author: doc.author ?? 'Alan Gulino',
          featured: i === 0,
          audioUrl: audio ?? null,
          audioDuration: doc.audioDuration ?? '',
          content: doc.content,
        },
      ]
    })
  },
  ['published-articles'],
  { tags: [ARTICLES_TAG], revalidate: 60 },
)

// One published article by its public number, from the same cached list.
export async function getPublishedArticle(number: number): Promise<SiteArticle | null> {
  const articles = await getPublishedArticles()
  return articles.find((a) => a.id === number) ?? null
}
