import { useTranslations } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/routing'

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  return <HomeContent />
}

function HomeContent() {
  const t = useTranslations()

  const departments = [
    { key: 'japanesePainting', char: '日' },
    { key: 'westernPainting', char: '洋' },
    { key: 'sculpture', char: '彫' },
    { key: 'crafts', char: '工' },
  ]

  return (
    <div>
      {/* Hero 區 */}
      <section
        style={{
          background: 'var(--eoshi-navy)',
          color: 'var(--eoshi-cream)',
          padding: '80px 24px',
          textAlign: 'center',
          position: 'relative',
        }}
      >
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <div
            style={{
              fontSize: 13,
              letterSpacing: 4,
              color: 'var(--eoshi-gold)',
              marginBottom: 16,
            }}
          >
            {t('public.heroSubtitle')}
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-serif-jp)',
              fontSize: 42,
              fontWeight: 500,
              lineHeight: 1.4,
              marginBottom: 24,
            }}
          >
            {t('public.heroTitle')}
          </h1>
          <div
            style={{
              width: 60,
              height: 2,
              background: 'var(--eoshi-gold)',
              margin: '0 auto 24px',
            }}
          />
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.9,
              opacity: 0.9,
              maxWidth: 540,
              margin: '0 auto 32px',
            }}
          >
            {t('public.heroDescription')}
          </p>
          <Link
            href="/admissions"
            style={{
              display: 'inline-block',
              padding: '12px 32px',
              background: 'var(--eoshi-gold)',
              color: 'var(--eoshi-navy)',
              fontSize: 14,
              letterSpacing: 1,
            }}
          >
            {t('public.exploreAdmissions')}
          </Link>
        </div>
      </section>

      {/* 辦學理念 */}
      <section
        style={{
          maxWidth: 760,
          margin: '0 auto',
          padding: '60px 24px',
          textAlign: 'center',
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-serif-jp)',
            fontSize: 26,
            fontWeight: 500,
            color: 'var(--eoshi-navy)',
            marginBottom: 20,
          }}
        >
          {t('public.ourPhilosophy')}
        </h2>
        <div
          style={{
            width: 40,
            height: 2,
            background: 'var(--eoshi-gold)',
            margin: '0 auto 24px',
          }}
        />
        <p
          style={{
            fontSize: 16,
            lineHeight: 2,
            color: 'var(--eoshi-gray)',
          }}
        >
          {t('public.philosophyText')}
        </p>
      </section>

      {/* 科系介紹 */}
      <section
        style={{
          maxWidth: 1000,
          margin: '0 auto',
          padding: '20px 24px 60px',
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-serif-jp)',
            fontSize: 26,
            fontWeight: 500,
            color: 'var(--eoshi-navy)',
            textAlign: 'center',
            marginBottom: 40,
          }}
        >
          {t('public.departments')}
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 20,
          }}
        >
          {departments.map((dept) => (
            <div
              key={dept.key}
              style={{
                background: '#fff',
                border: '0.5px solid rgba(27,45,78,0.2)',
                borderTop: '3px solid var(--eoshi-gold)',
                padding: '32px 20px',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-serif-jp)',
                  fontSize: 40,
                  color: 'var(--eoshi-navy)',
                  marginBottom: 16,
                }}
              >
                {dept.char}
              </div>
              <div
                style={{
                  fontSize: 16,
                  color: 'var(--eoshi-navy)',
                  letterSpacing: 1,
                }}
              >
                {t(`public.${dept.key}`)}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
