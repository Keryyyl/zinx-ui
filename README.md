# zinx-ui

Wspólne wartości (tokens.css) i ogólne zasady dla elementów (base.css) dla aplikacji ZINX.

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
