import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import api from '@/lib/api'
import type { MonthlyData, ChannelData } from '@/types'
import { Card, CardHeader, CardTitle, Select, Spinner } from '@/components/ui'
import { MonthlyBarChart } from '@/components/charts/MonthlyBarChart'
import { ChannelDonutChart } from '@/components/charts/ChannelDonutChart'
import { formatCurrency } from '@/lib/utils'

const PERIOD_OPTIONS = [
  { value: '12', label: 'Last 12 months' },
  { value: '6',  label: 'Last 6 months'  },
  { value: '3',  label: 'Last 3 months'  },
]

export function AnalyticsPage() {
  const [period, setPeriod] = useState('12')

  const monthlyQ = useQuery({
    queryKey: ['analytics', 'monthly'],
    queryFn: () => api.get<MonthlyData[]>('/analytics/monthly').then((r) => r.data),
  })
  const channelQ = useQuery({
    queryKey: ['analytics', 'channels'],
    queryFn: () => api.get<ChannelData[]>('/analytics/channels').then((r) => r.data),
  })

  const allMonthly = monthlyQ.data ?? []
  const sliced = allMonthly.slice(-Number(period))
  const channels = channelQ.data ?? []

  const totalRevenue = sliced.reduce((s, m) => s + m.revenue, 0)
  const totalExpenses = sliced.reduce((s, m) => s + m.expenses, 0)
  const totalProfit = sliced.reduce((s, m) => s + m.profit, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Performance breakdown by period and channel.
          </p>
        </div>
        <Select
          options={PERIOD_OPTIONS}
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="w-44"
        />
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Total Revenue',  value: totalRevenue,  color: 'text-blue-600 dark:text-blue-400'    },
          { label: 'Total Expenses', value: totalExpenses, color: 'text-red-500 dark:text-red-400'       },
          { label: 'Net Profit',     value: totalProfit,   color: 'text-emerald-600 dark:text-emerald-400' },
        ].map(({ label, value, color }) => (
          <Card key={label}>
            <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
            <p className={`mt-1 text-2xl font-bold ${color}`}>{formatCurrency(value)}</p>
          </Card>
        ))}
      </div>

      {/* Monthly comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Comparison</CardTitle>
        </CardHeader>
        {monthlyQ.isLoading ? (
          <div className="flex h-72 items-center justify-center"><Spinner size="lg" /></div>
        ) : (
          <MonthlyBarChart data={sliced} />
        )}
      </Card>

      {/* Channel distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Traffic by Channel</CardTitle>
        </CardHeader>
        {channelQ.isLoading ? (
          <div className="flex h-72 items-center justify-center"><Spinner size="lg" /></div>
        ) : (
          <ChannelDonutChart data={channels} />
        )}
      </Card>
    </div>
  )
}
