import { buildConfig } from 'payload'
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { fileURLToPath } from 'url'
import path from 'path'

import { Users } from './collections/Users'
import { Classes } from './collections/Classes'
import { Clubs } from './collections/Clubs'
import { Announcements } from './collections/Announcements'
import { Events } from './collections/Events'
import { Albums } from './collections/Albums'
import { Media } from './collections/Media'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: 'users',
    meta: {
      titleSuffix: '— 繪俄史藝術高等學院',
    },
  },

  editor: lexicalEditor(),

  collections: [
    Users,
    Classes,
    Clubs,
    Announcements,
    Events,
    Albums,
    Media,
  ],

  // 多語設定：繁中 + 英文
  localization: {
    locales: [
      { label: '繁體中文', code: 'zh-TW' },
      { label: 'English', code: 'en' },
    ],
    defaultLocale: 'zh-TW',
    fallback: true,
  },

  secret: process.env.PAYLOAD_SECRET || 'change-me',

  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },

  db: mongooseAdapter({
    url: process.env.DATABASE_URI || 'mongodb://127.0.0.1:27017/eoshi-academy',
  }),

  sharp: (await import('sharp')).default,
})
