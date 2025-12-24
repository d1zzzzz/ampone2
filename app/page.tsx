import { Hero } from '@/components/home/hero'
import { ProofStrip } from '@/components/home/proof-strip'
import { Packages } from '@/components/home/packages'
import { HowItWorks } from '@/components/home/how-it-works'
import { TrustSection } from '@/components/home/trust-section'
import { CaseStudiesPreview } from '@/components/home/case-studies-preview'
import { FAQ } from '@/components/home/faq'
import { FinalCTA } from '@/components/home/final-cta'

export const metadata = {
  title: 'Amp One - Spotify Growth Campaigns for Independent Artists',
  description: 'Transparent, safe Spotify growth campaigns. No bots. No fake streams. Real algorithmic discovery through targeted ads and strategic optimization.',
}

export default function Home() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <Packages />
      <HowItWorks />
      <TrustSection />
      <CaseStudiesPreview />
      <FAQ />
      <FinalCTA />
    </>
  )
}

