import { tShared } from './i18nShared'
import { useEffect, useState, type ReactNode } from 'react'

/** Jeden dział ustawień: lewa kolumna ma przycisk, prawa pokazuje treść */
export interface SettingsSection {
  id: string
  label: string
  render: () => ReactNode
}

/**
 * Okno ustawień wzorowane na ZIM: nakładka z przyciemnieniem, po lewej nawigacja działów,
 * po prawej treść wybranego działu. Zamyka się przyciskiem ✕, klawiszem Escape albo kliknięciem w tło.
 * Działy i ich treść podaje aplikacja; wygląd okna jest wspólny dla wszystkich aplikacji ZINX.
 */
export default function SettingsDialog({
  title = tShared('Ustawienia'),
  sections,
  initialId,
  onClose
}: {
  title?: string
  sections: SettingsSection[]
  initialId?: string
  onClose: () => void
}): JSX.Element {
  const [activeId, setActiveId] = useState<string>(initialId ?? sections[0]?.id ?? '')
  const active = sections.find((s) => s.id === activeId) ?? sections[0]

  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="zx-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="zx-settings" role="dialog" aria-label={title}>
        <nav className="zx-settings-nav">
          <h2>{title}</h2>
          {sections.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`zx-settings-view ${active?.id === s.id ? 'is-active' : ''}`}
              aria-current={active?.id === s.id ? 'true' : undefined}
              onClick={() => setActiveId(s.id)}
            >
              {s.label}
            </button>
          ))}
        </nav>
        <section className="zx-settings-body">
          <button type="button" className="zx-settings-close" onClick={onClose} aria-label={tShared('Zamknij')}>
            ✕
          </button>
          {active?.render()}
        </section>
      </div>
    </div>
  )
}
