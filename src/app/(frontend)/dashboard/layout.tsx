import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Article dashboard',
  robots: { index: false, follow: false },
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-gray-50 text-gray-900">{children}</div>
}
