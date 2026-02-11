/**
 * FilterDropdown Component - Pure presentational
 * 
 * Displays filter options for dashboard data.
 * Fully accessible with keyboard navigation.
 */

import { Calendar, ChevronDown, X } from 'lucide-react'

interface FilterDropdownProps {
  onClose: () => void
}

export function FilterDropdown({ onClose }: FilterDropdownProps) {
  return (
    <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-border z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
      <div className="p-5 space-y-4">
        {/* Data Inicial */}
        <div className="space-y-1.5">
          <label htmlFor="data-inicial" className="text-sm font-medium text-slate-700">
            Data Inicial
          </label>
          <div className="relative group">
            <input
              id="data-inicial"
              type="text" 
              placeholder="dd/mm/aaaa"
              className="w-full h-11 px-4 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
            <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* Data Final */}
        <div className="space-y-1.5">
          <label htmlFor="data-final" className="text-sm font-medium text-slate-700">
            Data Final
          </label>
          <div className="relative group">
            <input
              id="data-final"
              type="text" 
              placeholder="dd/mm/aaaa"
              className="w-full h-11 px-4 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
            <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* Organização */}
        <div className="space-y-1.5">
          <label htmlFor="organizacao" className="text-sm font-medium text-slate-700">
            Organização
          </label>
          <div className="relative group">
            <button
              id="organizacao"
              type="button"
              className="w-full h-11 px-4 bg-white border border-slate-200 rounded-lg text-sm flex items-center justify-between cursor-pointer hover:border-slate-300 transition-colors"
            >
              <span className="text-slate-400">Selecionar...</span>
              <div className="flex items-center gap-1.5">
                <X className="w-4 h-4 text-slate-400 hover:text-slate-600" />
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </div>
            </button>
          </div>
        </div>

        {/* Curador */}
        <div className="space-y-1.5">
          <label htmlFor="curador" className="text-sm font-medium text-slate-700">
            Curador
          </label>
          <div className="relative group">
            <button
              id="curador"
              type="button"
              className="w-full h-11 px-4 bg-white border border-slate-200 rounded-lg text-sm flex items-center justify-between cursor-pointer hover:border-slate-300 transition-colors"
            >
              <span className="text-slate-400">Selecionar...</span>
              <div className="flex items-center gap-1.5">
                <X className="w-4 h-4 text-slate-400 hover:text-slate-600" />
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </div>
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <button 
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2.5 border border-primary text-primary font-bold text-sm rounded-lg hover:bg-primary/5 transition-colors"
          >
            Reiniciar
          </button>
          <button 
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2.5 bg-[#4285F4] text-white font-bold text-sm rounded-lg hover:bg-blue-600 transition-colors shadow-md"
          >
            Aplicar
          </button>
        </div>
      </div>
    </div>
  )
}
