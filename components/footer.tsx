import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-white/20 bg-white/60 backdrop-blur-sm mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-lg font-bold text-indigo-600 mb-4">Amp One</h3>
            <p className="text-sm text-gray-600 mb-4">
              Transparent Spotify growth campaigns for independent artists. No bots. No fake streams.
            </p>
            <p className="text-xs text-gray-500">
              Not affiliated with Spotify. Spotify is a trademark of Spotify AB.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/terms" className="text-sm text-gray-600 hover:text-indigo-600">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-gray-600 hover:text-indigo-600">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="text-sm text-gray-600 hover:text-indigo-600">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Contact</h4>
            <ul className="space-y-2">
              <li>
                <a href="mailto:hello@ampone.com" className="text-sm text-gray-600 hover:text-indigo-600">
                  hello@ampone.com
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/ampone"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-600 hover:text-indigo-600"
                >
                  @ampone
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/20 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Amp One. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

