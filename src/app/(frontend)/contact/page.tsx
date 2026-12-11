import type { Metadata } from 'next'
import SitePage from '@/site/SitePage'

export const revalidate = 60

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Alan Gulino about SAP EAM, frontline mobility and AI for maintenance and operations.",
  alternates: { canonical: '/contact' },
}

export default async function Page() {
  return <SitePage page="contact"></SitePage>
}
