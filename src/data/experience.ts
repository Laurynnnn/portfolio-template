/** Professional experience, grouped by organisation. */

export interface ExperienceRole {
  title: string
  period: string
  summary?: string
  responsibilities: string[]
  technologies?: string[]
}

export interface ExperienceOrg {
  id: string
  organisation: string
  location?: string
  industry?: string
  overview: string
  note?: string
  roles: ExperienceRole[]
}

export const experience: ExperienceOrg[] = [
  {
    id: 'streamline',
    organisation: 'Streamline Health Tech / Streamline Health Ltd.',
    location: 'Kampala, Uganda',
    industry: 'Digital Health / Health Technology',
    overview:
      'My overall experience at Streamline has involved contributing to digital health products used across different healthcare facilities. The work sits within a broader EMR and related product ecosystem.',
    note: 'The early software development and business intelligence roles overlapped as those responsibilities developed during the same period. They are shown here as distinct positions, not as a sequence of promotions.',
    roles: [
      {
        title: 'Intern Software Developer',
        period: 'July 2024 – November 2024',
        responsibilities: [
          'Developing internal application tools using Laravel and PHP.',
          'Supporting software development activities.',
          'Working on application functionality and maintenance.',
          'Learning and applying software engineering practices in a professional environment.',
        ],
        technologies: ['Laravel', 'PHP'],
      },
      {
        title: 'Junior BI Analyst Intern',
        period: 'November 2024 – March 2025',
        responsibilities: [
          'Working with MySQL and Power BI to develop healthcare reports and dashboards.',
          'Supporting data validation and reporting processes.',
          'Transforming structured healthcare data into meaningful reports and visualisations.',
          'Supporting business intelligence and data analysis activities.',
          'Working with data to support reporting and information needs.',
        ],
        technologies: ['MySQL', 'Power BI'],
      },
      {
        title: 'Junior Software Developer (Contract)',
        period: 'April 2025 – December 2025',
        responsibilities: [
          'Developing and maintaining application features using Laravel and PHP.',
          'Working on data processing and reporting functionality.',
          'Implementing data visualisations using Chart.js and QuickChart.',
          'Supporting backend functionality and application improvements.',
          'Debugging and maintaining existing application features.',
          'Collaborating with team members during development and testing.',
        ],
        technologies: ['Laravel', 'PHP', 'Chart.js', 'QuickChart'],
      },
      {
        title: 'Software Developer',
        period: 'January 2026 – Present',
        summary:
          'This role combines software development with analytics and product-related responsibilities.',
        responsibilities: [
          'Developing and maintaining application features and modules within digital health products.',
          'Working on data processing, reporting and analytics-related functionality.',
          'Contributing to the development and improvement of the Streamline SNAP analytics module.',
          'Participating in requirements discussions and product development.',
          'Supporting testing, debugging and maintenance.',
          'Collaborating with different teams to improve product functionality and usability.',
          'Contributing to the development of features that support the use and interpretation of healthcare data.',
        ],
      },
    ],
  },
  {
    id: 'nft-consult',
    organisation: 'NFT Consult',
    overview:
      'An earlier professional experience that contributed to my software engineering foundation.',
    roles: [
      {
        title: 'Junior Software Developer Intern',
        period: 'June 2023 – October 2023',
        responsibilities: [
          'Contributed to application development projects.',
          'Worked on Learning Management System functionality.',
          'Contributed to Lunch Menu and Service Subscription applications.',
          'Worked with Django and Python.',
          'Supported development and maintenance activities.',
          'Gained exposure to WordPress and GitHub-based development workflows.',
        ],
        technologies: ['Python', 'Django', 'WordPress', 'GitHub'],
      },
    ],
  },
]
