import { randomUUID } from 'node:crypto'
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import sharp from 'sharp'

const directory = resolve(import.meta.dirname, '../..', process.env.IMAGE_DIR || 'data/images')
const limit = 8 * 1024 * 1024

export async function upload(req, send) {
  if (Number(req.headers['content-length']) > limit) return send(413)
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > limit) return send(413)
    chunks.push(chunk)
  }
  let bytes
  try {
    const image = sharp(Buffer.concat(chunks), { limitInputPixels: 32000000 })
    if (!['jpeg','png','webp'].includes((await image.metadata()).format)) return send(415)
    bytes = await image.rotate().resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 86 }).toBuffer()
  } catch { return send(415) }
  mkdirSync(directory, { recursive: true, mode: 0o700 })
  const name = randomUUID() + '.webp'
  writeFileSync(join(directory, name), bytes, { flag: 'wx', mode: 0o600 })
  send(201, { src: '/api/images/' + name })
}

export async function serveImage(path, db, authenticated, res, send) {
  if (!/^\/api\/images\/[0-9a-f-]{36}\.webp$/.test(path)) return send(404)
  if (!authenticated) {
    const result = await db.query('SELECT 1 FROM lessons WHERE strpos(published::text,$1) > 0 LIMIT 1', [JSON.stringify(path)])
    if (!result.rowCount) return send(404)
  }
  let bytes
  try { bytes = readFileSync(join(directory, path.slice('/api/images/'.length))) }
  catch { return send(404) }
  res.writeHead(200, { 'Content-Type':'image/webp', 'Cache-Control':'private, no-store', 'X-Content-Type-Options':'nosniff' })
  res.end(bytes)
}
