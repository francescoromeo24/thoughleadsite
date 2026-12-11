import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import SitePage from '@/site/SitePage'
import { JsonLd, absoluteAsset, articleSchema } from '@/site/structuredData'
import { getPublishedArticle, getPublishedArticles } from '@/lib/articles'
import { articleNumberFromSlug, articlePath, articleSlug } from '@/lib/site'

export const revalidate = 60

type Params = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const articles = await getPublishedArticles()
  return articles.map((article) => ({ slug: articleSlug(article) }))
}

async function findArticle(slug: string) {
  const number = articleNumberFromSlug(slug)
  return number == null ? null : getPublishedArticle(number)
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const article = await findArticle(slug)
  if (!article) return {}
  const path = articlePath(article)
  const image = absoluteAsset(article.image)
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: path },
    authors: [{ name: article.author }],
    openGraph: {
      type: 'article',
      url: path,
      title: article.title,
      description: article.excerpt,
      images: [image],
      publishedTime: article.isoDate,
      modifiedTime: article.updatedAt,
      authors: [article.author],
      ...(article.category ? { section: article.category } : {}),
    },
    twitter: { card: 'summary_large_image', title: article.title, description: article.excerpt, images: [image] },
  }
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params
  const article = await findArticle(slug)
  if (!article) notFound()
  // Old or shortened links (/articles/44, an edited title) go to the one canonical URL.
  if (slug !== articleSlug(article)) permanentRedirect(articlePath(article))
  return (
    <SitePage page="home" articleId={article.id}>
      <JsonLd data={articleSchema(article)} />
    </SitePage>
  )
}
