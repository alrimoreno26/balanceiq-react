/**
 * CuradoresChart Component - Pure presentational
 * 
 * Displays horizontal bar chart showing document volume by curator.
 * Fully responsive with recharts.
 */

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const dataCuradores = [
  { name: 'Ana Silva', total: 45 },
  { name: 'Bruno Costa', total: 32 },
  { name: 'Carla Dias', total: 41 },
  { name: 'Daniel Paz', total: 28 },
  { name: 'Eva Lima', total: 36 },
]

export function CuradoresChart() {
  return (
    <div className="bg-card p-6 rounded-2xl border border-border h-full flex flex-col shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h4 className="text-base font-bold">Asignado ao Curadores</h4>
          <p className="text-xs text-muted-foreground">Volume de documentos por curador</p>
        </div>
      </div>
      <div className="flex-1 w-full min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={dataCuradores} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#F1F5F9" />
            <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 10 }} />
            <YAxis 
              dataKey="name" 
              type="category" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748B', fontSize: 10 }}
              width={80}
            />
            <Tooltip 
              cursor={{ fill: 'transparent' }}
              contentStyle={{ 
                backgroundColor: '#ffffff', 
                borderRadius: '8px', 
                border: '1px solid #E2E8F0',
                fontSize: '12px'
              }} 
            />
            <Bar dataKey="total" fill="#1E3A8A" radius={[0, 4, 4, 0]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
