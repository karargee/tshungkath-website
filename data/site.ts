// All editable site content lives here.

export const brand = {
  name: 'TshungKath',
  owner: 'Kathy',
  email: 'kathtri57@gmail.com',
  tagline: 'Elegant. Dominant. Dangerously addictive.',
  telegram: 'https://t.me/tshungkathy10',
  telegramHandle: '@tshungkathy10',
  socials: [
    { label: 'Twitter', href: 'https://twitter.com/tshungkatherine' },
    { label: 'Snapchat', href: 'https://snapchat.com/add/tshungkathyb' },
    { label: 'Telegram', href: 'https://t.me/tshungkathy10' }
  ]
}

export const about = {
  text:
    "I'm Kathy — a trans Mistress with a taste for control and a weakness for devoted, obedient subs. I'll find your kinks, test your limits and keep you craving the next order. Vers when I feel like it, in charge always.",
  points: ['Discreet, sharp and in control', 'Sissy training and feminization expert', 'Safe words respected. Limits pushed, never ignored']
}

export const services = [
  { icon: '💻', title: 'Online Sessions', text: 'Intimate, intense virtual sessions on your schedule, anywhere in the world.' },
  { icon: '👗', title: 'Sissy Training', text: 'Makeup, heels, voice and styling — step-by-step feminization programs.' },
  { icon: '💰', title: 'Financial Domination', text: 'Tributes, wallet inspections and budget control for devoted subs.' },
  { icon: '🔒', title: 'Chastity Training', text: 'Guided lock-up programs and remote key holding.' },
  { icon: '📝', title: 'Tasks & Obedience', text: 'Daily orders, homework and proof — I own your day, one task at a time.' },
  { icon: '👯', title: 'Multi-Trans Sessions', text: 'Me and my trans girls, together on one call. Twice the attention, twice the pressure.' },
  { icon: '🎭', title: 'Switch & Vers Play', text: "Feeling bold? Some sessions I'll let you see my softer, slutty side." },
  { icon: '🎥', title: 'Custom Content', text: 'Personal videos, voice notes and photo sets made just for you.' }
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
  },
  {
    tag: 'Tasks',
    title: 'Tasks & Obedience',
    items: [
      ['Single Task + Proof Review', 30],
      ['Punishment Task', 40],
      ['7-Day Task Program', 120],
      ['Sissy Homework Week', 140],
      ['30-Day Obedience Contract', 400]
    ]
  },
  {
    tag: 'Multi-Trans',
    title: 'Multi-Trans Sessions',
    items: [
      ['Double Trans Domination · 30 min', 200],
      ['Double Trans Domination · 60 min', 350],
      ['Trio of Trans Dommes · 45 min', 450],
      ['Group Sissy Makeover · 60 min', 500],
      ['Trans Takeover Weekend (online)', 900]
    ]
  },
  {
    tag: 'Vers',
    title: 'Switch & Vers Sessions',
    items: [
      ['Switch Role-play · 30 min', 120],
      ['You Take the Lead · 45 min', 160],
      ['Power-swap Session · 60 min', 220]
    ]
  },
  {
    tag: 'Custom',
    title: 'Custom Content',
    items: [
      ['Personal Voice Note', 35],
      ['Custom Photo Set · 10', 90],
      ['Custom Video · 5 min', 120],
      ['Custom Video · 10 min', 200],
      ['Daily Telegram Access · 1 month', 150]
    ]
  }
] as const

// The spin wheels. forfeit = what a sub pays (as a tribute) to refuse the task.
// All tributes are voluntary; this is a game for consenting adults.
export const wheels = [
  {
    key: 'tasks',
    label: 'Tasks',
    icon: '📝',
    colors: ['#ff2d95', '#2a0f25', '#8b3dff', '#1a0a20'],
    items: [
      { icon: '🧎', text: 'Kneel for 15 minutes, hands behind your back', forfeit: 20 },
      { icon: '💅', text: 'Paint your toes pink and keep them that way all week', forfeit: 25 },
      { icon: '✍️', text: 'Write "I obey Mistress Kathy" 100 times', forfeit: 20 },
      { icon: '👠', text: 'Wear heels for two hours', forfeit: 30 },
      { icon: '🔒', text: 'Stay locked for 48 hours', forfeit: 50 },
      { icon: '🩲', text: 'Wear panties to work tomorrow', forfeit: 40 },
      { icon: '🎙️', text: 'Send a voice note begging for permission', forfeit: 25 },
      { icon: '💄', text: 'Full makeup, then send proof', forfeit: 35 },
      { icon: '🙇', text: 'Edge three times. No release today', forfeit: 45 },
      { icon: '📸', text: 'Pose in your sissy outfit and send it', forfeit: 40 },
      { icon: '🍑', text: 'Wear your plug for one hour', forfeit: 50 },
      { icon: '🐾', text: 'Crawl to your phone every time I message', forfeit: 30 },
      { icon: '🧊', text: 'Ice cube on your thighs until it melts', forfeit: 25 },
      { icon: '📵', text: 'No touching for 3 days', forfeit: 60 }
    ]
  },
  {
    key: 'tribute',
    label: 'Tribute',
    icon: '💸',
    colors: ['#e8c27a', '#1c1206', '#ff2d95', '#120814'],
    items: [
      { icon: '💵', text: 'Tribute $15 and say thank you' },
      { icon: '💸', text: 'Tribute $25. Right now' },
      { icon: '👑', text: 'Tribute $50 and kneel while you send it' },
      { icon: '💎', text: 'Tribute $100. Good pets pay' },
      { icon: '🎁', text: 'Buy me something from my wishlist' },
      { icon: '☕', text: 'Buy your Goddess a coffee. $10' },
      { icon: '💅', text: 'Pay for my nails. $40' },
      { icon: '👠', text: 'Fund my next heels. $75' },
      { icon: '🔁', text: 'Tribute $5 for every hour you stay locked today' },
      { icon: '🎲', text: 'Double it: tribute twice your last tribute' },
      { icon: '🧾', text: 'Send a screenshot of your balance' },
      { icon: '🙏', text: 'Lucky pet: tribute $1. Then thank me properly' }
    ]
  },
  {
    key: 'punish',
    label: 'Punishment',
    icon: '⛓️',
    colors: ['#ff2d55', '#1a0408', '#8b3dff', '#0d0614'],
    items: [
      { icon: '🔇', text: 'Silent treatment for 24 hours', forfeit: 30 },
      { icon: '✍️', text: '200 lines of apology, handwritten', forfeit: 30 },
      { icon: '🧎', text: 'Kneel on rice for 5 minutes', forfeit: 35 },
      { icon: '🔒', text: 'Lock time extended by 3 days', forfeit: 75 },
      { icon: '🎀', text: 'Wear a pink bow in your next photo', forfeit: 25 },
      { icon: '📢', text: 'Confess your kinks in a voice note', forfeit: 40 },
      { icon: '🧴', text: 'Cold shower, 3 minutes, send proof', forfeit: 30 },
      { icon: '🪞', text: 'Say "I am a good sissy" 50 times to the mirror', forfeit: 35 },
      { icon: '⏳', text: 'Denied for a full week', forfeit: 90 },
      { icon: '📝', text: 'Write an essay on why you disappointed me', forfeit: 45 }
    ]
  },
  {
    key: 'confess',
    label: 'Confess',
    icon: '🤫',
    colors: ['#c13dff', '#14061c', '#ff7ab8', '#1a0a14'],
    items: [
      { icon: '🤫', text: 'Confess your darkest fantasy. Every detail', forfeit: 40 },
      { icon: '👗', text: 'Confess the first time you wore something feminine', forfeit: 30 },
      { icon: '🔥', text: "Confess the kink you've never told anyone", forfeit: 45 },
      { icon: '📱', text: 'Confess what you searched for last night', forfeit: 35 },
      { icon: '😳', text: 'Confess your most embarrassing moment', forfeit: 25 },
      { icon: '💭', text: 'Confess what you think about when you think of me', forfeit: 30 },
      { icon: '🙈', text: 'Confess a secret your partner doesn\'t know', forfeit: 50 },
      { icon: '⛓️', text: 'Confess how far you would go for me', forfeit: 35 },
      { icon: '🍑', text: 'Confess your favorite toy, and how you use it', forfeit: 40 },
      { icon: '🎭', text: "Confess a fantasy you're ashamed of", forfeit: 45 }
    ]
  }
] as const

export const rules = {
  universal: [
    'You must be 18+. No exceptions, no excuses.',
    'Safe words: YELLOW to slow down, RED to stop. Always respected.',
    'Share your limits before we begin. I push them, I never ignore them.',
    'Tribute or deposit first. Your session is confirmed once it is paid.',
    'Discretion goes both ways. What happens in session stays there.'
  ],
  sub: [
    'Address me as Mistress or Goddess.',
    'Be on time. Late subs get punished, not extended.',
    'Complete every task and send proof the same day.',
    'Speak when spoken to. Ask permission before you touch yourself.',
    'Honesty above all. Lying is the fastest way to lose my attention.'
  ],
  vers: [
    'Switch sessions are a privilege, earned after at least one regular session.',
    'I decide when the roles flip, and when they flip back.',
    'Respect my limits exactly as I respect yours.',
    'Bring ideas. Confidence is sexy; entitlement is not.'
  ]
}

// Home page background photo: a file name from /public/gallery, e.g. 'hero.jpg'.
// Leave empty to use the first gallery photo (or no photo if the gallery is empty).
export const heroImage = ''

// Put YOUR OWN photos in /public/gallery and list the file names here.
// Only use photos of yourself that you took or own the rights to.
export const gallery: string[] = []
