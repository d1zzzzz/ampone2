import { Metadata } from 'next'
import { TrustSafetyContent } from '@/components/trust-safety/content'

export const metadata: Metadata = {
  title: 'Trust & Safety - Amp One',
  description: 'Learn about Amp One\'s commitment to safe, transparent Spotify growth. No bots. No fake streams. Real results only.',
}

export default function TrustSafetyPage() {
  return <TrustSafetyContent />
}

