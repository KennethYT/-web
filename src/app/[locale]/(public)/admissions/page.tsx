import { useTranslations } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'

export default async function AdmissionsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  return <AdmissionsContent />
}

function AdmissionsContent() {
  const t = useTranslations()

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '60px 24px' }}>
      <h1
        style={{
          fontFamily: 'var(--font-serif-jp)',
          fontSize: 32,
          fontWeight: 500,
          color: 'var(--eoshi-navy)',
          textAlign: 'center',
          marginBottom: 16,
        }}
      >
        {t('nav.admissions')}
      </h1>
      <div
        style={{
          width: 50,
          height: 2,
          background: 'var(--eoshi-gold)',
          margin: '0 auto 40px',
        }}
      />
      <p
        style={{
          fontSize: 16,
          lineHeight: 2,
          color: 'var(--eoshi-gray)',
          textAlign: 'center',
        }}
      >
        {t('public.philosophyText')}
      </p>
    </div>
  )
}
