import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="page-header dots" style={{ minHeight: '60vh' }}>
      <div className="wrap">
        <span className="pill">404</span>
        <h1>This page doesn't exist.</h1>
        <p>It may have been moved or unpublished.</p>
        <p><Link href="/" className="btn btn-k" style={{ marginTop: 28 }}>Back to the homepage</Link></p>
      </div>
    </section>
  )
}
