// stores/useThemeStore.js
import { create } from 'zustand'

export const useThemeStore = create((set) => {
  // Always default to dark if nothing stored
  let storedTheme = 'dark'
  if (typeof window !== 'undefined') {
    storedTheme = localStorage.getItem('theme') || 'dark'
    localStorage.setItem('theme', storedTheme) // ensure it's saved
    document.documentElement.classList.toggle('dark', storedTheme === 'dark')
  }

  return {
    theme: storedTheme,
    toggleTheme: () =>
      set((state) => {
        const newTheme = state.theme === 'dark' ? 'light' : 'dark'
        if (typeof window !== 'undefined') {
          localStorage.setItem('theme', newTheme)
          document.documentElement.classList.toggle('dark', newTheme === 'dark')
        }
        return { theme: newTheme }
      }),
  }
})
