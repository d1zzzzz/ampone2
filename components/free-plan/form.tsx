"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/use-toast'
import { Loader2 } from 'lucide-react'

const budgetRanges = [
  'Under $100',
  '$100 - $300',
  '$300 - $500',
  '$500 - $1,000',
  '$1,000 - $2,000',
  '$2,000+',
]

const goals = [
  'Increase monthly listeners',
  'Improve save rate',
  'Algorithmic discovery (Radio/Mixes)',
  'Release launch campaign',
  'Multi-song campaign',
  'Other',
]

export function FreePlanForm() {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    artistName: '',
    spotifyArtistLink: '',
    trackLink: '',
    budgetRange: '',
    goal: '',
    consent: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/submit-plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Submission failed')
      }

      toast({
        title: 'Success!',
        description: 'Your free custom plan request has been submitted. We\'ll get back to you within 48 hours.',
      })

      // Redirect to confirmation page
      router.push('/free-plan/confirmation')
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-shadow-lg mb-4">
            Get Your Free Custom Plan
          </h1>
          <p className="text-xl text-white/90">
            Tell us about your music and goals. We'll create a custom campaign plan tailored to your situation.
          </p>
        </div>

        <Card className="glow-card p-6 md:p-8">
          <CardHeader>
            <CardTitle>Free Custom Plan Request</CardTitle>
            <CardDescription>
              No obligation, no credit card required. We'll get back to you within 48 hours.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="artistName" className="block text-sm font-medium text-gray-900 mb-2">
                  Artist/Project Name *
                </label>
                <input
                  type="text"
                  id="artistName"
                  required
                  value={formData.artistName}
                  onChange={(e) => setFormData({ ...formData, artistName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
                  placeholder="Your Artist Name"
                />
              </div>

              <div>
                <label htmlFor="spotifyArtistLink" className="block text-sm font-medium text-gray-900 mb-2">
                  Spotify Artist Link *
                </label>
                <input
                  type="url"
                  id="spotifyArtistLink"
                  required
                  value={formData.spotifyArtistLink}
                  onChange={(e) => setFormData({ ...formData, spotifyArtistLink: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
                  placeholder="https://open.spotify.com/artist/..."
                />
              </div>

              <div>
                <label htmlFor="trackLink" className="block text-sm font-medium text-gray-900 mb-2">
                  Track Link *
                </label>
                <input
                  type="url"
                  id="trackLink"
                  required
                  value={formData.trackLink}
                  onChange={(e) => setFormData({ ...formData, trackLink: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
                  placeholder="https://open.spotify.com/track/..."
                />
              </div>

              <div>
                <label htmlFor="budgetRange" className="block text-sm font-medium text-gray-900 mb-2">
                  Budget Range *
                </label>
                <select
                  id="budgetRange"
                  required
                  value={formData.budgetRange}
                  onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
                >
                  <option value="">Select budget range</option>
                  {budgetRanges.map((range) => (
                    <option key={range} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="goal" className="block text-sm font-medium text-gray-900 mb-2">
                  Primary Goal *
                </label>
                <select
                  id="goal"
                  required
                  value={formData.goal}
                  onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
                >
                  <option value="">Select goal</option>
                  {goals.map((goal) => (
                    <option key={goal} value={goal}>
                      {goal}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="mp3" className="block text-sm font-medium text-gray-900 mb-2">
                  Upload MP3 (Optional)
                </label>
                <input
                  type="file"
                  id="mp3"
                  accept="audio/mpeg,audio/mp3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Help us understand your sound for better creative direction
                </p>
              </div>

              <div className="flex items-start">
                <input
                  type="checkbox"
                  id="consent"
                  required
                  checked={formData.consent}
                  onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                  className="mt-1 mr-2"
                />
                <label htmlFor="consent" className="text-sm text-gray-700">
                  I consent to being contacted about my free custom plan and understand that this is not a purchase. *
                </label>
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Submit Request'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

