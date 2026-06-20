import { getTranslations, setRequestLocale } from 'next-intl/server'
import { getPayload } from 'payload'
import config from '@payload-config'

export default async function ClubsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('clubs')

  const payload = await getPayload({ config })
  const { docs: clubs } = await payload.find({
    collection: 'clubs',
    locale: locale as 'zh-TW' | 'en',
    limit: 30,
    depth: 1,
  })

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

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: 12,
        }}
      >
        {clubs.map((club: any) => (
          <div key={club.id} className="intranet-card" style={{ padding: 0 }}>
            <div
              style={{
                background: 'var(--eoshi-navy)',
                color: 'var(--eoshi-gold)',
                padding: '8px 12px',
                fontSize: 13,
                letterSpacing: 0.5,
              }}
            >
              {club.name}
            </div>
            <div style={{ padding: 12, fontSize: 12, color: 'var(--eoshi-gray)', lineHeight: 1.6 }}>
              {club.description || '—'}
            </div>
          </div>
        ))}
        {clubs.length === 0 && (
          <div style={{ fontSize: 13, color: 'var(--eoshi-gray)', padding: 24 }}>
            尚無社團資料
          </div>
        )}
      </div>
    </div>
  )
}
