import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import type { FreePlanSubmission } from '@/lib/types'

const DATA_DIR = path.join(process.cwd(), 'data')
const LEADS_FILE = path.join(DATA_DIR, 'leads.json')

export async function GET(request: NextRequest) {
  try {
    // Check authentication (simplified - in production, use proper session/auth)
    const authHeader = request.headers.get('authorization')
    // For now, we'll rely on client-side session check
    // In production, implement proper server-side auth

    if (!fs.existsSync(LEADS_FILE)) {
      return NextResponse.json({ leads: [] })
    }

    const fileContent = fs.readFileSync(LEADS_FILE, 'utf-8')
    const parsed = JSON.parse(fileContent)
    const leads: FreePlanSubmission[] = Array.isArray(parsed) ? (parsed as FreePlanSubmission[]) : []

    // Sort by most recent first
    leads.sort((a, b) => {
      const dateA = a.submittedAt ? new Date(a.submittedAt).getTime() : 0
      const dateB = b.submittedAt ? new Date(b.submittedAt).getTime() : 0
      return dateB - dateA
    })

    return NextResponse.json({ leads })
  } catch (error) {
    console.error('Error fetching leads:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

