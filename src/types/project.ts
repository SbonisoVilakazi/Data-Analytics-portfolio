export type ProjectCategory = 'excel' | 'power-bi' | 'sql' | 'python'

export type ProjectStatus = 'planned' | 'in-progress' | 'completed'

export interface ProjectDataset {
  name: string
  source: string
  rows?: number
  columns?: number
}

export interface AnalyticsProject {
  id: string
  title: string
  slug: string
  category: ProjectCategory
  subtitle: string
  description: string
  business_problem: string
  objectives: string[]
  dataset: ProjectDataset
  tools: string[]
  data_preparation: string[]
  analysis: string[]
  methodology: string[]
  findings: string[]
  recommendations: string[]
  screenshots: string[]
  video_url: string
  github_url: string
  download_url: string
  progress_status: ProjectStatus
  is_published: boolean
  display_order: number
  created_at: string
  updated_at: string
}

export interface ProjectWithImages extends AnalyticsProject {
  imageUrls: string[]
}
