import { useState, useEffect, useCallback } from 'react'

type Theme = 'ink' | 'celadon' | 'iron'
const THEMES: Theme[] = ['ink', 'celadon', 'iron']

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = localStorage.getItem('glm-theme') as Theme | null
    if (stored && THEMES.includes(stored)) return stored
    return 'ink'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('glm-theme', theme)
  }, [theme])

  const cycle = useCallback(() => {
    setTheme((prev) => {
      const idx = THEMES.indexOf(prev)
      return THEMES[(idx + 1) % THEMES.length]
    })
  }, [])

  const themeName = theme === 'ink' ? 'Ink' : theme === 'celadon' ? 'Celadon' : 'Iron'

  return { theme, themeName, cycle }
}