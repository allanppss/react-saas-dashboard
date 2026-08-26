import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import { useLocalStorage } from '../useLocalStorage'

describe('useLocalStorage', () => {
  beforeEach(() => localStorage.clear())

  it('returns the initial value when localStorage is empty', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'default'))
    expect(result.current[0]).toBe('default')
  })

  it('sets and retrieves a value from localStorage', () => {
    const { result } = renderHook(() => useLocalStorage<string>('test-key', ''))
    act(() => { result.current[1]('hello') })
    expect(result.current[0]).toBe('hello')
    expect(localStorage.getItem('test-key')).toBe('"hello"')
  })

  it('persists complex objects', () => {
    const initial = { name: 'Alice', age: 30 }
    const { result } = renderHook(() =>
      useLocalStorage<typeof initial>('user', initial),
    )
    act(() => { result.current[1]({ name: 'Bob', age: 25 }) })
    expect(result.current[0]).toEqual({ name: 'Bob', age: 25 })
  })

  it('supports functional updater pattern', () => {
    const { result } = renderHook(() => useLocalStorage('count', 0))
    act(() => { result.current[1]((prev) => prev + 1) })
    act(() => { result.current[1]((prev) => prev + 1) })
    expect(result.current[0]).toBe(2)
  })

  it('removes the value from localStorage on removeValue', () => {
    const { result } = renderHook(() => useLocalStorage('key', 'value'))
    act(() => { result.current[1]('stored') })
    act(() => { result.current[2]() })   // removeValue
    expect(result.current[0]).toBe('value') // back to initial
    expect(localStorage.getItem('key')).toBeNull()
  })

  it('reads existing localStorage value on mount', () => {
    localStorage.setItem('existing', JSON.stringify('preloaded'))
    const { result } = renderHook(() => useLocalStorage('existing', ''))
    expect(result.current[0]).toBe('preloaded')
  })
})
