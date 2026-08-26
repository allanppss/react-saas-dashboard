import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import { AuthProvider } from '@/features/auth/AuthContext'
import { useAuthStore } from '@/store/authStore'
import { LoginPage } from '../LoginPage'

function createTestQueryClient() {
  return new QueryClient({ defaultOptions: { queries: { retry: false } } })
}

function Wrapper() {
  return (
    <MemoryRouter initialEntries={['/login']}>
      <QueryClientProvider client={createTestQueryClient()}>
        <AuthProvider>
          <LoginPage />
        </AuthProvider>
      </QueryClientProvider>
    </MemoryRouter>
  )
}

describe('LoginPage', () => {
  beforeEach(() => {
    useAuthStore.setState({ user: null, token: null, isAuthenticated: false })
    localStorage.clear()
  })

  it('renders the login form', () => {
    render(<Wrapper />)
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
  })

  it('shows demo credentials hint', () => {
    render(<Wrapper />)
    expect(screen.getByText(/admin@demo.com/i)).toBeInTheDocument()
  })

  it('shows validation error for empty email', async () => {
    render(<Wrapper />)
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))
    await waitFor(() => {
      expect(screen.getByText(/valid email/i)).toBeInTheDocument()
    })
  })

  it('shows validation error for short password', async () => {
    render(<Wrapper />)
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'test@test.com' },
    })
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: '123' },
    })
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))
    await waitFor(() => {
      expect(screen.getByText(/at least 6 characters/i)).toBeInTheDocument()
    })
  })

  it('shows error message for invalid credentials', async () => {
    render(<Wrapper />)
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'wrong@email.com' },
    })
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: 'wrongpassword' },
    })
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))
    await waitFor(() => {
      expect(screen.getByText(/invalid email or password/i)).toBeInTheDocument()
    })
  })

  it('accepts valid credentials and logs in', async () => {
    render(<Wrapper />)
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'admin@demo.com' },
    })
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: 'password123' },
    })
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))
    await waitFor(() => {
      expect(useAuthStore.getState().isAuthenticated).toBe(true)
    })
  })
})
