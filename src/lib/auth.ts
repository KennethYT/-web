import { betterAuth } from 'better-auth'
import { mongodbAdapter } from 'better-auth/adapters/mongodb'
import { username } from 'better-auth/plugins'
import { clientPromise } from './db'

const EMAIL_DOMAIN = process.env.NEXT_PUBLIC_EMAIL_DOMAIN || 'psmas.edu'

// 取得已連線的 db（top-level await，Node 20+ 支援）
const client = await clientPromise
const db = client.db()

export const auth = betterAuth({
  database: mongodbAdapter(db),

  // 用帳號密碼登入，但 email 由系統依 username 自動產生（無真實信箱）
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
    autoSignIn: true,
  },

  plugins: [
    username({
      minUsernameLength: 3,
      maxUsernameLength: 20,
    }),
  ],

  // 額外欄位：角色、班級、社團
  user: {
    additionalFields: {
      role: {
        type: 'string',
        defaultValue: 'student',
        input: false, // 不允許註冊時自行指定角色
      },
      displayName: {
        type: 'string',
        required: false,
      },
      classId: {
        type: 'string',
        required: false,
      },
      clubIds: {
        type: 'string[]',
        required: false,
        defaultValue: [],
      },
    },
  },

  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 天
    updateAge: 60 * 60 * 24, // 每天更新一次
  },

  advanced: {
    // 帳號註冊時自動以 username 產生 email：{username}@psmas.edu
    generateId: false,
  },
})

export type Session = typeof auth.$Infer.Session
export type AuthUser = typeof auth.$Infer.Session.user

// 由 username 產生學校 email 的工具函式
export function usernameToEmail(uname: string): string {
  return `${uname.toLowerCase()}@${EMAIL_DOMAIN}`
}
