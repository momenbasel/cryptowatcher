import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Currency } from '@/types'

interface SettingsState {
  currency: Currency
  darkMode: boolean
  setCurrency: (currency: Currency) => void
  toggleTheme: () => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      currency: 'usd',
      darkMode: true,

      setCurrency: (currency) => set({ currency }),

      toggleTheme: () =>
        set((state) => {
          const next = !state.darkMode
          if (next) {
            document.documentElement.classList.add('dark')
          } else {
            document.documentElement.classList.remove('dark')
          }
          return { darkMode: next }
        }),
    }),
    { name: 'cw-settings' }
  )
)
