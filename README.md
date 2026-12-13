# zinx-ui

Wspólne wartości (`tokens.css`) i ogólne zasady dla elementów (`base.css`) dla aplikacji ZINX.

## Motywy

- **Jasny** (domyślny) i **ciemny**. Użytkownik wybiera, a wybór jest zapamiętywany w aplikacji.
- Ciemny włącza się przez `<html data-theme="dark">`. Gdy atrybutu nie ma, działa ustawienie systemu.
- `data-theme="light"` zawsze wymusza jasny.
- Akcent: w ciemnym motywie turkus `#2dd4bf` (wybór właściciela). W jasnym `#0f766e`, bo jaśniejszy turkus nie spełnia kontrastu 4.5:1 na białym tle.

## Użycie

W punkcie wejścia aplikacji, przed jej własnymi stylami:

```ts
import '../../zinx-ui/tokens.css'
import '../../zinx-ui/base.css'
```

Ścieżka zależy od miejsca pakietu. Docelowo aplikacje będą go importować jako zależność `file:`.

## Zasady

- `tokens.css` zawiera tylko wartości i nazwy semantyczne. Bez nazw aplikacji i bez wymiarów konkretnych ekranów.
- `base.css` korzysta wyłącznie ze zmiennych z `tokens.css`.
- Nadpisania dla konkretnej aplikacji (np. inny akcent) idą do `app.css` w tej aplikacji. Tylko zmienne, bez nowych kolorów wpisanych na sztywno.
- Układ i wymiary poszczególnych ekranów zostają w CSS tej aplikacji.
- Tekst na tle musi mieć kontrast co najmniej 4.5:1 w obu motywach.
- Styl płaski: bez cieni i gradientów dla zwykłych elementów. Wyróżnienie robią tło z `--accent-soft` i obramowanie `--accent-line`.
