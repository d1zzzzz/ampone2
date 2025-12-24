"use client"

import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

const caseStudies = [
  {
    slug: 'indie-pop-artist',
    artist: 'Indie Pop Artist',
    genre: 'Indie Pop',
    budget: '$399/month',
    goal: 'Increase monthly listeners',
    startingPoint: '500 monthly listeners',
    outcome: '+2,400 new listeners in 3 months',
    timeframe: '3 months',
    image: 'https://via.placeholder.com/600x400?text=Case+Study+1',
  },
  {
    slug: 'electronic-producer',
    artist: 'Electronic Producer',
    genre: 'Electronic',
    budget: '$1,500/month',
    goal: 'Algorithmic discovery',
    startingPoint: '1,200 monthly listeners',
    outcome: '+8,500 streams from Radio/Mixes',
    timeframe: '2 months',
    image: 'https://via.placeholder.com/600x400?text=Case+Study+2',
  },
  {
    slug: 'hip-hop-artist',
    artist: 'Hip-Hop Artist',
    genre: 'Hip-Hop',
    budget: '$149 one-time',
    goal: 'Release launch',
    startingPoint: '800 monthly listeners',
    outcome: '+45% return listener rate',
    timeframe: '1 month',
    image: 'https://via.placeholder.com/600x400?text=Case+Study+3',
  },
  {
    slug: 'folk-singer',
    artist: 'Folk Singer',
    genre: 'Folk',
    budget: '$950/month',
    goal: 'Save rate improvement',
    startingPoint: '300 monthly listeners',
    outcome: '+12% save rate, +1,800 listeners',
    timeframe: '4 months',
    image: 'https://via.placeholder.com/600x400?text=Case+Study+4',
  },
  {
    slug: 'rock-band',
    artist: 'Rock Band',
    genre: 'Rock',
    budget: '$1,500/month',
    goal: 'Multi-song campaign',
    startingPoint: '2,000 monthly listeners',
    outcome: '+15,000 streams across 3 songs',
    timeframe: '3 months',
    image: 'https://via.placeholder.com/600x400?text=Case+Study+5',
  },
  {
    slug: 'r-b-artist',
    artist: 'R&B Artist',
    genre: 'R&B',
    budget: '$399/month',
    goal: 'Listener growth',
    startingPoint: '600 monthly listeners',
    outcome: '+3,200 new listeners',
    timeframe: '5 months',
    image: 'https://via.placeholder.com/600x400?text=Case+Study+6',
  },
]

export function ResultsContent() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white text-shadow-lg mb-4">
          Real Results
        </h1>
        <p className="text-xl text-white/90 max-w-3xl mx-auto">
          See how independent artists are growing their Spotify presence with transparent, safe campaigns.
        </p>
      </div>

      {/* Filters Placeholder */}
      <div className="mb-8 flex flex-wrap gap-4 justify-center">
        <Button variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
          All Genres
        </Button>
        <Button variant="ghost" className="text-white/70 hover:text-white">
          Indie Pop
        </Button>
        <Button variant="ghost" className="text-white/70 hover:text-white">
          Electronic
        </Button>
        <Button variant="ghost" className="text-white/70 hover:text-white">
          Hip-Hop
        </Button>
        <Button variant="ghost" className="text-white/70 hover:text-white">
          Rock
        </Button>
      </div>

      {/* Case Studies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {caseStudies.map((study) => (
          <Card key={study.slug} className="glow-card-hover overflow-hidden h-full flex flex-col">
            <div className="relative h-48 bg-gray-200">
              <Image
                src={study.image}
                alt={`${study.artist} case study`}
                fill
                className="object-cover"
              />
            </div>
            <CardHeader>
              <CardTitle>{study.artist}</CardTitle>
              <CardDescription>{study.genre} • {study.budget}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="space-y-2 text-sm">
                <p>
                  <strong className="text-gray-900">Goal:</strong>{' '}
                  <span className="text-gray-600">{study.goal}</span>
                </p>
                <p>
                  <strong className="text-gray-900">Starting:</strong>{' '}
                  <span className="text-gray-600">{study.startingPoint}</span>
                </p>
                <p>
                  <strong className="text-gray-900">Outcome:</strong>{' '}
                  <span className="text-gray-600">{study.outcome}</span>
                </p>
                <p>
                  <strong className="text-gray-900">Timeframe:</strong>{' '}
                  <span className="text-gray-600">{study.timeframe}</span>
                </p>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild variant="outline" className="w-full">
                <Link href={`/results/${study.slug}`}>
                  View Full Case Study
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="mt-12 text-center">
        <Card className="glow-card p-6 max-w-3xl mx-auto">
          <p className="text-sm text-gray-600 italic">
            <strong className="text-gray-900">Disclaimer:</strong> Results vary based on music quality, budget, goals, and market conditions. These case studies represent actual client outcomes, but your results may differ. We provide transparent reporting so you can see exactly what's happening with your campaigns.
          </p>
        </Card>
      </div>
    </div>
  )
}

