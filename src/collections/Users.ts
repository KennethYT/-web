import type { CollectionConfig } from 'payload'

// 注意：Better Auth 管理公開端的認證流程，
// 但 Payload 管理後台仍需啟用 auth 才能正常登入。
export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'username',
    defaultColumns: ['username', 'displayName', 'role', 'classId'],
    group: '使用者管理',
  },
  access: {
    read: ({ req: { user } }) => Boolean(user),
    create: ({ req: { user } }) => user?.role === 'admin',
    update: ({ req: { user } }) =>
      user?.role === 'admin' || user?.role === 'teacher',
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    {
      name: 'username',
      type: 'text',
      required: true,
      unique: true,
      label: '帳號',
    },
    {
      name: 'displayName',
      type: 'text',
      label: '顯示名稱',
    },
    {
      name: 'email',
      type: 'text',
      admin: {
        description: '系統自動產生：{username}@psmas.edu',
        readOnly: true,
      },
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'techer',
      label: '角色',
      options: [
        { label: '教師', value: 'teacher' },
        { label: '管理員', value: 'admin' },
      ],
    },
    {
      name: 'classId',
      type: 'relationship',
      relationTo: 'classes',
      label: '所屬班級',
      admin: {
        condition: (data) => data.role === 'teacher',
      },
    },
    {
      name: 'clubIds',
      type: 'relationship',
      relationTo: 'clubs',
      hasMany: true,
      label: '參加社團',
    },
  ],
}
