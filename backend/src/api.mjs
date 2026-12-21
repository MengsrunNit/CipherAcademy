import { upload, serveImage } from './images.mjs'
import { createServer } from 'node:http'
import { openDatabase } from './database.mjs'
import { randomBytes, timingSafeEqual, createHash } from 'node:crypto'


const password = process.env.ADMIN_PASSWORD
if (!password || password.length < 16) throw Error('Set ADMIN_PASSWORD to at least 16 characters')
const digest = value => createHash('sha256').update(value).digest()
const local = process.env.LOCAL_HTTP === '1'
const db = openDatabase()
// Fail before accepting requests if setup or migration has not completed.
await db.query('SELECT id, draft, published, revision FROM lessons LIMIT 0')

function hasContent(node) {
  return node?.type === 'text' ? !!node.text?.trim() : node?.content?.some(hasContent)
}

const sessions = new Map()
const cookie = local ? 'academy' : '__Host-academy'
let failures = 0
setInterval(() => {
  failures = 0
  for (const [key, expiry] of sessions) if (expiry <= Date.now()) sessions.delete(key)
}, 60000).unref()

const server = createServer(async (req, res) => {
  const send = (status, value = {}) => {
    res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
    res.end(JSON.stringify(value))
  }
  const path = req.url
  try {
    if (path === '/api/health' && req.method === 'GET') {
      await db.query('SELECT 1 FROM lessons LIMIT 1')
      return send(200, { ready: true })
    }
    if (path === '/api/lessons' && req.method === 'GET') {
      return send(200, (await db.query('SELECT id,published FROM lessons WHERE published IS NOT NULL ORDER BY id')).rows
        .map(row => ({ ...row.published, id: row.id })))
    }
    const token = req.headers.cookie?.split('; ').find(c => c.startsWith(cookie + '='))?.slice(cookie.length + 1)
    const authenticated = sessions.get(token) > Date.now()
    if (req.method === 'GET' && path.startsWith('/api/images/')) {
      return await serveImage(path, db, authenticated, res, send)
    }
    // Require a same-origin script for admin requests. Never enable CORS here.
    if (req.headers['x-academy'] !== 'editor') return send(403)
    if (req.method === 'POST' && path === '/api/images') {
      if (!authenticated) return send(401)
      return await upload(req, send)
    }
    if (req.method === 'GET' && path === '/api/admin') {
      if (!authenticated) return send(401)
      return send(200, (await db.query('SELECT *, draft = published AS unchanged FROM lessons ORDER BY id')).rows.map(row => ({
        ...row.draft, id: row.id, revision: row.revision,
        status: !row.published ? 'draft' : row.unchanged ? 'live' : 'changed'
      })))
    }
    if (req.method !== 'POST' || req.headers['content-type'] !== 'application/json') return send(400)
    if (path !== '/api/login' && !authenticated) return send(401)
    let raw = ''
    req.setEncoding('utf8')
    for await (const chunk of req) {
      raw += chunk
      if (raw.length > 500000) return send(413)
    }
    const b = JSON.parse(raw)
    const setCookie = (value, age) => res.setHeader('Set-Cookie',
      cookie + '=' + value + '; Path=/; HttpOnly; SameSite=Strict; Max-Age=' + age + (local ? '' : '; Secure'))
    if (path === '/api/login') {
      if (failures >= 10) return send(429)
      if (typeof b.password !== 'string' || !timingSafeEqual(digest(password), digest(b.password))) {
        failures++
        return send(401)
      }
      const key = randomBytes(32).toString('hex')
      sessions.set(key, Date.now() + 28800000)
      setCookie(key, 28800)
      return send(200)
    }
    if (path === '/api/logout') {
      sessions.delete(token)
      setCookie('', 0)
      return send(200)
    }
    if (path !== '/api/admin' || !['save','publish','withdraw'].includes(b.action)) return send(400)
    const type = b.type ?? 'lesson'
    const topic = b.topic ?? 'cryptography'
    if (!['lesson','story','biography','concept','experiment','application'].includes(type) ||
        !['cryptography','history','mathematics','computing','everyday'].includes(topic) ||
        (b.standalone !== undefined && typeof b.standalone !== 'boolean')) return send(422)
    const standalone = b.standalone === true
    const lesson = { type, topic, standalone }
    if (!standalone) {
      const valid = n => Number.isInteger(n) && n > 0 && n <= 999
      if (!valid(b.module) || !valid(b.number)) return send(422)
      lesson.module = b.module
      lesson.number = b.number
      if (b.chapter !== undefined && b.chapter !== '') {
        if (!valid(b.chapter)) return send(422)
        lesson.chapter = b.chapter
      }
    }
    // Built-in pages retain their original URLs and can have only one editable copy.
    if (b.feature !== undefined) {
      if (!['enigma','encryption'].includes(b.feature)) return send(422)
      lesson.feature = b.feature
    }
    for (const lang of ['en','km']) {
      const { title, body } = b[lang] || {}
      const legacy = typeof body === 'string'
      if (typeof title !== 'string' || title.length > 200 ||
          (!legacy && (body?.type !== 'doc' || !Array.isArray(body.content))) ||
          (b.action === 'publish' && (!title.trim() || !(legacy ? body.trim() : hasContent(body))))) return send(422)
      lesson[lang] = { title, body }
    }
    const live = b.action === 'publish' ? lesson : null
    if (b.id === undefined) {
      const result = await db.query(
        'INSERT INTO lessons(draft,published) VALUES ($1,$2) RETURNING id,revision', [lesson,live])
      return send(201,result.rows[0])
    }
    if (!Number.isInteger(b.id) || !Number.isInteger(b.revision)) return send(422)
    const result = await db.query(`
      UPDATE lessons SET draft=$1, published=CASE WHEN $2='save' THEN published ELSE $3::jsonb END,
        revision=revision+1
      WHERE id=$4 AND revision=$5 AND (draft->>'feature') IS NOT DISTINCT FROM $6::text
      RETURNING id,revision
    `, [lesson,b.action,live,b.id,b.revision,b.feature ?? null])
    if (!result.rowCount) return send(409)
    send(200,result.rows[0])
  } catch (e) {
    if (e.code === '23505') return send(409)
    send(e instanceof SyntaxError ? 400 : 500)
  }
}).listen(Number(process.env.PORT || 8787), process.env.HOST || '127.0.0.1', () => console.log('Academy API ready', server.address().port))
