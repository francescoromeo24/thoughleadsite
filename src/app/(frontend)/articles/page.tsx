import type { Metadata } from 'next'
import SitePage from '@/site/SitePage'

export const revalidate = 60

export const metadata: Metadata = {
  title: "All articles",
  description: "The complete archive of Alan Gulino's briefings on SAP EAM, AI for frontline operations, maintenance and asset management.",
  alternates: { canonical: '/articles' },
}

export default async function Page() {
  return <SitePage page="articles"></SitePage>
}
