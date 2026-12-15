/** Pozycja planowana na podstronie: nazwa i krótki opis, bez działania (w szkielecie wyłączona) */
export interface PlannedControl {
  label: string
  hint?: string
}

/**
 * Szkielet podstrony ustawień: nagłówek, opis i lista planowanych elementów.
 * Elementy są wyłączone, dopóki nie dostaną działania. Wspólny wygląd dla wszystkich aplikacji ZINX.
 */
export default function PlaceholderSection({
  title,
  description,
  controls
}: {
  title: string
  description: string
  controls: PlannedControl[]
}): JSX.Element {
  return (
    <div className="zx-placeholder">
      <h3>{title}</h3>
      <p className="zx-muted-text">{description}</p>
      <ul className="zx-placeholder-list">
        {controls.map((c) => (
          <li key={c.label} className="zx-element-row">
            <span className="zx-element-text">
              <span>{c.label}</span>
              {c.hint && <span className="zx-muted-text">{c.hint}</span>}
            </span>
            <span className="zx-soon">wkrótce</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
