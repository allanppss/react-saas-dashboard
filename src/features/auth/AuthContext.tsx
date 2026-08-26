import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { useAuthStore } from '@/store/authStore'
import api from '@/lib/api'
import type { User } from '@/types'

interface AuthContextValue {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const { user, token, isAuthenticated, login: storeLogin, logout: storeLogout, setUser } =
    useAuthStore()

  // Re-validate the token on mount (optional UX touch)
  useEffect(() => {
    if (!isAuthenticated) return
    api
      .get<User>('/auth/me')
      .then((res) => setUser(res.data))
      .catch(() => storeLogout())
  }, [isAuthenticated, setUser, storeLogout])

  const login = async (email: string, password: string) => {
    const res = await api.post<{ user: User; token: string }>('/auth/login', {
      email,
      password,
    })
    storeLogin(res.data.user, res.data.token)
  }

  const logout = () => {
    storeLogout()
  }

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

/** Provides access to the auth context. Must be used inside <AuthProvider>. */
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>')
  return ctx
}
