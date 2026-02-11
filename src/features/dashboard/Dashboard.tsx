/**
 * Dashboard Container - Orchestrates dashboard data
 * 
 * Currently displays static view.
 * In future, will connect to stores for dynamic data.
 */

import { DashboardView } from './components/DashboardView'

export function Dashboard() {
  // Future: Connect to stores for dynamic data
  // const metrics = useDashboardStore((s) => s.metrics)
  // const filters = useDashboardStore((s) => s.filters)
  // etc.

  return <DashboardView />
}
