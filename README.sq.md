# Lexicon

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.5.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm · **Jashtë linje:** i plotë (pa kërkesa rrjeti; udhëzuesi është vetëm tekst)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Lexicon është një motor fjalori që funksionon tërësisht jashtë linje, në një skedar të vetëm HTML. Nuk përmban një fjalor të plotë: ju sillni fjalorët tuaj (TSV/CSV, JSON, StarDict, dictd, XDXF), i ruani në IndexedDB dhe kërkoni menjëherë: sipas parashtesës, saktësisht, pa marrë parasysh diakritikët, përafërsisht (Damerau–Levenshtein), në format e zgjedhuara, me tekst të plotë në përkufizime dhe me shenja zëvendësuese (`?`, `*`). Ka historik, të preferuara, fjalën e ditës, kartela me përsëritje të hapësuar, eksport dhe kontroll drejtshkrimor. Grupi i përfshirë (431 hyrje origjinale rumanisht) është një **grup demonstrues, jo një fjalor i plotë**.

![screenshot](screenshot.en.png)

**Aplikacioni drejtpërdrejt:** https://chiuta.github.io/apps/Lexicon/

## E re në 2.0.0: kartela e unifikuar dhe indeksi i unifikuar

Kur një fjalë shfaqet në disa fjalorë aktivë (ose ka sinonime), artikulli hapet me një **kartelë të unifikuar**: një rresht përmbledhës për çdo fjalor; **ekuivalentë nga fjalorë të tjerë** (kuptimet e shkurtra kërkohen si fjalë kryesore në fjalorët e tjerë lokalë, kështu që një fjalor EN→RO dhe një RO→EN plotësojnë njëri-tjetrin); **sinonime** (fushë e re importi `synonyms`, e ruajtur në eksport) dhe shembuj nga të gjithë fjalorët, me një buton "Kopjo kartelën". Në skedën **Fjalorët**, "Indeksi i unifikuar" llogarit një herë fjalët kryesore të përbashkëta për disa fjalorë dhe i ruan në IndexedDB; rindërtohet automatikisht vetëm kur ndryshon bashkësia e fjalorëve. Kufizime: lidhjet ndërmjet fjalorëve mbështeten në përputhje të sakta të kuptimeve të shkurtra (pa analizë gjuhësore); kërkimi i përafërt dhe kërkimi i njëkohshëm në disa fjalorë ekzistonin tashmë.

## Si përdoret
1. Hapni skedën **Fjalorët** dhe zgjidhni skedarët (mund të importohen disa njëherësh). Për TSV/CSV/JSON shfaqet një paraqitje paraprake dhe lidhja e kolonave.
2. Plotësoni metadatat: titulli, gjuhët, burimi dhe **licenca** (e detyrueshme; pa të shfaqet një paralajmërim).
3. Aktivizoni/çaktivizoni fjalorët dhe ndryshoni radhën e shfaqjes.
4. Te **Kërkimi**, shkruani fjalën: sugjerimet shfaqen në kohë reale; `[[word]]` dhe lidhjet e brendshme në artikuj hapen drejtpërdrejt. Shkurtore: `/` e çon kursorin te fusha e kërkimit.
5. **Kartelat** (SM-2 i thjeshtuar), **Mjetet** (eksport i të preferuarve si CSV/JSON/Markdown, eksport i nënbashkësisë së kërkuar, "Kontrollo drejtshkrimin e një teksti", kopje rezervë `.fff.json`, "Fshi gjithçka").

## Sillni fjalorin tuaj
Dosja `exemple/` përmban `model.tsv` dhe `model.json` (format minimal: fjala, përkufizimi, opsionalisht format, kategoria, shembujt, etimologjia). Të dy skedarët janë hyrje shembull të shkruara me dorë, jo të marra nga ndonjë fjalor i palës së tretë; `model.json` i deklaron "në domenin publik (shembull)", dhe licenca MIT e depos (shih `LICENSE`) i mbulon gjithashtu.

**Kontrolloni licencën e çdo burimi (për shembull, të dhënat e botuara nga dexonline kanë licencën dhe kushtet e tyre të atribuimit; nuk i kam verifikuar kushtet aktuale).** Aplikacioni as nuk përfshin, as nuk shkarkon ndonjë fjalor me licencë të pasigurt; përgjegjësia për të dhënat e importuara është e juaja.

## Formatet e mbështetura
- **TSV / CSV** me rresht kryesues (ndarësi zbulohet, fusha me thonjëza, kodimet UTF-8, Windows-1250/1252, ISO-8859-2). Fushat `forme` dhe `exemple` ndahen me `|`.
- **JSON**: një listë objektesh, një objekt fjalë→përkufizim, një listë listash ose formati amtar `lexicon-dict`.
- **StarDict**: `.ifo` + `.idx` (+ `.idx.gz`) + `.dict` ose `.dict.dz` (gzip/dictzip, nëpërmjet `DecompressionStream`), `.syn` (bëhen forma), zhvendosje 32- ose 64-bitëshe, `sametypesequence`.
- **dictd**: `.index` + `.dict` / `.dict.dz`, zhvendosje në base-64.
- **XDXF** i thjeshtë (`<ar>`, `<k>`).

## Çfarë NUK bën dhe kufizimet e tij
- Nuk ka përmbajtje leksikografike të vetën përtej grupit demonstrues.
- Skedari lexohet plotësisht në memorie gjatë importit; skedarët shumë të mëdhenj (qindra MB) mund ta tejkalojnë memorien e shfletuesit.
- Kërkimi në përkufizime skanon të gjitha hyrjet (pa indeks të anasjelltë) dhe i rendit përputhjet e tekstit në mënyrë heuristike (shfaqje, përputhje me fjalën kryesore, gjatësia e përkufizimit — jo BM25).
- Lidhjet e jashtme në artikuj nuk janë aktive: shfaqen si tekst me adresën.
- XDXF mbështetet vetëm në formën e tij të thjeshtë; HTML pastrohet nga një analizues i vetë me listë të lejuar etiketash, ndaj formatimi i ndërlikuar humbet.
- Importimi i 300 000 hyrjeve është i ngadaltë (shih më poshtë); kërkimi më pas është i menjëhershëm.
- Kontrolli drejtshkrimor mbështetet vetëm te fjalorët aktivë (fjalët dhe format); nuk bën analizë gramatikore.
- Pa IndexedDB (modaliteti privat) të dhënat mbeten vetëm në memorie dhe humben me rifreskimin; aplikacioni të njofton.

## Privatësia
Funksionon lokalisht dhe nuk dërgon asgjë. Nuk ka kërkesa rrjeti (`connect-src 'none'`). Fjalorët ndodhen në IndexedDB, ndërsa historiku, të preferuarat, gjuha dhe tema në `localStorage` (çelësat `fff.lexicon.*`). "Fshi gjithçka" heq gjithçka.

## Performanca e matur (në testim, Chromium pa ndërfaqe, makinë e ngarkuar)
Grup sintetik me 300 000 hyrje (TSV 32,8 MB, 100 000 me forma):
- importimi dhe indeksimi: 270–353 s (shkruhet në IndexedDB; varet shumë nga ngarkesa e makinës);
- sugjerime në kohë reale: mesatarisht 0,02 ms, p95 0,1 ms, maksimumi 4 ms (708 kërkesa; objektivi ishte nën 50 ms);
- i saktë 0,4 ms, me parashtesë 0,2 ms, shenjë zëvendësuese me `*` në fillim 37–427 ms, përafërsim i plotë 49–464 ms, sugjerime të përafërta pa parashtesë 0,2–1,9 s;
- tekst i plotë në përkufizime: 2–3 s (5,7 s pa përputhje);
- ringarkim me grupin 300 000 në IndexedDB: 150–250 ms; grumbulli rreth 141 MB.

## Pjesa teknike
Një `index.html` i vetëm, skript i brendshëm me hash në CSP (`script-src 'sha256-…'`, `default-src 'none'`, `connect-src 'none'`, pa trajtues të brendshëm, pa `eval`; `worker-src blob:` trashëgohet nga shablloni). Indeks në memorie (çelësa të normalizuar të renditur, kërkim binar), IndexedDB për hyrjet dhe tekstin e plotë. Përmbajtja HTML kalon nëpër një analizues të vetë dhe ndërtohet me `createElement`/`textContent`. Opsionalisht zbulon `window.FFF`; funksionon plotësisht edhe pa të. Testet: `node tests/test.mjs` (Playwright; 292 kontrolle: analizimi i StarDict/dictd me skedarë të gjeneruar në test, kërkesa, 28 ngarkesa XSS, qëndrueshmëria, 300 000 hyrje, axe 0, tejmbushja në 360×740 dhe 1280×800). Ndryshorja `LEXICON_SKIP_PERF=1` e kalon testin e madh.

## Palë të treta
Nuk ka kod të palëve të treta në aplikacion (axe-core përdoret vetëm në teste).

## Përkthimet
Ndërfaqja është në rumanisht (parazgjedhja), anglisht, frëngjisht, italisht, spanjisht, portugalisht, hungarisht dhe gjermanisht. Përkthimet fr/it/es/pt/hu/de janë automatike dhe nuk janë verifikuar nga folës amtarë.

## Licenca
MIT — shih skedarin `LICENSE` në rrënjën e depos.

## Grup demonstrues më i madh dhe udhëzues për fjalorë të lirë (2.1.0, 2026-10-27)

- **Grupi demonstrues:** 345 → **431 hyrje origjinale rumanisht** (86 të reja, shkruar për këtë projekt; i njëjti format). Mbetet një **grup demonstrues, jo një fjalor i plotë**.
- **Udhëzues brenda aplikacionit** ("Ku të gjenden fjalorë të lirë", 8 gjuhë): FreeDict (StarDict/dictd; faqja e shqyrtuar nuk listonte asnjë çift rumanisht dhe nuk e shprehte licencën e të dhënave), Wiktionary (CC BY-SA, atribuimi kërkohet; nxjerrjet si Wiktextract/kaikki.org janë vepra të rrjedhura), dexonline.ro (një artikull blogu tregon GNU GPL për shumicën e të dhënave; **për t'u verifikuar** në faqe) dhe fjalori juaj. Kontrolluar në internet më 2026-10-27, **nuk është këshillë juridike**; aplikacioni **nuk shkarkon asgjë**.
- Përkthimet e udhëzuesit, përveç ro/en, janë të gjeneruara nga makina.

## Renditja sipas rëndësisë në kërkimin tekstual (2.2.0, 2026-10-27)

- Kërkimi tekstual (në përkufizime) tani i rendit rezultatet në mënyrë heuristike: shfaqjet në fillim të fjalës, shfaqjet e fjalës së plotë (dyfish), termi që shfaqet edhe te fjala kryesore (+10), pjesëtuar me `1 + log10(gjatësia e përkufizimit)`. **Nuk është BM25** dhe nuk pretendon të jetë; indeksi tekstual mbulon vetëm përkufizimet, ndaj bonusi i fjalës kryesore zbatohet vetëm kur edhe përkufizimi e përmban termin. Kandidatët mblidhen deri në 5 × kufirin e shfaqjes, pastaj renditen; përtej kësaj shfaqet shenja e shkurtimit "+".
- **Ende e paimplementuar:** një fjalor i plotë rumanisht i përfshirë (licencat e të dhënave nuk janë konfirmuar) dhe shkarkime brenda aplikacionit (në kundërshtim me filozofinë jashtë linje).

## Historiku

- 2.2.0 — 2026-10-27 (e mëparshmja: 2.1.0): renditje sipas rëndësisë në kërkimin tekstual; testet u përditësuan.
- 2.1.0 — 2026-10-27 (e mëparshmja: 1.0.0): grup demonstrues me 431 hyrje; udhëzues për fjalorë të lirë.
- 1.0.0 — 2026-10-14: botimi i parë.
