"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/use-toast'
import { Loader2 } from 'lucide-react'
import type { FreePlanSubmission } from '@/lib/types'

type Lead = FreePlanSubmission

export function LeadsAdmin() {
  const router = useRouter()
  const { toast } = useToast()
  const [password, setPassword] = useState('')
  const [authenticated, setAuthenticated] = useState(false)
  const [loading, setLoading] = useState(false)
  const [leads, setLeads] = useState<Lead[]>([])

  useEffect(() => {
    // Check if already authenticated
    const auth = sessionStorage.getItem('admin_authenticated')
    if (auth === 'true') {
      setAuthenticated(true)
      fetchLeads()
    }
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password }),
      })

      if (response.ok) {
        sessionStorage.setItem('admin_authenticated', 'true')
        setAuthenticated(true)
        fetchLeads()
      } else {
        toast({
          title: 'Error',
          description: 'Invalid password',
          variant: 'destructive',
        })
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to authenticate',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  const fetchLeads = async () => {
    try {
      const response = await fetch('/api/admin/leads')
      if (response.ok) {
        const data = await response.json()
        setLeads(data.leads || [])
      }
    } catch (error) {
      console.error('Failed to fetch leads:', error)
    }
  }

  if (!authenticated) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-md mx-auto">
          <Card className="glow-card p-8">
            <CardHeader>
              <CardTitle>Admin Login</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-900 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
                    required
                  />
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Logging in...
                    </>
                  ) : (
                    'Login'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white text-shadow-lg mb-4">Leads Admin</h1>
        <Button
          variant="outline"
          onClick={() => {
            sessionStorage.removeItem('admin_authenticated')
            setAuthenticated(false)
          }}
        >
          Logout
        </Button>
      </div>

      <Card className="glow-card p-6">
        <CardHeader>
          <CardTitle>Form Submissions ({leads.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {leads.length === 0 ? (
            <p className="text-gray-600">No leads yet.</p>
          ) : (
            <div className="space-y-4">
              {leads.map((lead, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Email</p>
                      <p className="text-gray-700">{lead.email}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Artist Name</p>
                      <p className="text-gray-700">{lead.artistName}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Spotify Artist Link</p>
                      <a
                        href={lead.spotifyArtistLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 hover:underline text-sm"
                      >
                        {lead.spotifyArtistLink}
                      </a>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Track Link</p>
                      <a
                        href={lead.trackLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 hover:underline text-sm"
                      >
                        {lead.trackLink}
                      </a>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Budget Range</p>
                      <p className="text-gray-700">{lead.budgetRange}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Goal</p>
                      <p className="text-gray-700">{lead.goal}</p>
                    </div>
                    <div className="md:col-span-2">
                      <p className="text-sm font-semibold text-gray-900">Submitted At</p>
                      <p className="text-gray-700">
                        {lead.submittedAt ? new Date(lead.submittedAt).toLocaleString() : 'N/A'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

