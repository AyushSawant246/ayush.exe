export type SocialLink = {
  label: 'EMAIL' | 'INSTAGRAM' | 'LINKEDIN' | 'GITHUB'
  handle: string
  href: string
}

/** Replace with your real handles. */
export const socials: SocialLink[] = [
  { label: 'EMAIL', handle: 'hello@yourname.dev', href: 'mailto:hello@yourname.dev' },
  { label: 'INSTAGRAM', handle: '@yourname', href: 'https://instagram.com/yourname' },
  { label: 'LINKEDIN', handle: '/in/yourname', href: 'https://linkedin.com/in/yourname' },
  { label: 'GITHUB', handle: '@yourname', href: 'https://github.com/yourname' },
]

export const navLinks = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'WORK', href: '#work' },
  { label: 'PHOTOS', href: '#photos' },
  { label: 'CONTACT', href: '#contact' },
] as const
