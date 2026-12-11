
import { siPython } from 'simple-icons'

export const categories = [
  {
    id: 'excel',
    name: 'Microsoft Excel',
    shortName: 'EXCEL',
    description: 'Spreadsheets, financial analysis and data modelling.',
    icon: null,
    color: '#21A366',
    projects: [
      {
        id: 'nike-sales-analysis',
        title: 'Nike Sales Analysis',
        description: 'Retail sales analysis and business performance insights.',
        tools: ['Excel', 'Pivot Tables', 'Charts'],
      },
    ],
  },
  {
    id: 'power-bi',
    name: 'Power BI',
    shortName: 'POWER BI',
    description: 'Interactive dashboards and business intelligence.',
    icon: null,
    color: '#F2C811',
    projects: [],
  },
  {
    id: 'sql',
    name: 'SQL',
    shortName: 'SQL',
    description: 'Database querying, joins and data exploration.',
    icon: null,
    color: '#38A5D6',
    projects: [],
  },
  {
    id: 'python',
    name: 'Python',
    shortName: 'PYTHON',
    description: 'Data cleaning, exploration and analytical programming.',
    icon: siPython,
    color: '#3776AB',
    projects: [],
  },
]
