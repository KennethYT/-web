import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth, type Session } from './auth'

export type Role = 'student' | 'teacher' | 'admin'

/**
 * 取得目前 session（可為 null）。供 Server Component 使用。
 */
export async function getSession(): Promise<Session | null> {
  const session = await auth.api.getSession({
    headers: await headers(),
  })
  return session
}

/**
 * 要求必須登入；可選擇限定角色。未通過則重導向。
 * @param allowedRoles 允許的角色清單，不傳則僅檢查是否登入
 * @param locale 目前語系（用於組出正確的重導向路徑）
 */
export async function requireSession(
  allowedRoles?: Role[],
  locale: string = 'zh-TW',
): Promise<Session> {
  const session = await getSession()

  if (!session) {
    redirect(`/${locale}/login`)
  }

  const userRole = (session.user.role ?? 'student') as Role

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    redirect(`/${locale}/unauthorized`)
  }

  return session
}
