import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const packageMap: Record<string, string> = {
  'starter': process.env.STRIPE_PRICE_STARTER || '',
  'discovery-ads-campaign': process.env.STRIPE_PRICE_DISCOVERY || '',
  'full-scale-campaign': process.env.STRIPE_PRICE_FULLSCALE || '',
}

// TODO: Add addon price IDs to env vars
const addonMap: Record<string, string> = {
  'creative-pack': '', // Add to env: STRIPE_PRICE_CREATIVE_PACK
  'landing-page-review': '', // Add to env: STRIPE_PRICE_LANDING_PAGE
  'spotify-profile-optimization': '', // Add to env: STRIPE_PRICE_PROFILE_OPT
}

export async function POST(request: NextRequest) {
  try {
    // Runtime guard: check for Stripe secret key
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY
    if (!stripeSecretKey) {
      return NextResponse.json(
        { error: 'Stripe configuration error' },
        { status: 500 }
      )
    }

    // Initialize Stripe inside the request handler (not at module scope)
    const stripe = new Stripe(stripeSecretKey)

    const { package: pkg, addons } = await request.json()

    if (!pkg || !packageMap[pkg]) {
      return NextResponse.json(
        { error: 'Invalid package' },
        { status: 400 }
      )
    }

    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [
      {
        price: packageMap[pkg],
        quantity: 1,
      },
    ]

    // Add addons
    if (addons && Array.isArray(addons)) {
      for (const addon of addons) {
        const priceId = addonMap[addon]
        if (priceId) {
          lineItems.push({
            price: priceId,
            quantity: 1,
          })
        }
      }
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: pkg === 'starter' ? 'payment' : 'subscription',
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/checkout/cancel`,
      metadata: {
        package: pkg,
        addons: JSON.stringify(addons || []),
      },
    })

    return NextResponse.json({ url: session.url })
  } catch (error) {
    console.error('Stripe error:', error)
    const errorMessage = error instanceof Error ? error.message : 'Failed to create checkout session'
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    )
  }
}

