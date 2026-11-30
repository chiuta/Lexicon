# Lexicon

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.5.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna · **Offline:** pełny (bez żądań sieciowych; przewodnik to wyłącznie tekst)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Lexicon to silnik słownikowy działający całkowicie offline, w jednym pliku HTML. Nie zawiera kompletnego słownika: przynosisz własne słowniki (TSV/CSV, JSON, StarDict, dictd, XDXF), przechowujesz je w IndexedDB i natychmiast w nich wyszukujesz: według prefiksu, dokładnie, bez względu na znaki diakrytyczne, w przybliżeniu (Damerau–Levenshtein), formy fleksyjne, pełny tekst w definicjach oraz symbole wieloznaczne (`?`, `*`). Ma historię, ulubione, słowo dnia, fiszki z powtórkami w odstępach, eksport i sprawdzanie pisowni. Dołączony zestaw (431 oryginalnych haseł rumuńskich) to **zestaw demonstracyjny, a nie kompletny słownik**.

![screenshot](screenshot.en.png)

**Aplikacja na żywo:** https://chiuta.github.io/apps/Lexicon/

## Nowość w 2.0.0: ujednolicona karta i ujednolicony indeks

Gdy słowo występuje w kilku aktywnych słownikach (lub ma synonimy), hasło otwiera się z **ujednoliconą kartą**: jeden wiersz podsumowania na słownik; **odpowiedniki z innych słowników** (krótkie znaczenia są wyszukiwane jako hasła w pozostałych lokalnych słownikach, dzięki czemu słowniki EN→RO i RO→EN uzupełniają się nawzajem); **synonimy** (nowe pole importu `synonyms`, zachowywane przy eksporcie) i przykłady ze wszystkich słowników, z przyciskiem „Kopiuj kartę”. Na karcie **Słowniki** „Ujednolicony indeks” jednorazowo oblicza hasła wspólne dla kilku słowników i przechowuje je w IndexedDB; jest przebudowywany automatycznie tylko wtedy, gdy zmieni się zestaw słowników. Ograniczenia: powiązania między słownikami opierają się na dokładnych dopasowaniach krótkich znaczeń (bez analizy językowej); wyszukiwanie rozmyte i jednoczesne wyszukiwanie w wielu słownikach istniały już wcześniej.

## Jak używać
1. Otwórz kartę **Słowniki** i wybierz pliki (można zaimportować kilka naraz). Dla TSV/CSV/JSON wyświetlany jest podgląd i mapowanie kolumn.
2. Uzupełnij metadane: tytuł, języki, źródło i **licencję** (obowiązkowa; bez niej pojawia się ostrzeżenie).
3. Włączaj/wyłączaj słowniki i zmieniaj kolejność wyświetlania.
4. W **Wyszukiwaniu** wpisz słowo: podpowiedzi pojawiają się w czasie rzeczywistym; `[[słowo]]` i linki wewnętrzne w hasłach otwierają się bezpośrednio. Skrót: `/` przenosi kursor do pola wyszukiwania.
5. **Fiszki** (uproszczony SM-2), **Narzędzia** (eksport ulubionych jako CSV/JSON/Markdown, eksport wyszukanego podzbioru, „Sprawdź pisownię tekstu”, kopia zapasowa `.fff.json`, „Usuń wszystko”).

## Przynieś własny słownik
Folder `exemple/` zawiera `model.tsv` i `model.json` (minimalny format: słowo, definicja, opcjonalnie formy, kategoria, przykłady, etymologia). Oba pliki to ręcznie napisane przykładowe hasła, niepochodzące z żadnego cudzego słownika; `model.json` deklaruje je jako „domenę publiczną (przykład)”, a obejmuje je również licencja MIT repozytorium (zob. `LICENSE`).

**Sprawdź licencję każdego źródła (na przykład dane publikowane przez dexonline mają własną licencję i warunki uznania autorstwa; nie zweryfikowałem/am aktualnych warunków).** Aplikacja nie zawiera ani nie pobiera żadnego słownika o niepewnej licencji; odpowiedzialność za importowane dane spoczywa na tobie.

## Obsługiwane formaty
- **TSV / CSV** z wierszem nagłówka (wykrywany separator, pola w cudzysłowie, kodowania UTF-8, Windows-1250/1252, ISO-8859-2). Pola `forme` i `exemple` są rozdzielane znakiem `|`.
- **JSON**: lista obiektów, obiekt słowo→definicja, lista list lub natywny format `lexicon-dict`.
- **StarDict**: `.ifo` + `.idx` (+ `.idx.gz`) + `.dict` lub `.dict.dz` (gzip/dictzip, przez `DecompressionStream`), `.syn` (stają się formami), 32- lub 64-bitowe przesunięcia, `sametypesequence`.
- **dictd**: `.index` + `.dict` / `.dict.dz`, przesunięcia w base-64.
- Prosty **XDXF** (`<ar>`, `<k>`).

## Czego NIE robi i jego ograniczenia
- Nie ma własnej zawartości leksykograficznej poza zestawem demonstracyjnym.
- Plik jest przy imporcie wczytywany w całości do pamięci; bardzo duże pliki (setki MB) mogą przekroczyć pamięć przeglądarki.
- Wyszukiwanie w definicjach przeszukuje wszystkie hasła (bez indeksu odwróconego) i heurystycznie szereguje dopasowania tekstowe (wystąpienia, zgodność z hasłem, długość definicji — nie BM25).
- Linki zewnętrzne w hasłach nie są aktywne: są pokazywane jako tekst z adresem.
- XDXF jest obsługiwany tylko w prostej postaci; HTML jest oczyszczany przez własny parser z listą dozwolonych znaczników, więc złożone formatowanie ginie.
- Import 300 000 haseł jest powolny (zob. niżej); późniejsze wyszukiwanie jest natychmiastowe.
- Sprawdzanie pisowni opiera się wyłącznie na aktywnych słownikach (słowa i formy); nie przeprowadza analizy gramatycznej.
- Bez IndexedDB (tryb prywatny) dane pozostają tylko w pamięci i giną po ponownym wczytaniu; aplikacja ostrzega o tym.

## Prywatność
Działa lokalnie i niczego nie wysyła. Nie ma żądań sieciowych (`connect-src 'none'`). Słowniki są w IndexedDB, a historia, ulubione, język i motyw w `localStorage` (klucze `fff.lexicon.*`). „Usuń wszystko” usuwa to wszystko.

## Zmierzona wydajność (w testach, headless Chromium, obciążona maszyna)
Syntetyczny zestaw 300 000 haseł (TSV 32,8 MB, 100 000 z formami):
- import i indeksowanie: 270–353 s (zapis do IndexedDB; silnie zależy od obciążenia maszyny);
- podpowiedzi w czasie rzeczywistym: średnio 0,02 ms, p95 0,1 ms, maksimum 4 ms (708 zapytań; cel wynosił poniżej 50 ms);
- dokładne 0,4 ms, po prefiksie 0,2 ms, symbol wieloznaczny z początkowym `*` 37–427 ms, pełne rozmyte 49–464 ms, podpowiedzi rozmyte bez prefiksu 0,2–1,9 s;
- pełny tekst w definicjach: 2–3 s (5,7 s bez dopasowania);
- ponowne wczytanie z zestawem 300 000 w IndexedDB: 150–250 ms; sterta około 141 MB.

## Informacje techniczne
Pojedynczy `index.html`, skrypt wbudowany z haszem w CSP (`script-src 'sha256-…'`, `default-src 'none'`, `connect-src 'none'`, bez wbudowanych procedur obsługi, bez `eval`; `worker-src blob:` jest dziedziczone z szablonu). Indeks w pamięci (posortowane znormalizowane klucze, wyszukiwanie binarne), IndexedDB dla haseł i pełnego tekstu. Zawartość HTML przechodzi przez własny parser i jest budowana za pomocą `createElement`/`textContent`. Opcjonalnie wykrywa `window.FFF`; bez niego działa w pełni. Testy: `node tests/test.mjs` (Playwright; 292 kontrole: parsowanie StarDict/dictd z plikami wygenerowanymi w teście, zapytania, 28 ładunków XSS, trwałość danych, 300 000 haseł, axe 0, przepełnienie przy 360×740 i 1280×800). Zmienna `LEXICON_SKIP_PERF=1` pomija duży test.

## Strony trzecie
W aplikacji nie ma kodu stron trzecich (axe-core jest używany tylko w testach).

## Tłumaczenia
Interfejs jest dostępny po rumuńsku (domyślnie), angielsku, francusku, włosku, hiszpańsku, portugalsku, węgiersku i niemiecku. Tłumaczenia fr/it/es/pt/hu/de są automatyczne i nie zostały zweryfikowane przez native speakerów.

## Licencja
MIT — zob. plik `LICENSE` w katalogu głównym repozytorium.

## Większy zestaw demonstracyjny i przewodnik po wolnych słownikach (2.1.0, 2026-10-27)

- **Zestaw demonstracyjny:** 345 → **431 oryginalnych haseł rumuńskich** (86 nowych, napisanych na potrzeby tego projektu; ten sam format). Nadal jest to **zestaw demonstracyjny, a nie kompletny słownik**.
- **Przewodnik w aplikacji** („Gdzie znaleźć wolne słowniki”, 8 języków): FreeDict (StarDict/dictd; przejrzana strona nie wymieniała pary z rumuńskim ani nie podawała licencji danych), Wiktionary (CC BY-SA, wymagane uznanie autorstwa; ekstrakty takie jak Wiktextract/kaikki.org są utworami zależnymi), dexonline.ro (wpis na blogu wskazuje GNU GPL dla większości danych; **do sprawdzenia** na stronie) oraz twój własny słownik. Sprawdzono w internecie 2026-10-27, **nie jest to porada prawna**; aplikacja **niczego nie pobiera**.
- Tłumaczenia przewodnika inne niż ro/en są generowane maszynowo.

## Ranking trafności w wyszukiwaniu tekstowym (2.2.0, 2026-10-27)

- Wyszukiwanie tekstowe (w definicjach) szereguje teraz wyniki heurystycznie: wystąpienia na początku wyrazu, wystąpienia całego wyrazu (podwójnie), wystąpienie terminu także w haśle (+10), dzielone przez `1 + log10(długość definicji)`. **To nie jest BM25** i nie udaje, że nim jest; indeks tekstowy obejmuje tylko definicje, więc premia za hasło działa tylko wtedy, gdy termin zawiera także definicja. Kandydaci są zbierani do 5 × limit wyświetlania, a następnie sortowani; powyżej pojawia się znacznik obcięcia „+”.
- **Nadal niezaimplementowane:** kompletny dołączony słownik rumuński (licencje danych niepotwierdzone) oraz pobieranie z poziomu aplikacji (wbrew filozofii offline).

## Historia

- 2.2.0 — 2026-10-27 (poprzednia: 2.1.0): ranking trafności w wyszukiwaniu tekstowym; testy zaktualizowane.
- 2.1.0 — 2026-10-27 (poprzednia: 1.0.0): zestaw demonstracyjny z 431 hasłami; przewodnik po wolnych słownikach.
- 1.0.0 — 2026-10-14: pierwsze wydanie.
