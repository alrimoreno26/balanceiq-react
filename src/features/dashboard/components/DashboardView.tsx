/**
 * DashboardView Component - Pure presentational
 * 
 * Main dashboard layout combining all metrics, charts, and tables.
 * 100% responsive from 320px to desktop.
 * All data from props, no store access.
 */

import { useState } from 'react'
import { 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Clock,
  Filter,
  Printer
} from 'lucide-react'
import { StatCard } from './StatCard'
import { CuradoresChart } from './CuradoresChart'
import { OrgChart } from './OrgChart'
import { SummaryLists } from './SummaryLists'
import { FilterDropdown } from './FilterDropdown'

export function DashboardView() {
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  return (
    <div className="flex-1 min-h-screen bg-background pb-12 w-full overflow-x-hidden">
      <div className="w-full px-4 lg:px-8 py-6 lg:py-8 max-w-[1920px] mx-auto">
        {/* Header Section */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Tempo Real</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-black tracking-tight text-foreground">Dashboard Geral</h1>
            <p className="text-sm text-muted-foreground">Visão consolidada do fluxo de auditoria e conformidade</p>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 bg-card p-2 rounded-2xl border border-border shadow-sm w-full xl:w-auto">
            <div className="flex bg-secondary p-1 rounded-xl overflow-x-auto no-scrollbar">
              {['7d', '15d', '30d', '60d', '90d'].map((d) => (
                <button 
                  key={d}
                  type="button"
                  className={`flex-1 sm:flex-none px-4 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${
                    d === '15d' ? 'bg-primary text-white shadow-md' : 'text-muted-foreground hover:text-foreground'
                  }`}
                  aria-label={`Filtrar por ${d}`}
                >
                  {d}
                </button>
              ))}
            </div>
            <div className="hidden sm:block h-8 w-px bg-border mx-1"></div>
            <div className="flex items-center justify-end sm:justify-start gap-2 relative">
              <div className="flex gap-1">
                <div className="relative">
                  <button 
                    type="button"
                    onClick={() => setIsFilterOpen(!isFilterOpen)}
                    title="Filtrar" 
                    className={`p-2.5 rounded-xl transition-all border ${
                      isFilterOpen 
                        ? 'bg-primary/10 text-primary border-primary/30 ring-4 ring-primary/5' 
                        : 'text-muted-foreground hover:text-primary hover:bg-primary/5 border-transparent hover:border-primary/20'
                    }`}
                    aria-label="Abrir filtros"
                    aria-expanded={isFilterOpen}
                  >
                    <Filter className="w-5 h-5" />
                  </button>
                  {isFilterOpen && <FilterDropdown onClose={() => setIsFilterOpen(false)} />}
                </div>
                
                <button 
                  type="button"
                  title="Imprimir Relatório" 
                  className="p-2.5 text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-xl transition-all border border-transparent hover:border-primary/20"
                  aria-label="Imprimir relatório"
                >
                  <Printer className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Global Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-10">
          <StatCard 
            label="Total Processado" 
            value="1,248" 
            trend="+5.2%" 
            isPositive={true} 
            icon={FileText} 
          />
          <StatCard 
            label="Fila de Espera" 
            value="142" 
            trend="+12%" 
            isPositive={false} 
            icon={Clock} 
          />
          <StatCard 
            label="Conformidade" 
            value="984" 
            trend="+8.5%" 
            isPositive={true} 
            icon={CheckCircle2} 
          />
          <StatCard 
            label="Alertas Críticos" 
            value="22" 
            trend="-2.4%" 
            isPositive={true} 
            icon={AlertCircle} 
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8">
          <div className="w-full overflow-hidden">
            <CuradoresChart />
          </div>
          <div className="w-full overflow-hidden">
            <OrgChart />
          </div>
        </div>

        {/* Unified Detailed Summaries */}
        <div className="w-full overflow-hidden">
          <SummaryLists />
        </div>

        {/* Footer info / System Status */}
        <div className="mt-12 p-6 bg-secondary/30 rounded-2xl border border-dashed border-border flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 lg:gap-6 text-[11px] text-muted-foreground font-medium">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div> 
              INFRAESTRUTURA OK
            </span>
            <span className="flex items-center gap-2 uppercase tracking-tight">Sync: 14:32</span>
            <span className="flex items-center gap-2 uppercase tracking-tight">Latency: 24ms</span>
          </div>
          <div className="text-[10px] text-muted-foreground font-bold tracking-widest uppercase text-center md:text-right">
            DocAnalysis Accounting Suite • v2.4.0
          </div>
        </div>
      </div>
    </div>
  )
}
