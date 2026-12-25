import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  BarChart3,
  Briefcase,
  Star,
  Bell,
  Settings,
  TrendingUp,
} from 'lucide-react'
import { cn } from '@/utils/format'

const navigation = [
  { name: 'Dashboard', to: '/', icon: LayoutDashboard },
  { name: 'Markets', to: '/markets', icon: BarChart3 },
  { name: 'Portfolio', to: '/portfolio', icon: Briefcase },
  { name: 'Watchlist', to: '/watchlist', icon: Star },
  { name: 'Alerts', to: '/alerts', icon: Bell },
]

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export default function Sidebar({ collapsed }: SidebarProps) {
  return (
    <>
      <nav aria-label="Primary" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-6 border-t border-white/10 bg-surface-900 pb-[env(safe-area-inset-bottom)] md:hidden">
        {[...navigation, { name: 'Settings', to: '/settings', icon: Settings }].map((item) => (
          <NavLink
            key={item.name}
            to={item.to}
            aria-label={item.name}
            className={({ isActive }) => cn(
              'flex flex-col items-center gap-1 py-3 text-xs',
              isActive ? 'bg-indigo-500/15 text-indigo-300' : 'text-zinc-400'
            )}
          >
            <item.icon className="h-5 w-5" />
            <span className="hidden sm:inline">{item.name}</span>
          </NavLink>
        ))}
      </nav>
      <aside
        className={cn(
          'fixed left-0 top-0 z-40 hidden h-dvh md:block border-r border-white/5 bg-surface-900/80 backdrop-blur-xl',
          collapsed ? 'w-[72px]' : 'w-[240px]'
        )}
      >
        <div className="flex h-16 items-center gap-3 border-b border-white/5 px-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/20">
            <TrendingUp className="h-5 w-5 text-indigo-400" />
          </div>
          {!collapsed && (
            <span className="text-lg font-bold tracking-tight text-white">
              CryptoWatcher
            </span>
          )}
        </div>

        <nav className="mt-6 flex flex-col gap-1 px-3">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              aria-label={item.name}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-indigo-500/15 text-indigo-400'
                    : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                )
              }
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span>{item.name}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-6 left-0 right-0 px-3">
          <NavLink
            to="/settings"
            aria-label="Settings"
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-indigo-500/15 text-indigo-400'
                  : 'text-zinc-400 hover:bg-white/5 hover:text-white'
              )
            }
          >
            <Settings className="h-5 w-5 shrink-0" />
            {!collapsed && <span>Settings</span>}
          </NavLink>
        </div>
      </aside>
    </>
  )
}
