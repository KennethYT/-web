import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/routing'

export default async function UnauthorizedPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--eoshi-cream)',
        gap: 16,
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-serif-jp)',
          fontSize: 48,
          color: 'var(--eoshi-navy)',
        }}
      >
        403
      </div>
      <div style={{ fontSize: 14, color: 'var(--eoshi-gray)' }}>
        您沒有權限存取此頁面
      </div>
      <Link
        href="/portal"
        style={{
          padding: '8px 20px',
          background: 'var(--eoshi-gold)',
          color: 'var(--eoshi-navy)',
          fontSize: 13,
        }}
      >
        返回首頁
      </Link>
    </div>
  )
}
