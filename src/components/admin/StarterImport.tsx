'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Icon } from './icons'

/** One-click import of the original website's content. Runs in short rounds so each request stays within serverless limits. */
export function StarterImport() {
  const router = useRouter()
  const [state, setState] = useState<'idle' | 'running' | 'done' | 'error'>('idle')
  const [progress, setProgress] = useState(0)
  const [message, setMessage] = useState('')

  async function run() {
    setState('running'); setMessage('Starting…'); setProgress(3)
    try {
      for (let round = 0; round < 60; round++) {
        const r = await fetch('/api/starter-content', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: '{}' }).then((x) => x.json())
        if (r.error) throw new Error(r.error)
        setMessage(r.message)
        setProgress(Math.min(95, 5 + round * 6))
        if (r.done) {
          setProgress(100); setState('done')
          router.refresh()
          return
        }
      }
      throw new Error('This is taking longer than expected. Click again to continue.')
    } catch (e) {
      setState('error'); setMessage(e instanceof Error ? e.message : 'Import failed. Try again.')
    }
  }

  return (
    <section className="ov-import">
      <div className="ov-import__icon"><Icon name="sparkle" size={22} /></div>
      <div className="ov-import__body">
        <h2>Your site has no content yet</h2>
        <p>Import the projects, case studies, testimonials, newsletters, team, pages and images from the original OuterVerse website. You can edit or delete anything afterwards.</p>
        {state !== 'idle' && (
          <div className="ov-import__status">
            <div className="ov-progress ov-progress--light"><span style={{ width: `${progress}%` }} /></div>
            <span className={state === 'error' ? 'is-error' : ''}>{message}</span>
          </div>
        )}
      </div>
      <button className="ov-btn ov-btn--primary ov-btn--lg" onClick={run} disabled={state === 'running' || state === 'done'}>
        {state === 'running' ? 'Importing…' : state === 'done' ? 'Imported' : state === 'error' ? 'Try again' : 'Import starter content'}
      </button>
    </section>
  )
}
