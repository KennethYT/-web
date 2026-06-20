import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '繪俄史藝術高等學院',
  description: '傳承百年的藝術殿堂 — 繪俄史藝術高等學院',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-TW">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Noto+Serif+JP:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
