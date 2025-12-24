"use client"

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { ArrowRight, Shield, Eye, BarChart3 } from 'lucide-react'

export function Hero() {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white text-shadow-lg mb-6">
            Spotify Growth Campaigns
            <br />
            <span className="text-indigo-100">for Independent Artists</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 text-shadow mb-8 max-w-2xl mx-auto">
            We run targeted Spotify ads to real listeners, optimize for algorithmic discovery, and deliver transparent reporting. No bots. No fake streams. No vague promises.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button asChild size="lg" className="text-lg px-8">
              <Link href="/free-plan">
                Get Your Free Custom Plan
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg px-8 bg-white/10 border-white/30 text-white hover:bg-white/20">
              <Link href="/results">View Results</Link>
            </Button>
          </div>

          {/* Trust Bullets */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glow-card p-4"
            >
              <Shield className="h-8 w-8 text-indigo-600 mx-auto mb-2" />
              <p className="text-sm font-semibold text-gray-900">No Bots</p>
              <p className="text-xs text-gray-600">100% real listeners only</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glow-card p-4"
            >
              <Eye className="h-8 w-8 text-indigo-600 mx-auto mb-2" />
              <p className="text-sm font-semibold text-gray-900">Transparent Process</p>
              <p className="text-xs text-gray-600">See exactly what we do</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glow-card p-4"
            >
              <BarChart3 className="h-8 w-8 text-indigo-600 mx-auto mb-2" />
              <p className="text-sm font-semibold text-gray-900">Real Reporting</p>
              <p className="text-xs text-gray-600">Actual metrics, not vanity</p>
            </motion.div>
          </div>

          {/* As Seen In Placeholder */}
          <div className="mb-8">
            <p className="text-sm text-white/70 mb-4">As seen in</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-8 w-24 bg-white/20 rounded flex items-center justify-center">
                  <span className="text-xs text-white/50">Logo {i}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Expectation Setting */}
          <div className="glow-card p-4 max-w-2xl mx-auto">
            <p className="text-sm text-gray-700 italic">
              <strong className="text-gray-900">Expectation setting:</strong> We don't promise viral. We build repeatable discovery systems that help your music reach real listeners who might become fans.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

