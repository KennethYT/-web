import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: '相簿管理',
  },
  access: {
    read: () => true,
    // 登入者皆可上傳（學生可自由上傳相簿照片）
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => {
      if (!user) return false
      if (user.role === 'teacher' || user.role === 'admin') return true
      return { uploadedBy: { equals: user.id } }
    },
    delete: ({ req: { user } }) => {
      if (!user) return false
      if (user.role === 'teacher' || user.role === 'admin') return true
      return { uploadedBy: { equals: user.id } }
    },
  },
  upload: {
    staticDir: 'media',
    mimeTypes: ['image/*'],
    imageSizes: [
      {
        name: 'thumbnail',
        width: 320,
        height: 240,
        position: 'centre',
      },
      {
        name: 'card',
        width: 640,
        height: 480,
        position: 'centre',
      },
    ],
  },
  hooks: {
    beforeChange: [
      ({ req, operation, data }) => {
        if (operation === 'create' && req.user) {
          data.uploadedBy = req.user.id
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: '替代文字',
    },
    {
      name: 'uploadedBy',
      type: 'relationship',
      relationTo: 'users',
      label: '上傳者',
      admin: { readOnly: true },
    },
  ],
}
