import { cookies } from 'next/headers'
import { JWTAuthentication, type Payload } from 'payload'
import { getPayloadClient } from '@/lib/payload'

const COOKIE = 'app-session'
const MAX_AGE = 60 * 60 * 12

type AppCollection = 'users'

// Email/password auth for the private dashboard. Uses its own `app-session`
// cookie so it never interferes with Payload Admin (Figma SSO) sessions.
export function createAppAuth(collection: AppCollection) {
  // The first editor account is created from the env values the owner provided.
  async function bootstrap(payload: Payload, email: string, password: string) {
    const envEmail = process.env.DASHBOARD_EMAIL?.trim().toLowerCase()
    const envPassword = process.env.DASHBOARD_PASSWORD
    if (!envEmail || !envPassword) return
    if (email !== envEmail || password !== envPassword) return
    const existing = await payload.find({
      collection,
      where: { email: { equals: email } },
      limit: 1,
      depth: 0,
      overrideAccess: true, // first-account bootstrap runs before any user exists
    })
    if (existing.docs.length > 0) return
    await payload.create({
      collection,
      data: { email, password, name: 'Editor' },
      overrideAccess: true,
    })
  }

  return {
    async login(rawEmail: string, password: string) {
      const email = rawEmail.trim().toLowerCase()
      if (!email || !password) return null
      const payload = await getPayloadClient()
      await bootstrap(payload, email, password)
      try {
        const result = await payload.login({ collection, data: { email, password } })
        if (!result.token) return null
        ;(await cookies()).set(COOKIE, result.token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          path: '/',
          maxAge: MAX_AGE,
        })
        return result.user
      } catch {
        return null
      }
    },
    async logout() {
      ;(await cookies()).delete(COOKIE)
    },
    async getCurrentUser() {
      const token = (await cookies()).get(COOKIE)?.value
      if (!token) return null
      const payload = await getPayloadClient()
      // Verify only the app token with Payload's JWT strategy, so a CMS-admin
      // cookie (or the Figma SSO strategy) can never resolve this session.
      const { user } = await JWTAuthentication({
        headers: new Headers({ Authorization: `JWT ${token}` }),
        payload,
      })
      if (!user || user.collection !== collection) return null
      return user
    },
  }
}

export const dashboardAuth = createAppAuth('users')
