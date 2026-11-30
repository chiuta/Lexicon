# Lexicon

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.5.3 · **Poslední aktualizace:** 2026-11-22

**Stav:** stabilní · **Offline:** plně (žádné síťové požadavky; průvodce je pouze text)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Lexicon je slovníkový engine, který běží zcela offline v jediném souboru HTML. Neobsahuje úplný slovník: přinesete si vlastní slovníky (TSV/CSV, JSON, StarDict, dictd, XDXF), uložíte je do IndexedDB a okamžitě v nich vyhledáváte: podle předpony, přesně, bez ohledu na diakritiku, přibližně (Damerauova–Levenshteinova vzdálenost), ohýbané tvary, fulltext v definicích a zástupné znaky (`?`, `*`). Má historii, oblíbené položky, slovo dne, kartičky s rozloženým opakováním, export a kontrolu pravopisu. Přibalená sada (431 původních rumunských hesel) je **ukázková sada, nikoli úplný slovník**.

![screenshot](screenshot.en.png)

**Živá aplikace:** https://chiuta.github.io/apps/Lexicon/

## Novinka ve verzi 2.0.0: sjednocená karta a sjednocený index

Když se slovo vyskytuje ve více aktivních slovnících (nebo má synonyma), heslo se otevře **sjednocenou kartou**: jeden souhrnný řádek na slovník; **ekvivalenty z jiných slovníků** (krátké významy se hledají jako hesla v ostatních lokálních slovnících, takže slovníky EN→RO a RO→EN se navzájem doplňují); **synonyma** (nové importní pole `synonyms`, zachovávané při exportu) a příklady ze všech slovníků s tlačítkem „Kopírovat kartu“. Na kartě **Slovníky** „Sjednocený index“ jednou spočítá hesla společná více slovníkům a uchová je v IndexedDB; automaticky se znovu sestaví pouze při změně sady slovníků. Omezení: propojení mezi slovníky se opírají o přesné shody krátkých významů (bez lingvistické analýzy); přibližné vyhledávání a souběžné vyhledávání ve více slovnících již existovaly.

## Jak používat
1. Otevřete kartu **Slovníky** a vyberte soubory (lze importovat více najednou). U TSV/CSV/JSON se zobrazí náhled a mapování sloupců.
2. Vyplňte metadata: název, jazyky, zdroj a **licenci** (povinné; bez ní se zobrazí upozornění).
3. Zapínejte/vypínejte slovníky a měňte pořadí zobrazení.
4. V části **Hledání** zadejte slovo: návrhy se zobrazují v reálném čase; `[[slovo]]` a interní odkazy v heslech se otevřou přímo. Zkratka: `/` přesune kurzor do pole hledání.
5. **Kartičky** (zjednodušený SM-2), **Nástroje** (export oblíbených jako CSV/JSON/Markdown, export vyhledané podmnožiny, „Zkontrolovat pravopis textu“, záloha `.fff.json`, „Smazat vše“).

## Přineste si vlastní slovník
Složka `exemple/` obsahuje `model.tsv` a `model.json` (minimální formát: slovo, definice, volitelně tvary, kategorie, příklady, etymologie). Oba soubory jsou ručně napsaná ukázková hesla, nepřevzatá z žádného cizího slovníku; `model.json` je prohlašuje za „volné dílo (příklad)“ a vztahuje se na ně i licence MIT repozitáře (viz `LICENSE`).

**Zkontrolujte licenci každého zdroje (například data zveřejněná dexonline mají vlastní licenci a podmínky uvedení autorství; aktuální podmínky jsem neověřil/a).** Aplikace nezahrnuje ani nestahuje žádný slovník s nejistou licencí; odpovědnost za importovaná data nesete vy.

## Podporované formáty
- **TSV / CSV** s řádkem záhlaví (detekce oddělovače, pole v uvozovkách, kódování UTF-8, Windows-1250/1252, ISO-8859-2). Pole `forme` a `exemple` se oddělují znakem `|`.
- **JSON**: seznam objektů, objekt slovo→definice, seznam seznamů nebo nativní formát `lexicon-dict`.
- **StarDict**: `.ifo` + `.idx` (+ `.idx.gz`) + `.dict` nebo `.dict.dz` (gzip/dictzip, přes `DecompressionStream`), `.syn` (stanou se tvary), 32- nebo 64bitové offsety, `sametypesequence`.
- **dictd**: `.index` + `.dict` / `.dict.dz`, offsety v base-64.
- Jednoduchý **XDXF** (`<ar>`, `<k>`).

## Co NEDĚLÁ a jeho omezení
- Nemá žádný vlastní lexikografický obsah kromě ukázkové sady.
- Soubor se při importu načte celý do paměti; velmi velké soubory (stovky MB) mohou překročit paměť prohlížeče.
- Vyhledávání v definicích prochází všechna hesla (bez invertovaného indexu) a textové shody řadí heuristicky (výskyty, shoda s heslem, délka definice — nikoli BM25).
- Externí odkazy v heslech nejsou aktivní: zobrazují se jako text s adresou.
- XDXF je podporován pouze v jednoduché podobě; HTML čistí vlastní parser se seznamem povolených značek, takže složité formátování se ztrácí.
- Import 300 000 hesel je pomalý (viz níže); následné vyhledávání je okamžité.
- Kontrola pravopisu se opírá pouze o aktivní slovníky (slova a tvary); neprovádí gramatickou analýzu.
- Bez IndexedDB (anonymní režim) zůstávají data jen v paměti a po opětovném načtení se ztratí; aplikace na to upozorní.

## Soukromí
Běží lokálně a nic neodesílá. Nejsou žádné síťové požadavky (`connect-src 'none'`). Slovníky jsou v IndexedDB, zatímco historie, oblíbené položky, jazyk a motiv jsou v `localStorage` (klíče `fff.lexicon.*`). „Smazat vše“ odstraní všechno.

## Naměřený výkon (při testování, headless Chromium, vytížený stroj)
Syntetická sada 300 000 hesel (TSV o velikosti 32,8 MB, 100 000 s tvary):
- import a indexování: 270–353 s (zápis do IndexedDB; výrazně závisí na zátěži stroje);
- návrhy v reálném čase: průměr 0,02 ms, p95 0,1 ms, maximum 4 ms (708 dotazů; cíl byl pod 50 ms);
- přesné 0,4 ms, podle předpony 0,2 ms, zástupný znak s počáteční `*` 37–427 ms, úplné přibližné 49–464 ms, přibližné návrhy bez předpony 0,2–1,9 s;
- fulltext v definicích: 2–3 s (5,7 s bez shody);
- opětovné načtení se sadou 300 000 v IndexedDB: 150–250 ms; halda přibližně 141 MB.

## Technické informace
Jediný `index.html`, vložený skript s hashem v CSP (`script-src 'sha256-…'`, `default-src 'none'`, `connect-src 'none'`, bez vložených obslužných funkcí, bez `eval`; `worker-src blob:` se dědí ze šablony). Index v paměti (seřazené normalizované klíče, binární vyhledávání), IndexedDB pro hesla a fulltext. Obsah HTML prochází vlastním parserem a vytváří se pomocí `createElement`/`textContent`. Volitelně detekuje `window.FFF`; bez něj funguje plně. Testy: `node tests/test.mjs` (Playwright; 292 kontrol: parsování StarDict/dictd se soubory vygenerovanými v testu, dotazy, 28 XSS payloadů, perzistence, 300 000 hesel, axe 0, přetékání při 360×740 a 1280×800). Proměnná `LEXICON_SKIP_PERF=1` přeskočí velký test.

## Třetí strany
Aplikace neobsahuje žádný kód třetích stran (axe-core se používá pouze v testech).

## Překlady
Rozhraní je v rumunštině (výchozí), angličtině, francouzštině, italštině, španělštině, portugalštině, maďarštině a němčině. Překlady fr/it/es/pt/hu/de jsou automatické a rodilí mluvčí je neověřili.

## Licence
MIT — viz soubor `LICENSE` v kořeni repozitáře.

## Větší ukázková sada a průvodce svobodnými slovníky (2.1.0, 2026-10-27)

- **Ukázková sada:** 345 → **431 původních rumunských hesel** (86 nových, napsaných pro tento projekt; stejný formát). Stále jde o **ukázkovou sadu, nikoli úplný slovník**.
- **Průvodce v aplikaci** („Kde najít svobodné slovníky“, 8 jazyků): FreeDict (StarDict/dictd; konzultovaná stránka neuváděla rumunský pár ani licenci dat), Wiktionary (CC BY-SA, vyžaduje se uvedení autorství; výpisy jako Wiktextract/kaikki.org jsou odvozená díla), dexonline.ro (článek na blogu uvádí GNU GPL pro většinu dat; **je třeba ověřit** na webu) a váš vlastní slovník. Zkontrolováno na webu 2026-10-27, **nejde o právní poradenství**; aplikace **nic nestahuje**.
- Překlady průvodce jiné než ro/en jsou strojově generované.

## Řazení podle relevance při textovém vyhledávání (2.2.0, 2026-10-27)

- Textové vyhledávání (v definicích) nyní řadí výsledky heuristicky: výskyty na začátku slova, výskyty celého slova (dvojnásobně), výskyt výrazu také v heslu (+10), děleno `1 + log10(délka definice)`. **Není to BM25** a netvrdí se to; textový index zahrnuje pouze definice, takže bonus za heslo se uplatní jen tehdy, když výraz obsahuje i definice. Kandidáti se shromažďují do 5 × limit zobrazení, poté se seřadí; nad to se zobrazí značka zkrácení „+“.
- **Stále neimplementováno:** úplný přibalený rumunský slovník (licence dat nejsou potvrzeny) a stahování v aplikaci (v rozporu s offline filozofií).

## Historie

- 2.2.0 — 2026-10-27 (předchozí: 2.1.0): řazení podle relevance při textovém vyhledávání; testy aktualizovány.
- 2.1.0 — 2026-10-27 (předchozí: 1.0.0): ukázková sada se 431 hesly; průvodce svobodnými slovníky.
- 1.0.0 — 2026-10-14: první vydání.
