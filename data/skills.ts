export type Skill = {
  name: string
  note: string
}

export type SkillDomain = {
  id: string
  label: string
  code: string
  summary: string
  skills: Skill[]
}

export const skillDomains: SkillDomain[] = [
  {
    id: 'cyber',
    label: 'CYBERSECURITY',
    code: 'SEC',
    summary: 'Understanding systems deeply enough to defend them.',
    skills: [
      { name: 'Networking', note: 'TCP/IP, subnetting, ports, routing and common protocols.' },
      { name: 'Linux', note: 'Shell, permissions, services and system administration.' },
      { name: 'Python', note: 'Scripting small tools and automating repetitive tasks.' },
      { name: 'Nmap', note: 'Host discovery and service enumeration in lab networks.' },
      { name: 'Burp Suite', note: 'Intercepting and analysing web application traffic.' },
      { name: 'Wireshark', note: 'Packet capture and protocol analysis.' },
      { name: 'Metasploit', note: 'Exploring exploitation frameworks inside isolated labs.' },
      { name: 'Security fundamentals', note: 'CIA triad, threat modelling and common vulnerability classes.' },
    ],
  },
  {
    id: 'creative',
    label: 'CREATIVE',
    code: 'CRT',
    summary: 'Telling stories with light, frames and pacing.',
    skills: [
      { name: 'Photography', note: 'Lighting, composition and editing portraits.' },
      { name: 'Video editing', note: 'Cutting, colour and sound for short-form video.' },
      { name: 'Visual storytelling', note: 'Building a narrative across a series of frames.' },
      { name: 'Content creation', note: 'Planning, shooting and publishing consistently.' },
      { name: 'Personal branding', note: 'A coherent visual and verbal identity.' },
    ],
  },
  {
    id: 'business',
    label: 'BUSINESS',
    code: 'BIZ',
    summary: 'Thinking in systems, incentives and long horizons.',
    skills: [
      { name: 'Business fundamentals', note: 'How value is created, priced and delivered.' },
      { name: 'Strategic thinking', note: 'Second-order effects and decision frameworks.' },
      { name: 'Market research', note: 'Finding and validating real problems.' },
      { name: 'Financial literacy', note: 'Budgeting, compounding and long-term investing.' },
    ],
  },
]
