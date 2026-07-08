// stores/useThemeStore.js
import { create } from 'zustand'

export const useThemeStore = create((set) => {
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
          // @ts-ignore
          if (document.startViewTransition) {
            // @ts-ignore
            document.startViewTransition(() => {
              localStorage.setItem('theme', newTheme)
              document.documentElement.classList.toggle('dark', newTheme === 'dark')
            })
          } else {
            localStorage.setItem('theme', newTheme)
            document.documentElement.classList.toggle('dark', newTheme === 'dark')
          }
        }
        return { theme: newTheme }
      }),
  }
})
