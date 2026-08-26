import { useState, useRef, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useVirtualizer } from '@tanstack/react-virtual'
import { Search } from 'lucide-react'
import api from '@/lib/api'
import type { AppUser, PaginatedResponse } from '@/types'
import { Input, Badge, Avatar, Spinner, Card } from '@/components/ui'
import { useDebounce } from '@/hooks/useDebounce'
import { formatDate } from '@/lib/utils'

const statusVariant: Record<AppUser['status'], 'success' | 'neutral'> = {
  active:   'success',
  inactive: 'neutral',
}

const roleColors: Record<AppUser['role'], string> = {
  admin:   'text-violet-600 dark:text-violet-400',
  manager: 'text-blue-600 dark:text-blue-400',
  viewer:  'text-gray-500 dark:text-gray-400',
}

export function UsersPage() {
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 300)
  const parentRef = useRef<HTMLDivElement>(null)

  const { data, isLoading } = useQuery({
    queryKey: ['users', debouncedSearch],
    queryFn: () =>
      api
        .get<PaginatedResponse<AppUser>>('/users', {
          params: { search: debouncedSearch, limit: 100 },
        })
        .then((r) => r.data),
    placeholderData: (prev) => prev,
  })

  const users = useMemo(() => data?.data ?? [], [data])

  // TanStack Virtual — row virtualisation
  const rowVirtualizer = useVirtualizer({
    count: users.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 64,
    overscan: 10,
  })

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Users</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {data?.total ?? 0} total users
        </p>
      </div>

      {/* Search */}
      <Input
        placeholder="Search by name, email or department…"
        leftIcon={<Search className="h-4 w-4" />}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="max-w-sm"
      />

      {/* Table */}
      <Card padded={false}>
        {/* Header */}
        <div className="hidden grid-cols-[2fr_2fr_1fr_1fr_1fr] gap-4 border-b px-5 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:border-gray-800 dark:text-gray-500 sm:grid">
          <span>User</span>
          <span>Department</span>
          <span>Role</span>
          <span>Status</span>
          <span>Joined</span>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        ) : users.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 py-16 text-sm text-gray-500 dark:text-gray-400">
            <Search className="h-8 w-8 opacity-40" />
            No users found for "{search}"
          </div>
        ) : (
          /* Virtualized scroll container */
          <div
            ref={parentRef}
            className="overflow-auto"
            style={{ height: Math.min(users.length * 64, 560) }}
          >
            <div
              style={{
                height: rowVirtualizer.getTotalSize(),
                position: 'relative',
              }}
            >
              {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                const user = users[virtualRow.index]
                return (
                  <div
                    key={user.id}
                    data-index={virtualRow.index}
                    ref={rowVirtualizer.measureElement}
                    style={{
                      position: 'absolute',
                      top: virtualRow.start,
                      left: 0,
                      right: 0,
                    }}
                    className="grid grid-cols-[2fr_2fr_1fr_1fr_1fr] items-center gap-4 border-b px-5 py-3 last:border-0 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                  >
                    {/* User info */}
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar name={user.name} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                          {user.name}
                        </p>
                        <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                          {user.email}
                        </p>
                      </div>
                    </div>
                    <span className="truncate text-sm text-gray-600 dark:text-gray-400">
                      {user.department}
                    </span>
                    <span className={`text-sm font-medium capitalize ${roleColors[user.role]}`}>
                      {user.role}
                    </span>
                    <Badge variant={statusVariant[user.status]} dot>
                      {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                    </Badge>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {formatDate(user.joinedAt)}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
