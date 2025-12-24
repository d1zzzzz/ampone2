// Campaign Package Types - Discriminated Union
export type CampaignPackageType = 'one-time' | 'monthly'

export interface BaseCampaignPackage {
  price: number
  name: string
  description: string
}

export interface OneTimeCampaignPackage extends BaseCampaignPackage {
  type: 'one-time'
}

export interface MonthlyCampaignPackage extends BaseCampaignPackage {
  type: 'monthly'
  monthly: number
}

export type CampaignPackage = OneTimeCampaignPackage | MonthlyCampaignPackage

// Addon Types
export interface Addon {
  name: string
  description: string
  price: number
}

// Case Study Types
export interface CaseStudyMetrics {
  [key: string]: string | number
}

export interface CaseStudy {
  artist: string
  genre: string
  budget: string
  goal: string
  startingPoint: string
  outcome: string
  timeframe: string
  whatWeDid: string[]
  metrics: CaseStudyMetrics
  screenshots: string[]
}

// Form Submission Types
export interface FreePlanSubmission {
  email: string
  artistName: string
  spotifyArtistLink: string
  trackLink: string
  budgetRange: string
  goal: string
  consent: boolean
  submittedAt?: string
}

// Checkout Request Types
export interface CheckoutRequest {
  package: string
  addons?: string[]
}

// Error Types
export interface ApiError {
  error: string
}

// Helper type for Object.entries() that ensures string | number values
export type StringNumberRecord = Record<string, string | number>

