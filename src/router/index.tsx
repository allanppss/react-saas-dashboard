import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { ProtectedRoute } from './ProtectedRoute'
import { LoginPage }     from '@/pages/LoginPage'
import { DashboardPage } from '@/pages/DashboardPage'
import { AnalyticsPage } from '@/pages/AnalyticsPage'
import { UsersPage }     from '@/pages/UsersPage'
import { SettingsPage }  from '@/pages/SettingsPage'
import { NotFoundPage }  from '@/pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard',  element: <DashboardPage /> },
      { path: 'analytics',  element: <AnalyticsPage /> },
      { path: 'users',      element: <UsersPage />     },
      { path: 'settings',   element: <SettingsPage />  },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])
