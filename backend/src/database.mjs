import pg from 'pg'

export function openDatabase(url = process.env.DATABASE_URL) {
  if (!url) throw Error('Set DATABASE_URL for PostgreSQL. See docs/HOSTING.md.')
  const pool = new pg.Pool({ connectionString: url, max: 5, connectionTimeoutMillis: 5000 })
  pool.on('error', error => console.error('PostgreSQL connection error', error.code))
  return pool
}
