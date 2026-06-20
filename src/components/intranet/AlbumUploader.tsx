'use client'

import { useState, useRef } from 'react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'

interface Props {
  albumType: 'class' | 'club'
  owner: string
}

export function AlbumUploader({ albumType, owner }: Props) {
  const t = useTranslations('albums')
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [albumName, setAlbumName] = useState('')
  const [files, setFiles] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  async function handleUpload() {
    if (!albumName || files.length === 0) return
    setUploading(true)

    try {
      // 1. 先上傳每張圖到 media collection
      const photoIds: string[] = []
      for (const file of files) {
        const formData = new FormData()
        formData.append('file', file)
        formData.append('_payload', JSON.stringify({ alt: file.name }))

        const res = await fetch('/api/media', {
          method: 'POST',
          body: formData,
          credentials: 'include',
        })
        const data = await res.json()
        if (data?.doc?.id) photoIds.push(data.doc.id)
      }

      // 2. 建立相簿（uploader 由後端 hook 自動填入）
      await fetch('/api/albums', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          name: albumName,
          albumType,
          owner,
          photos: photoIds.map((id) => ({ image: id })),
        }),
      })

      // 上傳即顯示 — 重新整理頁面資料
      setOpen(false)
      setAlbumName('')
      setFiles([])
      router.refresh()
    } catch (err) {
      console.error('上傳失敗', err)
    } finally {
      setUploading(false)
    }
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="btn-gold"
        style={{ fontSize: 11, padding: '3px 10px' }}
      >
        <i className="ti ti-upload" style={{ fontSize: 12, verticalAlign: -1 }} aria-hidden="true" />
        　{t('createAlbum')}
      </button>
    )
  }

  return (
    <div
      style={{
        position: 'absolute',
        right: 12,
        top: 36,
        zIndex: 10,
        background: '#fff',
        border: '0.5px solid var(--eoshi-navy)',
        padding: 16,
        width: 300,
        boxShadow: '0 4px 16px rgba(27,45,78,0.15)',
      }}
    >
      <div style={{ fontSize: 13, color: 'var(--eoshi-navy)', marginBottom: 12, fontWeight: 500 }}>
        {t('createAlbum')}
      </div>

      <label className="form-label">{t('albumName')}</label>
      <input
        type="text"
        className="form-input"
        value={albumName}
        onChange={(e) => setAlbumName(e.target.value)}
        style={{ marginBottom: 12 }}
      />

      <button
        onClick={() => fileRef.current?.click()}
        className="btn-outline"
        style={{ width: '100%', marginBottom: 8, fontSize: 12 }}
      >
        <i className="ti ti-photo" style={{ fontSize: 14, verticalAlign: -2 }} aria-hidden="true" />
        　{t('uploadPhotos')}（{files.length}）
      </button>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        multiple
        style={{ display: 'none' }}
        onChange={(e) => setFiles(Array.from(e.target.files || []))}
      />

      <div style={{ fontSize: 10, color: 'var(--eoshi-gray)', marginBottom: 12 }}>
        {t('uploadInstantNote')}
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <button
          onClick={handleUpload}
          disabled={uploading || !albumName || files.length === 0}
          className="btn-gold"
          style={{ flex: 1, fontSize: 12, opacity: uploading ? 0.6 : 1 }}
        >
          {uploading ? '…' : t('createAlbum')}
        </button>
        <button
          onClick={() => setOpen(false)}
          className="btn-outline"
          style={{ fontSize: 12 }}
        >
          ✕
        </button>
      </div>
    </div>
  )
}
