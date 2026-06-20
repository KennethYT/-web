'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'
import { Link } from '@/i18n/routing'

const EMAIL_DOMAIN = process.env.NEXT_PUBLIC_EMAIL_DOMAIN || 'psmas.edu'

export default function RegisterPage() {
  const t = useTranslations()
  const locale = useLocale()
  const router = useRouter()

  const [username, setUsername] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const { error: authError } = await authClient.signUp.email({
        email: `${username.toLowerCase()}@${EMAIL_DOMAIN}`,
        username,
        password,
        name: displayName || username,
      } as any)

      if (authError) {
        setError(t('register.errorGeneric'))
        setLoading(false)
        return
      }

      router.push(`/${locale}/portal`)
    } catch {
      setError(t('register.errorGeneric'))
      setLoading(false)
    }
  }

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 200px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 24px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 400,
          background: '#fff',
          border: '0.5px solid rgba(27,45,78,0.2)',
          borderTop: '3px solid var(--eoshi-gold)',
        }}
      >
        <div
          style={{
            background: 'var(--eoshi-navy)',
            color: 'var(--eoshi-gold)',
            padding: '16px 24px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif-jp)',
              fontSize: 18,
              letterSpacing: 1,
            }}
          >
            {t('register.title')}
          </div>
          <div style={{ fontSize: 11, opacity: 0.7, marginTop: 4 }}>
            {t('register.subtitle')}
          </div>
        </div>

        <form onSubmit={handleRegister} style={{ padding: '28px 24px' }}>
          <div style={{ marginBottom: 18 }}>
            <label className="form-label">{t('register.username')}</label>
            <input
              type="text"
              className="form-input"
              placeholder={t('register.usernamePlaceholder')}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              minLength={3}
              maxLength={20}
            />
          </div>

          <div style={{ marginBottom: 18 }}>
            <label className="form-label">{t('register.displayName')}</label>
            <input
              type="text"
              className="form-input"
              placeholder={t('register.displayNamePlaceholder')}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
            />
          </div>

          <div style={{ marginBottom: 8 }}>
            <label className="form-label">{t('register.password')}</label>
            <input
              type="password"
              className="form-input"
              placeholder={t('register.passwordPlaceholder')}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          {username && (
            <div
              style={{
                fontSize: 11,
                color: 'var(--eoshi-gray)',
                marginBottom: 16,
              }}
            >
              {t('login.emailNote', { username })}
            </div>
          )}

          {error && (
            <div
              style={{
                fontSize: 13,
                color: '#a32d2d',
                marginBottom: 16,
                padding: '8px 12px',
                background: '#fcebeb',
                border: '0.5px solid #a32d2d',
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-gold"
            style={{
              width: '100%',
              padding: '12px',
              fontSize: 14,
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? '…' : t('register.registerButton')}
          </button>

          <div
            style={{
              textAlign: 'center',
              marginTop: 16,
              fontSize: 12,
              color: 'var(--eoshi-gray)',
            }}
          >
            {t('register.hasAccount')}{' '}
            <Link
              href="/login"
              style={{ color: 'var(--eoshi-navy)', textDecoration: 'underline' }}
            >
              {t('common.login')}
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}