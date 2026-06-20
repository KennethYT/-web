'use client'

import { useTranslations } from 'next-intl'
import { Link, usePathname } from '@/i18n/routing'

const mainItems = [
  { href: '/portal', icon: 'ti-home', key: 'home' },
  { href: '/portal/schedule', icon: 'ti-calendar', key: 'schedule' },
  { href: '/portal/notices', icon: 'ti-bell', key: 'notices' },
  { href: '/portal/albums', icon: 'ti-photo', key: 'albums' },
  { href: '/portal/clubs', icon: 'ti-users', key: 'clubs' },
]

const resourceItems = [
  { href: '/portal/settings', icon: 'ti-settings', key: 'settings' },
]

export function IntranetSidebar() {
  const t = useTranslations('nav')
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/portal') return pathname === '/portal'
    return pathname.startsWith(href)
  }

  const linkStyle = (active: boolean): React.CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '8px 14px',
    color: 'var(--eoshi-cream)',
    fontSize: 13,
    borderLeft: `3px solid ${active ? 'var(--eoshi-gold)' : 'transparent'}`,
    background: active ? 'rgba(201,168,76,0.12)' : 'transparent',
  })

  const groupLabel: React.CSSProperties = {
    padding: '14px 14px 6px',
    fontSize: 10,
    letterSpacing: 1,
    color: 'var(--eoshi-gold)',
    borderBottom: '0.5px solid rgba(201,168,76,0.3)',
    marginBottom: 6,
  }

  return (
    <nav
      style={{
        background: 'var(--eoshi-navy)',
        color: 'var(--eoshi-cream)',
        padding: '14px 0',
        borderRight: '0.5px solid var(--eoshi-gold)',
        minHeight: '100%',
      }}
    >
      <div style={groupLabel}>主選單</div>
      {mainItems.map((item) => (
        <Link key={item.href} href={item.href} style={linkStyle(isActive(item.href))}>
          <i className={`ti ${item.icon}`} style={{ fontSize: 15 }} aria-hidden="true" />
          {t(item.key)}
        </Link>
      ))}

      <div style={{ ...groupLabel, marginTop: 14 }}>資源</div>
      {resourceItems.map((item) => (
        <Link key={item.href} href={item.href} style={linkStyle(isActive(item.href))}>
          <i className={`ti ${item.icon}`} style={{ fontSize: 15 }} aria-hidden="true" />
          {t(item.key)}
        </Link>
      ))}
    </nav>
  )
}
