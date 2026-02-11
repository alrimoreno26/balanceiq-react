/**
 * StatCard Component - Pure presentational
 * 
 * Displays a metric card with icon, value, and trend indicator.
 * 100% responsive and accessible.
 */

import { TrendingUp, TrendingDown, LucideIcon } from 'lucide-react'

interface StatCardProps {
  label: string
  value: string
  trend: string
  isPositive: boolean
  icon: LucideIcon
}

export function StatCard({ label, value, trend, isPositive, icon: Icon }: StatCardProps) {
  return (
    <div className="group bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors"></div>
      
      <div className="flex items-start justify-between mb-4 relative z-10">
        <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
          <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
        </div>
        <div className={`flex items-center gap-1 text-sm font-bold px-2 py-1 rounded-lg ${
          isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
        }`}>
          {isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
          {trend}
        </div>
      </div>
      
      <div className="relative z-10">
        <p className="text-muted-foreground text-xs font-bold uppercase tracking-wider mb-1">{label}</p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-3xl font-black tracking-tight text-foreground group-hover:text-primary transition-colors">{value}</h3>
          <span className="text-[10px] text-muted-foreground font-medium">doc.</span>
        </div>
      </div>
    </div>
  )
}
