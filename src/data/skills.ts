/** Skills grouped by category. No proficiency scores. */

export interface SkillGroup {
  id: string
  title: string
  items: string[]
  emerging?: boolean
  note?: string
}

export const skills: SkillGroup[] = [
  {
    id: 'engineering',
    title: 'Software Engineering and Development',
    items: [
      'PHP',
      'Laravel',
      'Python',
      'Django',
      'JavaScript',
      'React',
      'MySQL',
      'Git',
      'GitHub',
      'HTML',
      'CSS',
    ],
    note: 'React is also a technology I am currently using to develop this portfolio.',
  },
  {
    id: 'analytics',
    title: 'Data Analytics and Business Intelligence',
    items: [
      'SQL',
      'MySQL',
      'Power BI',
      'Apache Superset',
      'Data Analysis',
      'Data Visualisation',
      'Business Intelligence',
      'Healthcare Data Reporting',
      'Data Validation',
    ],
  },
  {
    id: 'reporting',
    title: 'Reporting and Visualisation',
    items: ['Chart.js', 'QuickChart', 'Power BI', 'Apache Superset'],
  },
  {
    id: 'product',
    title: 'Product Development',
    items: [
      'Requirements Gathering',
      'Product Documentation',
      'User Acceptance Testing',
      'Product Testing',
      'Product Improvement',
      'Cross-functional Collaboration',
      'Technical Troubleshooting',
    ],
  },
  {
    id: 'emerging',
    title: 'Emerging Interests',
    items: [
      'Data Science',
      'Applied Artificial Intelligence',
      'AI Product Management',
      'Advanced Data Analytics',
    ],
    emerging: true,
    note: 'Areas I am continuing to explore. These are distinct from the professional experience listed above.',
  },
]
