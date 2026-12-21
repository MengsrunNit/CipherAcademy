import { randomBytes } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'

const dbPassword = readFileSync('/run/academy/db-password', 'utf8').trim()
process.env.DATABASE_URL = 'postgresql://cipheracademy:' + dbPassword + '@db:5432/cipheracademy'
if (!process.env.ADMIN_PASSWORD) {
  const file = new URL('../data/admin-password', import.meta.url)
  try {
    writeFileSync(file, randomBytes(24).toString('base64url') + '\n', { flag: 'wx', mode: 0o600 })
  } catch (error) {
    if (error.code !== 'EEXIST') throw error
  }
  process.env.ADMIN_PASSWORD = readFileSync(file, 'utf8').trim()
}
const { setup } = await import('./src/setup.mjs')
await setup('ensure')
await import('./src/api.mjs')
