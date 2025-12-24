import { Metadata } from 'next'
import { HowItWorksContent } from '@/components/how-it-works/content'

export const metadata: Metadata = {
  title: 'How It Works - Amp One',
  description: 'Learn how Amp One helps independent artists grow on Spotify through transparent, safe campaigns. Step-by-step process and what to expect.',
}

export default function HowItWorksPage() {
  return <HowItWorksContent />
}

