import { getPayload } from 'payload'
import config from '@/payload.config'
import { notFound } from 'next/navigation'
import type { Policy } from '@/payload-types'
import { RichText } from '@payloadcms/richtext-lexical/react'
import '../../styles/policy.css'
import type { Metadata } from 'next'

/** 政策文件很少修改，每小時重新驗證一次 */
export const revalidate = 3600

export async function generateStaticParams() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'policy',
    limit: 100,
    depth: 0,
    select: { slug: true },
  })
  return docs.filter((p) => p.slug).map((p) => ({ slug: p.slug as string }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'policy',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
  })
  const policy = docs[0]
  if (!policy) {
    return { title: '政策不存在' }
  }
  return {
    title: policy.title,
    description: `繪俄史藝術高等學院：${policy.title}。請仔細閱讀相關規定。`,
    alternates: { canonical: `/policy/${slug}` },
    openGraph: {
      title: `${policy.title} | `,
      description: `繪俄史藝術高等學院：：${policy.title}`,
      url: `/policy/${slug}`,
      type: 'article',
    },
  }
}

export default async function PolicyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  // 用 slug 查詢
  let policy: Policy | null = null
  const { docs } = await payload.find({
    collection: 'policy',
    where: {
      slug: { equals: slug },
    },
    depth: 0,
    limit: 1,
  })

  if (docs.length > 0) {
    policy = docs[0]
  } else {
    // fallback: 用 id 查詢
    const numericId = Number(slug)
    if (!isNaN(numericId)) {
      try {
        policy = await payload.findByID({
          collection: 'policy',
          id: numericId,
          depth: 0,
        })
      } catch {
        policy = null
      }
    }
  }

  if (!policy) {
    notFound()
  }

  return (
    <div className="policy-detail-page">
      <article className="policy-article">
        <header className="policy-article__header">
          <h1 className="policy-article__title">{policy.title}</h1>
        </header>

        <div className="policy-article__content">
          <p className="policy-article__updated">
            最後更新時間：
            {new Date(policy.updatedAt).toLocaleDateString('zh-TW', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
          <RichText data={policy.content} />
        </div>
      </article>
    </div>
  )
}
