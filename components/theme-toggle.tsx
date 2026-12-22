import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react'
import { flushSync } from 'react-dom'

type Theme = 'light' | 'dark'

type ThemeContextValue = {
  theme: Theme
  toggleTheme: (button: HTMLButtonElement) => void
}

const THEME_STORAGE_KEY = 'theme'

const ThemeContext = createContext<ThemeContextValue | null>(null)

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  document.documentElement.style.colorScheme = theme
}

// The project's TypeScript DOM definitions predate the View Transition API.
function eclipse(button: HTMLButtonElement, update: () => void) {
  const doc = document as Document & {
    startViewTransition?: (callback: () => void) => { finished: Promise<void> }
  }
  if (
    !doc.startViewTransition ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    update()
    return
  }

  const root = doc.documentElement
  if (root.classList.contains('eclipse')) return

  const { left, top, width, height } = button.getBoundingClientRect()
  root.style.setProperty(
    '--eclipse-origin',
    `${left + width / 2}px ${top + height / 2}px`,
  )
  root.classList.add('eclipse')
  const transition = doc.startViewTransition(() => flushSync(update))
  transition.finished.finally(() => {
    root.classList.remove('eclipse')
    root.style.removeProperty('--eclipse-origin')
  })
}

function getPreferredTheme(): Theme {
  if (typeof window === 'undefined') {
    return 'light'
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY)
    const initialTheme =
      storedTheme === 'light' || storedTheme === 'dark'
        ? storedTheme
        : getPreferredTheme()

    setTheme(initialTheme)
    applyTheme(initialTheme)

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleSystemThemeChange = () => {
      if (localStorage.getItem(THEME_STORAGE_KEY)) {
        return
      }

      const nextTheme = mediaQuery.matches ? 'dark' : 'light'
      setTheme(nextTheme)
      applyTheme(nextTheme)
    }

    mediaQuery.addEventListener('change', handleSystemThemeChange)

    return () => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange)
    }
  }, [])

  const value = {
    theme,
    toggleTheme: (button: HTMLButtonElement) => {
      eclipse(button, () => {
        const nextTheme = theme === 'dark' ? 'light' : 'dark'
        setTheme(nextTheme)
        applyTheme(nextTheme)
        localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
      })
    },
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }

  return context
}

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={(event) => toggleTheme(event.currentTarget)}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="inline-flex items-center gap-2 rounded-full border border-stone-800/90 bg-stone-950/90 px-3 py-2 text-sm font-semibold text-stone-100 shadow-sm backdrop-blur transition-colors hover:border-stone-700 hover:text-white dark:border-stone-300/80 dark:text-stone-800 dark:hover:border-stone-400 dark:hover:text-stone-950"
    >
      <span aria-hidden="true">{isDark ? '☀️' : '🌙'}</span>
    </button>
  )
}
