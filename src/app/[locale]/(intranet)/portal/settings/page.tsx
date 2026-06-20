import { getTranslations, setRequestLocale } from 'next-intl/server'
import { getSession } from '@/lib/session'

export default async function SettingsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('settings')
  const session = await getSession()
  const user = session?.user as any

  return (
    <div>
      <div style={{ fontSize: 11, color: 'var(--eoshi-gray)', marginBottom: 6, letterSpacing: 0.5 }}>
        {t('title')}
      </div>
      <h1
        style={{
          fontFamily: 'var(--font-serif-jp)',
          fontSize: 22,
          fontWeight: 500,
          color: 'var(--eoshi-navy)',
          borderBottom: '2px solid var(--eoshi-gold)',
          paddingBottom: 8,
          display: 'inline-block',
          margin: '0 0 16px',
        }}
      >
        {t('title')}
      </h1>

      <section className="intranet-card" style={{ maxWidth: 480, padding: 24 }}>
        <div style={{ marginBottom: 16 }}>
          <label className="form-label">{t('displayName')}</label>
          <input
            type="text"
            className="form-input"
            defaultValue={user?.displayName || user?.name || ''}
          />
        </div>
        <div style={{ marginBottom: 16, fontSize: 12, color: 'var(--eoshi-gray)' }}>
          帳號：{user?.username} · 系統信箱：{user?.email}
        </div>
        <button className="btn-gold" style={{ width: '100%' }}>
          {t('save')}
        </button>
      </section>
    </div>
  )
}
