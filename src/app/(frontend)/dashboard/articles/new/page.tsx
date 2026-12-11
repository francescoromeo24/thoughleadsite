import { redirect } from 'next/navigation'
import { dashboardAuth } from '@/lib/app-auth'
import { ArticleForm } from '@/dashboard/ArticleForm'

export default async function NewArticlePage() {
  if (!(await dashboardAuth.getCurrentUser())) redirect('/dashboard/login')
  return <ArticleForm />
}
