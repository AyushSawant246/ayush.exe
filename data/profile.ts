/**
 * Central identity file. Replace every value here to make the site yours.
 * Everything visible on the page reads from the /data folder.
 */
export const profile = {
  name: 'Ayush',
  handle: 'AYUSH.EXE',
  location: 'Mumbai, India',
  coordinates: '19.0760° N, 72.8777° E',
  timezone: 'Asia/Kolkata',
  portrait: '/images/portrait.png',
  heroFigure: '/images/hooded-figure.png',
  sideArtwork: '/images/mumbai-night.png',

  greeting: 'HELLO, FRIEND.',
  intro: [
    "a 20yo engineer + entrepreneur + model.",
    'aspiring cybersecurity professional, obsessed with technology, and always looking for the cracks others overlook. I love exploring systems, challenging their boundaries, and finding ways to make the impossible happen.',
    'Not here to follow the rules of technology. Here to understand how they Are built, where they break, and what happens when you push them to their limits.',
    "I explore what should'nt be obvious, break what shouldn't be broken with permission or maybe not",
  ],

  metadata: [
    { label: 'LOCATION', value: 'MUMBAI, INDIA' },
    { label: 'FOCUS', value: 'CYBERSECURITY / CREATIVITY' },
    { label: 'STATUS', value: 'ALWAYS LEARNING' },
    { label: 'CURRENT MODE', value: 'BUILDING MYSELF' },
  ],

  terminal: [
    '> booting_up...',
    '> cleaning_fans...',
    '> initializing_profile...',
    '> loading_interests...',
    '> creativity: active',
    '> system_status: online',
    
  ],

  interests: [
    'Cybersecurity',
    'Red Team Operations',
    'Ethical Hacking',
    'Technology',
    'Modelling',
    'Content Creation',
    'Gaming',
    'Entrepreneurship',
    'Investing',
  ],

  /** Playful status readouts for the side panels. */
  systemStatus: [
    { label: 'SYSTEM', value: 'ONLINE', tone: 'electric' },
    { label: 'CURRENTLY BUILDING', value: 'MRROBOT', tone: 'primary' },
    { label: 'TOKENS BURNT', value: '23M', tone: 'accent' },
    { label: 'OCCUPIED AT', value: 'UNIVERSITY', tone: 'accent' },
  ],

  labLog: [
    '[lab] vm-attacker booted',
    '[lab] subnet 10.10.0.0/24 up',
    '[scan] host discovery complete',
    '[notes] writeup draft saved',
    '[cam] 128 frames imported',
    '[edit] colour grade v3',
    '[read] chapter 7 / networking',
    '[lab] snapshot restored',
    '[idea] logged to backlog',
    '[sys] coffee level nominal',
  ],

  marquee: [
    'CYBERPUNK 2077',
    'CYBERPUNK 2077',
    'CYBERPUNK 2077',
    'CYBERPUNK 2077',
    'CYBERPUNK 2077',
  ],

  about: {
    intro: [
      "I'm someone who believes that life should be explored from multiple perspectives.",
      "I'm fascinated by technology, cybersecurity, human psychology, business and creativity.",
      'I enjoy understanding how things work, questioning conventional ideas, learning new skills and constantly challenging myself.',
      'My goal is to build a life that combines technical expertise, creative freedom and entrepreneurial thinking.',
    ],
    panels: [
      {
        id: '01',
        title: 'TECHNOLOGY',
        body: 'Cybersecurity, networking, Linux, ethical hacking, red teaming and technology exploration.',
      },
      {
        id: '02',
        title: 'CREATIVITY',
        body: 'Modelling, photography, content creation, visual storytelling and personal branding.',
      },
      {
        id: '03',
        title: 'BUSINESS',
        body: 'Entrepreneurship, investing, psychology, strategic thinking and financial literacy.',
      },
    ],
    philosophy: 'Stay curious. Keep learning. Never let comfort destroy ambition.',
  },

  /** Placeholder values — replace with your real numbers before publishing. */
  stats: [
    { label: 'YEARS LEARNING', value: 3, suffix: '+' },
    { label: 'PROJECTS EXPLORED', value: 12, suffix: '' },
    { label: 'TECHNOLOGIES STUDIED', value: 20, suffix: '+' },
    { label: 'CREATIVE EXPERIMENTS', value: 40, suffix: '' },
  ],

  changelog: [
    { date: '2026.03', entry: 'portfolio v1.0 deployed' },
    { date: '2026.02', entry: 'red team lab rebuilt' },
    { date: '2026.01', entry: 'visual archive++' },
    { date: '2025.12', entry: 'started content lab' },
  ],

  contact: {
    heading: "LET'S BUILD SOMETHING.",
    body: 'Have an interesting project, collaboration or idea? Let’s connect.',
  },

  footer: {
    tagline: 'ALWAYS LEARNING. ALWAYS BUILDING.',
    year: 2026,
  },
} as const
