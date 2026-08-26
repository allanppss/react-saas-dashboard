// ─── Auth ─────────────────────────────────────────────────────────────────────
export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'manager' | 'viewer'
  avatar?: string
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
export interface DashboardStats {
  revenue: { value: number; change: number }
  users: { value: number; change: number }
  orders: { value: number; change: number }
  conversionRate: { value: number; change: number }
}

export interface RevenuePoint {
  date: string
  revenue: number
  target: number
}

export interface Transaction {
  id: string
  customer: string
  email: string
  amount: number
  status: 'completed' | 'pending' | 'failed'
  date: string
  avatar?: string
}

// ─── Analytics ────────────────────────────────────────────────────────────────
export interface MonthlyData {
  month: string
  revenue: number
  expenses: number
  profit: number
}

export interface ChannelData {
  name: string
  value: number
  color: string
}

// ─── Users ────────────────────────────────────────────────────────────────────
export interface AppUser {
  id: string
  name: string
  email: string
  role: 'admin' | 'manager' | 'viewer'
  status: 'active' | 'inactive'
  joinedAt: string
  avatar?: string
  department: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  perPage: number
}

// ─── UI ───────────────────────────────────────────────────────────────────────
export type SortOrder = 'asc' | 'desc'

export interface TableColumn<T> {
  key: keyof T | string
  label: string
  sortable?: boolean
  render?: (value: unknown, row: T) => React.ReactNode
}
