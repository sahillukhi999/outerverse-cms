// npm run db:copy -- --from <url> --to <url> [--replace]
// Copy the CMS between any two databases (file:…, libsql://…, postgres://…). The target needs its tables first.
import { copyDatabase } from './copy.mjs'
import { loadEnv, main } from './shared.mjs'

loadEnv()
const arg = (name) => {
  const i = process.argv.indexOf(`--${name}`)
  return i > 0 ? process.argv[i + 1] : undefined
}
await main(async () => {
  const from = arg('from'), to = arg('to')
  if (!from || !to) throw new Error('Usage: npm run db:copy -- --from <url> --to <url> [--replace]')
  await copyDatabase({ from, to, replace: process.argv.includes('--replace') })
})
