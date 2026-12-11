import type { Metadata } from 'next'
import SitePage from '@/site/SitePage'
import { JsonLd, personSchema, websiteSchema } from '@/site/structuredData'
import { SITE_DESCRIPTION, SITE_TITLE } from '@/lib/site'

// Scheduled articles appear within a minute of their publish time.
export const revalidate = 60

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  alternates: { canonical: '/' },
}

export default async function HomePage() {
  return (
    <SitePage page="home">
      <JsonLd data={[websiteSchema, personSchema]} />
    </SitePage>
  )
}
