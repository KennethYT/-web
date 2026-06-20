import type { CollectionConfig } from 'payload'

export const Events: CollectionConfig = {
  slug: 'events',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'startDate', 'location', 'isPublic'],
    group: '內容管理',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) =>
      user?.role === 'admin' || user?.role === 'teacher',
    update: ({ req: { user } }) =>
      user?.role === 'admin' || user?.role === 'teacher',
    delete: ({ req: { user } }) =>
      user?.role === 'admin' || user?.role === 'teacher',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
      label: '活動名稱',
    },
    {
      name: 'description',
      type: 'richText',
      localized: true,
      label: '活動說明',
    },
    {
      name: 'startDate',
      type: 'date',
      required: true,
      label: '開始時間',
      admin: { date: { pickerAppearance: 'dayAndTime' } },
    },
    {
      name: 'endDate',
      type: 'date',
      label: '結束時間',
      admin: { date: { pickerAppearance: 'dayAndTime' } },
    },
    {
      name: 'location',
      type: 'text',
      localized: true,
      label: '地點',
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      label: '封面圖',
    },
    {
      name: 'isPublic',
      type: 'checkbox',
      defaultValue: true,
      label: '公開（顯示於對外網站）',
    },
  ],
}
