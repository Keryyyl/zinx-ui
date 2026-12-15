export type Lang = 'pl' | 'en'

export const LANG_STORAGE_KEY = 'zinx.lang'

/** Język interfejsu (zapisany na tym komputerze). Domyślnie polski. */
export function getLang(): Lang {
  try {
    return localStorage.getItem(LANG_STORAGE_KEY) === 'en' ? 'en' : 'pl'
  } catch {
    return 'pl'
  }
}

export function setLang(lang: Lang): void {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang)
  } catch {
    // brak zapisu = wróci domyślny po restarcie
  }
}
