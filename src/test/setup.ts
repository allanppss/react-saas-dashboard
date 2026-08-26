import '@testing-library/jest-dom'
import { afterEach, beforeAll, afterAll, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import { setupServer } from 'msw/node'
import { handlers } from '@/mocks/handlers'

// MSW server for unit tests
export const server = setupServer(...handlers)

// Suppress React Router v6 future flag warnings in test output
const originalWarn = console.warn
beforeAll(() => {
  console.warn = (...args: unknown[]) => {
    const msg = typeof args[0] === 'string' ? args[0] : ''
    if (msg.includes('React Router Future Flag Warning')) return
    originalWarn(...args)
  }
  // Suppress jsdom "Not implemented: navigation" from Axios 401 interceptor
  vi.spyOn(console, 'error').mockImplementation((...args: unknown[]) => {
    const msg = String(args[0] ?? '')
    if (msg.includes('Not implemented: navigation')) return
    console.error(...args)
  })
  server.listen({ onUnhandledRequest: 'warn' })
})
afterEach(() => {
  server.resetHandlers()
  cleanup()
})
afterAll(() => {
  console.warn = originalWarn
  vi.restoreAllMocks()
  server.close()
})
