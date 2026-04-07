import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { PortfolioEntry } from '@/types'

interface PortfolioState {
  entries: PortfolioEntry[]
  addEntry: (entry: Omit<PortfolioEntry, 'id'>) => void
  removeEntry: (id: string) => void
  updateEntry: (id: string, updates: Partial<PortfolioEntry>) => void
  clearAll: () => void
}

export const usePortfolioStore = create<PortfolioState>()(
  persist(
    (set) => ({
      entries: [],

      addEntry: (entry) =>
        set((state) => ({
          entries: [
            ...state.entries,
            { ...entry, id: crypto.randomUUID() },
          ],
        })),

      removeEntry: (id) =>
        set((state) => ({
          entries: state.entries.filter((e) => e.id !== id),
        })),

      updateEntry: (id, updates) =>
        set((state) => ({
          entries: state.entries.map((e) =>
            e.id === id ? { ...e, ...updates } : e
          ),
        })),

      clearAll: () => set({ entries: [] }),
    }),
    { name: 'cw-portfolio' }
  )
)
