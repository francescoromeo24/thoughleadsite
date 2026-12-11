import { getPublishedArticles } from '@/lib/articles'
import { AUTHOR_NAME, SITE_DESCRIPTION, SITE_NAME, absoluteUrl, articlePath } from '@/lib/site'

export const revalidate = 300

// llms.txt (https://llmstxt.org): a plain-text map of the site for AI tools.
export async function GET() {
  const articles = await getPublishedArticles()
  const lines = [
    `# ${SITE_NAME} by ${AUTHOR_NAME}`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    `${AUTHOR_NAME} is Director of Business Development and Chief Sales Officer at 2BM Software. Every article below is a full server-rendered page; an MP3 audio version is linked on the page where one exists.`,
    '',
    '## Articles',
    '',
    ...articles.map((a) => `- [${a.title}](${absoluteUrl(articlePath(a))}): ${a.excerpt.replace(/\s+/g, ' ').trim()} (${a.date})`),
    '',
    '## About',
    '',
    `- [About ${AUTHOR_NAME}](${absoluteUrl('/about')})`,
    `- [All articles](${absoluteUrl('/articles')})`,
    `- [Topics](${absoluteUrl('/topics')})`,
    '',
  ]
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
