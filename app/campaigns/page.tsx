import { Metadata } from 'next'
import { CampaignsContent } from '@/components/campaigns/campaigns-content'

export const metadata: Metadata = {
  title: 'Campaigns - Amp One',
  description: 'Choose the right Spotify growth campaign package for your music. Transparent pricing, clear deliverables, and no long-term contracts.',
}

export default function CampaignsPage() {
  return <CampaignsContent />
}

