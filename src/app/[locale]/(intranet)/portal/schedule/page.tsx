import { getTranslations, setRequestLocale } from 'next-intl/server'

const WEEKDAYS = ['月', '火', '水', '木', '金']
const PERIODS = [
  { time: '08:30 - 10:00', label: '1限' },
  { time: '10:20 - 11:50', label: '2限' },
  { time: '13:00 - 14:30', label: '3限' },
  { time: '15:00 - 16:30', label: '4限' },
]

// 範例課表資料（實際應由課程資料來源取得）
const SCHEDULE: Record<string, { subject: string; room: string }> = {
  '0-0': { subject: '日本畫實習', room: 'A-301' },
  '0-1': { subject: '藝術史', room: 'B-102' },
  '0-2': { subject: '素描技法', room: 'A-205' },
  '0-3': { subject: '陶藝', room: 'C-110' },
  '1-0': { subject: '色彩學', room: 'B-204' },
  '1-1': { subject: '日本畫實習', room: 'A-301' },
  '1-2': { subject: '書道', room: 'D-101' },
  '2-0': { subject: '美學', room: 'B-105' },
  '2-1': { subject: '版畫', room: 'A-110' },
  '2-3': { subject: '社團活動', room: '各社團' },
  '3-0': { subject: '素描技法', room: 'A-205' },
  '3-1': { subject: '藝術史', room: 'B-102' },
  '3-2': { subject: '日本畫實習', room: 'A-301' },
  '4-0': { subject: '工藝實習', room: 'C-201' },
  '4-1': { subject: '色彩學', room: 'B-204' },
}

export default async function SchedulePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('nav')

  return (
    <div>
      <div style={{ fontSize: 11, color: 'var(--eoshi-gray)', marginBottom: 6, letterSpacing: 0.5 }}>
        {t('schedule')}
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
        {t('schedule')}
      </h1>

      <section className="intranet-card" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, tableLayout: 'fixed' }}>
          <thead>
            <tr style={{ background: 'var(--eoshi-navy)', color: 'var(--eoshi-gold)' }}>
              <th style={{ padding: '8px 6px', width: 90, fontWeight: 500, letterSpacing: 0.5 }}>
                時限
              </th>
              {WEEKDAYS.map((day) => (
                <th key={day} style={{ padding: '8px 6px', fontWeight: 500 }}>
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PERIODS.map((period, pIdx) => (
              <tr key={pIdx} style={{ borderBottom: '0.5px solid rgba(27,45,78,0.15)' }}>
                <td
                  style={{
                    padding: '10px 6px',
                    background: 'var(--eoshi-cream-dark)',
                    textAlign: 'center',
                    color: 'var(--eoshi-navy)',
                  }}
                >
                  <div style={{ fontWeight: 500 }}>{period.label}</div>
                  <div style={{ fontSize: 9, color: 'var(--eoshi-gray)' }}>{period.time}</div>
                </td>
                {WEEKDAYS.map((_, dIdx) => {
                  const cell = SCHEDULE[`${dIdx}-${pIdx}`]
                  return (
                    <td
                      key={dIdx}
                      style={{
                        padding: '8px 6px',
                        textAlign: 'center',
                        borderLeft: '0.5px solid rgba(27,45,78,0.1)',
                        verticalAlign: 'middle',
                      }}
                    >
                      {cell ? (
                        <div>
                          <div style={{ color: 'var(--eoshi-navy)', marginBottom: 2 }}>
                            {cell.subject}
                          </div>
                          <div style={{ fontSize: 10, color: 'var(--eoshi-gray)' }}>{cell.room}</div>
                        </div>
                      ) : (
                        <span style={{ color: 'rgba(27,45,78,0.2)' }}>—</span>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}
