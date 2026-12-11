import type { Access, CollectionConfig } from 'payload'

import { createFolderField, createTagField } from 'payload'

// CMS admins and dashboard editors may manage uploads; everyone may read them.
const isStaff: Access = ({ req }) => req.user?.collection === 'admins' || req.user?.collection === 'users'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    createFolderField({ relationTo: 'folders' }),
    createTagField({ relationTo: 'tags' }),
  ],
  upload: true,
}
