# Lexicon

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.5.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne (bez sieťových požiadaviek; príručka je iba text)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Lexicon je slovníkový nástroj, ktorý beží úplne offline v jedinom súbore HTML. Neobsahuje úplný slovník: prinesiete si vlastné slovníky (TSV/CSV, JSON, StarDict, dictd, XDXF), uložíte ich do IndexedDB a okamžite v nich vyhľadávate: podľa predpony, presne, bez ohľadu na diakritiku, približne (Damerauova–Levenshteinova vzdialenosť), ohýbané tvary, plný text v definíciách a zástupné znaky (`?`, `*`). Má históriu, obľúbené položky, slovo dňa, kartičky s rozloženým opakovaním, export a kontrolu pravopisu. Priložená sada (431 pôvodných rumunských hesiel) je **ukážková sada, nie úplný slovník**.

![screenshot](screenshot.en.png)

**Živá aplikácia:** https://chiuta.github.io/apps/Lexicon/

## Novinka vo verzii 2.0.0: zjednotená karta a zjednotený index

Keď sa slovo vyskytuje vo viacerých aktívnych slovníkoch (alebo má synonymá), heslo sa otvorí **zjednotenou kartou**: jeden súhrnný riadok na slovník; **ekvivalenty z iných slovníkov** (krátke významy sa vyhľadávajú ako heslá v ostatných lokálnych slovníkoch, takže slovníky EN→RO a RO→EN sa navzájom dopĺňajú); **synonymá** (nové importné pole `synonyms`, zachovávané pri exporte) a príklady zo všetkých slovníkov s tlačidlom „Kopírovať kartu“. Na karte **Slovníky** „Zjednotený index“ jednorazovo vypočíta heslá spoločné viacerým slovníkom a uchováva ich v IndexedDB; automaticky sa znovu vytvorí iba pri zmene sady slovníkov. Obmedzenia: prepojenia medzi slovníkmi sa opierajú o presné zhody krátkych významov (bez lingvistickej analýzy); približné vyhľadávanie a súčasné vyhľadávanie vo viacerých slovníkoch už existovali.

## Ako používať
1. Otvorte kartu **Slovníky** a vyberte súbory (naraz možno importovať viac súborov). Pri TSV/CSV/JSON sa zobrazí náhľad a mapovanie stĺpcov.
2. Vyplňte metaúdaje: názov, jazyky, zdroj a **licenciu** (povinné; bez nej sa zobrazí upozornenie).
3. Zapínajte/vypínajte slovníky a meňte poradie zobrazenia.
4. V časti **Hľadať** zadajte slovo: návrhy sa zobrazujú v reálnom čase; `[[slovo]]` a interné odkazy v heslách sa otvoria priamo. Skratka: `/` presunie kurzor do vyhľadávacieho poľa.
5. **Kartičky** (zjednodušený SM-2), **Nástroje** (export obľúbených ako CSV/JSON/Markdown, export vyhľadanej podmnožiny, „Skontrolovať pravopis textu“, záloha `.fff.json`, „Odstrániť všetko“).

## Prineste si vlastný slovník
Priečinok `exemple/` obsahuje `model.tsv` a `model.json` (minimálny formát: slovo, definícia, voliteľne tvary, kategória, príklady, etymológia). Oba súbory sú ručne napísané ukážkové heslá, nie prevzaté z nijakého cudzieho slovníka; `model.json` ich deklaruje ako „verejnú doménu (príklad)“ a MIT licencia repozitára (pozri `LICENSE`) sa na ne vzťahuje tiež.

**Skontrolujte licenciu každého zdroja (napríklad údaje zverejnené dexonline majú vlastnú licenciu a podmienky uvádzania autorstva; aktuálne podmienky som nepreveril/a).** Aplikácia nezahŕňa ani nesťahuje žiadny slovník s neistou licenciou; zodpovednosť za importované údaje nesiete vy.

## Podporované formáty
- **TSV / CSV** s hlavičkovým riadkom (rozpoznanie oddeľovača, polia v úvodzovkách, kódovania UTF-8, Windows-1250/1252, ISO-8859-2). Polia `forme` a `exemple` sa oddeľujú znakom `|`.
- **JSON**: zoznam objektov, objekt slovo→definícia, zoznam zoznamov alebo natívny formát `lexicon-dict`.
- **StarDict**: `.ifo` + `.idx` (+ `.idx.gz`) + `.dict` alebo `.dict.dz` (gzip/dictzip, cez `DecompressionStream`), `.syn` (stanú sa tvarmi), 32- alebo 64-bitové posuny, `sametypesequence`.
- **dictd**: `.index` + `.dict` / `.dict.dz`, posuny v base-64.
- Jednoduchý **XDXF** (`<ar>`, `<k>`).

## Čo NEROBÍ a jeho obmedzenia
- Nemá vlastný lexikografický obsah okrem ukážkovej sady.
- Súbor sa pri importe načíta celý do pamäte; veľmi veľké súbory (stovky MB) môžu prekročiť pamäť prehliadača.
- Vyhľadávanie v definíciách prehľadáva všetky heslá (bez inverzného indexu) a textové zhody radí heuristicky (výskyty, zhoda s heslom, dĺžka definície — nie BM25).
- Externé odkazy v heslách nie sú aktívne: zobrazujú sa ako text s adresou.
- XDXF je podporovaný iba v jednoduchej podobe; HTML čistí vlastný parser so zoznamom povolených značiek, takže zložité formátovanie sa stráca.
- Import 300 000 hesiel je pomalý (pozri nižšie); následné vyhľadávanie je okamžité.
- Kontrola pravopisu sa opiera iba o aktívne slovníky (slová a tvary); nerobí gramatickú analýzu.
- Bez IndexedDB (súkromný režim) údaje zostávajú iba v pamäti a po opätovnom načítaní sa stratia; aplikácia na to upozorní.

## Súkromie
Beží lokálne a nič neodosiela. Nie sú žiadne sieťové požiadavky (`connect-src 'none'`). Slovníky sú v IndexedDB, zatiaľ čo história, obľúbené položky, jazyk a téma sú v `localStorage` (kľúče `fff.lexicon.*`). „Odstrániť všetko“ vymaže všetko.

## Nameraný výkon (pri testovaní, headless Chromium, zaťažený stroj)
Syntetická sada 300 000 hesiel (TSV s 32,8 MB, 100 000 s tvarmi):
- import a indexovanie: 270–353 s (zápis do IndexedDB; výrazne závisí od zaťaženia stroja);
- návrhy v reálnom čase: priemer 0,02 ms, p95 0,1 ms, maximum 4 ms (708 dotazov; cieľ bol pod 50 ms);
- presné 0,4 ms, podľa predpony 0,2 ms, zástupný znak s úvodným `*` 37–427 ms, úplné približné 49–464 ms, približné návrhy bez predpony 0,2–1,9 s;
- plný text v definíciách: 2–3 s (5,7 s bez zhody);
- opätovné načítanie so sadou 300 000 v IndexedDB: 150–250 ms; halda približne 141 MB.

## Technické informácie
Jediný `index.html`, vložený skript s hashom v CSP (`script-src 'sha256-…'`, `default-src 'none'`, `connect-src 'none'`, bez vložených obslužných funkcií, bez `eval`; `worker-src blob:` sa dedí zo šablóny). Index v pamäti (zoradené normalizované kľúče, binárne vyhľadávanie), IndexedDB pre heslá a plný text. Obsah HTML prechádza vlastným parserom a vytvára sa pomocou `createElement`/`textContent`. Voliteľne deteguje `window.FFF`; bez neho funguje plne. Testy: `node tests/test.mjs` (Playwright; 292 kontrol: parsovanie StarDict/dictd so súbormi vygenerovanými v teste, dotazy, 28 XSS payloadov, perzistencia, 300 000 hesiel, axe 0, pretekanie pri 360×740 a 1280×800). Premenná `LEXICON_SKIP_PERF=1` preskočí veľký test.

## Tretie strany
Aplikácia neobsahuje kód tretích strán (axe-core sa používa iba v testoch).

## Preklady
Rozhranie je v rumunčine (predvolene), angličtine, francúzštine, taliančine, španielčine, portugalčine, maďarčine a nemčine. Preklady fr/it/es/pt/hu/de sú automatické a rodení hovoriaci ich neoverili.

## Licencia
MIT — pozri súbor `LICENSE` v koreni repozitára.

## Väčšia ukážková sada a sprievodca slobodnými slovníkmi (2.1.0, 2026-10-27)

- **Ukážková sada:** 345 → **431 pôvodných rumunských hesiel** (86 nových, napísaných pre tento projekt; rovnaký formát). Stále ide o **ukážkovú sadu, nie úplný slovník**.
- **Sprievodca v aplikácii** („Kde nájsť slobodné slovníky“, 8 jazykov): FreeDict (StarDict/dictd; konzultovaná stránka neuvádzala rumunský pár ani licenciu údajov), Wiktionary (CC BY-SA, vyžaduje sa uvedenie autorstva; výpisy ako Wiktextract/kaikki.org sú odvodené diela), dexonline.ro (článok na blogu uvádza GNU GPL pre väčšinu údajov; **treba overiť** na stránke) a váš vlastný slovník. Skontrolované na webe 2026-10-27, **nie je to právne poradenstvo**; aplikácia **nič nesťahuje**.
- Preklady sprievodcu iné než ro/en sú strojovo generované.

## Radenie podľa relevancie vo vyhľadávaní v texte (2.2.0, 2026-10-27)

- Vyhľadávanie v texte (v definíciách) teraz radí výsledky heuristicky: výskyty na začiatku slova, výskyty celého slova (dvojnásobne), výskyt výrazu aj v hesle (+10), delené `1 + log10(dĺžka definície)`. **Nie je to BM25** a ani sa tak netvrdí; textový index zahŕňa iba definície, takže bonus za heslo sa uplatní len vtedy, keď aj definícia obsahuje výraz. Kandidáti sa zbierajú do 5 × limit zobrazenia, potom sa zoradia; nad to sa zobrazí značka skrátenia „+“.
- **Stále neimplementované:** úplný priložený rumunský slovník (licencie údajov nie sú potvrdené) a sťahovanie v aplikácii (v rozpore s offline filozofiou).

## História

- 2.2.0 — 2026-10-27 (predchádzajúca: 2.1.0): radenie podľa relevancie vo vyhľadávaní v texte; testy aktualizované.
- 2.1.0 — 2026-10-27 (predchádzajúca: 1.0.0): ukážková sada s 431 heslami; sprievodca slobodnými slovníkmi.
- 1.0.0 — 2026-10-14: prvé vydanie.
