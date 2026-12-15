import { useCallback, useState } from 'react'

/**
 * Ukryte elementy aplikacji (np. podstrony w pasku bocznym), zapamiętane w localStorage pod kluczem `zinx.hidden.<app>`.
 * Ukrycie tylko chowa element z menu; dane nie są kasowane.
 */
export function useHiddenElements(app: string): {
  hidden: Set<string>
  isHidden: (id: string) => boolean
  setShown: (id: string, shown: boolean) => void
} {
  const storageKey = `zinx.hidden.${app}`
  const [hidden, setHiddenState] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      return new Set(raw ? (JSON.parse(raw) as string[]) : [])
    } catch {
      return new Set()
    }
  })

  const setShown = useCallback(
    (id: string, shown: boolean): void => {
      setHiddenState((prev) => {
        const next = new Set(prev)
        if (shown) next.delete(id)
        else next.add(id)
        localStorage.setItem(storageKey, JSON.stringify([...next]))
        return next
      })
    },
    [storageKey]
  )

  return { hidden, isHidden: (id) => hidden.has(id), setShown }
}
