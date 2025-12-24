export const dynamic = "force-dynamic"

import { Metadata } from 'next'
import { FreePlanForm } from '@/components/free-plan/form'

export const metadata: Metadata = {
  title: 'Get Your Free Custom Plan - Amp One',
  description: 'Get a free custom Spotify growth campaign plan tailored to your music, goals, and budget. No obligation, no credit card required.',
}

export default function FreePlanPage() {
  return <FreePlanForm />
}

