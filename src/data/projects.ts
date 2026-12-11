
export interface AnalyticsProject {
  id: string
  title: string
  category: 'excel' | 'power-bi' | 'sql' | 'python'
  subtitle: string
  description: string

  // Project purpose
  businessProblem: string
  objectives: string[]

  // Dataset information
  dataset: {
    name: string
    source: string
    rows?: number
    columns?: number
  }

  // Technical implementation
  tools: string[]
  dataPreparation: string[]
  analysis: string[]
  methodology: string[]

  // Business outcomes
  findings: string[]
  recommendations: string[]

  // Project evidence
  screenshots: string[]
  videoUrl: string
  githubUrl: string

  // Project progress
  status: 'planned' | 'in-progress' | 'completed'
}

export const projects: AnalyticsProject[] = [
  {
    id: 'nike-sales-analysis',
    title: 'Nike Sales Analysis',
    category: 'excel',
    subtitle: 'Retail Performance & Sales Intelligence',

    description:
      'An Excel-based retail sales analysis project focused on exploring sales performance and identifying business insights.',

    businessProblem:
      'To be defined when the dataset and business requirements have been examined.',

    objectives: [],

    dataset: {
      name: 'Nike Retail Sales Dataset',
      source: '',
    },

    tools: [
      'Microsoft Excel',
      'Pivot Tables',
      'Charts',
      'Data Cleaning',
    ],

    dataPreparation: [],

    analysis: [],

    methodology: [],

    findings: [],

    recommendations: [],

    screenshots: [],

    videoUrl: '/videos/nike-analysis.mp4',
    githubUrl: '',

    status: 'planned',
  },
]
