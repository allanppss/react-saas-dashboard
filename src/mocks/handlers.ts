import { http, HttpResponse, delay } from 'msw'
import {
  generateUsers,
  generateRevenueSeries,
  generateMonthlyData,
  generateChannelData,
  generateTransactions,
} from './factories'

const USERS = generateUsers(100)
const REVENUE_SERIES = generateRevenueSeries()
const MONTHLY_DATA = generateMonthlyData()
const CHANNEL_DATA = generateChannelData()
const TRANSACTIONS = generateTransactions()

const FAKE_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.fake.dashboard'

const VALID_CREDENTIALS = {
  email: 'admin@demo.com',
  password: 'password123',
}

const MOCK_USER = {
  id: 'user-0',
  name: 'Alex Johnson',
  email: 'admin@demo.com',
  role: 'admin' as const,
}

export const handlers = [
  // ─── Auth ──────────────────────────────────────────────────────────────────
  http.post('/api/auth/login', async ({ request }) => {
    await delay(600)
    const body = (await request.json()) as { email: string; password: string }
    if (
      body.email === VALID_CREDENTIALS.email &&
      body.password === VALID_CREDENTIALS.password
    ) {
      return HttpResponse.json({ user: MOCK_USER, token: FAKE_TOKEN })
    }
    return HttpResponse.json(
      { message: 'Invalid email or password.' },
      { status: 401 },
    )
  }),

  http.get('/api/auth/me', async () => {
    await delay(300)
    return HttpResponse.json(MOCK_USER)
  }),

  // ─── Dashboard ─────────────────────────────────────────────────────────────
  http.get('/api/dashboard/stats', async () => {
    await delay(400)
    return HttpResponse.json({
      revenue:        { value: 284_500, change: 12.5 },
      users:          { value: 3_842,   change: 8.1  },
      orders:         { value: 1_247,   change: -2.4 },
      conversionRate: { value: 3.24,    change: 0.6  },
    })
  }),

  http.get('/api/dashboard/revenue', async () => {
    await delay(500)
    return HttpResponse.json(REVENUE_SERIES)
  }),

  http.get('/api/dashboard/transactions', async () => {
    await delay(350)
    return HttpResponse.json(TRANSACTIONS)
  }),

  // ─── Analytics ─────────────────────────────────────────────────────────────
  http.get('/api/analytics/monthly', async () => {
    await delay(450)
    return HttpResponse.json(MONTHLY_DATA)
  }),

  http.get('/api/analytics/channels', async () => {
    await delay(350)
    return HttpResponse.json(CHANNEL_DATA)
  }),

  // ─── Users ─────────────────────────────────────────────────────────────────
  http.get('/api/users', async ({ request }) => {
    await delay(400)
    const url = new URL(request.url)
    const search = (url.searchParams.get('search') ?? '').toLowerCase()
    const page   = parseInt(url.searchParams.get('page')    ?? '1', 10)
    const limit  = parseInt(url.searchParams.get('limit')   ?? '100', 10)

    const filtered = search
      ? USERS.filter(
          (u) =>
            u.name.toLowerCase().includes(search) ||
            u.email.toLowerCase().includes(search) ||
            u.department.toLowerCase().includes(search),
        )
      : USERS

    const start = (page - 1) * limit
    const data  = filtered.slice(start, start + limit)

    return HttpResponse.json({
      data,
      total: filtered.length,
      page,
      perPage: limit,
    })
  }),
]
