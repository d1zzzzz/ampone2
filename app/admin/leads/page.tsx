export const dynamic = "force-dynamic"

import { Metadata } from 'next'
import { LeadsAdmin } from '@/components/admin/leads'

export const metadata: Metadata = {
  title: 'Admin - Leads - Amp One',
  description: 'Admin page for viewing form submissions.',
}

export default function AdminLeadsPage() {
  return <LeadsAdmin />
}

