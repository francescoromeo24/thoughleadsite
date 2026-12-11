import type { Metadata } from 'next'
import SitePage from '@/site/SitePage'

export const revalidate = 60

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Which cookies the Mobile Workforce website uses and how to manage them.",
  alternates: { canonical: '/cookies' },
}

export default async function Page() {
  return <SitePage page="cookies"></SitePage>
}
