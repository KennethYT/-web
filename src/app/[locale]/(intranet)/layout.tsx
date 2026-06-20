import { requireSession } from '@/lib/session'
import { IntranetSidebar } from '@/components/intranet/IntranetSidebar'
import { IntranetHeader } from '@/components/intranet/IntranetHeader'

export default async function IntranetLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  // 二次驗證：必須登入，且角色為 student/teacher/admin
  const session = await requireSession(
    ['student', 'teacher', 'admin'],
    locale,
  )

  const userName =
    (session.user as any).displayName || session.user.name || session.user.username || '使用者'

  return (
    <div className="intranet-body" style={{ minHeight: '100vh' }}>
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.0.0/dist/tabler-icons.min.css"
      />
      <IntranetHeader userName={userName} />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '180px 1fr',
          minHeight: 'calc(100vh - 48px)',
        }}
      >
        <IntranetSidebar />
        <main style={{ padding: '18px 20px', background: 'var(--eoshi-cream)' }}>
          {children}
        </main>
      </div>
    </div>
  )
}
