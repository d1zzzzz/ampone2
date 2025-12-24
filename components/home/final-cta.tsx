"use client"

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Shield, Clock, Mail } from 'lucide-react'

export function FinalCTA() {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto"
      >
        <Card className="glow-card p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Get Your Free Custom Plan in 48 Hours
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Tell us about your music and goals. We'll create a custom campaign plan tailored to your situation—no obligation, no credit card required.
          </p>

          <Button asChild size="lg" className="mb-8">
            <Link href="/free-plan">
              Get Your Free Custom Plan
            </Link>
          </Button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 pt-8 border-t border-gray-200">
            <div className="flex flex-col items-center">
              <Shield className="h-6 w-6 text-indigo-600 mb-2" />
              <p className="text-sm font-semibold text-gray-900">Secure</p>
              <p className="text-xs text-gray-600">Your data is protected</p>
            </div>
            <div className="flex flex-col items-center">
              <Mail className="h-6 w-6 text-indigo-600 mb-2" />
              <p className="text-sm font-semibold text-gray-900">No Spam</p>
              <p className="text-xs text-gray-600">We reply within 24 hours</p>
            </div>
            <div className="flex flex-col items-center">
              <Clock className="h-6 w-6 text-indigo-600 mb-2" />
              <p className="text-sm font-semibold text-gray-900">Fast Response</p>
              <p className="text-xs text-gray-600">48-hour delivery guarantee</p>
            </div>
          </div>
        </Card>
      </motion.div>
    </section>
  )
}

