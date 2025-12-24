"use client"

import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Shield, Check, X, Mail } from 'lucide-react'

const whatWeDo = [
  'Run Spotify ads to real listeners through Spotify Ad Studio',
  'Target based on playlist and audience data',
  'Test and optimize creative direction',
  'Provide transparent reporting with real metrics',
  'Optimize for algorithmic discovery (Radio, Mixes)',
  'Follow Spotify Terms of Service strictly',
  'Use only official Spotify advertising platforms',
]

const whatWeDontDo = [
  'Use bots or fake streams',
  'Use click farms or incentivized plays',
  'Guarantee editorial playlisting',
  'Promise specific Discover Weekly placement',
  'Use any TOS-violating tactics',
  'Hide our methods or results',
  'Make unrealistic promises',
]

const riskHandling = [
  {
    title: 'If we can\'t run your campaign',
    description: 'If your song isn\'t eligible for ads or we can\'t confidently help, we\'ll tell you upfront and refund you immediately.',
  },
  {
    title: 'If we miss a deadline',
    description: 'If we don\'t deliver within the promised timeframe (e.g., 48 hours for Starter), we\'ll refund that portion of your payment.',
  },
  {
    title: 'If you\'re not satisfied',
    description: 'We offer a refund policy for eligible cases. See our Refund Policy page for full details.',
  },
]

export function TrustSafetyContent() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-12">
        <Shield className="h-16 w-16 text-indigo-600 mx-auto mb-4" />
        <h1 className="text-4xl md:text-5xl font-bold text-white text-shadow-lg mb-4">
          Trust & Safety
        </h1>
        <p className="text-xl text-white/90 max-w-3xl mx-auto">
          Our commitment to safe, transparent Spotify growth. No bots. No fake streams. Real results only.
        </p>
      </div>

      {/* Main Promise */}
      <Card className="glow-card p-8 md:p-12 mb-12">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
          Safe Growth, Not Fake Numbers
        </h2>
        <p className="text-2xl font-semibold text-center text-indigo-600 mb-12">
          No bots. No fake streams.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Check className="h-5 w-5 text-green-600 mr-2" />
              What We Do
            </h3>
            <ul className="space-y-2">
              {whatWeDo.map((item, i) => (
                <li key={i} className="flex items-start text-sm text-gray-700">
                  <Check className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <X className="h-5 w-5 text-red-600 mr-2" />
              What We Never Do
            </h3>
            <ul className="space-y-2">
              {whatWeDontDo.map((item, i) => (
                <li key={i} className="flex items-start text-sm text-gray-700">
                  <X className="h-4 w-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      {/* Anti-Bot Promise */}
      <Card className="glow-card p-8 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Anti-Bot Promise</h2>
        <p className="text-gray-700 mb-4">
          We use <strong>only</strong> Spotify's official advertising platform (Spotify Ad Studio) to run ads to real Spotify users. Every stream, listener, and save comes from genuine user engagement. We never use:
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
          <li>Bots or automated streaming services</li>
          <li>Click farms or paid play services</li>
          <li>Incentivized streams (paying people to listen)</li>
          <li>Any method that violates Spotify's Terms of Service</li>
        </ul>
        <p className="text-gray-700">
          We are completely transparent about our methods. If you have questions about how we run campaigns, we're happy to explain.
        </p>
      </Card>

      {/* Compliance */}
      <Card className="glow-card p-8 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Compliance & Transparency</h2>
        <p className="text-gray-700 mb-4">
          All our methods comply with Spotify's Terms of Service. We:
        </p>
        <ul className="space-y-2 mb-4">
          {[
            'Use only official Spotify advertising platforms',
            'Target real listeners based on their listening behavior',
            'Provide transparent reporting with actual metrics',
            'Never guarantee editorial playlisting (we can\'t control that)',
            'Set realistic expectations about results',
          ].map((item, i) => (
            <li key={i} className="flex items-start text-gray-700">
              <Check className="h-5 w-5 text-indigo-600 mr-2 mt-0.5 flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Risk Handling */}
      <Card className="glow-card p-8 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">How We Handle Risk</h2>
        <div className="space-y-6">
          {riskHandling.map((item, i) => (
            <div key={i}>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-700">{item.description}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Refund Policy */}
      <Card className="glow-card p-8 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Refund & Eligibility Policy</h2>
        <p className="text-gray-700 mb-4">
          We want you to feel safe working with us. Our refund policy is straightforward:
        </p>
        <ul className="space-y-2 mb-4">
          <li className="flex items-start text-gray-700">
            <Check className="h-5 w-5 text-indigo-600 mr-2 mt-0.5 flex-shrink-0" />
            <span><strong>If we can't run your campaign:</strong> Full refund, no questions asked.</span>
          </li>
          <li className="flex items-start text-gray-700">
            <Check className="h-5 w-5 text-indigo-600 mr-2 mt-0.5 flex-shrink-0" />
            <span><strong>If we miss a deadline:</strong> Refund for that portion of service.</span>
          </li>
          <li className="flex items-start text-gray-700">
            <Check className="h-5 w-5 text-indigo-600 mr-2 mt-0.5 flex-shrink-0" />
            <span><strong>No long-term contracts:</strong> Cancel monthly subscriptions anytime.</span>
          </li>
        </ul>
        <p className="text-sm text-gray-600">
          See our <Link href="/refund-policy" className="text-indigo-600 hover:underline">Refund Policy</Link> page for full details.
        </p>
      </Card>

      {/* Expectations */}
      <Card className="glow-card p-8 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Realistic Expectations</h2>
        <p className="text-gray-700 mb-4">
          We set realistic expectations because we care about your success:
        </p>
        <ul className="space-y-2 mb-4">
          <li className="flex items-start text-gray-700">
            <Check className="h-5 w-5 text-indigo-600 mr-2 mt-0.5 flex-shrink-0" />
            <span>We <strong>don't</strong> promise viral growth or guaranteed Discover Weekly placement</span>
          </li>
          <li className="flex items-start text-gray-700">
            <Check className="h-5 w-5 text-indigo-600 mr-2 mt-0.5 flex-shrink-0" />
            <span>We <strong>do</strong> build repeatable discovery systems that help your music reach real listeners</span>
          </li>
          <li className="flex items-start text-gray-700">
            <Check className="h-5 w-5 text-indigo-600 mr-2 mt-0.5 flex-shrink-0" />
            <span>Results vary based on music quality, budget, goals, and market conditions</span>
          </li>
          <li className="flex items-start text-gray-700">
            <Check className="h-5 w-5 text-indigo-600 mr-2 mt-0.5 flex-shrink-0" />
            <span>We provide transparent reporting so you can see exactly what's happening</span>
          </li>
        </ul>
      </Card>

      {/* Contact CTA */}
      <Card className="glow-card p-8 text-center">
        <Mail className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Have Concerns or Questions?</h2>
        <p className="text-gray-700 mb-6">
          We're here to help. If you have any concerns about our methods, policies, or want to learn more, please reach out.
        </p>
        <Button asChild size="lg">
          <a href="mailto:hello@ampone.com">Email Us</a>
        </Button>
      </Card>
    </div>
  )
}

