import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import type { FreePlanSubmission } from '@/lib/types'

// TODO: Replace with actual database integration
const DATA_DIR = path.join(process.cwd(), 'data')
const LEADS_FILE = path.join(DATA_DIR, 'leads.json')

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true })
}

// TODO: Replace with actual email service (Resend/SendGrid)
async function sendEmail(data: FreePlanSubmission): Promise<void> {
  // Placeholder for email integration
  console.log('Email would be sent to:', process.env.EMAIL_FROM)
  console.log('Lead data:', data)
  // Example with Resend:
  // const resend = new Resend(process.env.RESEND_API_KEY)
  // await resend.emails.send({
  //   from: process.env.EMAIL_FROM!,
  //   to: 'hello@ampone.com',
  //   subject: 'New Free Plan Request',
  //   html: `...`
  // })
}

function isValidFreePlanSubmission(data: unknown): data is FreePlanSubmission {
  if (typeof data !== 'object' || data === null) return false
  const obj = data as Record<string, unknown>
  return (
    typeof obj.email === 'string' &&
    typeof obj.artistName === 'string' &&
    typeof obj.spotifyArtistLink === 'string' &&
    typeof obj.trackLink === 'string' &&
    typeof obj.budgetRange === 'string' &&
    typeof obj.goal === 'string' &&
    typeof obj.consent === 'boolean'
  )
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    if (!isValidFreePlanSubmission(data)) {
      return NextResponse.json(
        { error: 'Invalid request data' },
        { status: 400 }
      )
    }

    // Add timestamp
    const lead: FreePlanSubmission = {
      ...data,
      submittedAt: new Date().toISOString(),
    }

    // Store in JSON file (TODO: Replace with database)
    let leads: FreePlanSubmission[] = []
    if (fs.existsSync(LEADS_FILE)) {
      const fileContent = fs.readFileSync(LEADS_FILE, 'utf-8')
      const parsed = JSON.parse(fileContent)
      if (Array.isArray(parsed)) {
        leads = parsed as FreePlanSubmission[]
      }
    }
    leads.push(lead)
    fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2))

    // Send email notification (placeholder)
    await sendEmail(lead)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error submitting plan:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

