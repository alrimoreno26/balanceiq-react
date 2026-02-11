/**
 * Sidebar Component - Pure presentational
 * 
 * Navigation sidebar with collapsible desktop and mobile overlay modes.
 * 100% responsive and accessible.
 */

import { 
  FileText, 
  LayoutDashboard, 
  Building2, 
  Users, 
  LogOut,
  X,
  FileSearch,
  Settings
} from 'lucide-react'

interface SidebarProps {
  isCollapsed: boolean
  isMobileOpen: boolean
  onLogout: () => void
  onCloseMobile: () => void
}

interface NavItem {
  icon: React.ElementType
  label: string
  active?: boolean
}

const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: FileSearch, label: 'Documentos' },
  { icon: Building2, label: 'Organizações' },
  { icon: Users, label: 'Curadores' },
  { icon: Settings, label: 'Configurações' },
]

export function Sidebar({ isCollapsed, isMobileOpen, onLogout, onCloseMobile }: SidebarProps) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside 
        className={`hidden lg:flex flex-col fixed left-0 top-0 h-screen bg-card border-r border-border transition-all duration-300 ease-in-out z-40 ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        <SidebarContent 
          isCollapsed={isCollapsed} 
          onLogout={onLogout}
          onClose={() => {}}
          showCloseButton={false}
        />
      </aside>

      {/* Mobile Sidebar */}
      <aside 
        className={`lg:hidden flex flex-col fixed left-0 top-0 h-screen bg-card border-r border-border transition-transform duration-300 ease-in-out z-40 w-64 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarContent 
          isCollapsed={false} 
          onLogout={onLogout}
          onClose={onCloseMobile}
          showCloseButton={true}
        />
      </aside>
    </>
  )
}

interface SidebarContentProps {
  isCollapsed: boolean
  onLogout: () => void
  onClose: () => void
  showCloseButton: boolean
}

function SidebarContent({ isCollapsed, onLogout, onClose, showCloseButton }: SidebarContentProps) {
  return (
    <>
      {/* Header */}
      <div className={`flex items-center justify-between p-6 border-b border-border ${isCollapsed ? 'px-4' : ''}`}>
        {!isCollapsed && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1E3A8A] rounded-xl flex items-center justify-center shadow-lg">
              <FileText className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-black text-[#1E3A8A] tracking-tight">DocAnalysis</span>
          </div>
        )}
        
        {isCollapsed && (
          <div className="w-10 h-10 bg-[#1E3A8A] rounded-xl flex items-center justify-center shadow-lg mx-auto">
            <FileText className="text-white w-6 h-6" />
          </div>
        )}

        {showCloseButton && (
          <button
            type="button"
            onClick={onClose}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
            aria-label="Fechar menu"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.label}
            type="button"
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all group ${
              item.active 
                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
            } ${isCollapsed ? 'justify-center' : ''}`}
            title={isCollapsed ? item.label : undefined}
            aria-label={item.label}
          >
            <item.icon className={`w-5 h-5 flex-shrink-0 ${
              item.active ? 'text-white' : 'text-muted-foreground group-hover:text-foreground'
            }`} />
            {!isCollapsed && (
              <span className="text-sm">{item.label}</span>
            )}
          </button>
        ))}
      </nav>

      {/* User Section & Logout */}
      <div className="p-4 border-t border-border space-y-2">

        <button
          type="button"
          onClick={onLogout}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all text-red-600 hover:bg-red-50 ${
            isCollapsed ? 'justify-center' : ''
          }`}
          title={isCollapsed ? 'Sair' : undefined}
          aria-label="Sair da plataforma"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!isCollapsed && (
            <span className="text-sm">Sair</span>
          )}
        </button>
      </div>
    </>
  )
}
