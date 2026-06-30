import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Profile {
  id: string
  name: string
  avatar: string
  grade: number
  createdAt: number
}

export const AVATARS = ['🦉', '🐱', '🐶', '🐰', '🦄', '🐼', '🐸', '🦁', '🐯', '🐵']

/** Id used to migrate single-profile data saved before multi-profile support existed. */
export const LEGACY_PROFILE_ID = 'legacy'

function detectLegacyProfile(): Profile | null {
  try {
    const raw = localStorage.getItem('english-quest-progress')
    if (!raw) return null
    const parsed = JSON.parse(raw)
    const results = parsed?.state?.results
    if (results && Object.keys(results).length > 0) {
      return { id: LEGACY_PROFILE_ID, name: '我的学习记录', avatar: '🦉', grade: 1, createdAt: Date.now() }
    }
  } catch {
    // ignore malformed legacy data
  }
  return null
}

interface ProfileState {
  profiles: Profile[]
  activeProfileId: string | null
  addProfile: (name: string, avatar: string, grade: number) => string
  removeProfile: (id: string) => void
  renameProfile: (id: string, name: string) => void
  setActiveProfile: (id: string) => void
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set, get) => ({
      profiles: [],
      activeProfileId: null,
      addProfile: (name, avatar, grade) => {
        const id = crypto.randomUUID()
        const profile: Profile = { id, name, avatar, grade, createdAt: Date.now() }
        set((state) => ({ profiles: [...state.profiles, profile], activeProfileId: id }))
        return id
      },
      removeProfile: (id) =>
        set((state) => {
          const profiles = state.profiles.filter((p) => p.id !== id)
          const activeProfileId =
            state.activeProfileId === id ? (profiles[0]?.id ?? null) : state.activeProfileId
          return { profiles, activeProfileId }
        }),
      renameProfile: (id, name) =>
        set((state) => ({
          profiles: state.profiles.map((p) => (p.id === id ? { ...p, name } : p)),
        })),
      setActiveProfile: (id) => {
        if (get().profiles.some((p) => p.id === id)) set({ activeProfileId: id })
      },
    }),
    {
      name: 'english-quest-profiles',
      onRehydrateStorage: () => (state) => {
        if (state && state.profiles.length === 0) {
          const legacy = detectLegacyProfile()
          if (legacy) {
            useProfileStore.setState({ profiles: [legacy], activeProfileId: legacy.id })
          }
        }
      },
    },
  ),
)
