/* ZINX UI: wybór motywu. Zapamiętywany w localStorage tej aplikacji.
   "system" oznacza, że motyw idzie za ustawieniami systemu (brak atrybutu data-theme). */

export type ThemeChoice = 'system' | 'light' | 'dark'

export const THEME_STORAGE_KEY = 'zinx.theme'

export function getThemeChoice(): ThemeChoice {
  try {
    const v = localStorage.getItem(THEME_STORAGE_KEY)
    return v === 'light' || v === 'dark' ? v : 'system'
  } catch {
    return 'system'
  }
}

export function applyTheme(choice: ThemeChoice): void {
  const root = document.documentElement
  if (choice === 'system') delete root.dataset.theme
  else root.dataset.theme = choice
  try {
    localStorage.setItem(THEME_STORAGE_KEY, choice)
  } catch {
    /* brak dostępu do pamięci: motyw działa, tylko nie zapamięta się po restarcie */
  }
}

/** Wywołaj raz przed renderowaniem interfejsu. */
export function initTheme(): void {
  applyTheme(getThemeChoice())
}
