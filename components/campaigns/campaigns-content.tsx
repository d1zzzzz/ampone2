"use client"

import Link from 'next/link'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PRICING, ADDONS } from '@/lib/constants'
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
      'Email support for 30 days',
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
      'Email support',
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
      'Dedicated account manager',
    ],
  },
]

export function CampaignsContent() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white text-shadow-lg mb-4">
          Campaign Packages
        </h1>
        <p className="text-xl text-white/90 max-w-3xl mx-auto">
          Choose the package that fits your current stage. All packages include transparent reporting and no long-term contracts.
        </p>
      </div>

      {/* Comparison Table */}
      <div className="mb-16">
        <Card className="glow-card p-6 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-4 px-4 font-semibold text-gray-900">Feature</th>
                <th className="text-center py-4 px-4 font-semibold text-gray-900">Starter</th>
                <th className="text-center py-4 px-4 font-semibold text-gray-900">Discovery</th>
                <th className="text-center py-4 px-4 font-semibold text-gray-900">Full Scale</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="py-4 px-4 text-gray-700">Playlist targeting research</td>
                <td className="py-4 px-4 text-center">
                  <Check className="h-5 w-5 text-green-600 mx-auto" />
                </td>
                <td className="py-4 px-4 text-center">
                  <Check className="h-5 w-5 text-green-600 mx-auto" />
                </td>
                <td className="py-4 px-4 text-center">
                  <Check className="h-5 w-5 text-green-600 mx-auto" />
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-4 px-4 text-gray-700">We run & optimize ads</td>
                <td className="py-4 px-4 text-center text-gray-400">—</td>
                <td className="py-4 px-4 text-center">
                  <Check className="h-5 w-5 text-green-600 mx-auto" />
                </td>
                <td className="py-4 px-4 text-center">
                  <Check className="h-5 w-5 text-green-600 mx-auto" />
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-4 px-4 text-gray-700">Weekly reports</td>
                <td className="py-4 px-4 text-center text-gray-400">—</td>
                <td className="py-4 px-4 text-center">
                  <Check className="h-5 w-5 text-green-600 mx-auto" />
                </td>
                <td className="py-4 px-4 text-center">
                  <Check className="h-5 w-5 text-green-600 mx-auto" />
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-4 px-4 text-gray-700">Multi-song management</td>
                <td className="py-4 px-4 text-center text-gray-400">—</td>
                <td className="py-4 px-4 text-center text-gray-400">—</td>
                <td className="py-4 px-4 text-center">
                  <Check className="h-5 w-5 text-green-600 mx-auto" />
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-4 px-4 text-gray-700">Priority support</td>
                <td className="py-4 px-4 text-center text-gray-400">—</td>
                <td className="py-4 px-4 text-center text-gray-400">—</td>
                <td className="py-4 px-4 text-center">
                  <Check className="h-5 w-5 text-green-600 mx-auto" />
                </td>
              </tr>
              <tr>
                <td className="py-4 px-4 text-gray-700 font-semibold">Price</td>
                <td className="py-4 px-4 text-center font-semibold text-gray-900">${PRICING.STARTER.price}</td>
                <td className="py-4 px-4 text-center font-semibold text-gray-900">
                  ${PRICING.DISCOVERY.price}/mo<br />
                  <span className="text-sm text-gray-500">then ${PRICING.DISCOVERY.monthly}/mo</span>
                </td>
                <td className="py-4 px-4 text-center font-semibold text-gray-900">${PRICING.FULLSCALE.price}/mo</td>
              </tr>
            </tbody>
          </table>
        </Card>
      </div>

      {/* Detailed Packages */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {packages.map((pkg) => (
          <Card key={pkg.name} className="glow-card-hover h-full flex flex-col">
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
                <p className="text-sm font-semibold text-gray-900 mb-1">Ideal for:</p>
                <p className="text-sm text-gray-600">{pkg.bestFor}</p>
              </div>
              <div className="mb-4">
                <p className="text-sm font-semibold text-gray-900 mb-1">Not for:</p>
                <p className="text-sm text-gray-600">{pkg.notFor}</p>
              </div>
              <div className="mb-4">
                <p className="text-sm font-semibold text-gray-900 mb-2">What's included:</p>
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
        ))}
      </div>

      {/* Add-ons */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-white text-shadow-lg mb-8 text-center">Add-ons</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.values(ADDONS).map((addon) => (
            <Card key={addon.name} className="glow-card-hover">
              <CardHeader>
                <CardTitle className="text-xl">{addon.name}</CardTitle>
                <CardDescription>{addon.description}</CardDescription>
                <div className="mt-2">
                  <span className="text-2xl font-bold text-gray-900">${addon.price}</span>
                </div>
              </CardHeader>
              <CardFooter>
                <Button asChild variant="outline" className="w-full">
                  <Link href={`/checkout?addon=${addon.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    Add to Cart
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {/* Not Sure Section */}
      <div className="text-center">
        <Card className="glow-card p-8 max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Not sure which package is right?</h3>
          <p className="text-gray-700 mb-6">
            Get a free custom plan tailored to your music, goals, and budget. No obligation, no credit card required.
          </p>
          <Button asChild size="lg">
            <Link href="/free-plan">
              Get Your Free Custom Plan
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </Card>
      </div>
    </div>
  )
}

