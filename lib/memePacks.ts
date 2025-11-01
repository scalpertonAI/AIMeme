export interface MemePack {
  id: string
  name: string
  description: string
  price: number
  currency: 'USD'
  templates: string[] // Template IDs
  features: string[]
  tier: 'free' | 'starter' | 'pro' | 'ultimate'
  isPopular?: boolean
}

export interface AdBundle {
  id: string
  name: string
  description: string
  price: number
  currency: 'USD'
  credits: number
  features: string[]
}

export const memePacks: MemePack[] = [
  {
    id: 'free-pack',
    name: 'Free Starter',
    description: 'Get started with basic meme templates',
    price: 0,
    currency: 'USD',
    templates: ['classic-top-bottom', 'gen-z-vibes'],
    features: [
      '2 basic templates',
      'PNG export',
      'Watermark included',
      'Community support',
    ],
    tier: 'free',
  },
  {
    id: 'starter-pack',
    name: 'Starter Pack',
    description: 'Perfect for casual meme creators',
    price: 9.99,
    currency: 'USD',
    templates: ['classic-top-bottom', 'drake-style', 'gen-z-vibes', 'startup-burnout'],
    features: [
      '4 premium templates',
      'No watermark',
      'PNG & JPG export',
      'Priority support',
      'Custom fonts',
    ],
    tier: 'starter',
  },
  {
    id: 'pro-pack',
    name: 'Pro Creator',
    description: 'For serious meme entrepreneurs',
    price: 29.99,
    currency: 'USD',
    templates: [
      'classic-top-bottom',
      'drake-style',
      'distracted-bf',
      'expanding-brain',
      'gen-z-vibes',
      'startup-burnout',
    ],
    features: [
      'All 6+ templates',
      'No watermark',
      'All export formats',
      'Auto-post to socials',
      'AI caption generator',
      'Custom templates',
      'Analytics dashboard',
    ],
    tier: 'pro',
    isPopular: true,
  },
  {
    id: 'ultimate-pack',
    name: 'Ultimate Bundle',
    description: 'Everything + exclusive templates',
    price: 99.99,
    currency: 'USD',
    templates: ['*'], // All templates
    features: [
      'Unlimited templates',
      'No watermark',
      'All export formats',
      'Auto-post to all platforms',
      'Advanced AI features',
      'Custom branding',
      'API access',
      'White-label option',
      '1-on-1 support',
    ],
    tier: 'ultimate',
  },
]

export const adBundles: AdBundle[] = [
  {
    id: 'starter-ads',
    name: 'Starter Ads',
    description: 'Test the waters with meme advertising',
    price: 49.99,
    currency: 'USD',
    credits: 10,
    features: [
      '10 meme ad posts',
      'Instagram & Twitter',
      'Basic analytics',
      'Schedule posts',
    ],
  },
  {
    id: 'growth-ads',
    name: 'Growth Bundle',
    description: 'Grow your brand with viral memes',
    price: 199.99,
    currency: 'USD',
    credits: 50,
    features: [
      '50 meme ad posts',
      'All major platforms',
      'Advanced analytics',
      'A/B testing',
      'Viral optimization',
    ],
  },
  {
    id: 'enterprise-ads',
    name: 'Enterprise',
    description: 'Custom solutions for brands',
    price: 999.99,
    currency: 'USD',
    credits: 300,
    features: [
      '300+ meme ad posts',
      'All platforms + LinkedIn',
      'Dedicated account manager',
      'Custom campaigns',
      'ROI tracking',
      'Competitor analysis',
    ],
  },
]

export const getPackByTier = (tier: string): MemePack | undefined => {
  return memePacks.find((pack) => pack.tier === tier)
}

export const getAdBundleById = (id: string): AdBundle | undefined => {
  return adBundles.find((bundle) => bundle.id === id)
}

export const getUserTier = (userId?: string): 'free' | 'starter' | 'pro' | 'ultimate' => {
  // TODO: Implement actual user tier checking
  // For now, return free
  return 'free'
}

export const canAccessTemplate = (templateId: string, userTier: string): boolean => {
  const pack = getPackByTier(userTier)
  if (!pack) return false

  if (pack.templates.includes('*')) return true
  return pack.templates.includes(templateId)
}
