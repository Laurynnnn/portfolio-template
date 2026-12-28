/** Core identity, contact details, and homepage copy. */

export type SocialId = 'linkedin' | 'substack' | 'medium' | 'github'

export interface SocialLink {
  id: SocialId
  label: string
  href: string
}

export const profile = {
  name: 'Kantono Lauryn Laeticia',
  title: 'Software Engineer | Health Data, Business Intelligence & Product Development',
  headline: 'Building digital products. Making sense of data. Creating meaningful impact.',
  positioning:
    'Software Engineer working at the intersection of health data science, analytics and product development.',
  intro: [
    'I am a Software Engineer whose work brings together software development, healthcare data analytics and product development. I contribute to building and improving digital health products, developing application features, and creating reporting and visualisation tools that make healthcare data more useful. My work also involves understanding product requirements, testing features and contributing to improvements that respond to user and operational needs.',
    'I am particularly interested in what happens beyond collecting data: analysing it, uncovering patterns and communicating insights that can support better decisions. This is what continues to draw me towards data science, analytics and the practical application of AI in product development.',
  ],
  email: 'laurynkantono@gmail.com',
  photo: '/portrait.jpg',
  photoAlt: 'Portrait of Kantono Lauryn Laeticia',
  /** Set to a file in /public, e.g. '/Lauryn-Kantono-CV.pdf', when a CV is available. */
  cv: '',
  location: 'Uganda',

  seo: {
    title: 'Kantono Lauryn Laeticia | Software Engineer, Health Data, Business Intelligence & Product Development',
    description:
      'Explore the professional portfolio of Kantono Lauryn Laeticia, a Software Engineer with experience in software development, health data analytics, business intelligence and digital product development.',
    url: 'https://lauryns-portfolio.vercel.app/',
  },

  hero: {
    labels: ['Software Engineering', 'Health Data', 'Analytics', 'Product Development'],
    ctaPrimary: { label: 'Explore My Work', href: '#projects' },
    ctaSecondary: { label: 'See Experience', href: '#experience' },
  },

  about: {
    heading: 'A software engineer interested in what data can tell us',
    body: [
      'I am a Software Engineer with an interest in how technology and data can be used to inform better decisions.',
      'My professional experience has taken me across software development, business intelligence and digital product development, particularly within the digital health space.',
      'Through my work, I have had the opportunity to contribute to software features, healthcare reporting functionality, analytics modules and product improvements. These experiences have shaped my interest in looking beyond how systems are built to also understanding the information they generate and the insights that can be drawn from it.',
      'I enjoy working at the intersection of technology, data and people: building useful products, making sense of information and communicating insights in ways that support decision-making.',
      'I am continuing to develop my interests in data science, analytics and applied AI while building on my foundation in software engineering.',
    ],
    background:
      'I studied Software Engineering at Makerere University. My professional journey has involved working on software development projects and digital health products. At Streamline Health Tech, I gained experience across different functions, progressing through software development and business intelligence responsibilities. This work exposed me to different stages of digital product development, including requirements discussions, software development, data processing, reporting, testing, maintenance and product improvements.',
    continuing:
      'I am continuing to develop my interests in data science, analytics and applied AI while building on my foundation in software engineering.',
  },

  outsideWork: {
    heading: 'Beyond the Code',
    intro:
      'Outside of professional work, I spend time on interests that sit close to how I think and communicate.',
    items: [
      'Reading',
      'Writing and communication',
      'Public speaking',
      'Community engagement',
      'Technology and emerging applications of AI',
    ],
  },

  interests: {
    heading: "What I'm Exploring",
    intro:
      'I am still learning, and I want that to be visible. These are areas I am continuing to explore, building on my software engineering foundation rather than claiming mastery of them.',
    note: 'I am particularly interested in the relationship between data and communication: not simply analysing information, but making insights understandable and useful to the people making decisions.',
    items: [
      {
        title: 'Health Data Science',
        text: 'Understanding how healthcare information is collected, organised and used to support better decisions.',
      },
      {
        title: 'Data Analytics and Insight Communication',
        text: 'Turning structured data into reports, visualisations and explanations that people can actually use.',
      },
      {
        title: 'Artificial Intelligence and its practical applications',
        text: 'Exploring how AI can support analysis, decision-making and digital product development in practical ways.',
      },
      {
        title: 'Product Management',
        text: 'Learning how user needs, requirements and technical work come together in a useful product.',
      },
      {
        title: 'Data-driven decision-making',
        text: 'Looking at how information from digital systems can inform clearer, more grounded choices.',
      },
      {
        title: 'Technology and digital transformation',
        text: 'Following how organisations adopt digital tools and what that means for the people who use them.',
      },
    ],
  },

  contact: {
    heading: "Let's connect",
    body: 'Interested in working together, exchanging ideas or discussing opportunities around technology, data and digital products? I would be happy to connect.',
  },

  socials: [
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/laurynkantono/' },
    { id: 'github', label: 'GitHub', href: 'https://github.com/Laurynnnn' },
    { id: 'substack', label: 'Substack', href: 'https://substack.com/@laurynlela26' },
    { id: 'medium', label: 'Medium', href: 'https://medium.com/@laurielae' },
  ] as SocialLink[],
} as const

export const primarySocials = profile.socials.filter(
  (social) => social.id === 'linkedin' || social.id === 'github',
)
