import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import sharp from 'sharp'
import { spawn, execFileSync } from 'node:child_process'
import { openDatabase } from '../src/database.mjs'
import { once } from 'node:events'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'

const imageDir = mkdtempSync(join(tmpdir(), 'academy-test-'))
const password = randomUUID()
// A unique search path prevents test writes from reaching the application table.
const pool = openDatabase()
const schema = 'test_' + randomUUID().replaceAll('-', '')
const url = new URL(process.env.DATABASE_URL)
url.searchParams.set('options', '-csearch_path=' + schema)
const env = { IMAGE_DIR: imageDir, ADMIN_PASSWORD: password, PORT: '0', DATABASE_URL: url.href }
let child
await pool.query('CREATE SCHEMA ' + schema)
try {
  execFileSync(process.execPath, ['src/setup.mjs','init'], {env})
  child = spawn(process.execPath, ['src/api.mjs'], { env, stdio: ['ignore','pipe','inherit'] })
  const [line] = await Promise.race([once(child.stdout, 'data'), once(child, 'exit').then(() => { throw Error('API startup failed') })])
  const port = Number(line.toString().trim().split(' ').pop())
  let cookie = ''
  const call = (path, data) => fetch('http://127.0.0.1:' + port + '/api/' + path, {
    method: data ? 'POST' : 'GET',
    headers: { cookie, 'X-Academy':'editor', 'Content-Type':'application/json' },
    body: JSON.stringify(data)
  })
  const base = 'http://127.0.0.1:' + port
  const upload = body => fetch(base + '/api/images', {method:'POST', headers:{cookie,'X-Academy':'editor'}, body})
  assert.equal((await upload('bad')).status,401)
  const list = async () => (await call('lessons')).json()
  assert.equal((await call('admin')).status,401)
  assert.equal((await call('admin', {action:'publish'})).status,401)
  assert.equal((await call('login',{password:'wrong'})).status,401)
  const response = await call('login',{password})
  const header = response.headers.get('set-cookie')
  assert.match(header,/HttpOnly.*SameSite=Strict.*Secure/)
  cookie = header.split(';')[0]
  assert.equal((await upload('bad')).status,415)
  const png = await sharp({ create:{ width:10,height:10,channels:3,background:'red' } }).png().toBuffer()
  const {src} = await (await upload(png)).json()
  assert.equal((await fetch(base+src)).status,404)
  assert.equal((await call(src.slice(5))).headers.get('content-type'),'image/webp')
  const [first] = await (await call('admin')).json()
  assert.equal(first.status,'draft')
  assert.deepEqual(await list(),[])
  assert.equal((await call('admin',{...first,action:'publish'})).status,200)
  assert.equal((await call('admin',{...first,action:'save'})).status,409)
  const updated = {...first,revision:2,en:{title:'Private',body:'Draft'}}
  assert.equal((await call('admin',{...updated,action:'save'})).status,200)
  assert.deepEqual((await list())[0].en,first.en)
  assert.equal((await call('admin',{...updated,revision:3,action:'withdraw'})).status,200)
  assert.deepEqual(await list(),[])
  const body = {type:'doc',content:[{type:'paragraph',content:[{type:'text',text:'Photo'}]},{type:'figure',attrs:{src}}]}
  const rich = {...first,revision:4,en:{title:'Test',body}}
  assert.equal((await call('admin',{...rich,action:'publish'})).status,200)
  assert.equal((await fetch(base+src)).status,200)
  assert.equal((await call('admin',{...rich,revision:5,action:'withdraw'})).status,200)
  assert.equal((await fetch(base+src)).status,404)
  const story = { type:'story', topic:'history', standalone:true, feature:'enigma',
    en:first.en, km:first.km, action:'publish' }
  assert.equal((await call('admin',{...story,topic:'invalid'})).status,422)
  assert.equal((await call('admin',{...story,standalone:false,module:1,chapter:0,number:1})).status,422)
  const created = await call('admin',story)
  assert.equal(created.status,201)
  const saved = await created.json()
  assert.equal((await call('admin',story)).status,409)
  const [live] = await list()
  assert.equal(live.topic,'history')
  assert.equal(live.module,undefined)
  const moved = {...story,...saved,standalone:false,module:2,chapter:3,number:4}
  assert.equal((await call('admin',{...moved,action:'save'})).status,200)
  assert.deepEqual(await list(),[live])
  assert.equal((await call('admin',{...moved,revision:2})).status,200)
  const [published] = await list()
  assert.equal(published.chapter,3)
  assert.equal(published.id,saved.id)
  const edits = await Promise.all(['One','Two'].map(title => call('admin', {
    ...moved, revision:3, action:'save', en:{title,body:'Draft'}
  })))
  assert.deepEqual(edits.map(r => r.status).sort(),[200,409])
  assert.deepEqual(await list(),[published])
  await call('logout',{})
  assert.equal((await call('admin')).status,401)
  console.log('API checks passed')
} finally {
  child?.kill()
  rmSync(imageDir, {recursive:true,force:true})
  await pool.query('DROP SCHEMA ' + schema + ' CASCADE')
  await pool.end()
}
