"use client"

import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Upload, Target, Rocket, FileText, Check } from 'lucide-react'

const steps = [
  {
    icon: Upload,
    number: '1',
    title: 'Submit Song + Goals',
    description: 'Share your track, Spotify links, and what you want to achieve (listeners, saves, algorithmic discovery, release launch).',
    details: [
      'Spotify artist profile link',
      'Track link(s) you want to promote',
      'Your goals (listeners, saves, algorithmic discovery, etc.)',
      'Budget range',
      'Optional: Upload MP3 for creative direction',
    ],
  },
  {
    icon: Target,
    number: '2',
    title: 'We Build Targeting + Creative',
    description: 'We research playlist targeting, configure audience segments, and create ad creative direction. You approve before launch.',
    details: [
      'Research 50+ relevant playlists in your genre',
      'Configure audience targeting based on similar artists',
      'Create ad creative direction and messaging',
      'Set up campaign structure and budget allocation',
      'Share plan for your approval',
    ],
  },
  {
    icon: Rocket,
    number: '3',
    title: 'Launch + Optimize',
    description: 'We launch your campaign and continuously optimize based on performance data. We test different audiences and creative angles.',
    details: [
      'Launch campaign on Spotify Ad Studio',
      'Monitor performance daily',
      'Test different audience segments',
      'A/B test creative variations',
      'Optimize for best-performing angles',
      'Adjust targeting based on data',
    ],
  },
  {
    icon: FileText,
    number: '4',
    title: 'Report + Next Actions',
    description: 'You get transparent reports showing real metrics. We recommend next steps based on what\'s working.',
    details: [
      'Weekly performance reports (for ongoing campaigns)',
      'Real metrics: listeners, streams, saves, return rate',
      'Screenshots from Spotify for Artists',
      'Analysis of what\'s working and what\'s not',
      'Recommendations for next steps',
      'Strategy adjustments if needed',
    ],
  },
]

const weeklyReporting = [
  'New monthly listeners',
  'Streams from Radio/Mixes',
  'Save rate',
  'Return listener rate',
  'Cost per listener',
  'Top-performing audiences',
  'Creative performance',
  'Screenshots from Spotify for Artists',
]

const whatYouNeed = [
  'Spotify artist profile (must be verified)',
  'Track(s) available on Spotify',
  'Clear goals (listeners, saves, algorithmic discovery, etc.)',
  'Budget for ads (we handle the ad spend)',
  'Approval on targeting and creative direction',
  'Feedback on performance (optional but helpful)',
]

export function HowItWorksContent() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white text-shadow-lg mb-4">
          How It Works
        </h1>
        <p className="text-xl text-white/90 max-w-3xl mx-auto">
          A transparent, step-by-step process designed to build real, sustainable growth for your music on Spotify.
        </p>
      </div>

      {/* Steps */}
      <div className="space-y-12 mb-16">
        {steps.map((step) => {
          const Icon = step.icon
          return (
            <Card key={step.number} className="glow-card p-8">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="relative">
                    <Icon className="h-12 w-12 text-indigo-600" />
                    <span className="absolute -top-2 -right-2 bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                      {step.number}
                    </span>
                  </div>
                </div>
                <div className="flex-grow">
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h2>
                  <p className="text-lg text-gray-700 mb-4">{step.description}</p>
                  <ul className="space-y-2">
                    {step.details.map((detail, i) => (
                      <li key={i} className="flex items-start text-gray-700">
                        <Check className="h-5 w-5 text-indigo-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* What You Get Every Week/Month */}
      <Card className="glow-card p-8 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">What You Get Every Week/Month</h2>
        <p className="text-gray-700 mb-4">
          For ongoing campaigns (Discovery and Full Scale), you receive weekly reports with:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {weeklyReporting.map((item, i) => (
            <div key={i} className="flex items-start">
              <Check className="h-5 w-5 text-indigo-600 mr-2 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">{item}</span>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-600 mt-4 italic">
          Note: Starter packages receive a one-time setup report. Ongoing campaigns receive weekly reports.
        </p>
      </Card>

      {/* What We Need From You */}
      <Card className="glow-card p-8 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">What We Need From You</h2>
        <ul className="space-y-3">
          {whatYouNeed.map((item, i) => (
            <li key={i} className="flex items-start text-gray-700">
              <Check className="h-5 w-5 text-indigo-600 mr-2 mt-0.5 flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* CTA */}
      <div className="text-center">
        <Card className="glow-card p-8 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Get Started?</h2>
          <p className="text-gray-700 mb-6">
            Get your free custom plan tailored to your music, goals, and budget.
          </p>
          <Button asChild size="lg">
            <Link href="/free-plan">Get Your Free Custom Plan</Link>
          </Button>
        </Card>
      </div>
    </div>
  )
}

