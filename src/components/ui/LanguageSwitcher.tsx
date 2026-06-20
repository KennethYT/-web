'use client'

import { usePathname, useRouter } from '@/i18n/routing'
import { useLocale } from 'next-intl'

export function LanguageSwitcher({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const router = useRouter()
  const pathname = usePathname()
  const locale = useLocale()

  const switchTo = (newLocale: 'zh-TW' | 'en') => {
    router.replace(pathname, { locale: newLocale })
  }

  const color = variant === 'dark' ? '#c9a84c' : '#1b2d4e'

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        padding: '2px 8px',
        border: `0.5px solid ${color}`,
        borderRadius: 4,
        fontSize: 12,
        color,
      }}
    >
      <button
        onClick={() => switchTo('zh-TW')}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color,
          fontWeight: locale === 'zh-TW' ? 700 : 400,
          opacity: locale === 'zh-TW' ? 1 : 0.6,
          padding: 0,
        }}
      >
        中文
      </button>
      <span style={{ opacity: 0.5 }}>/</span>
      <button
        onClick={() => switchTo('en')}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color,
          fontWeight: locale === 'en' ? 700 : 400,
          opacity: locale === 'en' ? 1 : 0.6,
          padding: 0,
        }}
      >
        EN
      </button>
    </div>
  )
}
