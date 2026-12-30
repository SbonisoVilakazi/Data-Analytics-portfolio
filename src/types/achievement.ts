
export interface Achievement {
  id: string
  title: string
  issuer: string
  achievement_date: string | null
  caption: string
  image_path: string | null
  verification_url: string | null
  is_published: boolean
  created_at: string
  updated_at: string
}

export interface AchievementFormData {
  title: string
  issuer: string
  achievement_date: string
  caption: string
  verification_url: string
  is_published: boolean
  image: File | null
}
