/** Site content — edit this file to personalize the portfolio template. */

export type WorkCategory = 'software' | 'data' | 'writing'

export interface Project {
  id: string
  title: string
  description: string
  category: WorkCategory
  tags: string[]
  link?: string
  year: string
}

export interface Article {
  id: string
  title: string
  excerpt: string
  source: 'Medium' | 'Substack' | 'WordPress' | string
  date: string
  url: string
}

export type SocialId = 'linkedin' | 'instagram' | 'substack' | 'medium' | 'github'

export interface SocialLink {
  id: SocialId
  label: string
  href: string
}

export interface SkillGroup {
  title: string
  items: string[]
}

export const site = {
  name: 'Kantono Lauryn Laeticia',
  role: 'Data · Product · Impact',
  tagline:
    'Turning technology-collected data into insights and solutions — especially where better decisions can improve healthcare outcomes.',
  email: 'hello@kantono.dev',
  /** Drop your photo in /public and set the path, e.g. '/portrait.jpg'. Leave empty for placeholder. */
  photo: '/portrait.jpg',
  photoAlt: 'Portrait of Kantono Lauryn Laeticia',

  /** Top announcement bar — set enabled: false to hide */
  banner: {
    enabled: true,
    message: 'Open to data & healthcare collaborations',
    ctaLabel: 'Get in touch',
    ctaHref: '#contact',
  },

  hero: {
    ctaPrimary: { label: 'View my work', href: '#data' },
    ctaSecondary: { label: 'Work with me', href: '#contact' },
    connectLabel: 'Connect with me',
  },

  socials: [
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/laurynkantono/' },
    { id: 'github', label: 'GitHub', href: 'https://github.com/Laurynnnn' },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/laurynlela26/' },
    { id: 'substack', label: 'Substack', href: 'https://substack.com/@laurynlela26' },
    { id: 'medium', label: 'Medium', href: 'https://medium.com/@laurielae' },
  ] as SocialLink[],

  about: {
    heading: 'Driven by insight and impact',
    body: [
      'I’m a software engineer passionate about using data to drive better decisions and transforming data collected through technology into meaningful insights, visualizations, and solutions that support improved outcomes, especially in healthcare.',
      'I enjoy building software with a product mindset — understanding people’s needs, designing useful solutions, and creating meaningful impact. Beyond my professional interests, I’m a proud Rotaractor, and I’m passionate about service, leadership, and contributing to positive impact within communities.',
    ],
  },

  sections: {
    data: {
      label: 'Data',
      title: 'Insights from numbers',
      lead: 'Analysis, visualizations, and models — turning raw data into decisions that matter, especially in healthcare.',
    },
    software: {
      label: 'Software',
      title: 'Products that ship',
      lead: 'Interfaces and systems built with a product mindset — useful, thoughtful, and designed for real people.',
    },
    writing: {
      label: 'Writing',
      title: 'Notes & articles',
      lead: 'Casual pieces from Medium, Substack, and WordPress — a secondary passion alongside data and product work.',
    },
  },

  projects: [
    {
      id: '1',
      title: 'Pulse Dashboard',
      description:
        'Real-time product analytics UI with role-based views and calm, readable charts.',
      category: 'software',
      tags: ['React', 'TypeScript', 'API'],
      link: '#',
      year: '2025',
    },
    {
      id: '2',
      title: 'Retail Cohort Study',
      description:
        'Explored retention cohorts and seasonality for a mid-size retailer using Python notebooks.',
      category: 'data',
      tags: ['Python', 'Pandas', 'Visualization'],
      link: '#',
      year: '2025',
    },
    {
      id: '3',
      title: 'Notes on Shipping Slowly',
      description:
        'A short essay on pace, craft, and why fewer features sometimes win.',
      category: 'writing',
      tags: ['Essay', 'Product'],
      link: '#',
      year: '2024',
    },
    {
      id: '4',
      title: 'Portfolio Template',
      description:
        'This site — a clean, config-driven React template for multi-craft portfolios.',
      category: 'software',
      tags: ['React', 'Vite', 'Design'],
      link: '#template',
      year: '2026',
    },
    {
      id: '7',
      title: 'Care Pathway Tracker',
      description:
        'A lightweight tool for tracking patient pathways and surfacing care milestones for clinical teams.',
      category: 'software',
      tags: ['React', 'Node.js', 'Healthcare'],
      link: '#',
      year: '2024',
    },
    {
      id: '5',
      title: 'Churn Signal Model',
      description:
        'Lightweight classification pipeline to surface early churn risk from usage events.',
      category: 'data',
      tags: ['scikit-learn', 'SQL', 'ETL'],
      link: '#',
      year: '2024',
    },
    {
      id: '6',
      title: 'Learning in Public',
      description:
        'A Substack series documenting the jump from engineering into data work.',
      category: 'writing',
      tags: ['Substack', 'Career'],
      link: '#',
      year: '2024',
    },
  ] as Project[],

  articles: [
    {
      id: 'a1',
      title: 'What notebooks taught me about product sense',
      excerpt: 'Data work sharpened how I ask questions before I write a single line of UI.',
      source: 'Medium',
      date: 'Mar 2025',
      url: 'https://medium.com',
    },
    {
      id: 'a2',
      title: 'A calm stack for side projects',
      excerpt: 'Tools I reach for when I want to ship without ceremony.',
      source: 'Substack',
      date: 'Jan 2025',
      url: 'https://substack.com',
    },
    {
      id: 'a3',
      title: 'Reading charts like a designer',
      excerpt: 'Hierarchy, whitespace, and honesty in how we show numbers.',
      source: 'WordPress',
      date: 'Nov 2024',
      url: 'https://wordpress.com',
    },
  ] as Article[],

  skills: [
    {
      title: 'Data',
      items: ['Python', 'SQL', 'Pandas', 'Visualization', 'Basic ML'],
    },
    {
      title: 'Engineering',
      items: ['React', 'TypeScript', 'Node.js', 'REST & APIs', 'Git'],
    },
    {
      title: 'Writing & tools',
      items: ['Technical essays', 'Documentation', 'Figma', 'Vercel'],
    },
  ] as SkillGroup[],

  template: {
    heading: 'Use this portfolio',
    body: 'This template is built for people who work across data, product, and writing. Swap the content file, drop in your photo, and deploy to Vercel in minutes.',
    ctaLabel: 'Get the template',
    ctaHref: '#', // e.g. Gumroad / Lemon Squeezy link
    priceHint: 'Personal license available',
  },

  contact: {
    heading: 'Let’s talk',
    body: 'Open to collaborations on data-driven products, healthcare insights, and work that creates real community impact.',
  },
} as const
