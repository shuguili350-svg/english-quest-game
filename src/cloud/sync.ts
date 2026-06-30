import { supabase } from './supabaseClient'
import type { LevelResult } from '../types'
import type { Profile } from '../store/profileStore'
import type { ReviewItem } from '../store/reviewStore'
import type { StreakSnapshot } from '../store/streakStore'

const TABLE = 'progress_sync'

export interface ProfileSyncData {
  results: Record<string, LevelResult>
  reviewItems: Record<string, ReviewItem>
  streak: StreakSnapshot
}

export interface SyncPayload {
  profiles: Profile[]
  byProfile: Record<string, ProfileSyncData>
}

function requireClient() {
  if (!supabase) throw new Error('Supabase is not configured')
  return supabase
}

/** Sends a magic sign-in link to the given email address. */
export async function sendSignInLink(email: string): Promise<void> {
  const client = requireClient()
  const { error } = await client.auth.signInWithOtp({ email })
  if (error) throw error
}

export async function signOut(): Promise<void> {
  const client = requireClient()
  const { error } = await client.auth.signOut()
  if (error) throw error
}

export async function getCurrentEmail(): Promise<string | null> {
  const client = requireClient()
  const { data } = await client.auth.getSession()
  return data.session?.user.email ?? null
}

/** Uploads the local snapshot (all learner profiles), overwriting whatever was previously stored for this user. */
export async function pushProgress(payload: SyncPayload): Promise<void> {
  const client = requireClient()
  const { data: sessionData } = await client.auth.getSession()
  const userId = sessionData.session?.user.id
  if (!userId) throw new Error('Not signed in')

  const { error } = await client
    .from(TABLE)
    .upsert({ user_id: userId, data: payload, updated_at: new Date().toISOString() })
  if (error) throw error
}

/** Downloads the cloud snapshot (all learner profiles) for the signed-in user, or null if none exists yet. */
export async function pullProgress(): Promise<SyncPayload | null> {
  const client = requireClient()
  const { data: sessionData } = await client.auth.getSession()
  const userId = sessionData.session?.user.id
  if (!userId) throw new Error('Not signed in')

  const { data, error } = await client
    .from(TABLE)
    .select('data')
    .eq('user_id', userId)
    .maybeSingle()
  if (error) throw error
  return (data?.data as SyncPayload | undefined) ?? null
}
