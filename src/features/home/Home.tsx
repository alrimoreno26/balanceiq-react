/**
 * Home Container - Orchestrates state and passes to presentational components
 * 
 * This is where we connect to Zustand store and handle coordination.
 * Uses MINIMAL selectors to avoid unnecessary re-renders.
 */

import { useAppStore } from '@/stores/useAppStore'
import { useAuthStore } from '../auth/auth.store'
import { HomeView } from './components/HomeView'

export function Home() {
  // ✅ Minimal selectors - only subscribe to what we need
  const theme = useAppStore((s) => s.theme)
  const sidebarOpen = useAppStore((s) => s.sidebarOpen)
  const toggleTheme = useAppStore((s) => s.toggleTheme)
  const toggleSidebar = useAppStore((s) => s.toggleSidebar)
  
  const user = useAuthStore((s) => s.user)
  const clear = useAuthStore((s) => s.clear)

  return (
    <HomeView
      theme={theme}
      sidebarOpen={sidebarOpen}
      userName={user?.name}
      onToggleTheme={toggleTheme}
      onToggleSidebar={toggleSidebar}
      onLogout={clear}
    />
  )
}
