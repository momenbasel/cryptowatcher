import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface WatchlistState {
  ids: string[]
  toggle: (id: string) => void
  has: (id: string) => boolean
  clear: () => void
}

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set, get) => ({
      ids: [],

      toggle: (id: string) =>
        set((state) => ({
          ids: state.ids.includes(id)
            ? state.ids.filter((i) => i !== id)
            : [...state.ids, id],
        })),

      has: (id: string) => get().ids.includes(id),

      clear: () => set({ ids: [] }),
    }),
    { name: 'cw-watchlist' }
  )
)
