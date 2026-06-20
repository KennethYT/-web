'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'
import Image from 'next/image'
import logo from '../../../public/logo.png'

export function PublicNav() {
  const t = useTranslations()

  return (
    <header
      style={{
        background: 'var(--eoshi-navy)',
        borderBottom: '2px solid var(--eoshi-gold)',
        color: 'var(--eoshi-cream)',
      }}
    >
      <nav
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          padding: '14px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Link
          href="/"
          style={{ display: 'flex', alignItems: 'center', gap: 12 }}
        >
          <div
            style={{
              border: '2px solid var(--eoshi-gold)',
              background: 'var(--eoshi-cream)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 4,
              borderRadius: 6,
            }}
          >
            <Image src={logo} alt="Logo" width={96} priority/>
          </div>
          <div style={{ lineHeight: 1.3 }}>
            <div
              style={{
                fontFamily: 'var(--font-serif-jp)',
                fontSize: 16,
                color: 'var(--eoshi-gold)',
                letterSpacing: 1,
              }}
            >
              {t('common.schoolName')}
            </div>
          </div>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <Link href="/admissions" style={{ fontSize: 14 }}>
            {t('nav.admissions')}
          </Link>
          <Link href="/events" style={{ fontSize: 14 }}>
            {t('nav.events')}
          </Link>
          <Link href="/about" style={{ fontSize: 14 }}>
            {t('nav.about')}
          </Link>
          <Link
            href="/register"
            style={{
              fontSize: 13,
              padding: '6px 14px',
              background: 'var(--eoshi-gold)',
              color: 'var(--eoshi-navy)',
            }}
          >
            {t('common.register')}
          </Link>
          <Link
            href="/login"
            style={{
              fontSize: 13,
              padding: '6px 14px',
              border: '1px solid var(--eoshi-gold)',
              color: 'var(--eoshi-gold)',
            }}
          >
            {t('common.login')}
          </Link>
          <LanguageSwitcher variant="dark" />
        </div>
      </nav>
    </header>
  )
}
