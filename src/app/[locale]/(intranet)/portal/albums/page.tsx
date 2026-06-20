import { getTranslations, setRequestLocale } from 'next-intl/server'
import { getSession } from '@/lib/session'
import { getPayload } from 'payload'
import config from '@payload-config'
import { AlbumUploader } from '@/components/intranet/AlbumUploader'

export default async function AlbumsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  const t = await getTranslations('albums')
  const session = await getSession()
  const user = session?.user as any
  const classId = user?.classId || ''

  const payload = await getPayload({ config })

  // 取得使用者班級的相簿
  const { docs: albums } = await payload.find({
    collection: 'albums',
    where: {
      albumType: { equals: 'class' },
    },
    sort: '-createdAt',
    limit: 20,
    depth: 2,
  })

  return (
    <div>
      <div style={{ fontSize: 11, color: 'var(--eoshi-gray)', marginBottom: 6, letterSpacing: 0.5 }}>
        {t('title')}
      </div>
      <h1
        style={{
          fontFamily: 'var(--font-serif-jp)',
          fontSize: 22,
          fontWeight: 500,
          color: 'var(--eoshi-navy)',
          borderBottom: '2px solid var(--eoshi-gold)',
          paddingBottom: 8,
          display: 'inline-block',
          margin: '0 0 16px',
        }}
      >
        {t('myClass')}
      </h1>

      <section className="intranet-card" style={{ position: 'relative' }}>
        <header className="section-header">
          <span>
            <i className="ti ti-photo" style={{ fontSize: 13, verticalAlign: -1 }} aria-hidden="true" />
            　{t('title')}
          </span>
          <AlbumUploader albumType="class" owner={classId} />
        </header>

        {albums.length === 0 ? (
          <div style={{ padding: 32, textAlign: 'center', fontSize: 13, color: 'var(--eoshi-gray)' }}>
            {t('noAlbums')}
          </div>
        ) : (
          <div style={{ padding: 12 }}>
            {albums.map((album: any) => (
              <div key={album.id} style={{ marginBottom: 20 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 8,
                    paddingBottom: 6,
                    borderBottom: '0.5px dashed rgba(27,45,78,0.2)',
                  }}
                >
                  <div style={{ fontSize: 14, color: 'var(--eoshi-navy)', fontWeight: 500 }}>
                    {album.name}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--eoshi-gray)' }}>
                    {t('photoCount', { count: album.photos?.length || 0 })}
                    {album.uploader?.displayName && (
                      <span style={{ marginLeft: 8 }}>
                        · {t('uploadedBy')}：{album.uploader.displayName}
                      </span>
                    )}
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
                    gap: 8,
                  }}
                >
                  {(album.photos || []).map((photo: any, i: number) => {
                    const url =
                      photo.image?.sizes?.card?.url ||
                      photo.image?.url ||
                      ''
                    return (
                      <div
                        key={i}
                        style={{
                          aspectRatio: '4/3',
                          background: 'var(--eoshi-navy)',
                          backgroundImage: url ? `url(${url})` : undefined,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                          display: 'flex',
                          alignItems: 'end',
                          padding: 6,
                          color: 'var(--eoshi-gold)',
                          fontSize: 10,
                        }}
                      >
                        {photo.caption && <span>{photo.caption}</span>}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
