import type { CollectionConfig } from 'payload'

// Private dashboard editors. Kept separate from `admins` (Figma-managed Payload
// Admin accounts): these users can never open /admin and cannot sign up
// publicly. The first account is created from DASHBOARD_EMAIL / DASHBOARD_PASSWORD
// on its first successful sign-in (see src/lib/app-auth.ts).
const isEditor = ({ req }: { req: { user?: { collection?: string; id?: string | number } | null } }) =>
  req.user?.collection === 'users' ? { id: { equals: req.user.id } } : false

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Dashboard editor', plural: 'Dashboard editors' },
  admin: { hidden: true, useAsTitle: 'email' },
  auth: { tokenExpiration: 60 * 60 * 12, maxLoginAttempts: 8, lockTime: 10 * 60 * 1000 },
  access: {
    admin: () => false,
    create: () => false,
    delete: () => false,
    read: isEditor,
    update: isEditor,
  },
  fields: [{ name: 'name', type: 'text' }],
}
