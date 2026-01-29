import { useEffect } from 'react'

export function useTheme() {
  useEffect(() => {
    const theme = localStorage.getItem('theme') || 'modern'
    document.documentElement.setAttribute('data-theme', theme)
  }, [])
}

export function useThemeSwitch() {
  const toggleTheme = () => {
    const current = document.documentElement.getAttribute('data-theme') || 'modern'
    const next = current === 'modern' ? 'luxe' : 'modern'
    document.documentElement.setAttribute('data-theme', next)
    localStorage.setItem('theme', next)
    return next
  }
  return { toggleTheme }
}

