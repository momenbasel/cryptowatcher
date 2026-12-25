import { useState, useEffect, useCallback } from 'react'
import { Search, Sun, Moon, ChevronDown, PanelLeftClose, PanelLeft } from 'lucide-react'
import { useSettingsStore } from '@/store/settings'
import SearchModal from './SearchModal'
import type { Currency } from '@/types'

const currencies: { value: Currency; label: string }[] = [
  { value: 'usd', label: 'USD' },
  { value: 'eur', label: 'EUR' },
  { value: 'gbp', label: 'GBP' },
  { value: 'btc', label: 'BTC' },
  { value: 'eth', label: 'ETH' },
]

interface HeaderProps {
  sidebarCollapsed: boolean
  onToggleSidebar: () => void
}

export default function Header({ sidebarCollapsed, onToggleSidebar }: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [currencyOpen, setCurrencyOpen] = useState(false)
  const { currency, setCurrency, darkMode, toggleTheme } = useSettingsStore()

  const handleKeydown = useCallback(
    (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    },
    []
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeydown)
    return () => window.removeEventListener('keydown', handleKeydown)
  }, [handleKeydown])

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/5 bg-surface-950/80 px-3 sm:px-6 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <button
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            onClick={onToggleSidebar}
            className="hidden md:block rounded-lg p-2 text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
          >
            {sidebarCollapsed ? (
              <PanelLeft className="h-5 w-5" />
            ) : (
              <PanelLeftClose className="h-5 w-5" />
            )}
          </button>

          <button
            aria-label="Search coins"
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-400 transition-all hover:border-white/20 hover:bg-white/10"
          >
            <Search className="h-4 w-4" />
            <span>Search coins</span>
            <kbd className="hidden rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500 sm:inline">
              {navigator.platform.includes('Mac') ? '\u2318' : 'Ctrl'}K
            </kbd>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setCurrencyOpen(!currencyOpen)}
              className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/5"
            >
              {currency.toUpperCase()}
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {currencyOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setCurrencyOpen(false)} />
                <div className="absolute right-0 top-full z-50 mt-2 w-28 overflow-hidden rounded-xl border border-white/10 bg-surface-800 py-1 shadow-2xl">
                  {currencies.map((c) => (
                    <button
                      key={c.value}
                      onClick={() => {
                        setCurrency(c.value)
                        setCurrencyOpen(false)
                      }}
                      className={`flex w-full items-center px-3 py-2 text-sm transition-colors ${
                        currency === c.value
                          ? 'bg-indigo-500/15 text-indigo-400'
                          : 'text-zinc-300 hover:bg-white/5'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <button
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className="rounded-lg p-2 text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
          >
            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
