import { useState, useEffect } from 'react'
import { Toaster, toast } from 'sonner'
import { useAuthStore } from './features/auth/auth.store'
import { useAuthBootstrap } from './features/auth/useAuthBootstrap'
import { useAppStore } from './stores/useAppStore'
import { LoginPage } from './features/auth'
import { Dashboard } from './features/dashboard'
import { Sidebar, TopNav } from './shared/components'

function App() {
  // Bootstrap auth state from cookies
  useAuthBootstrap()
  
  // ✅ Minimal selectors - only subscribe to what we need
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated())
  const user = useAuthStore((s) => s.user)
  const isLoadingProfile = useAuthStore((s) => s.isLoadingProfile)
  const clear = useAuthStore((s) => s.clear)
  
  const theme = useAppStore((s) => s.theme)
  const toggleTheme = useAppStore((s) => s.toggleTheme)

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const toggleSidebar = () => {
    if (window.innerWidth < 1024) {
      setIsMobileMenuOpen(!isMobileMenuOpen)
    } else {
      setIsSidebarCollapsed((prev) => !prev)
    }
  }

  const handleLogout = () => {
    clear()
    setIsMobileMenuOpen(false)
    toast.info('Sessão encerrada', {
      description: 'Você saiu da plataforma com segurança.',
    })
  }

  if (!isAuthenticated) {
    return (
      <>
        <Toaster position="top-right" richColors />
        <LoginPage />
      </>
    )
  }

  // Show loading while fetching user profile
  if (isLoadingProfile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Toaster position="top-right" richColors />
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
          <p className="text-muted-foreground font-medium">Carregando perfil...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-background relative">
      <Toaster position="top-right" richColors />
      
      {/* Overlay for mobile sidebar */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar - Desktop & Mobile */}
      <Sidebar 
        isCollapsed={isSidebarCollapsed} 
        isMobileOpen={isMobileMenuOpen}
        onLogout={handleLogout} 
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />
      
      {/* Main Content Area */}
      <div 
        className={`flex-1 flex flex-col transition-all duration-300 ease-in-out min-w-0 ${
          isSidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'
        }`}
      >
        <TopNav 
          onToggleSidebar={toggleSidebar} 
          isSidebarCollapsed={window.innerWidth < 1024 ? !isMobileMenuOpen : isSidebarCollapsed}
          userName={user?.name ?? 'Usuário'}
          userRole={user?.role.name ?? 'Usuário'}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        <main className="flex-1 overflow-x-hidden w-full">
          <Dashboard />
        </main>
      </div>
    </div>
  )
}

export default App
