import { NextRequest, NextResponse } from 'next/server'
import createIntlMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

const intlMiddleware = createIntlMiddleware(routing)

// 受保護路由 → 允許的角色（不含 locale 前綴）
const PROTECTED_ROUTES: Record<string, string[]> = {
  '/portal': ['student', 'teacher', 'admin'],
}

// 移除 locale 前綴，取得實際路徑
function stripLocale(pathname: string): string {
  const segments = pathname.split('/')
  if (routing.locales.includes(segments[1] as any)) {
    return '/' + segments.slice(2).join('/')
  }
  return pathname
}

function getLocale(pathname: string): string {
  const segments = pathname.split('/')
  if (routing.locales.includes(segments[1] as any)) {
    return segments[1]
  }
  return routing.defaultLocale
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const pathWithoutLocale = stripLocale(pathname)
  const locale = getLocale(pathname)

  // 找出匹配的保護路由
  const matchedEntry = Object.entries(PROTECTED_ROUTES).find(([route]) =>
    pathWithoutLocale.startsWith(route),
  )

  // 非保護路由 → 交給 intl middleware 處理
  if (!matchedEntry) {
    return intlMiddleware(request)
  }

  // 檢查 session（透過 Better Auth 的 session cookie 端點）
  const sessionCookie = request.cookies.get('better-auth.session_token')

  if (!sessionCookie) {
    const loginUrl = new URL(`/${locale}/login`, request.url)
    loginUrl.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // 通過初步檢查 → 交給 intl middleware，角色細查在 Server Component 進行
  // （middleware 在 edge runtime，無法直接連 MongoDB，故 role 驗證放在頁面層）
  return intlMiddleware(request)
}

export const config = {
  // 比對所有路徑，排除 api、_next、靜態檔案、payload admin
  matcher: ['/((?!api|admin|_next|_vercel|.*\\..*).*)'],
}
