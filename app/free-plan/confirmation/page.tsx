import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle, Mail, Clock } from 'lucide-react'

export default function ConfirmationPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-2xl mx-auto">
        <Card className="glow-card p-8 md:p-12 text-center">
          <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-6" />
          <CardHeader>
            <CardTitle className="text-3xl">Request Submitted!</CardTitle>
            <CardDescription className="text-lg">
              We've received your free custom plan request.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-3">
                <Mail className="h-5 w-5 text-indigo-600" />
                <p className="text-gray-700">
                  Check your email for a confirmation message
                </p>
              </div>
              <div className="flex items-center justify-center gap-3">
                <Clock className="h-5 w-5 text-indigo-600" />
                <p className="text-gray-700">
                  We'll get back to you within 48 hours with your custom plan
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-6">
                Don't want to wait? Skip the queue and get started immediately.
              </p>
              <Button asChild size="lg">
                <Link href="/checkout?package=starter">
                  Buy a Starter Campaign Now
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

