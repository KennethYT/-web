import dns from 'node:dns/promises'
dns.setServers(['1.1.1.1'])

import { MongoClient } from 'mongodb'

const uri = process.env.DATABASE_URI || 'mongodb://127.0.0.1:27017/eoshi-academy'

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined
}

let clientPromise: Promise<MongoClient>

if (process.env.NODE_ENV === 'development') {
  // 開發模式下用全域變數避免熱重載時重複連線
  if (!global._mongoClientPromise) {
    const client = new MongoClient(uri)
    global._mongoClientPromise = client.connect()
  }
  clientPromise = global._mongoClientPromise
} else {
  const client = new MongoClient(uri)
  clientPromise = client.connect()
}

export { clientPromise }

export async function getDb() {
  const client = await clientPromise
  return client.db()
}
