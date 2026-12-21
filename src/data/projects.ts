/** Selected projects and professional contributions. */

export type ProjectVisualId = 'analytics' | 'emr' | 'mental-health' | 'mindbridge' | 'nft'

export interface Project {
  id: string
  title: string
  category: string
  description: string
  contributions: string[]
  technologies: string[]
  demonstrates: string[]
  visual: ProjectVisualId
  kind: 'professional' | 'academic' | 'internship'
  availability: string
  context?: string
}

/** Work, academic and internship projects shown in Selected work. */
export const projects: Project[] = [
  {
    id: 'healthcare-analytics',
    title: 'Healthcare Analytics and Business Intelligence',
    category: 'Data Analytics / Business Intelligence',
    description:
      'Contributions to the development of reporting, analytics and business intelligence functionality within a digital health ecosystem.',
    contributions: [
      'Working on healthcare data processing and reporting functionality.',
      'Developing and improving data visualisations.',
      'Supporting analytics and reporting modules.',
      'Working with structured healthcare data.',
      'Contributing to functionality that supports reporting and interpretation of information.',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'Power BI', 'Chart.js', 'QuickChart'],
    demonstrates: [
      'Data handling',
      'Business intelligence',
      'Data visualisation',
      'Software development',
      'Healthcare data reporting',
    ],
    visual: 'analytics',
    kind: 'professional',
    availability:
      'Professional contribution. Further implementation details are not publicly available.',
    context:
      'This work forms part of Streamline Health Tech’s broader digital health products. It is presented here as a team contribution, not as a standalone public product.',
  },
  {
    id: 'digital-health-emr',
    title: 'Digital Health EMR Development',
    category: 'Software Engineering / Digital Health',
    description:
      'Contributions to the development and improvement of features within an Electronic Medical Records platform used across multiple healthcare facilities.',
    contributions: [
      'Developing and maintaining software features.',
      'Supporting data processing and reporting functionality.',
      'Participating in requirements discussions.',
      'Supporting testing and application maintenance.',
      'Contributing to product improvements.',
      'Collaborating with team members during development.',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    demonstrates: [
      'Working on a real software product',
      'Feature development and maintenance',
      'Understanding how application features fit into a wider digital health system',
    ],
    visual: 'emr',
    kind: 'professional',
    availability:
      'Professional contribution. Further implementation details are not publicly available.',
    context:
      'These contributions sit within a wider Electronic Medical Records platform developed by a team. They do not represent sole ownership of the product.',
  },
  {
    id: 'mental-health-reporting',
    title: 'Mental Health Data and Reporting',
    category: 'Health Data Analytics / Data Visualisation',
    description:
      'Contributions to reporting and data visualisation functionality supporting the organisation and interpretation of mental health-related data.',
    contributions: [
      'Working with structured mental health-related data.',
      'Supporting reporting functionality and data organisation.',
      'Working with reporting categories and visualisations.',
      'Supporting dashboard development and reporting outputs.',
    ],
    technologies: ['SQL', 'Apache Superset', 'QuickChart'],
    demonstrates: [
      'Health data analytics',
      'Reporting structure',
      'Data visualisation',
    ],
    visual: 'mental-health',
    kind: 'professional',
    availability:
      'Professional contribution. Further implementation details are not publicly available.',
    context:
      'No patient records, confidential dashboard screenshots or facility-specific details are included.',
  },
  {
    id: 'mindbridge',
    title: 'MindBridge',
    category: 'Mental Health Technology / Virtual Reality',
    description:
      'An undergraduate final-year project exploring mental health support through a mobile application and virtual reality-based experiences.',
    contributions: [
      'Documentation and data collection.',
      'Contributing to virtual reality development.',
      'Working with Unity and Meta Quest 3.',
      'Participating in the development of the project’s technical components.',
    ],
    technologies: ['Unity', 'C#', 'Meta Quest 3'],
    demonstrates: [
      'Academic project work',
      'Documentation and data collection',
      'Virtual reality development',
    ],
    visual: 'mindbridge',
    kind: 'academic',
    availability: 'Academic project. Not a commercially deployed product.',
    context:
      'MindBridge was completed as an undergraduate final-year project at Makerere University.',
  },
  {
    id: 'nft-consult-projects',
    title: 'NFT Consult Development Projects',
    category: 'Software Engineering',
    description:
      'Selected contributions to application development projects involving learning management, service subscriptions and digital solutions.',
    contributions: [
      'Supporting application development.',
      'Working on application features.',
      'Participating in software maintenance.',
      'Working with backend technologies and content management systems.',
    ],
    technologies: ['Python', 'Django', 'WordPress', 'GitHub'],
    demonstrates: [
      'Application development',
      'Backend work',
      'Software maintenance',
    ],
    visual: 'nft',
    kind: 'internship',
    availability: 'Internship contributions. Public repositories or live links are not listed here.',
    context:
      'This work was completed during a Junior Software Developer internship at NFT Consult.',
  },
]

/** Personal projects. Add entries here when the project details are available. */
export const personalProjects: Project[] = []
