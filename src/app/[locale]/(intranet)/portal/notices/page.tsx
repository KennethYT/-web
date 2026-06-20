import { getTranslations, setRequestLocale } from 'next-intl/server'
import { getPayload } from 'payload'
import config from '@payload-config'

export default async function NoticesPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('notices')

  const payload = await getPayload({ config })
  const { docs: notices } = await payload.find({
    collection: 'announcements',
    locale: locale as 'zh-TW' | 'en',
    sort: '-publishedAt',
    limit: 50,
  })

  const catMap: Record<string, { label: string; cls: string }> = {
    urgent: { label: t('urgent'), cls: 'cat-urgent' },
    academic: { label: t('academic'), cls: 'cat-academic' },
    club: { label: t('club'), cls: 'cat-club' },
    general: { label: t('general'), cls: 'cat-general' },
  }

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

      <section className="intranet-card">
        <header className="section-header">
          <span>
            <i className="ti ti-bell" style={{ fontSize: 13, verticalAlign: -1 }} aria-hidden="true" />
            　{t('title')}
          </span>
        </header>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {notices.length === 0 && (
            <li style={{ padding: 24, textAlign: 'center', fontSize: 13, color: 'var(--eoshi-gray)' }}>
              {t('noNotices')}
            </li>
          )}
          {notices.map((notice: any) => {
            const cat = catMap[notice.category] || catMap.general
            const date = new Date(notice.publishedAt)
            const dateStr = `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, '0')}/${String(date.getDate()).padStart(2, '0')}`
            return (
              <li key={notice.id} className="notice-item" style={{ gridTemplateColumns: '100px 56px 1fr' }}>
                <span style={{ fontSize: 11, color: 'var(--eoshi-gray)' }}>{dateStr}</span>
                <span className={`category-tag ${cat.cls}`}>{cat.label}</span>
                <span style={{ color: 'var(--eoshi-navy)' }}>
                  {notice.pinned && (
                    <i className="ti ti-pin" style={{ fontSize: 12, marginRight: 4, color: 'var(--eoshi-gold)' }} aria-hidden="true" />
                  )}
                  {notice.title}
                </span>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
