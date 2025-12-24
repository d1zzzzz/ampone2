"use client"

import { useSearchParams, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PRICING, ADDONS } from '@/lib/constants'
import { Check, Loader2 } from 'lucide-react'
import { useToast } from '@/components/ui/use-toast'
import type { CampaignPackage, Addon } from '@/lib/types'

const packageMap: Record<string, CampaignPackage> = {
  'starter': PRICING.STARTER,
  'discovery-ads-campaign': PRICING.DISCOVERY,
  'full-scale-campaign': PRICING.FULLSCALE,
}

const addonMap: Record<string, Addon> = {
  'creative-pack': ADDONS.CREATIVE_PACK,
  'landing-page-review': ADDONS.LANDING_PAGE,
  'spotify-profile-optimization': ADDONS.PROFILE_OPTIMIZATION,
}

export function CheckoutContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null)
  const [selectedAddons, setSelectedAddons] = useState<string[]>([])

  useEffect(() => {
    const pkg = searchParams.get('package')
    if (pkg && packageMap[pkg]) {
      setSelectedPackage(pkg)
    }
  }, [searchParams])

  const handleCheckout = async () => {
    if (!selectedPackage) {
      toast({
        title: 'Error',
        description: 'Please select a package',
        variant: 'destructive',
      })
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/create-checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          package: selectedPackage,
          addons: selectedAddons,
        }),
      })

      if (!response.ok) {
        throw new Error('Checkout creation failed')
      }

      const { url } = await response.json()
      if (url) {
        window.location.href = url
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to create checkout session. Please try again.',
        variant: 'destructive',
      })
      setLoading(false)
    }
  }

  const pkg = selectedPackage ? packageMap[selectedPackage] : null
  const addonItems: Addon[] = selectedAddons
    .map((key) => addonMap[key])
    .filter((addon): addon is Addon => addon !== undefined)

  const subtotal = pkg ? pkg.price : 0
  const addonsTotal = addonItems.reduce((sum, addon) => sum + addon.price, 0)
  const total = subtotal + addonsTotal

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-white text-shadow-lg mb-8 text-center">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Package Selection */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="glow-card p-6">
              <CardHeader>
                <CardTitle>Select Package</CardTitle>
                <CardDescription>Choose the campaign package that fits your needs</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {(Object.entries(packageMap) as [string, CampaignPackage][]).map(([key, pkg]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedPackage(key)}
                    className={`w-full text-left p-4 border-2 rounded-lg transition-all ${
                      selectedPackage === key
                        ? 'border-indigo-600 bg-indigo-50'
                        : 'border-gray-200 hover:border-indigo-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">{pkg.name}</h3>
                        <p className="text-sm text-gray-600">{pkg.description}</p>
                        <p className="text-lg font-bold text-gray-900 mt-2">
                          ${pkg.price}
                          {pkg.type === 'monthly' ? (
                            <span className="text-sm text-gray-600 font-normal">
                              {' '}/mo first month, then ${pkg.monthly}/mo
                            </span>
                          ) : (
                            <span className="text-sm text-gray-600 font-normal"> one-time</span>
                          )}
                        </p>
                      </div>
                      {selectedPackage === key && (
                        <Check className="h-6 w-6 text-indigo-600" />
                      )}
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Add-ons */}
            <Card className="glow-card p-6">
              <CardHeader>
                <CardTitle>Add-ons (Optional)</CardTitle>
                <CardDescription>Enhance your campaign with these optional add-ons</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {(Object.entries(addonMap) as [string, Addon][]).map(([key, addon]) => (
                  <label
                    key={key}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-indigo-300 cursor-pointer"
                  >
                    <div>
                      <h3 className="font-semibold text-gray-900">{addon.name}</h3>
                      <p className="text-sm text-gray-600">{addon.description}</p>
                      <p className="text-lg font-bold text-gray-900 mt-1">${addon.price}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={selectedAddons.includes(key)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedAddons([...selectedAddons, key])
                        } else {
                          setSelectedAddons(selectedAddons.filter((a) => a !== key))
                        }
                      }}
                      className="ml-4 h-5 w-5 text-indigo-600"
                    />
                  </label>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="glow-card p-6 sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {pkg && (
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700">{pkg.name}</span>
                      <span className="font-semibold text-gray-900">${pkg.price}</span>
                    </div>
                    {pkg.type === 'monthly' && (
                      <p className="text-xs text-gray-500">
                        Then ${pkg.monthly}/mo
                      </p>
                    )}
                  </div>
                )}

                {addonItems.map((addon) => (
                  <div key={addon.name} className="flex justify-between text-sm">
                    <span className="text-gray-700">{addon.name}</span>
                    <span className="font-semibold text-gray-900">${addon.price}</span>
                  </div>
                ))}

                <div className="pt-4 border-t border-gray-200">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>${total}</span>
                  </div>
                  {pkg?.type === 'monthly' && (
                    <p className="text-xs text-gray-500 mt-1">
                      Then ${pkg.monthly + addonsTotal}/mo
                    </p>
                  )}
                </div>

                <Button
                  onClick={handleCheckout}
                  disabled={!selectedPackage || loading}
                  size="lg"
                  className="w-full mt-6"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    'Continue to Secure Checkout'
                  )}
                </Button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  Secure checkout powered by Stripe
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

