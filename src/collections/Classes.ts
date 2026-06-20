import type { CollectionConfig } from 'payload'

export const Classes: CollectionConfig = {
  slug: 'classes',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'grade', 'homeroomTeacher'],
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
      label: '班級名稱',
      admin: { description: '例如：2-A、3-B' },
    },
    {
      name: 'grade',
      type: 'select',
      required: true,
      label: '年級',
      options: [
        { label: '一年級', value: '1' },
        { label: '二年級', value: '2' },
        { label: '三年級', value: '3' },
      ],
    },
    {
      name: 'department',
      type: 'select',
      label: '科系',
      options: [
        { label: '日本畫科', value: 'japanese-painting' },
        { label: '洋畫科', value: 'western-painting' },
        { label: '雕刻科', value: 'sculpture' },
        { label: '工藝科', value: 'crafts' },
      ],
    },
    {
      name: 'homeroomTeacher',
      type: 'relationship',
      relationTo: 'users',
      label: '導師',
      filterOptions: {
        role: { equals: 'teacher' },
      },
    },
  ],
}
