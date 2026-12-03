export type JourneyEntry = {
  id: string
  title: string
  body: string
  tag: string
}

/** Editable sample timeline. Add real milestones only — no invented credentials. */
export const journey: JourneyEntry[] = [
  {
    id: '01',
    title: 'BUILDING TECHNICAL FOUNDATIONS',
    body: 'Learning networking, Linux, programming and cybersecurity fundamentals.',
    tag: 'FOUNDATION',
  },
  {
    id: '02',
    title: 'EXPLORING CYBERSECURITY',
    body: 'Experimenting with isolated security labs and practical learning environments.',
    tag: 'SECURITY',
  },
  {
    id: '03',
    title: 'CREATIVE EXPLORATION',
    body: 'Developing an interest in photography, modelling and content creation.',
    tag: 'CREATIVE',
  },
  {
    id: '04',
    title: 'BUILDING THE FUTURE',
    body: 'Exploring entrepreneurship, business and long-term personal development.',
    tag: 'IN PROGRESS',
  },
]
