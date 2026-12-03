export interface MercyService {
  id: string
  title: string
  subtitle: string
  schedule: string
  hours: string
  highlights: string[]
  image: string
}

export interface MercyEvent {
  id: string
  title: string
  date: string
  time: string
  location: string
  cost: string
  description: string
  url: string
}

export interface SponsorPlan {
  id: string
  name: string
  price: string
  variant: 'gray' | 'mint' | 'blue'
  perks: string[]
  ctaUrl: string
}

export const MERCYME2_ORG = {
  name: 'MercyMe2',
  fullName: 'MercyMe2 Transitional Services',
  tagline: 'Empowering Lives. Transforming Futures.',
  quote:
    'Mercy Me 2 helps clients to believe in themselves again. Giving them more than housing—we give them hope.',
  mission:
    'To provide safe, faith-based housing and recovery support that fosters resilience, dignity, and long-term success.',
  vision:
    'To become a leading transitional support hub in our community, known for culturally responsive care and life-changing impact.',
  founder: {
    name: 'Kamsha Ward',
    role: 'Founder & Mental Health Peer Specialist',
    bio: 'A woman in long-term recovery dedicated to blending peer support, sober housing, and practical life tools.',
    phone: '972-638-9876',
    phoneHref: 'tel:9726389876',
    email: 'kamsha.mercyme@gmail.com',
    avatar:
      'https://mercyme2.org/wp-content/uploads/2025/04/cropped-IMG_20250413_201937-270x270.png',
  },
  logo: 'https://mercyme2.org/wp-content/uploads/2025/04/cropped-cropped-IMG_20250413_201937-1-300x256.png',
  donateUrl: 'https://mercyme2.org/donate/',
  candleOrderUrl: 'https://mercyme2.org/place-candle-order/',
  candlesPageUrl: 'https://mercyme2.org/candles4acause/',
  getInvolvedUrl: 'https://mercyme2.org/get-involved/',
  contactUrl: 'https://mercyme2.org/contact-us/',
  websiteUrl: 'https://mercyme2.org/',
}

export const MERCYME2_MEDIA = {
  video: {
    title: 'Inside MercyMe2 Transitional Services',
    src: 'https://mercyme2.org/wp-content/uploads/2026/04/VID_20260414_152841.mp4',
    poster: 'https://mercyme2.org/wp-content/uploads/2025/06/mercy1.jpg',
  },
  audio: {
    title: 'A New Horizon at MercyMe2',
    src: 'https://mercyme2.org/wp-content/uploads/2026/04/20260414_152911.mp3',
    cover:
      'https://mercyme2.org/wp-content/uploads/2026/04/20260414_152911-mp3-image.jpg',
  },
  gallery: [
    {
      id: 'g1',
      title: 'MercyMe2 Community Outreach',
      url: 'https://mercyme2.org/wp-content/uploads/2025/06/mercy1.jpg',
    },
    {
      id: 'g2',
      title: 'Recovery & Peer Connection',
      url: 'https://mercyme2.org/wp-content/uploads/2026/04/IMG_20260414_152815.jpg',
    },
    {
      id: 'g3',
      title: 'Pathways to Stability',
      url: 'https://mercyme2.org/wp-content/uploads/2026/04/IMG_20260414_152834.jpg',
    },
    {
      id: 'g4',
      title: 'Equine & Wellness Support',
      url: 'https://mercyme2.org/wp-content/uploads/2026/04/IMG_20260208_064058_HDR-scaled.jpg',
    },
    {
      id: 'g5',
      title: 'MercyMe2 Fellowship',
      url: 'https://mercyme2.org/wp-content/uploads/2025/06/IMG_3338.jpeg',
    },
    {
      id: 'g6',
      title: 'Hope in Action',
      url: 'https://mercyme2.org/wp-content/uploads/2026/03/6989813395878239481.jpg',
    },
  ],
}

export const MERCY_SERVICES: MercyService[] = [
  {
    id: 'peer-recovery',
    title: 'Peer Recovery Support',
    subtitle: 'Certified Peer Specialists',
    schedule: 'Weekly 1-on-1 & Group',
    hours: 'Flexible Sessions',
    highlights: [
      'One-on-one & group mentorship from lived recovery experience',
      'Culturally responsive, faith-based guidance',
    ],
    image:
      'https://mercyme2.org/wp-content/uploads/2026/04/IMG_20260414_152815.jpg',
  },
  {
    id: 'sober-living',
    title: 'Sober Living Housing',
    subtitle: 'Safe Transitional Homes for Women',
    schedule: 'Year-Round Residency',
    hours: '24/7 Peer-Supported',
    highlights: [
      'Safe, affordable transitional housing for women in early recovery',
      'Structured environment promoting healing and independence',
    ],
    image: 'https://mercyme2.org/wp-content/uploads/2025/06/mercy1.jpg',
  },
  {
    id: 'horsemanship',
    title: 'Horsemanship & Equine Therapy',
    subtitle: 'Hands-On Trauma & Emotional Healing',
    schedule: 'Scheduled Ranch Sessions',
    hours: 'Guided Equine Care',
    highlights: [
      'Builds emotional regulation, trust, and personal healing',
      'Structured hands-on interaction with horses',
    ],
    image:
      'https://mercyme2.org/wp-content/uploads/2026/04/IMG_20260208_064058_HDR-scaled.jpg',
  },
  {
    id: 'food-distribution',
    title: 'Food Distribution',
    subtitle: 'Dallas Community Pantry Outreach',
    schedule: '3rd Tuesday Monthly & Biweekly',
    hours: 'Camp Wisdom & Polk St.',
    highlights: [
      'Free groceries and pantry essentials for participants & families',
      'Serving Dallas neighborhoods with dignity and care',
    ],
    image:
      'https://mercyme2.org/wp-content/uploads/2026/04/IMG_20260414_152834.jpg',
  },
  {
    id: 'employment',
    title: 'Employment Readiness',
    subtitle: 'Career & Financial Independence',
    schedule: 'Skills & Placement Workshops',
    hours: 'Job Supplies Support',
    highlights: [
      'Skills training, resume development, and mock interviews',
      'Direct job placement and work supplies support',
    ],
    image:
      'https://mercyme2.org/wp-content/uploads/2026/04/IMG_20260414_152822.jpg',
  },
  {
    id: 'recovery-management',
    title: 'Recovery Management',
    subtitle: 'Strength-Based Care Planning',
    schedule: 'Ongoing Check-Ins',
    hours: 'Personalized Milestones',
    highlights: [
      'Ongoing self-care planning & strength-based assessments',
      'Recovery tracking to stay aligned with personal goals',
    ],
    image:
      'https://mercyme2.org/wp-content/uploads/2026/04/IMG_20260414_152810.jpg',
  },
  {
    id: 'group-facilitation',
    title: 'Group Facilitation',
    subtitle: 'Recovery Capital & Coping Skills',
    schedule: 'Structured Group Circles',
    hours: 'Arlington & Dallas, TX',
    highlights: [
      'Structured workshops, mentorship, and peer connection',
      'Builds Recovery Capital and practical coping skills',
    ],
    image:
      'https://mercyme2.org/wp-content/uploads/2026/04/IMG_20260414_152807.jpg',
  },
]

export const MERCY_EVENTS: MercyEvent[] = [
  {
    id: 'food-dist',
    title: 'Monthly Dallas Food Distribution',
    date: '3rd Tuesday of Each Month',
    time: 'Community Pantry Hours',
    location: 'Corner of Camp Wisdom & Polk St., Dallas, TX',
    cost: 'Free for Residents & Neighbors',
    description:
      'Free groceries, fresh produce, and pantry essentials for program participants and local families.',
    url: 'https://mercyme2.org/events/',
  },
  {
    id: 'eps-workshop',
    title: 'Empowering Peer Specialist Workshop',
    date: 'National Recovery Month',
    time: '2:00 PM – 6:00 PM',
    location: '2625 S. Cooper St., Arlington, TX 76015',
    cost: '$25 (Includes Food & Beverage)',
    description:
      'Speak Up to Lift Up: 8 Dimensions of Wellness, silent meditation, grounding activities, and peer connection.',
    url: 'https://mercyme2.org/epsworkshop/',
  },
]

export const SPONSOR_PLANS: SponsorPlan[] = [
  {
    id: 'community-access',
    name: 'Community Access',
    price: 'Free Support',
    variant: 'gray',
    perks: [
      'Biweekly & 3rd Tuesday Food Distribution',
      'Peer Recovery Support & Group Circles',
    ],
    ctaUrl: 'https://mercyme2.org/services/',
  },
  {
    id: 'monthly-supporter',
    name: 'Monthly Supporter',
    price: '$40 / month',
    variant: 'mint',
    perks: [
      'Funds meals, job supplies & recovery kits',
      'Supports Pathways to Stability workshops',
    ],
    ctaUrl: 'https://mercyme2.org/donate/',
  },
  {
    id: 'housing-sponsor',
    name: 'Housing & Equine Sponsor',
    price: '$400 / year',
    variant: 'blue',
    perks: [
      'Sponsors transitional sober living scholarships',
      'Funds Horsemanship & Equine Therapy sessions',
      'Directly transforms lives in Arlington & Dallas',
    ],
    ctaUrl: 'https://mercyme2.org/donate/',
  },
]
