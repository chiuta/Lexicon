# Lexicon

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.5.3 · **Posljednje ažuriranje:** 2026-11-22

**Status:** stabilna · **Izvan mreže:** potpuno (bez mrežnih zahtjeva; vodič je samo tekst)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Lexicon je rječnički pogon koji radi potpuno izvan mreže, u jednoj HTML datoteci. Ne isporučuje potpun rječnik: vi donosite vlastite rječnike (TSV/CSV, JSON, StarDict, dictd, XDXF), pohranjujete ih u IndexedDB i u njima trenutačno pretražujete: po prefiksu, točno, neovisno o dijakritičkim znakovima, približno (Damerau–Levenshtein), oblike riječi, puni tekst u definicijama i zamjenske znakove (`?`, `*`). Ima povijest, favorite, riječ dana, kartice s raspoređenim ponavljanjem, izvoz i provjeru pravopisa. Priloženi skup (431 izvorna rumunjska natuknica) je **demonstracijski skup, a ne potpun rječnik**.

![screenshot](screenshot.en.png)

**Aplikacija uživo:** https://chiuta.github.io/apps/Lexicon/

## Novo u 2.0.0: objedinjena kartica i objedinjeni indeks

Kada se riječ pojavljuje u više aktivnih rječnika (ili ima sinonime), članak se otvara s **objedinjenom karticom**: jedan sažeti redak po rječniku; **ekvivalenti iz drugih rječnika** (kratka značenja traže se kao natuknice u ostalim lokalnim rječnicima, pa se rječnici EN→RO i RO→EN međusobno nadopunjuju); **sinonimi** (novo polje uvoza `synonyms`, čuva se pri izvozu) i primjeri iz svih rječnika, s gumbom „Kopiraj karticu”. Na kartici **Rječnici** „Objedinjeni indeks” jednom izračunava natuknice zajedničke većem broju rječnika i čuva ih u IndexedDB; automatski se ponovno gradi samo kad se promijeni skup rječnika. Ograničenja: veze među rječnicima oslanjaju se na točna podudaranja kratkih značenja (bez lingvističke analize); neizrazito pretraživanje i istodobno pretraživanje više rječnika već su postojali.

## Kako se koristi
1. Otvorite karticu **Rječnici** i odaberite datoteke (može se uvesti više njih odjednom). Za TSV/CSV/JSON prikazuju se pregled i mapiranje stupaca.
2. Ispunite metapodatke: naslov, jezike, izvor i **licenciju** (obavezno; bez nje se prikazuje upozorenje).
3. Uključujte/isključujte rječnike i mijenjajte redoslijed prikaza.
4. U **Pretraživanju** upišite riječ: prijedlozi se pojavljuju u stvarnom vremenu; `[[riječ]]` i interne veze u člancima otvaraju se izravno. Prečac: `/` premješta pokazivač u polje za pretraživanje.
5. **Kartice** (pojednostavljeni SM-2), **Alati** (izvoz favorita kao CSV/JSON/Markdown, izvoz pretraženog podskupa, „Provjeri pravopis teksta”, sigurnosna kopija `.fff.json`, „Izbriši sve”).

## Donesite vlastiti rječnik
Mapa `exemple/` sadrži `model.tsv` i `model.json` (minimalni format: riječ, definicija, po želji oblici, kategorija, primjeri, etimologija). Obje su datoteke ručno napisane primjerne natuknice, nisu preuzete ni iz jednog tuđeg rječnika; `model.json` ih proglašava „javnom domenom (primjer)”, a obuhvaća ih i MIT licencija repozitorija (vidi `LICENSE`).

**Provjerite licenciju svakog izvora (na primjer, podaci koje objavljuje dexonline imaju vlastitu licenciju i uvjete navođenja autorstva; trenutne uvjete nisam provjerio/la).** Aplikacija ne uključuje niti preuzima nijedan rječnik neizvjesne licencije; odgovornost za uvezene podatke je na vama.

## Podržani formati
- **TSV / CSV** sa zaglavljem (otkriveni razdjelnik, polja pod navodnicima, kodiranja UTF-8, Windows-1250/1252, ISO-8859-2). Polja `forme` i `exemple` odvajaju se znakom `|`.
- **JSON**: popis objekata, objekt riječ→definicija, popis popisa ili izvorni format `lexicon-dict`.
- **StarDict**: `.ifo` + `.idx` (+ `.idx.gz`) + `.dict` ili `.dict.dz` (gzip/dictzip, putem `DecompressionStream`), `.syn` (postaju oblici), 32- ili 64-bitni pomaci, `sametypesequence`.
- **dictd**: `.index` + `.dict` / `.dict.dz`, pomaci u base-64.
- Jednostavni **XDXF** (`<ar>`, `<k>`).

## Što NE radi i njegova ograničenja
- Nema vlastiti leksikografski sadržaj osim demonstracijskog skupa.
- Datoteka se pri uvozu u cijelosti učitava u memoriju; vrlo velike datoteke (stotine MB) mogu premašiti memoriju preglednika.
- Pretraživanje u definicijama pregledava sve natuknice (bez obrnutog indeksa) i tekstualna podudaranja rangira heuristički (pojavljivanja, podudaranje s natuknicom, duljina definicije — nije BM25).
- Vanjske veze u člancima nisu aktivne: prikazuju se kao tekst s adresom.
- XDXF je podržan samo u jednostavnom obliku; HTML čisti vlastiti parser s popisom dopuštenih oznaka, pa se složeno oblikovanje gubi.
- Uvoz 300 000 natuknica je spor (vidi niže); naknadno pretraživanje je trenutačno.
- Provjera pravopisa oslanja se samo na aktivne rječnike (riječi i oblike); ne provodi gramatičku analizu.
- Bez IndexedDB-a (privatni način) podaci ostaju samo u memoriji i gube se pri ponovnom učitavanju; aplikacija vas upozorava.

## Privatnost
Radi lokalno i ništa ne šalje. Nema mrežnih zahtjeva (`connect-src 'none'`). Rječnici su u IndexedDB-u, a povijest, favoriti, jezik i tema u `localStorage` (ključevi `fff.lexicon.*`). „Izbriši sve” uklanja sve.

## Izmjerene performanse (u testiranju, headless Chromium, opterećeno računalo)
Sintetički skup od 300 000 natuknica (TSV od 32,8 MB, 100 000 s oblicima):
- uvoz i indeksiranje: 270–353 s (zapis u IndexedDB; uvelike ovisi o opterećenju računala);
- prijedlozi u stvarnom vremenu: prosjek 0,02 ms, p95 0,1 ms, maksimum 4 ms (708 upita; cilj je bio ispod 50 ms);
- točno 0,4 ms, po prefiksu 0,2 ms, zamjenski znak s početnim `*` 37–427 ms, potpuno neizrazito 49–464 ms, neizraziti prijedlozi bez prefiksa 0,2–1,9 s;
- puni tekst u definicijama: 2–3 s (5,7 s bez podudaranja);
- ponovno učitavanje sa skupom od 300 000 u IndexedDB-u: 150–250 ms; hrpa oko 141 MB.

## Tehnički podaci
Jedan `index.html`, ugrađena skripta s hashom u CSP-u (`script-src 'sha256-…'`, `default-src 'none'`, `connect-src 'none'`, bez ugrađenih rukovatelja, bez `eval`; `worker-src blob:` nasljeđuje se iz predloška). Indeks u memoriji (sortirani normalizirani ključevi, binarno pretraživanje), IndexedDB za natuknice i puni tekst. HTML sadržaj prolazi kroz vlastiti parser i gradi se pomoću `createElement`/`textContent`. Po želji otkriva `window.FFF`; potpuno radi i bez njega. Testovi: `node tests/test.mjs` (Playwright; 292 provjere: parsiranje StarDict/dictd s datotekama generiranima u testu, upiti, 28 XSS payloada, trajnost podataka, 300 000 natuknica, axe 0, preljev pri 360×740 i 1280×800). Varijabla `LEXICON_SKIP_PERF=1` preskače veliki test.

## Treće strane
U aplikaciji nema koda trećih strana (axe-core koristi se samo u testovima).

## Prijevodi
Sučelje je na rumunjskom (zadano), engleskom, francuskom, talijanskom, španjolskom, portugalskom, mađarskom i njemačkom. Prijevodi fr/it/es/pt/hu/de automatski su i nisu provjereni od izvornih govornika.

## Licencija
MIT — vidi datoteku `LICENSE` u korijenu repozitorija.

## Veći demonstracijski skup i vodič za slobodne rječnike (2.1.0, 2026-10-27)

- **Demonstracijski skup:** 345 → **431 izvorna rumunjska natuknica** (86 novih, napisanih za ovaj projekt; isti format). I dalje je **demonstracijski skup, a ne potpun rječnik**.
- **Vodič u aplikaciji** („Gdje pronaći slobodne rječnike”, 8 jezika): FreeDict (StarDict/dictd; konzultirana stranica nije navodila rumunjski par niti licenciju podataka), Wiktionary (CC BY-SA, obvezno navođenje autorstva; izvodi poput Wiktextract/kaikki.org izvedena su djela), dexonline.ro (članak na blogu navodi GNU GPL za većinu podataka; **treba provjeriti** na stranici) i vaš vlastiti rječnik. Provjereno na webu 2026-10-27, **nije pravni savjet**; aplikacija **ništa ne preuzima**.
- Prijevodi vodiča osim ro/en strojno su generirani.

## Rangiranje po relevantnosti u tekstualnom pretraživanju (2.2.0, 2026-10-27)

- Tekstualno pretraživanje (u definicijama) sada rangira rezultate heuristički: pojavljivanja na početku riječi, pojavljivanja cijele riječi (dvostruko), pojavljivanje pojma i u natuknici (+10), podijeljeno s `1 + log10(duljina definicije)`. **Nije BM25** i ne tvrdi da jest; tekstualni indeks obuhvaća samo definicije, pa se bonus za natuknicu primjenjuje samo kad i definicija sadrži pojam. Kandidati se skupljaju do 5 × ograničenje prikaza, zatim sortiraju; iznad toga pojavljuje se oznaka skraćivanja „+”.
- **I dalje nije implementirano:** potpun priloženi rumunjski rječnik (licencije podataka nisu potvrđene) i preuzimanja iz aplikacije (protivno filozofiji rada izvan mreže).

## Povijest

- 2.2.0 — 2026-10-27 (prethodna: 2.1.0): rangiranje po relevantnosti u tekstualnom pretraživanju; testovi ažurirani.
- 2.1.0 — 2026-10-27 (prethodna: 1.0.0): demonstracijski skup od 431 natuknice; vodič za slobodne rječnike.
- 1.0.0 — 2026-10-14: prvo izdanje.
