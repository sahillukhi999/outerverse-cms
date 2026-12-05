import type { Endpoint } from 'payload'
import { hasContent, importLegacy } from '../seed/starter'

const json = (data: unknown, status = 200) => Response.json(data, { status })

/**
 * GET  /api/starter-content → whether the site already has content
 * POST /api/starter-content → run (or resume) the import from the old website's data.
 *   Each call works for ~20 seconds and answers { done: false } until everything is in, so the
 *   dashboard button simply calls it again. Logged-in admins only.
 */
export const starterContentEndpoints: Endpoint[] = [
  {
    path: '/starter-content',
    method: 'get',
    handler: async (req) => {
      if (!req.user) return json({ error: 'Log in first.' }, 401)
      return json({ hasContent: await hasContent(req.payload) })
    },
  },
  {
    path: '/starter-content',
    method: 'post',
    handler: async (req) => {
      if (!req.user) return json({ error: 'Log in first.' }, 401)
      try {
        return json(await importLegacy(req.payload, { budgetMs: 20_000 }))
      } catch (err) {
        req.payload.logger.error({ err, msg: 'content import failed' })
        return json({ error: err instanceof Error ? err.message : 'Import failed.' }, 500)
      }
    },
  },
]
