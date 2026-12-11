import type { Metadata } from 'next'
import SitePage from '@/site/SitePage'

export const revalidate = 60

export const metadata: Metadata = {
  title: "Topics",
  description: "Coverage areas: SAP EAM, AI for frontline operations, maintenance excellence, asset management and digital supply chain.",
  alternates: { canonical: '/topics' },
}

export default async function Page() {
  return <SitePage page="topics"></SitePage>
}
