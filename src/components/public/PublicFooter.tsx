'use client'

import { useTranslations } from 'next-intl'

export function PublicFooter() {
  const t = useTranslations()

  return (
    <footer
      style={{
        background: 'var(--eoshi-navy)',
        color: 'var(--eoshi-cream)',
        borderTop: '2px solid var(--eoshi-gold)',
        marginTop: 'auto',
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          padding: '32px 24px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-serif-jp)',
            fontSize: 18,
            color: 'var(--eoshi-gold)',
            letterSpacing: 2,
            marginBottom: 8,
          }}
        >
          {t('common.schoolName')}
        </div>
        <div style={{ fontSize: 12, opacity: 0.7, letterSpacing: 1 }}>
          © 2026 {t('footer.copyright')}
        </div>
        <div style={{ fontSize: 11, opacity: 0.5, marginTop: 4 }}>
          {t('footer.poweredBy')}
        </div>
      </div>
    </footer>
  )
}
