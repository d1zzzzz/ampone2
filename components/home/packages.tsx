"use client"

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PRICING } from '@/lib/constants'
import { Check, ArrowRight } from 'lucide-react'
import type { CampaignPackage } from '@/lib/types'

type PackageWithExtras = CampaignPackage & {
  bestFor: string
  notFor: string
  timeline: string
  features: string[]
}

const packages: PackageWithExtras[] = [
  {
    ...PRICING.STARTER,
    bestFor: 'New releases, testing songs, small budgets',
    notFor: 'Established artists with large catalogs',
    timeline: '48-hour delivery',
    features: [
      'Playlist targeting research & setup',
      'Audience targeting configuration',
      'Campaign structure recommendations',
      'One-time setup (you run ads)',
    ],
  },
  {
    ...PRICING.DISCOVERY,
    bestFor: 'Growing artists, consistent releases',
    notFor: 'Artists without monthly budget',
    timeline: 'Ongoing monthly',
    features: [
      'Everything in Starter',
      'We run & optimize ads monthly',
      'Weekly performance reports',
      'Creative testing & iteration',
      'Algorithmic optimization',
    ],
  },
  {
    ...PRICING.FULLSCALE,
    bestFor: 'Serious artists, multiple songs, scaling',
    notFor: 'Artists just starting out',
    timeline: 'Ongoing monthly',
    features: [
      'Everything in Discovery',
      'Multi-song campaign management',
      'Advanced targeting strategies',
      'Priority support & strategy calls',
      'Custom reporting dashboard',
    ],
  },
]

export function Packages() {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-shadow-lg mb-4">
          Pick Your Starting Point
        </h2>
        <p className="text-lg text-white/90 max-w-2xl mx-auto">
          Choose the package that fits your current stage. All packages include transparent reporting and no long-term contracts.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        {packages.map((pkg, index) => (
          <motion.div
            key={pkg.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="glow-card-hover h-full flex flex-col">
              <CardHeader>
                <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                <CardDescription>{pkg.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-gray-900">${pkg.price}</span>
                  {pkg.type === 'monthly' ? (
                    <span className="text-gray-600 ml-2">
                      /mo first month, then ${pkg.monthly}/mo
                    </span>
                  ) : (
                    <span className="text-gray-600 ml-2">one-time</span>
                  )}
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-900 mb-1">Best for:</p>
                  <p className="text-sm text-gray-600">{pkg.bestFor}</p>
                </div>
                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-900 mb-1">Not for:</p>
                  <p className="text-sm text-gray-600">{pkg.notFor}</p>
                </div>
                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-900 mb-2">What you get:</p>
                  <ul className="space-y-2">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start text-sm text-gray-700">
                        <Check className="h-4 w-4 text-indigo-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-500">
                    <strong>Timeline:</strong> {pkg.timeline}
                  </p>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href={`/checkout?package=${pkg.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="text-center">
        <p className="text-white/90 mb-4">Not sure which package is right for you?</p>
        <Button asChild variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
          <Link href="/free-plan">
            Get a Free Custom Plan
          </Link>
        </Button>
      </div>
    </section>
  )
}

