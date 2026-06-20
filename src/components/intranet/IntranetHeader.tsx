'use client'

import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { useLocale } from 'next-intl'
import { authClient } from '@/lib/auth-client'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'
import Image from 'next/image'
import logo from '../../../public/logo.png'
import Link from 'next/link'

interface Props {
  userName: string
  className?: string
}

export function IntranetHeader({ userName, className }: Props) {
  const t = useTranslations('common')
  const router = useRouter()
  const locale = useLocale()

  const today = new Date()
  const dateStr = today.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
  const weekday = ['日', '月', '火', '水', '木', '金', '土'][today.getDay()]

  async function handleLogout() {
    await authClient.signOut()
    router.push(`/${locale}/login`)
  }

  return (
    <div
      style={{
        background: 'var(--eoshi-navy)',
        color: 'var(--eoshi-cream)',
        padding: '10px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '2px solid var(--eoshi-gold)',
      }}
    >
      <Link
        href="/portal"
        style={{ display: 'flex', alignItems: 'center', gap: 12 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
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
              <Image src={logo} alt="Logo" width={48} priority/>
            </div>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
            <span style={{ fontSize: 12, letterSpacing: 1, color: 'var(--eoshi-gold)' }}>
              繪俄史藝術高等學院
            </span>
            <span style={{ fontSize: 10, opacity: 0.7, letterSpacing: 0.5 }}>
              校內聯網系統 ／ Intranet
            </span>
          </div>
        </div>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 12 }}>
        <span style={{ opacity: 0.8 }}>
          {dateStr}（{weekday}）
        </span>
        <LanguageSwitcher variant="dark" />
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <i className="ti ti-user" style={{ fontSize: 14 }} aria-hidden="true" />
          {userName}
          {className ? `（${className}）` : ''}
        </span>
        <button
          onClick={handleLogout}
          style={{
            background: 'none',
            border: '0.5px solid var(--eoshi-gold)',
            color: 'var(--eoshi-gold)',
            padding: '2px 10px',
            fontSize: 11,
            cursor: 'pointer',
          }}
        >
          {t('logout')}
        </button>
      </div>
    </div>
  )
}
