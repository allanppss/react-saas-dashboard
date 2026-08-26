import { useQuery } from '@tanstack/react-query'
import {
  DollarSign, Users, ShoppingCart, TrendingUp,
  ArrowUpRight, ArrowDownRight,
} from 'lucide-react'
import api from '@/lib/api'
import type { DashboardStats, RevenuePoint, Transaction } from '@/types'
import { Card, CardHeader, CardTitle, Badge, Avatar, Spinner } from '@/components/ui'
import { RevenueAreaChart } from '@/components/charts/RevenueAreaChart'
import { formatCurrency, formatCompact, formatDate } from '@/lib/utils'

// ─── KPI Card ────────────────────────────────────────────────────────────────
interface StatCardProps {
  title: string
  value: string
  change: number
  icon: React.ReactNode
  iconBg: string
}

function StatCard({ title, value, change, icon, iconBg }: StatCardProps) {
  const isPositive = change >= 0
  return (
    <Card className="flex items-start gap-4">
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconBg}`}>
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
        <p className="mt-0.5 text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
        <div className="mt-1 flex items-center gap-1">
          {isPositive ? (
            <ArrowUpRight className="h-3.5 w-3.5 text-emerald-500" />
          ) : (
            <ArrowDownRight className="h-3.5 w-3.5 text-red-500" />
          )}
          <span className={`text-xs font-medium ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
            {Math.abs(change)}% vs last month
          </span>
        </div>
      </div>
    </Card>
  )
}

const statusVariantMap: Record<Transaction['status'], 'success' | 'warning' | 'danger'> = {
  completed: 'success',
  pending:   'warning',
  failed:    'danger',
}

export function DashboardPage() {
  const statsQ = useQuery({
    queryKey: ['dashboard', 'stats'],
    queryFn: () => api.get<DashboardStats>('/dashboard/stats').then((r) => r.data),
  })
  const revenueQ = useQuery({
    queryKey: ['dashboard', 'revenue'],
    queryFn: () => api.get<RevenuePoint[]>('/dashboard/revenue').then((r) => r.data),
  })
  const txQ = useQuery({
    queryKey: ['dashboard', 'transactions'],
    queryFn: () => api.get<Transaction[]>('/dashboard/transactions').then((r) => r.data),
  })

  const stats = statsQ.data
  const revenue = revenueQ.data ?? []
  const transactions = txQ.data ?? []

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* KPI Grid */}
      {statsQ.isLoading ? (
        <div className="flex justify-center py-10"><Spinner size="lg" /></div>
      ) : stats ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Revenue"
            value={formatCurrency(stats.revenue.value)}
            change={stats.revenue.change}
            iconBg="bg-blue-100 dark:bg-blue-900/30"
            icon={<DollarSign className="h-6 w-6 text-blue-600 dark:text-blue-400" />}
          />
          <StatCard
            title="Active Users"
            value={formatCompact(stats.users.value)}
            change={stats.users.change}
            iconBg="bg-emerald-100 dark:bg-emerald-900/30"
            icon={<Users className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />}
          />
          <StatCard
            title="Total Orders"
            value={formatCompact(stats.orders.value)}
            change={stats.orders.change}
            iconBg="bg-violet-100 dark:bg-violet-900/30"
            icon={<ShoppingCart className="h-6 w-6 text-violet-600 dark:text-violet-400" />}
          />
          <StatCard
            title="Conversion Rate"
            value={`${stats.conversionRate.value}%`}
            change={stats.conversionRate.change}
            iconBg="bg-amber-100 dark:bg-amber-900/30"
            icon={<TrendingUp className="h-6 w-6 text-amber-600 dark:text-amber-400" />}
          />
        </div>
      ) : null}

      {/* Revenue Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Revenue Overview</CardTitle>
          <span className="text-xs text-gray-400">Last 30 days</span>
        </CardHeader>
        {revenueQ.isLoading ? (
          <div className="flex h-64 items-center justify-center">
            <Spinner size="lg" />
          </div>
        ) : (
          <RevenueAreaChart data={revenue} />
        )}
      </Card>

      {/* Recent Transactions */}
      <Card padded={false}>
        <div className="border-b px-5 py-4 dark:border-gray-800">
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">Recent Transactions</h3>
        </div>
        {txQ.isLoading ? (
          <div className="flex justify-center py-10"><Spinner size="lg" /></div>
        ) : (
          <div className="divide-y dark:divide-gray-800">
            {transactions.map((tx) => (
              <div key={tx.id} className="flex items-center gap-4 px-5 py-3.5">
                <Avatar name={tx.customer} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                    {tx.customer}
                  </p>
                  <p className="truncate text-xs text-gray-500 dark:text-gray-400">{tx.email}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(tx.amount)}
                  </p>
                  <p className="text-xs text-gray-400">{formatDate(tx.date)}</p>
                </div>
                <Badge variant={statusVariantMap[tx.status]} dot>
                  {tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
