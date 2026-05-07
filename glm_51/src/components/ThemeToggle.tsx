import { useTheme } from '../hooks/useTheme'

const THEMES = [
  { value: 'ink' as const, label: 'Ink', icon: '✒' },
  { value: 'celadon' as const, label: 'Celadon', icon: '豌' },
  { value: 'iron' as const, label: 'Iron', icon: '⚙' },
]

export default function ThemeToggle() {
  const { theme, themeName, cycle } = useTheme()
  const current = THEMES.find((t) => t.value === theme)!

  return (
    <button
      className="theme-cycle-btn"
      onClick={cycle}
      aria-label={`Switch theme. Current: ${current.label}`}
    >
      <span>{current.icon}</span>
      <span>{themeName}</span>
    </button>
  )
}