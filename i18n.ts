import { getLang } from './lang'

/**
 * Tłumaczenia interfejsu. Kluczem jest polski tekst, więc brak wpisu w słowniku po prostu pokazuje polski oryginał.
 * Język czytany przy renderowaniu; zmiana języka przeładowuje okno.
 */
export type Dictionary = Record<string, string>

export function createT(dictionary: Dictionary): (polish: string) => string {
  return (polish: string) => (getLang() === 'en' ? (dictionary[polish] ?? polish) : polish)
}
