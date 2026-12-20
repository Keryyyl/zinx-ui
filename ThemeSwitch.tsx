import { tShared } from './i18nShared'
import { useState } from 'react'
import { applyTheme, getThemeChoice, type ThemeChoice } from './theme'

const OPTIONS: { id: ThemeChoice; label: string }[] = [
  { id: 'system', label: tShared('Auto') },
  { id: 'light', label: tShared('Jasny') },
  { id: 'dark', label: tShared('Ciemny') }
]

/** Wybór motywu: Auto (wg systemu), jasny albo ciemny. Wspólny dla wszystkich aplikacji ZINX. */
export default function ThemeSwitch({ compact = false }: { compact?: boolean }): JSX.Element {
  const [choice, setChoice] = useState<ThemeChoice>(getThemeChoice)

  const pick = (next: ThemeChoice): void => {
    applyTheme(next)
    setChoice(next)
  }

  return (
    <div className={`zx-theme-switch ${compact ? 'is-compact' : ''}`}>
      {!compact && (
        <span className="zx-theme-label" id="zx-theme-label">
          Motyw
        </span>
      )}
      <div className="zx-segmented" role="group" aria-label={tShared('Motyw')} aria-labelledby={compact ? undefined : 'zx-theme-label'}>
        {OPTIONS.map((o) => (
          <button key={o.id} type="button" aria-pressed={choice === o.id} onClick={() => pick(o.id)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}
