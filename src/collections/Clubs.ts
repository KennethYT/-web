import type { CollectionConfig } from 'payload'

export const Clubs: CollectionConfig = {
  slug: 'clubs',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'advisor'],
    group: '學務管理',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) =>
      user?.role === 'admin' || user?.role === 'teacher',
    update: ({ req: { user } }) =>
      user?.role === 'admin' || user?.role === 'teacher',
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      localized: true,
      label: '社團名稱',
      admin: { description: '例如：茶道部、美術部' },
    },
    {
      name: 'description',
      type: 'textarea',
      localized: true,
      label: '社團簡介',
    },
    {
      name: 'advisor',
      type: 'relationship',
      relationTo: 'users',
      label: '指導老師',
      filterOptions: {
        role: { equals: 'teacher' },
      },
    },
    {
      name: 'meetingDay',
      type: 'select',
      label: '活動日',
      options: [
        { label: '週一', value: 'mon' },
        { label: '週二', value: 'tue' },
        { label: '週三', value: 'wed' },
        { label: '週四', value: 'thu' },
        { label: '週五', value: 'fri' },
      ],
    },
  ],
}
