"use client"

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { TrendingUp, Users, Radio, Repeat } from 'lucide-react'

const stats = [
  {
    icon: Users,
    value: '+2,400',
    label: 'New Listeners',
    note: 'Source: Spotify for Artists screenshot',
  },
  {
    icon: Radio,
    value: '+18,500',
    label: 'Streams from Radio/Mixes',
    note: 'Source: Spotify for Artists screenshot',
  },
  {
    icon: TrendingUp,
    value: '$0.08-$0.15',
    label: 'Avg CPC Range',
    note: 'Source: Campaign data',
  },
  {
    icon: Repeat,
    value: '+34%',
    label: 'Return Listeners Lift',
    note: 'Source: Spotify for Artists screenshot',
  },
]

export function ProofStrip() {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glow-card-hover text-center">
                <Icon className="h-8 w-8 text-indigo-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm font-medium text-gray-700 mb-2">{stat.label}</div>
                <div className="text-xs text-gray-500 italic">{stat.note}</div>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

