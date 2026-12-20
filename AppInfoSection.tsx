import { tShared } from './i18nShared'
import type { ReactNode } from 'react'

/** Aplikacje ekosystemu ZINX z krótkim opisem (do sekcji o systemie) */
export const ZINX_APPS: { name: string; fullName: string; text: string }[] = [
  { name: 'ZIM', fullName: 'Zero Inbox Messages', text: 'poczta' },
  { name: 'CTHX', fullName: 'Calendar Todo-List Habit Tracker', text: 'kalendarz, zadania i nawyki' },
  { name: 'PFMX', fullName: 'Personal Finance Manager', text: 'finanse osobiste' },
  { name: 'EINPX', fullName: 'Everything IN One Place', text: 'pulpit dnia' },
  { name: 'Klaudiusz', fullName: 'Klaudiusz', text: 'asystent głosowy' }
]

/**
 * Podstrona o aplikacji: nazwa i wersja, opis (`children`), a na dole informacje o całym systemie ZINX.
 * Wspólna dla wszystkich aplikacji; treść zasad każda aplikacja podaje sama.
 */
export default function AppInfoSection({
  name,
  fullName,
  version,
  lead,
  children
}: {
  name: string
  fullName: string
  version: string
  lead: ReactNode
  children?: ReactNode
}): JSX.Element {
  return (
    <div className="zx-about">
      <header className="zx-about-head">
        <h3>{name}</h3>
        <p className="zx-about-full">{fullName}</p>
        <p className="zx-muted-text">{tShared('Wersja')} {version} · {tShared('część ekosystemu ZINX')}</p>
      </header>
      <p className="zx-about-lead">{lead}</p>
      {children}
      <section className="zx-about-zinx">
        <h4>ZINX: Zero Interactions Needed</h4>
        <p className="zx-muted-text">
          {tShared('ZINX to zestaw małych aplikacji na macOS, które dzielą jeden wygląd i jeden sposób obsługi. Każda robi jedną rzecz, a dane zostają na tym komputerze.')}
        </p>
        <ul>
          {ZINX_APPS.map((a) => (
            <li key={a.name}>
              <strong>{a.name}</strong> <span className="zx-muted-text">· {a.fullName} · {tShared(a.text)}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
