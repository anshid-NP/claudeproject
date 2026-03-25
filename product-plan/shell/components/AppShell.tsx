import { useState, useEffect } from 'react'
import { MainNav, MobileMenuButton } from './MainNav'
import { UserMenu } from './UserMenu'
import type { NavigationItem } from './MainNav'

interface AppShellProps {
  children: React.ReactNode
  navigationItems: NavigationItem[]
  user?: { name: string; avatarUrl?: string }
  defaultCollapsed?: boolean
  onNavigate?: (href: string) => void
  onLogout?: () => void
}

export function AppShell({
  children,
  navigationItems,
  user,
  defaultCollapsed = false,
  onNavigate,
  onLogout,
}: AppShellProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [autoCollapsed, setAutoCollapsed] = useState(false)

  // Auto-collapse on medium screens (tablet)
  useEffect(() => {
    function handleResize() {
      const isMedium = window.innerWidth >= 768 && window.innerWidth < 1024
      setAutoCollapsed(isMedium)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const isCollapsed = collapsed || autoCollapsed

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Mobile menu button */}
      <MobileMenuButton onClick={() => setMobileOpen(true)} />

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full flex flex-col
          bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800
          transition-all duration-200 ease-in-out
          ${isCollapsed ? 'w-16' : 'w-60'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0
        `}
      >
        <MainNav
          items={navigationItems}
          collapsed={isCollapsed}
          onNavigate={(href) => onNavigate?.(href)}
          onToggleCollapse={() => setCollapsed(!collapsed)}
          onCloseMobile={() => setMobileOpen(false)}
        />

        {user && (
          <UserMenu
            user={user}
            collapsed={isCollapsed}
            onLogout={() => onLogout?.()}
          />
        )}
      </aside>

      {/* Main content */}
      <main
        className={`
          transition-all duration-200 ease-in-out min-h-screen
          ${isCollapsed ? 'md:ml-16' : 'md:ml-60'}
        `}
      >
        {children}
      </main>
    </div>
  )
}
