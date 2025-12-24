# Amp One - Spotify Growth Campaigns Website

A complete, production-ready Next.js website for Amp One, a service that provides Spotify growth campaigns for independent artists. Built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Shadcn UI components.

## Features

- **Complete Website**: All pages, components, and functionality
- **Conversion-Optimized**: Designed for maximum single-visit conversion
- **Trust-Focused**: Transparent messaging, no scam vibes, clear expectations
- **Modern Design**: Soft pastel gradient background with glowing rounded cards
- **Mobile-First**: Responsive design optimized for all devices
- **Accessible**: Built with accessibility best practices
- **SEO Optimized**: Meta tags, OpenGraph, and schema.org markup
- **Analytics Ready**: Placeholders for Google Analytics, Meta Pixel, TikTok Pixel
- **Stripe Integration**: Checkout flow with Stripe Checkout Sessions
- **Form Handling**: Free custom plan form with API routes
- **Admin Panel**: Protected admin page to view form submissions

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI (Button, Card, Accordion, Dialog, Toast)
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Payments**: Stripe
- **Deployment**: Ready for Vercel/Netlify

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Stripe account (for checkout functionality)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd amp-one
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your values:
```env
# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PRICE_STARTER=price_...
STRIPE_PRICE_DISCOVERY=price_...
STRIPE_PRICE_FULLSCALE=price_...

# Admin
ADMIN_PASSWORD=your-secure-password-here

# Email (optional - for form submissions)
RESEND_API_KEY=re_...
EMAIL_FROM=noreply@ampone.com

# Analytics (optional)
NEXT_PUBLIC_GA_ID=G-...
NEXT_PUBLIC_META_PIXEL_ID=...
NEXT_PUBLIC_TIKTOK_PIXEL_ID=...

# Site
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Setting Up Stripe

1. Create a Stripe account at https://stripe.com
2. Get your API keys from the Stripe Dashboard
3. Create products and prices in Stripe:
   - Starter: One-time payment product ($149)
   - Discovery Ads Campaign: Subscription product ($399 first month, $950/month recurring)
   - Full Scale Campaign: Subscription product ($1,500/month)
4. Copy the Price IDs and add them to your `.env` file

### Running Locally

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
amp-one/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── admin/             # Admin pages
│   ├── campaigns/          # Campaigns page
│   ├── checkout/          # Checkout flow
│   ├── free-plan/         # Free plan form
│   ├── how-it-works/      # How it works page
│   ├── results/           # Results/case studies
│   ├── trust-safety/      # Trust & safety page
│   ├── terms/             # Legal pages
│   ├── privacy/
│   ├── refund-policy/
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # Shadcn UI components
│   ├── home/             # Home page sections
│   ├── campaigns/        # Campaigns components
│   ├── results/          # Results components
│   └── ...
├── lib/                   # Utilities and constants
├── data/                  # Data storage (JSON files)
└── public/               # Static assets
```

## Pages

- **Home** (`/`): Conversion-optimized landing page with all required sections
- **Campaigns** (`/campaigns`): Detailed package comparison and pricing
- **Results** (`/results`): Case studies and results showcase
- **How It Works** (`/how-it-works`): Transparent process explanation
- **Trust & Safety** (`/trust-safety`): Anti-bot policy and safety information
- **Free Custom Plan** (`/free-plan`): Form to request a custom plan
- **Checkout** (`/checkout`): Stripe checkout flow
- **Legal Pages**: Terms, Privacy Policy, Refund Policy
- **Admin** (`/admin/leads`): Protected admin page for viewing form submissions

## Key Features

### Design System
- Soft pastel gradient background (lavender/blue)
- Glowing rounded cards with subtle shadows
- High contrast text for readability
- Consistent spacing and alignment
- Subtle animations with Framer Motion

### Trust & Transparency
- Clear "No bots, no fake streams" messaging
- Transparent about what we do and don't do
- Realistic expectations (no viral promises)
- Clear refund policy
- Anti-scam positioning

### Conversion Optimization
- Clear value proposition in hero
- Trust signals throughout
- Multiple CTAs strategically placed
- Social proof (case studies, stats)
- FAQ to address objections
- Low-friction form

## Customization

### Pricing
Edit `lib/constants.ts` to update pricing:
```typescript
export const PRICING = {
  STARTER: { price: 149, ... },
  DISCOVERY: { price: 399, monthly: 950, ... },
  FULLSCALE: { price: 1500, ... },
}
```

### Colors & Styling
Edit `app/globals.css` and `tailwind.config.ts` to customize colors and design.

### Content
All copy is in the component files. Search for text strings to update content.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Netlify

1. Build command: `npm run build`
2. Publish directory: `.next`
3. Add environment variables in Netlify dashboard
4. Deploy!

## Admin Access

1. Navigate to `/admin/leads`
2. Enter the password from `ADMIN_PASSWORD` env var
3. View all form submissions

## Email Integration (TODO)

The form submission API route includes a placeholder for email integration. To implement:

1. Install Resend or SendGrid SDK
2. Update `app/api/submit-plan/route.ts`
3. Uncomment and configure the email sending code

## Database Integration (TODO)

Currently, form submissions are stored in JSON files. To use a database:

1. Set up your database (PostgreSQL, MongoDB, etc.)
2. Update `app/api/submit-plan/route.ts` to save to database
3. Update `app/api/admin/leads/route.ts` to fetch from database

## Analytics

Analytics placeholders are included for:
- Google Analytics
- Meta Pixel
- TikTok Pixel

Add your IDs to `.env` and they'll be automatically included.

## SEO

- Meta titles and descriptions for all pages
- OpenGraph tags
- Schema.org Organization markup
- FAQ schema (can be added to FAQ section)

## Support

For questions or issues, contact: hello@ampone.com

## License

This project is proprietary. All rights reserved.

## Notes

- All legal pages (Terms, Privacy, Refund Policy) are templates. Consult with a legal professional to create your actual legal documents.
- Stripe integration uses test mode by default. Switch to live mode in production.
- Image placeholders are used for case studies. Replace with actual images.
- Logo placeholders in "As seen in" section. Replace with actual logos or remove.

