import { useEffect } from 'react'
import { useUIStore } from '@/store/uiStore'

/**
 * Syncs the Zustand dark-mode state with the <html> element's `class`.
 * This component renders nothing — it exists purely as a side-effect hook.
 */
export function DarkModeSync() {
  const isDarkMode = useUIStore((s) => s.isDarkMode)

  useEffect(() => {
    const root = document.documentElement
    if (isDarkMode) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [isDarkMode])

  return null
}
