import { Metadata } from 'next'
import { Card, CardContent } from '@/components/ui/card'

export const metadata: Metadata = {
  title: 'Refund Policy - Amp One',
  description: 'Refund Policy for Amp One Spotify growth campaigns.',
}

export default function RefundPolicyPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-white text-shadow-lg mb-8">Refund Policy</h1>
        <Card className="glow-card p-8">
          <CardContent className="prose prose-gray max-w-none">
            <p className="text-sm text-gray-500 mb-6">
              <strong>Last updated:</strong> {new Date().toLocaleDateString()}
            </p>
            <p className="text-sm text-gray-600 italic mb-8">
              <strong>Note:</strong> This is a template. Please consult with a legal professional to create your actual Refund Policy.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Overview</h2>
            <p className="text-gray-700 mb-4">
              We want you to feel safe working with Amp One. Our refund policy is designed to be fair and transparent.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Eligible Refunds</h2>
            <p className="text-gray-700 mb-4">
              We offer full or partial refunds in the following circumstances:
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">1. If We Can't Run Your Campaign</h3>
            <p className="text-gray-700 mb-4">
              If your song isn't eligible for Spotify ads, or if we determine we can't confidently help you achieve your goals, we'll refund you in full, no questions asked. This determination is made within 48 hours of purchase.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">2. If We Miss a Deadline</h3>
            <p className="text-gray-700 mb-4">
              If we don't deliver within the promised timeframe (e.g., 48 hours for Starter packages), we'll refund the portion of service that was delayed. For ongoing campaigns, we'll credit the next billing cycle.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">3. Monthly Subscriptions</h3>
            <p className="text-gray-700 mb-4">
              You may cancel your monthly subscription at any time. Cancellation takes effect at the end of your current billing period. You will not be charged for future billing periods, but no refunds are provided for the current period unless we fail to deliver services.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Non-Refundable Situations</h2>
            <p className="text-gray-700 mb-4">
              Refunds are not available for:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
              <li>Change of mind after services have been delivered</li>
              <li>Dissatisfaction with results (we don't guarantee specific outcomes)</li>
              <li>Failure to provide required materials in a timely manner</li>
              <li>Violation of our Terms of Service</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Refund Process</h2>
            <p className="text-gray-700 mb-4">
              To request a refund:
            </p>
            <ol className="list-decimal list-inside text-gray-700 mb-4 space-y-2">
              <li>Email us at <a href="mailto:hello@ampone.com" className="text-indigo-600 hover:underline">hello@ampone.com</a> with your order details</li>
              <li>Include a brief explanation of why you're requesting a refund</li>
              <li>We'll review your request within 48 hours</li>
              <li>If approved, refunds are processed within 5-10 business days</li>
            </ol>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Partial Refunds</h2>
            <p className="text-gray-700 mb-4">
              In some cases, we may offer partial refunds if:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
              <li>Only part of the service was delivered</li>
              <li>There was a delay in delivery but work was eventually completed</li>
              <li>You cancel a monthly subscription mid-cycle (prorated)</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Disputes</h2>
            <p className="text-gray-700 mb-4">
              If you have a dispute about a refund, please contact us first. We're committed to resolving issues fairly. If we cannot resolve a dispute, you may contact your payment provider (e.g., Stripe) for assistance.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Contact</h2>
            <p className="text-gray-700 mb-4">
              For refund requests or questions about this policy, please contact us at{' '}
              <a href="mailto:hello@ampone.com" className="text-indigo-600 hover:underline">
                hello@ampone.com
              </a>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

