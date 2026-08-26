import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import type { MonthlyData } from '@/types'
import { formatCurrency } from '@/lib/utils'

interface Props {
  data: MonthlyData[]
}

const CustomTooltip = ({ active, payload, label }: {
  active?: boolean
  payload?: Array<{ value: number; name: string; color: string }>
  label?: string
}) => {
  if (active && payload?.length) {
    return (
      <div className="rounded-lg border bg-white p-3 shadow-lg dark:bg-gray-800 dark:border-gray-700">
        <p className="mb-2 text-xs font-medium text-gray-500 dark:text-gray-400">{label}</p>
        {payload.map((entry) => (
          <p key={entry.name} className="text-sm font-semibold" style={{ color: entry.color }}>
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function MonthlyBarChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }} barCategoryGap="30%">
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
        <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
        <YAxis tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} width={48} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(156,163,175,0.1)' }} />
        <Legend wrapperStyle={{ fontSize: 12, color: '#6b7280' }} />
        <Bar dataKey="revenue"  name="Revenue"  fill="#3b82f6" radius={[4,4,0,0]} />
        <Bar dataKey="expenses" name="Expenses" fill="#f87171" radius={[4,4,0,0]} />
        <Bar dataKey="profit"   name="Profit"   fill="#34d399" radius={[4,4,0,0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
