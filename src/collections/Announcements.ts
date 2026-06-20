import type { CollectionConfig } from 'payload'

export const Announcements: CollectionConfig = {
  slug: 'announcements',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedAt', 'author'],
    group: '內容管理',
  },
  access: {
    // 所有登入者可讀已發布的公告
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
      label: '公告標題',
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      defaultValue: 'general',
      label: '分類',
      options: [
        { label: '緊急', value: 'urgent' },
        { label: '學務', value: 'academic' },
        { label: '社團', value: 'club' },
        { label: '一般', value: 'general' },
      ],
    },
    {
      name: 'content',
      type: 'richText',
      localized: true,
      label: '內容',
    },
    {
      name: 'publishedAt',
      type: 'date',
      required: true,
      defaultValue: () => new Date().toISOString(),
      label: '發布日期',
      admin: {
        date: { pickerAppearance: 'dayAndTime' },
      },
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'users',
      label: '發布者',
      admin: { readOnly: true },
    },
    {
      name: 'pinned',
      type: 'checkbox',
      defaultValue: false,
      label: '置頂',
    },
  ],
}
