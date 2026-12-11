import type { Metadata } from 'next'
import SitePage from '@/site/SitePage'

export const revalidate = 60

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Mobile Workforce by Alan Gulino collects, uses and protects personal data.",
  alternates: { canonical: '/privacy' },
}

export default async function Page() {
  return <SitePage page="privacy"></SitePage>
}
