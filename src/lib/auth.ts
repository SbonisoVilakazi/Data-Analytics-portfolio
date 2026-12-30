
import { supabase } from './supabase'

export async function signInAdmin(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    throw error
  }

  const { data: isAdmin, error: adminError } = await supabase.rpc(
    'is_portfolio_admin'
  )

  if (adminError || !isAdmin) {
    await supabase.auth.signOut()
    throw new Error('This account is not authorised to access the admin dashboard.')
  }

  return data
}

export async function signOutAdmin() {
  const { error } = await supabase.auth.signOut()

  if (error) {
    throw error
  }
}

export async function checkAdminSession() {
  const { data: { session }, error } = await supabase.auth.getSession()

  if (error || !session) {
    return false
  }

  const { data: isAdmin, error: adminError } = await supabase.rpc(
    'is_portfolio_admin'
  )

  return !adminError && isAdmin === true
}
