import { getPayload } from 'payload'
import config from '../payload.config'
import { auth } from '../lib/auth'

async function seed() {
  console.log('開始初始化資料…')
  const payload = await getPayload({ config })

  // ───── 班級 ─────
  const class2A = await payload.create({
    collection: 'classes',
    data: {
      name: '2-A',
      grade: '2',
      department: 'japanese-painting',
    },
  })
  console.log('✓ 建立班級 2-A')

  // ───── 社團 ─────
  const teaClub = await payload.create({
    collection: 'clubs',
    data: {
      name: '茶道部',
      description: '每週三於和室進行茶道練習，歡迎對日本傳統文化有興趣的同學加入。',
      meetingDay: 'wed',
    },
  })

  await payload.create({
    collection: 'clubs',
    data: {
      name: '美術部',
      description: '不限科系，自由創作與聯展。',
      meetingDay: 'fri',
    },
  })
  console.log('✓ 建立社團')

  // ───── 公告 ─────
  const notices = [
    { title: '期末展準備事項通知', category: 'urgent' as const, pinned: true },
    { title: '夏季制服更換通知', category: 'academic' as const },
    { title: '茶道部部員募集中', category: 'club' as const },
    { title: '圖書館暑期開放時間', category: 'general' as const },
    { title: '校友會年度大會通知', category: 'general' as const },
  ]

  for (const notice of notices) {
    await payload.create({
      collection: 'announcements',
      data: {
        title: notice.title,
        category: notice.category,
        pinned: notice.pinned ?? false,
        publishedAt: new Date().toISOString(),
      },
    })
  }
  console.log('✓ 建立 5 則公告')

  // ───── 活動 ─────
  await payload.create({
    collection: 'events',
    data: {
      title: '春季寫生大會',
      startDate: new Date('2026-04-12T09:00:00').toISOString(),
      location: '中庭與後山',
      isPublic: true,
    },
  })
  console.log('✓ 建立活動')

  // ───── 測試使用者（透過 Better Auth）─────
  // email 由系統依 username 自動產生：{username}@psmas.edu
  try {
    await auth.api.signUpEmail({
      body: {
        email: 'yui@psmas.edu',
        username: 'yui',
        password: 'test1234',
        name: '山田 結衣',
      } as any,
    })
    console.log('✓ 建立測試學生 yui（密碼 test1234）')

    await auth.api.signUpEmail({
      body: {
        email: 'sensei@psmas.edu',
        username: 'sensei',
        password: 'test1234',
        name: '佐藤 先生',
      } as any,
    })
    console.log('✓ 建立測試教師 sensei（密碼 test1234）')
    console.log('  → 註冊後請至 /admin 或 DB 將 sensei 的 role 改為 teacher')
  } catch (err) {
    console.warn('建立測試使用者時發生問題（可能已存在）:', err)
  }

  console.log('\n初始化完成！')
  console.log('  學生帳號：yui / test1234')
  console.log('  班級 ID：', class2A.id)
  process.exit(0)
}

seed().catch((err) => {
  console.error('Seed 失敗:', err)
  process.exit(1)
})
