import { supabase } from './supabase'
import type { AnalyticsProject, ProjectWithImages } from '../types/project'

const BUCKET_NAME = 'project-images'

async function attachProjectImages(
  project: AnalyticsProject
): Promise<ProjectWithImages> {
  const imageResults = await Promise.all(
    (project.screenshots ?? []).map(async (imagePath) => {
      const { data, error } = await supabase
        .storage
        .from(BUCKET_NAME)
        .createSignedUrl(imagePath, 3600)

      return error ? null : data.signedUrl
    })
  )

  return {
    ...project,
    imageUrls: imageResults.filter((url): url is string => url !== null),
  }
}

export async function getAdminProjects(): Promise<ProjectWithImages[]> {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: false })

  if (error) throw error

  return Promise.all(
    ((data ?? []) as AnalyticsProject[]).map(attachProjectImages)
  )
}

export async function getPublishedProjects(): Promise<ProjectWithImages[]> {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('is_published', true)
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: false })

  if (error) throw error

  return Promise.all(
    ((data ?? []) as AnalyticsProject[]).map(attachProjectImages)
  )
}

export async function getProjectBySlug(
  slug: string,
  includeDrafts = false
): Promise<ProjectWithImages | null> {
  let query = supabase
    .from('projects')
    .select('*')
    .eq('slug', slug)

  if (!includeDrafts) {
    query = query.eq('is_published', true)
  }

  const { data, error } = await query.maybeSingle()

  if (error) throw error
  if (!data) return null

  return attachProjectImages(data as AnalyticsProject)
}
