/**
 * TopNav Component - Pure presentational
 * 
 * Top navigation bar with sidebar toggle, theme toggle, and user info.
 * 100% responsive and accessible.
 */

import { Menu, X, Bell, Search, Moon, Sun } from 'lucide-react'

interface TopNavProps {
  onToggleSidebar: () => void
  isSidebarCollapsed: boolean
  userName?: string
  userRole?: string
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

export function TopNav({ 
  onToggleSidebar, 
  isSidebarCollapsed, 
  userName = 'Usuario',
  userRole = 'Usuario',
  theme,
  onToggleTheme 
}: TopNavProps) {
  return (
    <header className="sticky top-0 z-30 w-full bg-card border-b border-border shadow-sm">
      <div className="flex items-center justify-between px-4 lg:px-8 py-4 gap-4">
        {/* Left: Sidebar Toggle */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="p-2 hover:bg-secondary rounded-xl transition-colors"
            aria-label={isSidebarCollapsed ? 'Expandir menu' : 'Recolher menu'}
          >
            {isSidebarCollapsed ? (
              <Menu className="w-6 h-6 text-foreground" />
            ) : (
              <X className="w-6 h-6 text-foreground lg:hidden" />
            )}
            {!isSidebarCollapsed && (
              <Menu className="w-6 h-6 text-foreground hidden lg:block" />
            )}
          </button>

          {/* Search - Hidden on small mobile */}
          <div className="hidden sm:flex items-center gap-2 bg-secondary px-4 py-2 rounded-xl max-w-md flex-1">
            <Search className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <input
              type="text"
              placeholder="Buscar documentos..."
              className="bg-transparent border-none outline-none text-sm w-full placeholder:text-muted-foreground"
            />
          </div>
        </div>

        {/* Right: Actions & User */}
        <div className="flex items-center gap-3">
          {/* Search icon for mobile */}
          <button
            type="button"
            className="sm:hidden p-2 hover:bg-secondary rounded-xl transition-colors"
            aria-label="Buscar"
          >
            <Search className="w-5 h-5 text-muted-foreground" />
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="p-2 hover:bg-secondary rounded-xl transition-colors"
            aria-label={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5 text-muted-foreground" />
            ) : (
              <Sun className="w-5 h-5 text-yellow-500" />
            )}
          </button>

          {/* Notifications */}
          <button
            type="button"
            className="relative p-2 hover:bg-secondary rounded-xl transition-colors"
            aria-label="Notificações"
          >
            <Bell className="w-5 h-5 text-muted-foreground" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* User Info - Hidden on smallest mobile */}
          <div className="hidden md:flex items-center gap-3 pl-3 border-l border-border">
            <div className="text-right">
              <p className="text-sm font-bold text-foreground">{userName}</p>
              <p className="text-xs text-muted-foreground">{userRole}</p>
            </div>
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
              {userName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
            </div>
          </div>

          {/* Mobile user avatar */}
          <div className="md:hidden w-9 h-9 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-xs">
            {userName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
          </div>
        </div>
      </div>
    </header>
  )
}
