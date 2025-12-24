"use client"

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check, X } from 'lucide-react'

const whatWeDo = [
  'Run Spotify ads to real listeners',
  'Target based on playlist and audience data',
  'Test and optimize creative direction',
  'Provide transparent reporting',
  'Optimize for algorithmic discovery (Radio, Mixes)',
  'Follow Spotify Terms of Service',
]

const whatWeDontDo = [
  'Use bots or fake streams',
  'Use click farms or incentivized plays',
  'Guarantee editorial playlisting',
  'Promise specific Discover Weekly placement',
  'Use any TOS-violating tactics',
  'Hide our methods or results',
]

export function TrustSection() {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <Card className="glow-card p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-8">
            Safe Growth, Not Fake Numbers
          </h2>
          <p className="text-xl font-semibold text-center text-indigo-600 mb-12">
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

          <div className="text-center">
            <Button asChild variant="outline">
              <Link href="/trust-safety">Learn More About Trust & Safety</Link>
            </Button>
          </div>
        </Card>
      </motion.div>
    </section>
  )
}

