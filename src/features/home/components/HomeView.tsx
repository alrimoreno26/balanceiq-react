/**
 * HomeView Component - Pure presentational
 * 
 * Receives all data via props, no store access.
 * 100% responsive from 320px to desktop.
 */

import { Button, Card } from '@/shared/components'

interface HomeViewProps {
  theme: 'light' | 'dark'
  sidebarOpen: boolean
  userName?: string
  onToggleTheme: () => void
  onToggleSidebar: () => void
  onLogout: () => void
}

export function HomeView({
  theme,
  sidebarOpen,
  userName,
  onToggleTheme,
  onToggleSidebar,
  onLogout,
}: HomeViewProps) {
  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'} transition-colors`}>
      {/* Header - Mobile first */}
      <header className="sticky top-0 z-10 bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold">
              BalanceAI React
            </h1>
            
            <div className="flex items-center gap-2 sm:gap-4">
              {userName && (
                <span className="hidden sm:inline text-sm text-gray-600 dark:text-gray-300">
                  Olá, {userName}
                </span>
              )}
              
              <Button 
                onClick={onToggleSidebar}
                variant="outline"
                size="sm"
                className="sm:size-md"
              >
                {sidebarOpen ? 'Cerrar' : 'Menú'}
              </Button>
              
              <Button 
                onClick={onToggleTheme}
                variant="secondary"
                size="sm"
                className="sm:size-md"
              >
                {theme === 'light' ? '🌙' : '☀️'}
              </Button>
              
              <Button 
                onClick={onLogout}
                variant="outline"
                size="sm"
                className="sm:size-md"
              >
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Welcome Card */}
          <Card className="md:col-span-2 lg:col-span-3">
            <h2 className="text-lg sm:text-xl font-semibold mb-3">
              Bienvenido a BalanceAI React
            </h2>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-4">
              Este es un proyecto React configurado con Vite, Tailwind CSS y Zustand,
              siguiendo las mejores prácticas de arquitectura feature-first.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="primary">
                Comenzar
              </Button>
              <Button variant="outline">
                Documentación
              </Button>
            </div>
          </Card>

          {/* Feature Cards */}
          <Card>
            <h3 className="font-semibold mb-2 text-base sm:text-lg">⚡ Vite</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Super rápido development server con HMR
            </p>
          </Card>

          <Card>
            <h3 className="font-semibold mb-2 text-base sm:text-lg">🎨 Tailwind</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Utility-first CSS framework, 100% responsive
            </p>
          </Card>

          <Card>
            <h3 className="font-semibold mb-2 text-base sm:text-lg">🐻 Zustand</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              State management simple y eficiente
            </p>
          </Card>
        </div>

        {/* Sidebar State Demo */}
        {sidebarOpen && (
          <Card className="mt-6" padding="lg">
            <h3 className="text-lg font-semibold mb-2">
              Estado del Sidebar: Abierto ✅
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
              Este es un ejemplo de cómo Zustand maneja el estado global.
              El estado se actualiza de forma reactiva usando selectores.
            </p>
            <code className="block bg-gray-100 dark:bg-gray-800 p-3 rounded text-xs sm:text-sm overflow-x-auto">
              const sidebarOpen = useAppStore(s =&gt; s.sidebarOpen)
            </code>
          </Card>
        )}
      </main>
    </div>
  )
}
