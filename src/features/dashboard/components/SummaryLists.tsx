/**
 * SummaryLists Component - Pure presentational
 * 
 * Displays two tables: curators summary and organizations summary.
 * Fully responsive with horizontal scroll on mobile.
 */

import { ExternalLink, Users, Building2 } from 'lucide-react'

const curatorsData = [
  { id: 1, name: 'Ana Silva', analise: 12, revisao: 5, aprovado: 28, total: 45 },
  { id: 2, name: 'Bruno Costa', analise: 8, revisao: 4, aprovado: 20, total: 32 },
  { id: 3, name: 'Carla Dias', analise: 15, revisao: 6, aprovado: 20, total: 41 },
]

const orgsData = [
  { id: 1, name: 'TechCorp Solutions', analise: 25, aprovado: 85, total: 110, status: 'Ativo' },
  { id: 2, name: 'BlueSoft Ltda', analise: 12, aprovado: 63, total: 75, status: 'Ativo' },
  { id: 3, name: 'GlobalSystems SA', analise: 30, aprovado: 80, total: 110, status: 'Pendente' },
]

export function SummaryLists() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-8">
      {/* Curadores Table Summary */}
      <div className="bg-card rounded-2xl border border-border shadow-sm flex flex-col">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            <h4 className="font-bold">Resumo por Curadores</h4>
          </div>
          <button 
            type="button"
            className="flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
            aria-label="Ver detalhes dos curadores"
          >
            Ver Detalhes <ExternalLink className="w-3 h-3" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-secondary/30">
                <th scope="col" className="px-6 py-3 font-bold text-muted-foreground">Curador</th>
                <th scope="col" className="px-6 py-3 font-bold text-muted-foreground">Análise</th>
                <th scope="col" className="px-6 py-3 font-bold text-muted-foreground">Revisão</th>
                <th scope="col" className="px-6 py-3 font-bold text-muted-foreground">Aprovado</th>
                <th scope="col" className="px-6 py-3 font-bold text-muted-foreground">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {curatorsData.map((c) => (
                <tr key={c.id} className="hover:bg-secondary/20 transition-colors">
                  <td className="px-6 py-3 font-medium">{c.name}</td>
                  <td className="px-6 py-3">{c.analise}</td>
                  <td className="px-6 py-3">{c.revisao}</td>
                  <td className="px-6 py-3 text-green-600 font-medium">{c.aprovado}</td>
                  <td className="px-6 py-3 font-bold">{c.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Organizacoes Table Summary */}
      <div className="bg-card rounded-2xl border border-border shadow-sm flex flex-col">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-primary" />
            <h4 className="font-bold">Resumo por Organização</h4>
          </div>
          <button 
            type="button"
            className="flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
            aria-label="Ver detalhes das organizações"
          >
            Ver Detalhes <ExternalLink className="w-3 h-3" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-secondary/30">
                <th scope="col" className="px-6 py-3 font-bold text-muted-foreground">Organização</th>
                <th scope="col" className="px-6 py-3 font-bold text-muted-foreground">Em Análise</th>
                <th scope="col" className="px-6 py-3 font-bold text-muted-foreground">Aprovados</th>
                <th scope="col" className="px-6 py-3 font-bold text-muted-foreground">Status</th>
                <th scope="col" className="px-6 py-3 font-bold text-muted-foreground">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {orgsData.map((o) => (
                <tr key={o.id} className="hover:bg-secondary/20 transition-colors">
                  <td className="px-6 py-3 font-medium">{o.name}</td>
                  <td className="px-6 py-3">{o.analise}</td>
                  <td className="px-6 py-3 text-green-600 font-medium">{o.aprovado}</td>
                  <td className="px-6 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      o.status === 'Ativo' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {o.status}
                    </span>
                  </td>
                  <td className="px-6 py-3 font-bold">{o.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
