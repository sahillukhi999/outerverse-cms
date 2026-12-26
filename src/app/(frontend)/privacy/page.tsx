import type { Metadata } from 'next'
import { LEGAL } from '@/lib/legal'
import { LegalPage } from '@/components/LegalPage'

export const metadata: Metadata = { title: LEGAL.privacy.title }

export default function Page() {
  return <LegalPage slug="privacy" />
}
