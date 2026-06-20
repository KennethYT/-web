import { getTranslations, setRequestLocale } from 'next-intl/server'
import { getSession } from '@/lib/session'
import { getPayload } from 'payload'
import config from '@payload-config'

export default async function PortalHomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  const t = await getTranslations()
  const session = await getSession()
  const userName =
    (session?.user as any)?.displayName || session?.user?.name || '同學'

  // 從 Payload 取得最新公告
  const payload = await getPayload({ config })
  const { docs: notices } = await payload.find({
    collection: 'announcements',
    locale: locale as 'zh-TW' | 'en',
    sort: '-publishedAt',
    limit: 5,
  })

  const catMap: Record<string, { label: string; cls: string }> = {
    urgent: { label: t('notices.urgent'), cls: 'cat-urgent' },
    academic: { label: t('notices.academic'), cls: 'cat-academic' },
    club: { label: t('notices.club'), cls: 'cat-club' },
    general: { label: t('notices.general'), cls: 'cat-general' },
  }

  // 範例課表（實際應從課程資料來源取得）
  const todaySchedule = [
    { time: '08:30', subject: '日本畫實習', room: 'A-301' },
    { time: '10:20', subject: '藝術史', room: 'B-102' },
    { time: '13:00', subject: '素描技法', room: 'A-205' },
    { time: '15:00', subject: '陶藝', room: 'C-110' },
  ]

  return (
    <div>
      <div style={{ fontSize: 11, color: 'var(--eoshi-gray)', marginBottom: 6, letterSpacing: 0.5 }}>
        {t('nav.home')} ／ ホーム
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
          margin: 0,
        }}
      >
        {t('portal.todayNotices')}
      </h1>
      <p style={{ fontSize: 12, color: 'var(--eoshi-gray)', margin: '8px 0 16px' }}>
        {t('portal.greeting', { name: userName })}，
        {t('portal.noticeCount', { count: notices.length })}
      </p>

      {/* 統計卡 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 18 }}>
        {[
          { label: t('portal.unreadNotices'), value: notices.length },
          { label: t('portal.weeklyClasses'), value: 28 },
          { label: t('portal.albumsToView'), value: 12 },
        ].map((stat, i) => (
          <div
            key={i}
            style={{
              background: '#fff',
              border: '0.5px solid rgba(27,45,78,0.2)',
              borderLeft: '3px solid var(--eoshi-gold)',
              padding: '10px 12px',
            }}
          >
            <div style={{ fontSize: 10, color: 'var(--eoshi-gray)', letterSpacing: 0.5 }}>
              {stat.label}
            </div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 500,
                color: 'var(--eoshi-navy)',
                fontFamily: 'var(--font-serif-jp)',
              }}
            >
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 14 }}>
        {/* 公告欄 */}
        <section className="intranet-card">
          <header className="section-header">
            <span>
              <i className="ti ti-bell" style={{ fontSize: 13, verticalAlign: -1 }} aria-hidden="true" />
              　{t('portal.noticeBoard')}
            </span>
          </header>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {notices.length === 0 && (
              <li style={{ padding: '16px', fontSize: 13, color: 'var(--eoshi-gray)', textAlign: 'center' }}>
                {t('notices.noNotices')}
              </li>
            )}
            {notices.map((notice: any) => {
              const cat = catMap[notice.category] || catMap.general
              const date = new Date(notice.publishedAt)
              const dateStr = `${String(date.getMonth() + 1).padStart(2, '0')}/${String(date.getDate()).padStart(2, '0')}`
              return (
                <li key={notice.id} className="notice-item">
                  <span style={{ fontSize: 10, color: 'var(--eoshi-gray)' }}>{dateStr}</span>
                  <span className={`category-tag ${cat.cls}`}>{cat.label}</span>
                  <span style={{ color: 'var(--eoshi-navy)' }}>{notice.title}</span>
                </li>
              )
            })}
          </ul>
        </section>

        {/* 本日課程 */}
        <section className="intranet-card">
          <header className="section-header">
            <i className="ti ti-calendar" style={{ fontSize: 13, verticalAlign: -1 }} aria-hidden="true" />
            　{t('portal.todaySchedule')}
          </header>
          <table style={{ width: '100%', fontSize: 12, borderCollapse: 'collapse' }}>
            <tbody>
              {todaySchedule.map((row, i) => (
                <tr key={i} style={{ borderBottom: '0.5px dashed rgba(27,45,78,0.2)' }}>
                  <td style={{ padding: '6px 10px', color: 'var(--eoshi-gray)', fontFamily: 'monospace', width: 60 }}>
                    {row.time}
                  </td>
                  <td style={{ padding: '6px 10px', color: 'var(--eoshi-navy)' }}>{row.subject}</td>
                  <td style={{ padding: '6px 10px', color: 'var(--eoshi-gray)', textAlign: 'right' }}>
                    {row.room}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      <div
        style={{
          marginTop: 14,
          textAlign: 'center',
          fontSize: 10,
          color: 'var(--eoshi-gray)',
          letterSpacing: 1,
          borderTop: '0.5px dashed rgba(27,45,78,0.2)',
          paddingTop: 10,
        }}
      >
        © {t('footer.copyright')} ／ {t('footer.systemVersion')}
      </div>
    </div>
  )
}
