import { Metadata } from 'next'
import { ResultsContent } from '@/components/results/results-content'

export const metadata: Metadata = {
  title: 'Results - Amp One',
  description: 'See real results from independent artists using Amp One for Spotify growth. Transparent case studies with actual metrics.',
}

export default function ResultsPage() {
  return <ResultsContent />
}

