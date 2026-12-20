import { tShared } from './i18nShared'
/** Jeden element do pokazania albo schowania w menu aplikacji */
export interface UiElement {
  id: string
  label: string
  /** krótki opis pod nazwą (opcjonalnie) */
  description?: string
  /** element, którego nie da się ukryć (np. skrzynka Odebrane) */
  locked?: boolean
}

/**
 * Dział „Elementy UI”: włączanie i wyłączanie widoków z menu. Wspólny dla wszystkich aplikacji ZINX.
 * Ukryty widok znika z menu i skrótów klawiszowych; jego dane zostają.
 */
export default function ElementsSection({
  elements,
  isShown,
  onChange
}: {
  elements: UiElement[]
  isShown: (id: string) => boolean
  onChange: (id: string, shown: boolean) => void
}): JSX.Element {
  return (
    <div className="zx-elements">
      <h3>{tShared('Widoki w menu')}</h3>
      <p className="zx-muted-text">{tShared('Wyłączony widok znika z menu. Dane nie są kasowane, a widok możesz włączyć w każdej chwili.')}</p>
      <ul className="zx-element-list">
        {elements.map((e) => (
          <li key={e.id} className="zx-element-row">
            <label htmlFor={`zx-el-${e.id}`} className="zx-element-text">
              <span>{e.label}</span>
              {e.description && <span className="zx-muted-text">{e.description}</span>}
            </label>
            <input
              id={`zx-el-${e.id}`}
              type="checkbox"
              role="switch"
              className="zx-switch"
              checked={isShown(e.id)}
              disabled={e.locked}
              onChange={(ev) => onChange(e.id, ev.target.checked)}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
