import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { XCircle } from 'lucide-react'

export default function CheckoutCancelPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-2xl mx-auto">
        <Card className="glow-card p-8 md:p-12 text-center">
          <XCircle className="h-16 w-16 text-gray-400 mx-auto mb-6" />
          <CardHeader>
            <CardTitle className="text-3xl">Payment Cancelled</CardTitle>
            <CardDescription className="text-lg">
              Your payment was cancelled. No charges were made.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-gray-700">
              If you have any questions or need help, please don't hesitate to reach out.
            </p>
            <div className="pt-6 space-x-4">
              <Button asChild variant="outline">
                <Link href="/checkout">Try Again</Link>
              </Button>
              <Button asChild>
                <Link href="/">Return to Home</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

