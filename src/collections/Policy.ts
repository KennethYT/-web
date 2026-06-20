import type { CollectionConfig } from 'payload'
import { slugHook } from '../hooks/generateSlug'

export const Policy: CollectionConfig = {
  slug: 'policy',
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    beforeValidate: [slugHook('name')],
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'title', 'createdAt'],
  },
  fields: [
    {
      name: 'name',
      label: '名稱',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      label: 'Slug',
      type: 'text',
      unique: true,
      index: true,
      required: true,
    },
    {
      name: 'title',
      label: '標題',
      type: 'text',
      required: true,
    },
    {
      name: 'content',
      label: '內容',
      type: 'richText',
      required: true,
    },
  ],
  timestamps: true,
}
