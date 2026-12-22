import React from 'react'
import type { Metadata } from 'next'
import './styles.css'
import { getPayloadClient, getSettings, mediaUrl } from '@/lib/payload'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Loader } from '@/components/Loader'
import { SiteEffects } from '@/components/SiteEffects'
import { SetupNeeded } from '@/components/SetupNeeded'
import { isConfigured } from '@/lib/env'

// Render every request from the database: on Netlify the tables are created after the build,
// and content edits should show immediately.
export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  if (!isConfigured) return { title: 'Finish setting up' }
  const s = await getSettings()
  const image = mediaUrl(s.shareImage)
  return {
    title: { default: s.defaultTitle || s.siteName, template: `%s · ${s.siteName}` },
    description: s.defaultDescription || undefined,
    openGraph: image ? { images: [image] } : undefined,
    icons: mediaUrl(s.logo) ? { icon: mediaUrl(s.logo) } : undefined,
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  if (!isConfigured) {
    return (
      <html lang="en">
        <body style={{ margin: 0 }}>
          <SetupNeeded />
        </body>
      </html>
    )
  }
  const s = await getSettings()
  const logoUrl = mediaUrl(s.logo, 'thumb') || mediaUrl(s.logo)
  const { totalDocs: projectCount } = await (await getPayloadClient()).count({ collection: 'projects' })
  const hqCity = s.footerLocations?.find((l) => l.flag === 'in')?.city
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600&display=swap" rel="stylesheet" />
        <noscript>
          <style>{`#loader{display:none}header,.stage-wrap,.hero-head > *,[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <Loader enabled={s.showLoader !== false} siteName={s.siteName} logoUrl={logoUrl} />
        <Header
          siteName={s.siteName}
          logoUrl={logoUrl}
          nav={(s.nav || []).map((n) => ({ label: n.label, url: n.url }))}
          button={{ label: s.headerButtonLabel, url: s.headerButtonUrl }}
          email={s.email}
          headquarters={`${hqCity ? `${hqCity}, ` : ''}India`}
          projectCount={projectCount}
        />
        <main id="top">{children}</main>
        <Footer s={s} />
        <SiteEffects />
      </body>
    </html>
  )
}
