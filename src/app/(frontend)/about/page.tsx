import type { Metadata } from 'next'
import SitePage from '@/site/SitePage'
import { JsonLd, personSchema } from '@/site/structuredData'

export const revalidate = 60

export const metadata: Metadata = {
  title: "About Alan Gulino",
  description: "Alan Gulino is Director of Business Development and Chief Sales Officer at 2BM Software, writing about SAP EAM and AI-driven frontline operations.",
  alternates: { canonical: '/about' },
}

export default async function Page() {
  return <SitePage page="about">
      <JsonLd data={personSchema} />
    </SitePage>
}
