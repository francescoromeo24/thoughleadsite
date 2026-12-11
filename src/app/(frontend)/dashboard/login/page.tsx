import { redirect } from 'next/navigation'
import { dashboardAuth } from '@/lib/app-auth'
import { LoginForm } from '@/dashboard/LoginForm'

export default async function LoginPage() {
  if (await dashboardAuth.getCurrentUser()) redirect('/dashboard')
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
        <h1 className="text-2xl font-bold tracking-tight">Article dashboard</h1>
        <p className="mt-1 mb-6 text-sm text-gray-600">Sign in to add and schedule articles.</p>
        <LoginForm />
      </div>
    </main>
  )
}
