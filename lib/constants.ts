import type { OneTimeCampaignPackage, MonthlyCampaignPackage, Addon } from './types'

export const PRICING = {
  STARTER: {
    price: 149,
    name: 'Starter',
    description: 'Playlist + targeting setup',
    type: 'one-time' as const,
  } satisfies OneTimeCampaignPackage,
  DISCOVERY: {
    price: 399,
    name: 'Discovery Ads Campaign',
    description: 'First month',
    monthly: 950,
    type: 'monthly' as const,
  } satisfies MonthlyCampaignPackage,
  FULLSCALE: {
    price: 1500,
    name: 'Full Scale Campaign',
    description: 'Monthly',
    monthly: 1500,
    type: 'monthly' as const,
  } satisfies MonthlyCampaignPackage,
} as const

export const ADDONS = {
  CREATIVE_PACK: {
    name: 'Creative Pack',
    description: 'Script + hooks for your ads',
    price: 99,
  } satisfies Addon,
  LANDING_PAGE: {
    name: 'Landing Page Review',
    description: 'Optimization checklist',
    price: 149,
  } satisfies Addon,
  PROFILE_OPTIMIZATION: {
    name: 'Spotify Profile Optimization',
    description: 'Complete checklist',
    price: 79,
  } satisfies Addon,
} as const

