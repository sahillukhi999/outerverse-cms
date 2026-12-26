import type { Metadata } from 'next'
import { LEGAL } from '@/lib/legal'
import { LegalPage } from '@/components/LegalPage'

export const metadata: Metadata = { title: LEGAL.cookies.title }

export default function Page() {
  return <LegalPage slug="cookies" />
}
