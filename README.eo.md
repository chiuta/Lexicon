# Lexicon

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.5.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** plena (neniu reta peto; la gvidilo estas nur teksto)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Lexicon estas vortara motoro, kiu funkcias tute senrete, en unu sola HTML-dosiero. Ĝi ne liveras kompletan vortaron: vi alportas viajn proprajn vortarojn (TSV/CSV, JSON, StarDict, dictd, XDXF), konservas ilin en IndexedDB kaj serĉas tuj: laŭ prefikso, ĝuste, sen atento al diakritaj signoj, proksimume (Damerau–Levenshtein), en fleksiitaj formoj, en la plena teksto de la difinoj kaj per ĵokeroj (`?`, `*`). Ĝi havas historion, favoratojn, vorton de la tago, memorkartojn kun interspacigita ripetado, eksporton kaj literumilon. La kunsendita aro (431 originalaj rumanaj eroj) estas **demonstra aro, ne kompleta vortaro**.

![screenshot](screenshot.en.png)

**Vivanta apo:** https://chiuta.github.io/apps/Lexicon/

## Nova en 2.0.0: unuigita karto kaj unuigita indekso

Kiam vorto aperas en pluraj aktivaj vortaroj (aŭ havas sinonimojn), la artikolo malfermiĝas per **unuigita karto**: unu resuma linio por ĉiu vortaro; **ekvivalentoj el aliaj vortaroj** (mallongaj signifoj estas serĉataj kiel kapvortoj en la aliaj lokaj vortaroj, tiel ke vortaro EN→RO kaj vortaro RO→EN kompletigas unu la alian); **sinonimoj** (nova importa kampo `synonyms`, konservata en eksporto) kaj ekzemploj el ĉiuj vortaroj, kun butono «Kopii la karton». En la langeto **Vortaroj**, la «Unuigita indekso» kalkulas unufoje la kapvortojn komunajn al pluraj vortaroj kaj konservas ilin en IndexedDB; ĝi estas aŭtomate rekonstruata nur kiam la aro de vortaroj ŝanĝiĝas. Limoj: la ligoj inter vortaroj baziĝas sur ĝustaj kongruoj de mallongaj signifoj (sen lingvistika analizo); malprecisa serĉo kaj samtempa serĉo en pluraj vortaroj jam ekzistis.

## Kiel uzi
1. Malfermu la langeton **Vortaroj** kaj elektu la dosierojn (pluraj povas esti importitaj samtempe). Por TSV/CSV/JSON aperas antaŭrigardo kaj kolumna mapado.
2. Plenigu la metadatenojn: titolo, lingvoj, fonto kaj **licenco** (deviga; sen ĝi aperas averto).
3. Ŝaltu/malŝaltu vortarojn kaj ŝanĝu la montran ordon.
4. En **Serĉo**, tajpu la vorton: sugestoj aperas en reala tempo; `[[word]]` kaj internaj ligoj en artikoloj malfermiĝas rekte. Fulmklavo: `/` movas la kursoron al la serĉa kampo.
5. **Memorkartoj** (simpligita SM-2), **Iloj** (eksporto de favoratoj kiel CSV/JSON/Markdown, eksporto de la serĉita subaro, «Kontroli la literumon de teksto», rezerva kopio `.fff.json`, «Forigi ĉion»).

## Alportu vian propran vortaron
La dosierujo `exemple/` enhavas `model.tsv` kaj `model.json` (minimuma formato: vorto, difino, laŭvole formoj, kategorio, ekzemploj, etimologio). Ambaŭ dosieroj estas mane skribitaj ekzemplaj eroj, ne prenitaj el iu tria-persona vortaro; `model.json` deklaras ilin «publika havaĵo (ekzemplo)», kaj la MIT-licenco de la deponejo (vidu `LICENSE`) ankaŭ kovras ilin.

**Kontrolu la licencon de ĉiu fonto (ekzemple, datenoj eldonitaj de dexonline havas propran licencon kaj atribuajn kondiĉojn; mi ne kontrolis la nunajn kondiĉojn).** La apo nek inkluzivas nek elŝutas iun vortaron kun necerta licenco; la respondeco pri la importitaj datenoj estas via.

## Subtenataj formatoj
- **TSV / CSV** kun kaplinio (disigilo estas detektata, citilaj kampoj, kodoj UTF-8, Windows-1250/1252, ISO-8859-2). La kampoj `forme` kaj `exemple` estas disigitaj per `|`.
- **JSON**: listo de objektoj, objekto vorto→difino, listo de listoj aŭ la denaska formato `lexicon-dict`.
- **StarDict**: `.ifo` + `.idx` (+ `.idx.gz`) + `.dict` aŭ `.dict.dz` (gzip/dictzip, per `DecompressionStream`), `.syn` (iĝas formoj), 32- aŭ 64-bitaj deŝovoj, `sametypesequence`.
- **dictd**: `.index` + `.dict` / `.dict.dz`, deŝovoj en base-64.
- Simpla **XDXF** (`<ar>`, `<k>`).

## Kion ĝi NE faras kaj ĝiaj limoj
- Ĝi havas neniun propran leksikografian enhavon preter la demonstra aro.
- La dosiero estas tute legata en memoron dum importo; tre grandaj dosieroj (centoj da MB) povas superi la memoron de la retumilo.
- Serĉo en difinoj skanas ĉiujn erojn (sen inversa indekso) kaj ordigas tekstajn kongruojn heŭristike (aperoj, kongruo kun kapvorto, longo de difino — ne BM25).
- Eksteraj ligoj en artikoloj ne estas aktivaj: ili estas montrataj kiel teksto kun la adreso.
- XDXF estas subtenata nur en sia simpla formo; HTML estas purigata de propra analizilo kun permesa listo de etikedoj, tial kompleksa formatado perdiĝas.
- Importo de 300 000 eroj estas malrapida (vidu sube); serĉado poste estas tuja.
- La literumilo dependas nur de la aktivaj vortaroj (vortoj kaj formoj); ĝi ne faras gramatikan analizon.
- Sen IndexedDB (privata reĝimo) la datenoj restas nur en memoro kaj perdiĝas ĉe reŝargo; la apo avertas vin.

## Privateco
Ĝi funkcias loke kaj nenion sendas. Ne ekzistas retaj petoj (`connect-src 'none'`). La vortaroj estas en IndexedDB, dum historio, favoratoj, lingvo kaj etoso estas en `localStorage` (ŝlosiloj `fff.lexicon.*`). «Forigi ĉion» forigas ĉion.

## Mezurita rendimento (en testado, senkapa Chromium, ŝarĝita maŝino)
Sinteza aro de 300 000 eroj (32,8 MB TSV, 100 000 kun formoj):
- importo kaj indeksado: 270–353 s (skribita en IndexedDB; forte dependas de la maŝina ŝarĝo);
- sugestoj en reala tempo: meznombre 0,02 ms, p95 0,1 ms, maksimume 4 ms (708 petoj; la celo estis sub 50 ms);
- preciza 0,4 ms, prefiksa 0,2 ms, ĵokero kun komenca `*` 37–427 ms, plena malprecisa 49–464 ms, malprecizaj sugestoj sen prefikso 0,2–1,9 s;
- plena teksto en difinoj: 2–3 s (5,7 s sen kongruo);
- reŝargo kun la aro de 300 000 en IndexedDB: 150–250 ms; stako ĉirkaŭ 141 MB.

## Teknike
Unu sola `index.html`, enliniaj skriptoj kun haketo en la CSP (`script-src 'sha256-…'`, `default-src 'none'`, `connect-src 'none'`, sen enliniaj traktiloj, sen `eval`; `worker-src blob:` estas heredita de la ŝablono). Indekso en memoro (ordigitaj normaligitaj ŝlosiloj, duuma serĉo), IndexedDB por eroj kaj plena teksto. HTML-enhavo trapasas propran analizilon kaj estas konstruata per `createElement`/`textContent`. Laŭvole detektas `window.FFF`; ĝi funkcias plene sen ĝi. Testoj: `node tests/test.mjs` (Playwright; 292 kontroloj: analizo de StarDict/dictd per dosieroj generitaj en la testo, petoj, 28 XSS-ŝarĝoj, daŭrigeblo, 300 000 eroj, axe 0, superfluo je 360×740 kaj 1280×800). La variablo `LEXICON_SKIP_PERF=1` preterpasas la grandan teston.

## Triaj partioj
En la apo ne ekzistas kodo de triaj partioj (axe-core estas uzata nur en testoj).

## Tradukoj
La interfaco estas en la rumana (implicite), angla, franca, itala, hispana, portugala, hungara kaj germana. La tradukoj fr/it/es/pt/hu/de estas aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj.

## Licenco
MIT — vidu la dosieron `LICENSE` en la radiko de la deponejo.

## Pli granda demonstra aro kaj gvidilo pri liberaj vortaroj (2.1.0, 2026-10-27)

- **Demonstra aro:** 345 → **431 originalaj rumanaj eroj** (86 novaj, skribitaj por ĉi tiu projekto; sama formato). Ĝi restas **demonstra aro, ne kompleta vortaro**.
- **Gvidilo en la apo** («Kie trovi liberajn vortarojn», 8 lingvoj): FreeDict (StarDict/dictd; la konsultita paĝo ne listigis rumanan paron kaj ne deklaris la datenlicencon), Wiktionary (CC BY-SA, atribuo postulata; ĉerpaĵoj kiel Wiktextract/kaikki.org estas derivaĵoj), dexonline.ro (blogartikolo indikas GNU GPL por la plej multaj datenoj; **kontrolenda** en la retejo) kaj via propra vortaro. Kontrolite en la reto je 2026-10-27, **ne jura konsilo**; la apo **elŝutas nenion**.
- Tradukoj de la gvidilo krom ro/en estas maŝine generitaj.

## Rangigo laŭ graveco en teksta serĉo (2.2.0, 2026-10-27)

- Teksta serĉo (en difinoj) nun rangigas rezultojn heŭristike: aperoj ĉe vortkomenco, aperoj de tuta vorto (duoble), la termino aperanta ankaŭ en la kapvorto (+10), dividite per `1 + log10(longo de difino)`. **Ĝi ne estas BM25** kaj ne pretendas esti; la teksta indekso kovras nur difinojn, tial kapvorta bonuso aplikiĝas nur kiam ankaŭ la difino enhavas la terminon. Kandidatoj estas kolektataj ĝis 5 × la montra limo, poste ordigataj; preter tio aperas la stumpa marko «+».
- **Ankoraŭ ne realigite:** kompleta kunsendita rumana vortaro (datenlicencoj ne konfirmitaj) kaj elŝutoj en la apo (kontraŭ la senreta filozofio).

## Historio

- 2.2.0 — 2026-10-27 (antaŭa: 2.1.0): rangigo laŭ graveco en teksta serĉo; testoj ĝisdatigitaj.
- 2.1.0 — 2026-10-27 (antaŭa: 1.0.0): demonstra aro de 431 eroj; gvidilo pri liberaj vortaroj.
- 1.0.0 — 2026-10-14: unua eldono.
