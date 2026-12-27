import { spawnSync } from 'node:child_process'
import fs from 'node:fs'

export function loadEnv() {
  if (fs.existsSync('.env')) process.loadEnvFile('.env')
}

/** Run a Payload CLI command against a chosen database, without the site's other settings leaking in. */
export function payloadWith(dbUrl, args) {
  const env = { ...process.env, DATABASE_URL: dbUrl, NODE_OPTIONS: '--no-deprecation' }
  delete env.NETLIFY_DB_URL
  delete env.S3_BUCKET // storage settings don't matter for schema work
  // One command string (args are fixed by these scripts, never user input); npx needs a shell on Windows.
  const r = spawnSync(`npx payload ${args.join(' ')}`, { env, stdio: 'inherit', shell: true })
  if (r.status !== 0) throw new Error(`payload ${args.join(' ')} failed (exit ${r.status})`)
}

export const hide = (url) => String(url).replace(/\/\/([^:@/]+):[^@]*@/, '//$1:***@')

export async function main(fn) {
  try {
    await fn()
  } catch (err) {
    console.error(`\n✗ ${err instanceof Error ? err.message : err}`)
    process.exit(1)
  }
}
