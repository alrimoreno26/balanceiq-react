/**
 * OrgChart Component - Pure presentational
 * 
 * Displays vertical bar chart showing documents by organization.
 * Fully responsive with recharts.
 */

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const dataOrg = [
  { name: 'TechCorp', docs: 120 },
  { name: 'BlueSoft', docs: 85 },
  { name: 'GlobalSystems', docs: 110 },
  { name: 'DataFlow', docs: 64 },
  { name: 'AlphaGroup', docs: 95 },
]

export function OrgChart() {
  return (
    <div className="bg-card p-6 rounded-2xl border border-border h-full flex flex-col shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h4 className="text-base font-bold">Documentos por organização</h4>
          <p className="text-xs text-muted-foreground">Volume total por entidade contábil</p>
        </div>
      </div>
      <div className="flex-1 w-full min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={dataOrg}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748B', fontSize: 10 }} 
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748B', fontSize: 10 }}
            />
            <Tooltip 
              cursor={{ fill: '#F1F5F9' }}
              contentStyle={{ 
                backgroundColor: '#ffffff', 
                borderRadius: '8px', 
                border: '1px solid #E2E8F0',
                fontSize: '12px'
              }} 
            />
            <Bar dataKey="docs" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={30} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
