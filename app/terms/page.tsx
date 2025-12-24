import { Metadata } from 'next'
import { Card, CardContent } from '@/components/ui/card'

export const metadata: Metadata = {
  title: 'Terms of Service - Amp One',
  description: 'Terms of Service for Amp One Spotify growth campaigns.',
}

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-white text-shadow-lg mb-8">Terms of Service</h1>
        <Card className="glow-card p-8">
          <CardContent className="prose prose-gray max-w-none">
            <p className="text-sm text-gray-500 mb-6">
              <strong>Last updated:</strong> {new Date().toLocaleDateString()}
            </p>
            <p className="text-sm text-gray-600 italic mb-8">
              <strong>Note:</strong> This is a template. Please consult with a legal professional to create your actual Terms of Service.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Agreement to Terms</h2>
            <p className="text-gray-700 mb-4">
              By accessing or using Amp One's services, you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you may not access the service.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Services</h2>
            <p className="text-gray-700 mb-4">
              Amp One provides Spotify growth campaign services, including but not limited to:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
              <li>Playlist targeting research and setup</li>
              <li>Spotify ad campaign management and optimization</li>
              <li>Performance reporting and analytics</li>
              <li>Creative direction and strategy</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. User Responsibilities</h2>
            <p className="text-gray-700 mb-4">
              You are responsible for:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
              <li>Providing accurate information about your music and goals</li>
              <li>Ensuring you have the rights to promote the music you submit</li>
              <li>Complying with Spotify's Terms of Service</li>
              <li>Maintaining the security of your account</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Payment Terms</h2>
            <p className="text-gray-700 mb-4">
              Payment terms vary by package:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
              <li>Starter packages are one-time payments</li>
              <li>Discovery and Full Scale campaigns are monthly subscriptions</li>
              <li>You may cancel monthly subscriptions at any time</li>
              <li>Refunds are subject to our Refund Policy</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. No Guarantees</h2>
            <p className="text-gray-700 mb-4">
              We do not guarantee specific results, including but not limited to:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
              <li>Specific number of listeners or streams</li>
              <li>Editorial playlist placement</li>
              <li>Discover Weekly placement</li>
              <li>Viral growth or trending status</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Prohibited Uses</h2>
            <p className="text-gray-700 mb-4">
              You may not use our services to:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
              <li>Promote content that violates Spotify's Terms of Service</li>
              <li>Engage in fraudulent or deceptive practices</li>
              <li>Infringe on intellectual property rights</li>
              <li>Violate any applicable laws or regulations</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Limitation of Liability</h2>
            <p className="text-gray-700 mb-4">
              Amp One shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">8. Changes to Terms</h2>
            <p className="text-gray-700 mb-4">
              We reserve the right to modify these terms at any time. We will notify users of any material changes.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">9. Contact</h2>
            <p className="text-gray-700 mb-4">
              If you have questions about these Terms, please contact us at{' '}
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

