import type { AppUser, Transaction, RevenuePoint, MonthlyData, ChannelData } from '@/types'

// ─── Deterministic pseudo-random ─────────────────────────────────────────────
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807 + 0) % 2147483647
    return (s - 1) / 2147483646
  }
}

const FIRST_NAMES = [
  'Alice','Bob','Carol','David','Eva','Frank','Grace','Henry',
  'Iris','James','Karen','Liam','Maya','Noah','Olivia','Paul',
  'Quinn','Rachel','Samuel','Tina','Uma','Victor','Wendy','Xander',
  'Yara','Zach','Anna','Brian','Chloe','Derek',
]

const LAST_NAMES = [
  'Smith','Johnson','Williams','Jones','Brown','Davis','Miller','Wilson',
  'Moore','Taylor','Anderson','Thomas','Jackson','White','Harris','Martin',
  'Thompson','Garcia','Martinez','Robinson','Clark','Rodriguez','Lewis','Lee',
  'Walker','Hall','Allen','Young','Hernandez','King',
]

const DEPARTMENTS = [
  'Engineering','Marketing','Sales','Design','Product','Finance',
  'HR','Operations','Legal','Support',
]

const ROLES: AppUser['role'][] = ['admin', 'manager', 'viewer']

/** Generate n deterministic mock users */
export function generateUsers(n = 100): AppUser[] {
  return Array.from({ length: n }, (_, i) => {
    const rand = seeded(i + 42)
    const first = FIRST_NAMES[Math.floor(rand() * FIRST_NAMES.length)]
    const last = LAST_NAMES[Math.floor(rand() * LAST_NAMES.length)]
    const name = `${first} ${last}`
    const joined = new Date(2020 + Math.floor(rand() * 5), Math.floor(rand() * 12), Math.floor(rand() * 28) + 1)
    return {
      id: `user-${i + 1}`,
      name,
      email: `${first.toLowerCase()}.${last.toLowerCase()}${i}@acme.com`,
      role: ROLES[Math.floor(rand() * ROLES.length)],
      status: rand() > 0.2 ? 'active' : 'inactive',
      joinedAt: joined.toISOString(),
      department: DEPARTMENTS[Math.floor(rand() * DEPARTMENTS.length)],
    } satisfies AppUser
  })
}

/** Generate 30-day revenue series */
export function generateRevenueSeries(): RevenuePoint[] {
  const points: RevenuePoint[] = []
  const base = 45_000
  for (let i = 29; i >= 0; i--) {
    const rand = seeded(i * 7)
    const d = new Date()
    d.setDate(d.getDate() - i)
    points.push({
      date: d.toISOString().slice(0, 10),
      revenue: base + Math.floor(rand() * 20_000) - 5_000,
      target: base,
    })
  }
  return points
}

/** Generate last 12 months of analytics data */
export function generateMonthlyData(): MonthlyData[] {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return months.map((month, i) => {
    const rand = seeded(i * 13)
    const revenue = 50_000 + Math.floor(rand() * 40_000)
    const expenses = 30_000 + Math.floor(rand() * 20_000)
    return { month, revenue, expenses, profit: revenue - expenses }
  })
}

/** Channel distribution */
export function generateChannelData(): ChannelData[] {
  return [
    { name: 'Organic Search', value: 38, color: '#3b82f6' },
    { name: 'Direct',         value: 24, color: '#8b5cf6' },
    { name: 'Social Media',   value: 18, color: '#ec4899' },
    { name: 'Email',          value: 12, color: '#f59e0b' },
    { name: 'Referral',       value: 8,  color: '#10b981' },
  ]
}

/** Last 8 transactions */
export function generateTransactions(): Transaction[] {
  const customers = [
    { name: 'Sophie Turner',  email: 'sophie@email.com'  },
    { name: 'Mark Zuckerb',   email: 'mark@email.com'    },
    { name: 'Elena Rodriguez', email: 'elena@email.com'  },
    { name: 'James Wilson',   email: 'james@email.com'   },
    { name: 'Anna Karenina',  email: 'anna@email.com'    },
    { name: 'Tom Hanks',      email: 'tom@email.com'     },
    { name: 'Laura Palmer',   email: 'laura@email.com'   },
    { name: 'Bruce Wayne',    email: 'bruce@email.com'   },
  ]
  const statuses: Transaction['status'][] = ['completed', 'completed', 'pending', 'completed', 'failed', 'completed', 'pending', 'completed']
  const amounts = [1240, 890, 3400, 220, 770, 1550, 430, 2100]
  return customers.map((c, i) => {
    const d = new Date()
    d.setDate(d.getDate() - i)
    return {
      id: `txn-${i + 1}`,
      customer: c.name,
      email: c.email,
      amount: amounts[i],
      status: statuses[i],
      date: d.toISOString(),
    }
  })
}
