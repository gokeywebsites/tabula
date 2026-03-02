export const SITE = {
  name: 'TABULA',
  title: 'TABULA — The Discipline of Reduction',
  description: 'An ultra-minimalist exploration of purity and negative space.',
  url:
    (typeof process !== 'undefined' && process.env.SITE_URL) ||
    'https://example.com',
  twitterHandle: '@tabula',
  socials: {
    twitter: 'https://twitter.com/tabula',
    instagram: 'https://instagram.com/tabula',
    linkedin: 'https://www.linkedin.com/company/tabula',
    dribbble: 'https://dribbble.com/tabula',
  },
  image: {
    src: '/favicon.svg',
    alt: 'TABULA logo',
  },
} as const;

export type SiteConfig = typeof SITE;
