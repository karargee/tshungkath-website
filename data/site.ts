// All editable site content lives here.

export const brand = {
  name: 'TshungKath',
  owner: 'Kathy',
  email: 'kathtri57@gmail.com',
  tagline: 'Elegant. Dominant. Unforgettable.',
  socials: [
    { label: 'Twitter', href: 'https://twitter.com/tshungkatherine' },
    { label: 'Snapchat', href: 'https://snapchat.com/add/tshungkathyb' },
    { label: 'Telegram', href: 'https://t.me/tshungkathy10' }
  ]
}

export const about = {
  text:
    "I'm Kathy — a professional trans mistress guiding dedicated submissives as they explore their kinks and push their limits, always with care, discretion and consent.",
  points: ['Professional and discreet', 'Experienced in sissy training', 'Clear limits, safe words, respect']
}

export const services = [
  { icon: '💻', title: 'Online Sessions', text: 'Intimate, intense virtual sessions on your schedule, anywhere in the world.' },
  { icon: '👗', title: 'Sissy Training', text: 'Makeup, heels, voice and styling — step-by-step feminization programs.' },
  { icon: '💰', title: 'Financial Domination', text: 'Tributes, wallet inspections and budget control for devoted subs.' },
  { icon: '🔒', title: 'Chastity Training', text: 'Guided lock-up programs and remote key holding.' }
]

export const pricing = [
  {
    tag: 'Virtual',
    title: 'Online Sessions',
    featured: true,
    items: [
      ['JOI Session · 15 min', 60],
      ['CEI Training · 20 min', 75],
      ['Humiliation Session · 30 min', 100],
      ['Orgasm Control · 45 min', 140],
      ['Role-play Session · 60 min', 180]
    ]
  },
  {
    tag: 'Sissy',
    title: 'Sissy Training',
    items: [
      ['Walking in Heels', 60],
      ['Outfit Styling', 70],
      ['Makeup Tutorial', 80],
      ['Voice Feminization', 90],
      ['Complete Transformation', 300]
    ]
  },
  {
    tag: 'Findom',
    title: 'Financial Domination',
    items: [
      ['Tribute', 25],
      ['Tribute', 50],
      ['Tribute', 100],
      ['Wallet Inspection', 150],
      ['Budget Control Session', 200]
    ]
  },
  {
    tag: 'Feet',
    title: 'Foot Worship',
    items: [
      ['Foot Massage Instructions', 40],
      ['Shoe Worship Session', 45],
      ['Toe Worship Training', 50],
      ['Custom Foot Photos · 5', 60],
      ['Worn Socks / Stockings', 80]
    ]
  },
  {
    tag: 'Chastity',
    title: 'Chastity Training',
    items: [
      ['Device Fitting Guidance', 75],
      ['Release Training', 100],
      ['Weekly Lock-up', 120],
      ['Key Holding', 200],
      ['Monthly Control Package', 400]
    ]
  }
] as const

// Put YOUR OWN photos in /public/gallery and list the file names here.
// Only use photos of yourself that you took or own the rights to.
export const gallery: string[] = []
