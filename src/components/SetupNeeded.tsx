/** Shown on Netlify until the database is reachable, in place of a server error. */
export function SetupNeeded() {
  const steps = [
    ['Check the database', 'In Netlify, open your project and go to Database. Netlify creates it automatically on deploy. It is only available on Netlify credit-based plans, so check Billing if it is missing.'],
    ['Redeploy', 'Deploys → Trigger deploy → Deploy site. Netlify creates the database tables just before the site goes live.'],
    ['Create your login', 'Open /admin on this site and create the first admin account.'],
    ['Import the content', 'On the admin dashboard, click "Import starter content". Pages, projects, team and images are added in about a minute.'],
  ]
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '48px 20px', fontFamily: 'Geist, system-ui, sans-serif', background: '#fff', color: '#171717' }}>
      <div style={{ maxWidth: 640, width: '100%' }}>
        <span style={{ display: 'inline-block', fontSize: 12, fontWeight: 600, padding: '5px 12px', borderRadius: 999, background: '#F26004', color: '#fff' }}>Almost there</span>
        <h1 style={{ marginTop: 18, fontSize: 44, lineHeight: 1.05, letterSpacing: '-0.04em', fontWeight: 500 }}>The database isn't connected yet.</h1>
        <p style={{ marginTop: 16, color: '#6E6E6A', fontSize: 17 }}>
          The website and CMS are deployed, but the site can't reach its database. This usually fixes itself on the next deploy.
        </p>
        <ol style={{ listStyle: 'none', marginTop: 32, display: 'grid', gap: 12, padding: 0 }}>
          {steps.map(([t, d], i) => (
            <li key={i} style={{ display: 'flex', gap: 16, padding: 18, borderRadius: 16, background: '#FFF1E8' }}>
              <b style={{ flex: 'none', width: 30, height: 30, borderRadius: '50%', background: '#F26004', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 14 }}>{i + 1}</b>
              <div><b style={{ fontWeight: 600 }}>{t}</b><p style={{ marginTop: 4, color: '#5d4a40', fontSize: 15 }}>{d}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </main>
  )
}
