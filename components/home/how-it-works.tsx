"use client"

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Upload, Target, Rocket, FileText } from 'lucide-react'

const steps = [
  {
    icon: Upload,
    number: '1',
    title: 'Submit Song + Goals',
    description: 'Share your track, Spotify links, and what you want to achieve (listeners, saves, algorithmic discovery, release launch).',
  },
  {
    icon: Target,
    number: '2',
    title: 'We Build Targeting + Creative',
    description: 'We research playlist targeting, configure audience segments, and create ad creative direction. You approve before launch.',
  },
  {
    icon: Rocket,
    number: '3',
    title: 'Launch + Optimize',
    description: 'We launch your campaign and continuously optimize based on performance data. We test different audiences and creative angles.',
  },
  {
    icon: FileText,
    number: '4',
    title: 'Report + Next Actions',
    description: 'You get transparent reports showing real metrics. We recommend next steps based on what\'s working.',
  },
]

export function HowItWorks() {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-shadow-lg mb-4">
          How It Works
        </h2>
        <p className="text-lg text-white/90 max-w-2xl mx-auto">
          A transparent, step-by-step process designed to build real, sustainable growth.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, index) => {
          const Icon = step.icon
          return (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glow-card-hover text-center h-full">
                <div className="flex items-center justify-center mb-4">
                  <div className="relative">
                    <Icon className="h-12 w-12 text-indigo-600" />
                    <span className="absolute -top-2 -right-2 bg-indigo-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                      {step.number}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.description}</p>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

