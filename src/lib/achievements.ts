
import { supabase } from './supabase'
import type { Achievement } from '../types/achievement'

export interface AchievementWithImage extends Achievement {
  imageUrl: string | null
}

const BUCKET_NAME = 'certificate-images'

export async function getAdminAchievements(): Promise<AchievementWithImage[]> {
  const { data, error } = await supabase
    .from('achievements')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    throw error
  }

  const achievements = (data ?? []) as Achievement[]

  return Promise.all(
    achievements.map(async (achievement) => {
      if (!achievement.image_path) {
        return {
          ...achievement,
          imageUrl: null,
        }
      }

      const { data: imageData, error: imageError } = await supabase
        .storage
        .from(BUCKET_NAME)
        .createSignedUrl(achievement.image_path, 3600)

      return {
        ...achievement,
        imageUrl: imageError ? null : imageData.signedUrl,
      }
    })
  )
}


export async function getPublishedAchievements(): Promise<AchievementWithImage[]> {
  const { data, error } = await supabase
    .from('achievements')
    .select('*')
    .eq('is_published', true)
    .order('achievement_date', { ascending: false })

  if (error) {
    throw error
  }

  const achievements = (data ?? []) as Achievement[]

  return Promise.all(
    achievements.map(async (achievement) => {
      if (!achievement.image_path) {
        return {
          ...achievement,
          imageUrl: null,
        }
      }

      const { data: imageData, error: imageError } = await supabase
        .storage
        .from(BUCKET_NAME)
        .createSignedUrl(achievement.image_path, 3600)

      return {
        ...achievement,
        imageUrl: imageError ? null : imageData.signedUrl,
      }
    })
  )
}
