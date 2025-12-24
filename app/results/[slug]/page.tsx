import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'
import type { CaseStudy, CaseStudyMetrics } from '@/lib/types'

function renderMetricValue(value: string | number): string {
  if (typeof value === "string") return value
  if (typeof value === "number") return Intl.NumberFormat("en-US").format(value)
  return String(value)
}

const caseStudies: Record<string, CaseStudy> = {
  'indie-pop-artist': {
    artist: 'Indie Pop Artist',
    genre: 'Indie Pop',
    budget: '$399/month',
    goal: 'Increase monthly listeners',
    startingPoint: '500 monthly listeners',
    outcome: '+2,400 new listeners in 3 months',
    timeframe: '3 months',
    whatWeDid: [
      'Researched and targeted 50+ indie pop playlists',
      'Created audience segments based on similar artists',
      'Ran Spotify ads with A/B tested creative',
      'Optimized for listener engagement and saves',
      'Provided weekly performance reports',
    ],
    metrics: {
      'Monthly Listeners': '+2,400',
      'Streams from Radio/Mixes': '+5,200',
      'Save Rate': '+8%',
      'Return Listeners': '+34%',
    },
    screenshots: [
      'https://via.placeholder.com/800x600?text=Screenshot+1',
      'https://via.placeholder.com/800x600?text=Screenshot+2',
      'https://via.placeholder.com/800x600?text=Screenshot+3',
    ],
  },
  'electronic-producer': {
    artist: 'Electronic Producer',
    genre: 'Electronic',
    budget: '$1,500/month',
    goal: 'Algorithmic discovery',
    startingPoint: '1,200 monthly listeners',
    outcome: '+8,500 streams from Radio/Mixes',
    timeframe: '2 months',
    whatWeDid: [
      'Focused on algorithmic playlist targeting',
      'Optimized for Radio and Mixes discovery',
      'Ran multi-song campaign across 3 tracks',
      'Tested different creative angles',
      'Provided detailed algorithmic performance reports',
    ],
    metrics: {
      'Monthly Listeners': '+3,800',
      'Streams from Radio/Mixes': '+8,500',
      'Save Rate': '+12%',
      'Return Listeners': '+28%',
    },
    screenshots: [
      'https://via.placeholder.com/800x600?text=Screenshot+1',
      'https://via.placeholder.com/800x600?text=Screenshot+2',
    ],
  },
  'hip-hop-artist': {
    artist: 'Hip-Hop Artist',
    genre: 'Hip-Hop',
    budget: '$149 one-time',
    goal: 'Release launch',
    startingPoint: '800 monthly listeners',
    outcome: '+45% return listener rate',
    timeframe: '1 month',
    whatWeDid: [
      'Set up playlist targeting for release week',
      'Configured audience targeting',
      'Provided campaign structure recommendations',
      'Client ran ads using our setup',
      'Delivered setup within 48 hours',
    ],
    metrics: {
      'Monthly Listeners': '+1,200',
      'Return Listener Rate': '+45%',
      'Save Rate': '+6%',
    },
    screenshots: [
      'https://via.placeholder.com/800x600?text=Screenshot+1',
    ],
  },
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const study = caseStudies[params.slug]
  if (!study) {
    return {
      title: 'Case Study Not Found - Amp One',
    }
  }
  return {
    title: `${study.artist} Case Study - Amp One`,
    description: `See how ${study.artist} achieved ${study.outcome} with Amp One's Spotify growth campaigns.`,
  }
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = caseStudies[params.slug]
  
  if (!study) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <Button asChild variant="ghost" className="mb-8 text-white hover:text-white/80">
        <Link href="/results">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Results
        </Link>
      </Button>

      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-shadow-lg mb-4">
            {study.artist}
          </h1>
          <p className="text-xl text-white/90">{study.genre} • {study.budget}</p>
        </div>

        {/* Summary */}
        <Card className="glow-card p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-semibold text-gray-900 mb-1">Goal</p>
              <p className="text-gray-700">{study.goal}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900 mb-1">Starting Point</p>
              <p className="text-gray-700">{study.startingPoint}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900 mb-1">Outcome</p>
              <p className="text-gray-700">{study.outcome}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900 mb-1">Timeframe</p>
              <p className="text-gray-700">{study.timeframe}</p>
            </div>
          </div>
        </Card>

        {/* Metrics */}
        <Card className="glow-card p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Before/After Metrics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(study.metrics as CaseStudyMetrics).map(([key, value]) => (
              <div key={key} className="text-center">
                <p className="text-3xl font-bold text-indigo-600 mb-1">{renderMetricValue(value)}</p>
                <p className="text-sm text-gray-600">{key}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* What We Did */}
        <Card className="glow-card p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">What We Did</h2>
          <ul className="space-y-3">
            {study.whatWeDid.map((item: string, i: number) => (
              <li key={i} className="flex items-start text-gray-700">
                <span className="bg-indigo-100 text-indigo-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5 flex-shrink-0">
                  {i + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Screenshots */}
        <Card className="glow-card p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Screenshots</h2>
          <div className="space-y-4">
            {study.screenshots.map((url: string, i: number) => (
              <div key={i} className="relative w-full h-64 md:h-96 bg-gray-200 rounded overflow-hidden">
                <Image
                  src={url}
                  alt={`Screenshot ${i + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </Card>

        {/* Disclaimer */}
        <Card className="glow-card p-6">
          <p className="text-sm text-gray-600 italic">
            <strong className="text-gray-900">Disclaimer:</strong> Outcomes vary based on music quality, budget, goals, and market conditions. This case study represents actual client outcomes, but your results may differ. We provide transparent reporting so you can see exactly what's happening with your campaigns.
          </p>
        </Card>
      </div>
    </div>
  )
}

