'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { useRouter, useSearchParams } from 'next/navigation'
import { authClient } from '@/lib/auth-client'
import { Link } from '@/i18n/routing'

export default function LoginPage() {
  const t = useTranslations('login')
  const locale = useLocale()
  const router = useRouter()
  const searchParams = useSearchParams()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // 驗證 callbackUrl 防止 open redirect
  const rawCallback = searchParams.get('callbackUrl')
  const callbackUrl =
    rawCallback && rawCallback.startsWith('/') && !rawCallback.startsWith('//')
      ? rawCallback
      : `/${locale}/portal`

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const { error: authError } = await authClient.signIn.username({
        username,
        password,
      })

      if (authError) {
        setError(t('errorInvalid'))
        setLoading(false)
        return
      }

      router.push(callbackUrl)
    } catch {
      setError(t('errorGeneric'))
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
        {/* 標題列 */}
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
            {t('title')}
          </div>
          <div style={{ fontSize: 11, opacity: 0.7, marginTop: 4 }}>
            {t('subtitle')}
          </div>
        </div>

        <form onSubmit={handleLogin} style={{ padding: '28px 24px' }}>
          <div style={{ marginBottom: 18 }}>
            <label className="form-label">{t('username')}</label>
            <input
              type="text"
              className="form-input"
              placeholder={t('usernamePlaceholder')}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div style={{ marginBottom: 8 }}>
            <label className="form-label">{t('password')}</label>
            <input
              type="password"
              className="form-input"
              placeholder={t('passwordPlaceholder')}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* 系統信箱提示 */}
          {username && (
            <div
              style={{
                fontSize: 11,
                color: 'var(--eoshi-gray)',
                marginBottom: 16,
              }}
            >
              {t('emailNote', { username })}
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
            {loading ? '…' : t('loginButton')}
          </button>

          <div
            style={{
              textAlign: 'center',
              marginTop: 16,
              fontSize: 12,
              color: 'var(--eoshi-gray)',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div>
              {t('forgotPassword')}
            </div>
            <div>
              還沒有帳號？{' '}
              <Link
                href="/register"
                style={{ color: 'var(--eoshi-navy)', textDecoration: 'underline' }}
              >
                註冊入學
              </Link>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
