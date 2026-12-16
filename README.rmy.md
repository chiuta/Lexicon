# Lexicon

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.5.3 · **Palutni aktualizârea:** 2026-11-22

**Statusi:** stabilo · **Offline:** sâr si (bi rețeako kerutne; o vodiči si numa lekhipen)

Čhibă le interfețăko: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Lexicon si jekh motori le lavengo ĝinavne so kerel buti sâr si offline, ande jekh HTML file. Naj les jekh kompleto lavengo ĝinav: tu anes pe ĝinavne (TSV/CSV, JSON, StarDict, dictd, XDXF), ĝivdes len ande IndexedDB the rodes len pe agor: pe lav-kotor, akharde, bi diakritikenge, pal-paš (Damerau–Levenshtein), pe formi kerde, ande sâr o lekhipen le ĝinavengo the le wildcard-ça (`?`, `*`). Si les istoria, favoriturya, o lav le dive, kartiči le irinde ripitirinça, eksporto the dikhipen le lekhipnaskero. O ćhidino seto (431 romanes-rumunesko lava) si **demo seto, na kompleto ĝinav**.

![snimka le ekranosko](screenshot.en.png)

**Aplikația dživdi:** https://chiuta.github.io/apps/Lexicon/

## Neviphiro ande 2.0.0: jekh kartiči the jekh indeksi

Kana jekh lav si ande but aktivne ĝinavne (vaj si les sinonime), o artiklo putrel pes jekha **jekhutne kartiča**: jekh rând pe jekh ĝinav; **jekhutne lava andar aver ĝinavne** (le cikne ĝeneskere sa rodel pes sâr lava-kotor ande aver lokale ĝinavne, aźi EN→RO the RO→EN ĝinavne pherăn pes jekh avera); **sinonime** (neva importosko than `synonyms`, so ristil pes ande eksporto) the exemple andar sa le ĝinavne, jekha buton "Kopirin i kartiča". Ande tab-i **Ĝinavne** o "Jekhutno indeksi" ginel jekh data le lava-kotor so si ande but ĝinavne the ĝivdel len ande IndexedDB; ker pes nevo korkoro numa kana paruvel o seto le ĝinavengo. Limite: o ligaturi maškar ĝinavne ĝivde si pe akharde jekhutne cikne ĝeneske (bi lingvistiko analiza); o paš-rodipen the o rodipen ande but ĝinavne ekhetane sas vi angle.

## Sâr kerel pes
1. Putr o tab **Ĝinavne** the ghin le file-ura (šaj importosares but file-ura ekhetane). Pale TSV/CSV/JSON dikhel pes jekh angledikhipen the o mapipen le kolonengo.
2. Phar le metadate: anav, čhiba, sursa the **licenca** (trubul; bi late iklel jekh upozorârea).
3. Aktivin/dezaktivin le ĝinavne the paruv lengo rând.
4. Ande **Rodipen**, ker o lav: o sugestii iklen ande čači vrama; `[[lav]]` the o ligaturi andre ande artiklurya putren pes dromesa. Scurtătura: `/` iśarel o kursori ande o than le rodipnaskero.
5. **Kartiči le irinde** (simplificime SM-2), **Instrumente** (eksporto le favoriturengo sâr CSV/JSON/Markdown, eksporto le rodlo kotoreskero, "Dikh o lekhipen le lekhipnaskero", backup `.fff.json`, "Našav sa").

## Ane o ĝinav ćo
O director `exemple/` ćhivel `model.tsv` the `model.json` (minimalo format: lav, definiția, sâr kana trubul formi, kategoria, exemple, etimologia). Dujen file-ura si exemple lekhade le vastesa, na lende andar khanči trito ĝinav; `model.json` phenel len "public domain (exemplu)", the i MIT licenca le repozitoriosko (dikh `LICENSE`) vi len ćhidel.

**Dikh i licenca sakone sursako (sar exemplu, o data so publikuisarda o dexonline si len peskiri licenca the kondiții le atribuirdake; me na dikhlem o aktuale kondiții).** I aplikația naj la ani na lel khanči ĝinav le bi-sigure licencake; i responsabilitate pe importime data si ćiri.

## Sprijinime formate
- **TSV / CSV** le jekha rânda le titlurengi (delimitatori arakhado, lekhipen ande ghilimele, UTF-8, Windows-1250/1252, ISO-8859-2). O thana `forme` the `exemple` si čhide le `|`.
- **JSON**: jekh lista le objektengi, jekh objekt lav→definiția, jekh lista le listenge vaj o nativo format `lexicon-dict`.
- **StarDict**: `.ifo` + `.idx` (+ `.idx.gz`) + `.dict` vaj `.dict.dz` (gzip/dictzip, prin `DecompressionStream`), `.syn` (ovel formi), 32- vaj 64-biti offset-ura, `sametypesequence`.
- **dictd**: `.index` + `.dict` / `.dict.dz`, offset-ura ande base-64.
- Simplo **XDXF** (`<ar>`, `<k>`).

## So NA kerel, the lako limite
- Naj les peskiro leksikografiko ćhidipen paše o demo seto.
- O file ginel pes sa ande memoria kana importinel; but boldo file-ura (šele MB) šaj te na phanden ande memoria le brauzerosko.
- O rodipen ande definiții dikhel sa le artiklen (bi invertime indeksi) the rânduil le teksto-ćhidipen euristika (but data, ćhidipen le lav-kotoreça, lungimea le definițiako — na BM25).
- O avera ligaturi andre ande artiklurya naj aktive: sikavel pes sâr lekhipen le adresaça.
- XDXF kerel pes numa ande lesko simplo format; HTML paklel pes le jekha peskiri parserea le lista le taguria so si alo, aźi o mungro formatuipen našel.
- O importipen le 300.000 artiklengo si ćuro (dikh tele); o rodipen palal si pe loko.
- O dikhipen le lekhipnaskero kerel pes numa pe aktive ĝinavne (lava the formi); naj les gramatiko analiza.
- Bi IndexedDB (privato mod) o data ristil numa ande memoria the našel pe reload; i aplikația upozorisarel tut.

## Privatitate
Kerel buti lokalo the na bičhavel khanči. Naj rețeako kerutne (`connect-src 'none'`). O ĝinavne si ande IndexedDB, a istoria, favoriturya, čhib the tema si ande `localStorage` (cheile `fff.lexicon.*`). "Našav sa" našavel sa.

## Mezurime performanța (ande testo, headless Chromium, ćhido masina)
Sintetiko seto le 300.000 artiklengo (32,8 MB TSV, 100.000 le formença):
- import the indeksare: 270–353 s (ćhido ande IndexedDB; but ćalel pe i buti la masinako);
- sugestii ande čači vrama: mediu 0,02 ms, p95 0,1 ms, maksimum 4 ms (708 kerutne; o skopo sas tele 50 ms);
- akharado 0,4 ms, pe lav-kotor 0,2 ms, wildcard le `*` ande angluno than 37–427 ms, sa paš-rodipen 49–464 ms, paš-sugestii bi lav-kotor 0,2–1,9 s;
- sa o teksto ande definiții: 2–3 s (5,7 s bi ćhidipen);
- reload le setoça le 300.000 ande IndexedDB: 150–250 ms; heap paše 141 MB.

## Tehniko
Jekh `index.html`, inline script le hash-eça ande CSP (`script-src 'sha256-…'`, `default-src 'none'`, `connect-src 'none'`, bi inline handleri, bi `eval`; `worker-src blob:` si lino andar o șablono). Indeksi ande memoria (rândude normalizime čhavi, binaro rodipen), IndexedDB pe artiklurya the sa o teksto. O HTML ćhidipen phirel prin peskiri parser the kerel pes le `createElement`/`textContent`. Opcional arakhel `window.FFF`; kerel buti sa vi bi leste. Testurya: `node tests/test.mjs` (Playwright; 292 dikhipena: parsing StarDict/dictd le file-urença kerde ande testo, kerutne, 28 XSS payload-uri, persistența, 300.000 artiklurya, axe 0, overflow pe 360×740 the 1280×800). I variabila `LEXICON_SKIP_PERF=1` ćhivel opre o baro testo.

## Trite
Ande aplikația naj trito kodo (axe-core si hasnuime numa ande testurya).

## Prevoduri
O interfeța si pe rumunikano (implicit), engleziko, fransuzitko, italiko, spaniko, portugaliko, ungriko the nemčiko. O prevoduri fr/it/es/pt/hu/de si automatike the na dikhle le manušendar so kerel len sâr dajiko čhib.

## Licenca
MIT — dikh o file `LICENSE` ande koreni le repozitoriosko.

## Baro demo seto the vodiči le bi-love ĝinavengo (2.1.0, 2026-10-27)

- **Demo seto:** 345 → **431 originalo rumunesko artiklurya** (86 neve, lekhade pale kado proiekto; jekh format). Ristil **demo seto, na kompleto ĝinav**.
- **Vodiči ande aplikația** ("Kaj arakhes bi-love ĝinavne", 8 čhiba): FreeDict (StarDict/dictd; i pagina so dikhlem na sas la rumunesko perechea the na phendas i licenca le datenge), Wiktionary (CC BY-SA, trubul atribuirea; e extragiri sar Wiktextract/kaikki.org si derivate), dexonline.ro (jekh blog artiklo phenel GNU GPL pe but data; **te dikhel pes** pe o sajto) the ćiro peskiro ĝinav. Dikhlo ande rețea 2026-10-27, **na si juridikano sfat**; i aplikația **na del tele khanči**.
- O prevoduri le vodiča avere sar ro/en si kerde le mašina.

## Rânduipen pe relevanța ande rodipen le tekstosko (2.2.0, 2026-10-27)

- O rodipen le tekstosko (ande definiții) rânduil akana le rezultatonen euristika: ćhidipen ande lavesko ankalipen, ćhidipen le sa lavesko (duplo), o termeno si vi ande lav-kotor (+10), bešardo pe `1 + log10(lungimea le definițiako)`. **Na si BM25** the na phenel kadala; o indeksi le tekstosko ćhidel numa definiții, aźi o bonus le lav-kotorosko si numa kana i definiția ćhidel vi o termeno. O kandidații si ćhidine ži ko 5 × o limit le sikavipnaskero, pale rânduin pes; maj dur iklel o semni le tăierea "+".
- **Ćaj na kerdo:** jekh kompleto rumunesko ĝinav ćhidino (le licencen le datenge na si pačivalde) the delipen tele ande aplikația (kontra le offline filosofia).

## Istoria

- 2.2.0 — 2026-10-27 (angluno: 2.1.0): rânduipen pe relevanța ande rodipen le tekstosko; testurya aktualizime.
- 2.1.0 — 2026-10-27 (angluno: 1.0.0): demo seto le 431 artiklengo; vodiči le bi-love ĝinavengo.
- 1.0.0 — 2026-10-14: angluni publikâtia.
