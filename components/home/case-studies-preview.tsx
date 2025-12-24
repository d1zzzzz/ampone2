"use client"

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

const caseStudies = [
  {
    slug: 'indie-pop-artist',
    artist: 'Indie Pop Artist',
    genre: 'Indie Pop',
    startingPoint: '500 monthly listeners',
    outcome: '+2,400 new listeners in 3 months',
    image: 'https://via.placeholder.com/400x300?text=Case+Study+1',
  },
  {
    slug: 'electronic-producer',
    artist: 'Electronic Producer',
    genre: 'Electronic',
    startingPoint: '1,200 monthly listeners',
    outcome: '+8,500 streams from Radio/Mixes',
    image: 'https://via.placeholder.com/400x300?text=Case+Study+2',
  },
  {
    slug: 'hip-hop-artist',
    artist: 'Hip-Hop Artist',
    genre: 'Hip-Hop',
    startingPoint: '800 monthly listeners',
    outcome: '+45% return listener rate',
    image: 'https://via.placeholder.com/400x300?text=Case+Study+3',
  },
]

export function CaseStudiesPreview() {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-shadow-lg mb-4">
          Real Results from Real Artists
        </h2>
        <p className="text-lg text-white/90 max-w-2xl mx-auto">
          See how independent artists are growing their Spotify presence with transparent, safe campaigns.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        {caseStudies.map((study, index) => (
          <motion.div
            key={study.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="glow-card-hover overflow-hidden h-full flex flex-col">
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
                <CardDescription>{study.genre}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="space-y-2 text-sm">
                  <p>
                    <strong className="text-gray-900">Starting point:</strong>{' '}
                    <span className="text-gray-600">{study.startingPoint}</span>
                  </p>
                  <p>
                    <strong className="text-gray-900">Outcome:</strong>{' '}
                    <span className="text-gray-600">{study.outcome}</span>
                  </p>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild variant="outline" className="w-full">
                  <Link href={`/results/${study.slug}`}>
                    View Case Study
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="text-center">
        <Button asChild size="lg">
          <Link href="/results">
            View All Results
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </section>
  )
}

