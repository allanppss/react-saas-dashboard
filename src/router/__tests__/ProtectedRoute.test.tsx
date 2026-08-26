import { render, screen } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import { AuthProvider } from '@/features/auth/AuthContext'
import { useAuthStore } from '@/store/authStore'
import { ProtectedRoute } from '../ProtectedRoute'

function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
}

interface WrapperProps {
  initialPath?: string
  children: React.ReactNode
}

function Wrapper({ initialPath = '/', children }: WrapperProps) {
  return (
    <MemoryRouter initialEntries={[initialPath]}>
      <QueryClientProvider client={createTestQueryClient()}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<div>Login Page</div>} />
            <Route path="/" element={children} />
          </Routes>
        </AuthProvider>
      </QueryClientProvider>
    </MemoryRouter>
  )
}

describe('ProtectedRoute', () => {
  beforeEach(() => {
    useAuthStore.setState({ user: null, token: null, isAuthenticated: false })
    localStorage.clear()
  })

  it('redirects to /login when not authenticated', () => {
    render(
      <Wrapper>
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      </Wrapper>,
    )
    expect(screen.getByText('Login Page')).toBeInTheDocument()
    expect(screen.queryByText('Protected Content')).not.toBeInTheDocument()
  })

  it('renders children when authenticated', () => {
    useAuthStore.setState({
      user: { id: '1', name: 'Test User', email: 'test@test.com', role: 'admin' },
      token: 'fake-token',
      isAuthenticated: true,
    })
    render(
      <Wrapper>
        <ProtectedRoute>
          <div>Protected Content</div>
        </ProtectedRoute>
      </Wrapper>,
    )
    expect(screen.getByText('Protected Content')).toBeInTheDocument()
  })
})
