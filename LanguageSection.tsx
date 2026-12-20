import { tShared } from './i18nShared'
import { useState } from 'react'
import { getLang, setLang, type Lang } from './lang'

const OPTIONS: { id: Lang; label: string }[] = [
  { id: 'pl', label: 'Polski' },
  { id: 'en', label: 'English' }
]

/**
 * Dział „Język” w ustawieniach. Wybór jest zapisywany już teraz; tłumaczenia interfejsu
 * na angielski dojdą, gdy aplikacje będą gotowe.
 */
export default function LanguageSection(): JSX.Element {
  const [lang, setState] = useState<Lang>(getLang())
  const choose = (next: Lang): void => {
    setLang(next)
    setState(next)
    // tłumaczenia czytane są przy renderowaniu, więc odświeżamy okno
    window.location.reload()
  }
  return (
    <div className="zx-language">
      <h3>{tShared('Język')}</h3>
      <p className="zx-muted-text">{tShared('Język interfejsu. Zmiana odświeża okno.')}</p>
      <div className="zx-seg" role="radiogroup" aria-label={tShared('Język')}>
        {OPTIONS.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={lang === o.id}
            className={lang === o.id ? 'is-active' : ''}
            onClick={() => choose(o.id)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}
