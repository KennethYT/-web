import type { CollectionConfig } from 'payload'

export const Albums: CollectionConfig = {
  slug: 'albums',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'albumType', 'owner', 'uploader', 'createdAt'],
    group: '相簿管理',
  },
  access: {
    // 所有登入者皆可瀏覽相簿
    read: ({ req: { user } }) => Boolean(user),

    // 學生與教師皆可建立相簿
    create: ({ req: { user } }) =>
      user?.role === 'student' ||
      user?.role === 'teacher' ||
      user?.role === 'admin',

    // 僅上傳者本人或教師/管理員可修改
    update: ({ req: { user } }) => {
      if (!user) return false
      if (user.role === 'teacher' || user.role === 'admin') return true
      // 學生只能改自己上傳的
      return { uploader: { equals: user.id } }
    },

    // 僅上傳者本人或教師/管理員可刪除（下架）
    delete: ({ req: { user } }) => {
      if (!user) return false
      if (user.role === 'teacher' || user.role === 'admin') return true
      return { uploader: { equals: user.id } }
    },
  },
  hooks: {
    beforeChange: [
      ({ req, operation, data }) => {
        // 建立時自動記錄上傳者
        if (operation === 'create' && req.user) {
          data.uploader = req.user.id
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: '相簿名稱',
    },
    {
      name: 'albumType',
      type: 'select',
      required: true,
      defaultValue: 'class',
      label: '相簿類型',
      options: [
        { label: '班級相簿', value: 'class' },
        { label: '社團相簿', value: 'club' },
      ],
    },
    {
      name: 'owner',
      type: 'text',
      required: true,
      label: '所屬班級/社團 ID',
      admin: {
        description: '對應的 classId 或 clubId',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      label: '相簿說明',
    },
    {
      name: 'photos',
      type: 'array',
      label: '照片',
      labels: { singular: '照片', plural: '照片' },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'caption',
          type: 'text',
          label: '說明文字',
        },
      ],
    },
    {
      name: 'uploader',
      type: 'relationship',
      relationTo: 'users',
      label: '上傳者',
      admin: { readOnly: true },
    },
  ],
}
