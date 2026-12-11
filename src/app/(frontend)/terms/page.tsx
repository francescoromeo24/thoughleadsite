import type { Metadata } from 'next'
import SitePage from '@/site/SitePage'

export const revalidate = 60

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the Mobile Workforce website by Alan Gulino.",
  alternates: { canonical: '/terms' },
}

export default async function Page() {
  return <SitePage page="terms"></SitePage>
}
