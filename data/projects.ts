export type ProjectStatus = 'sample' | 'in-progress' | 'completed'

export type Project = {
  id: string
  title: string
  category: string
  description: string
  details: string[]
  tags: string[]
  image: string
  imageAlt: string
  /** Mark real work as 'completed'. Samples are labelled as illustrative on the page. */
  status: ProjectStatus
  link?: string
}

export const projects: Project[] = [
  {
    id: '01',
    title: 'RED TEAM LAB',
    category: 'CYBERSECURITY',
    description:
      'An isolated enterprise-style lab environment for exploring reconnaissance, enumeration, vulnerability assessment and controlled penetration testing.',
    details: [
      'Segmented virtual network with attacker, workstation and server subnets.',
      'Practice flow: recon → enumeration → assessment → documented findings.',
      'Everything runs offline in a sandbox — no real-world targets.',
    ],
    tags: ['Kali Linux', 'Nmap', 'Burp Suite', 'Metasploit'],
    image: '/images/projects/red-team-lab.png',
    imageAlt: 'A laptop terminal and small server rack glowing violet in a dark room',
    status: 'sample',
  },
  {
    id: '02',
    title: 'NETWORK INTELLIGENCE',
    category: 'NETWORK SECURITY',
    description:
      'An exploration of network discovery, packet analysis, network protocols and security assessment.',
    details: [
      'Capturing and dissecting traffic to understand protocol behaviour.',
      'Mapping devices and services on a controlled home network.',
      'Notes on spotting anomalies and insecure configurations.',
    ],
    tags: ['Wireshark', 'Linux', 'Networking'],
    image: '/images/projects/network-intelligence.png',
    imageAlt: 'Close-up of a network switch with glowing blue port lights',
    status: 'sample',
  },
  {
    id: '03',
    title: 'DIGITAL IDENTITY',
    category: 'CREATIVE PROJECT',
    description:
      'An experiment in personal branding, digital identity, photography and creative direction.',
    details: [
      'Defining a visual language across photos, colour and type.',
      'Directing self-portrait sessions with projected light.',
      'This website is one of the outputs.',
    ],
    tags: ['Photography', 'Art Direction', 'Branding'],
    image: '/images/projects/digital-identity.png',
    imageAlt: 'A figure lit by magenta projector light with glitch patterns',
    status: 'sample',
  },
  {
    id: '04',
    title: 'CONTENT LAB',
    category: 'CONTENT CREATION',
    description:
      'An exploration of digital storytelling, short-form content, editing and creative communication.',
    details: [
      'Short-form experiments on tech, security and creative process.',
      'Learning pacing, hooks, colour grading and sound design.',
      'Iterating weekly and documenting what works.',
    ],
    tags: ['Video Editing', 'Storytelling', 'Short-form'],
    image: '/images/projects/content-lab.png',
    imageAlt: 'A camera on a tripod in front of a pink ring light and editing monitor',
    status: 'sample',
  },
]
