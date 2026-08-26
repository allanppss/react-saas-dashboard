import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import { QueryClient } from '@tanstack/react-query'
import { AuthProvider, useAuth } from '../AuthContext'
import { useAuthStore } from '@/store/authStore'

function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  })
}

function Wrapper({ children }: { children: React.ReactNode }) {
  return (
    <MemoryRouter>
      <QueryClientProvider client={createTestQueryClient()}>
        <AuthProvider>{children}</AuthProvider>
      </QueryClientProvider>
    </MemoryRouter>
  )
}

function TestComponent() {
  const { user, isAuthenticated, login, logout } = useAuth()
  return (
    <div>
      <p data-testid="auth">{isAuthenticated ? 'logged-in' : 'logged-out'}</p>
      <p data-testid="user">{user?.name ?? 'none'}</p>
      <button onClick={() => login('admin@demo.com', 'password123')}>Login</button>
      <button onClick={logout}>Logout</button>
    </div>
  )
}

describe('useAuth', () => {
  beforeEach(() => {
    useAuthStore.setState({ user: null, token: null, isAuthenticated: false })
    localStorage.clear()
  })

  it('starts in unauthenticated state', () => {
    render(<TestComponent />, { wrapper: Wrapper })
    expect(screen.getByTestId('auth')).toHaveTextContent('logged-out')
    expect(screen.getByTestId('user')).toHaveTextContent('none')
  })

  it('logs in successfully with valid credentials', async () => {
    render(<TestComponent />, { wrapper: Wrapper })
    fireEvent.click(screen.getByText('Login'))
    await waitFor(() => {
      expect(screen.getByTestId('auth')).toHaveTextContent('logged-in')
    })
    expect(screen.getByTestId('user')).toHaveTextContent('Alex Johnson')
  })

  it('logs out correctly', async () => {
    render(<TestComponent />, { wrapper: Wrapper })
    fireEvent.click(screen.getByText('Login'))
    await waitFor(() => {
      expect(screen.getByTestId('auth')).toHaveTextContent('logged-in')
    })
    fireEvent.click(screen.getByText('Logout'))
    expect(screen.getByTestId('auth')).toHaveTextContent('logged-out')
    expect(screen.getByTestId('user')).toHaveTextContent('none')
  })

  it('throws when used outside AuthProvider', () => {
    const originalError = console.error
    console.error = () => {}
    expect(() => render(<TestComponent />)).toThrow(
      'useAuth must be used within <AuthProvider>',
    )
    console.error = originalError
  })
})
