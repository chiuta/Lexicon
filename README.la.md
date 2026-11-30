# Lexicon

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.5.3 · **Postrema renovatio:** 2026-11-22

**Status:** stabilis · **Sine rete:** plenus (nullae petitiones retis; manuductio est textus tantum)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Lexicon est machina lexici quae omnino sine rete in uno HTML fasciculo operatur. Lexicon plenum non praebet: tu tua lexica (TSV/CSV, JSON, StarDict, dictd, XDXF) affers, in IndexedDB servas et statim quaeris: per praefixum, exacte, sine respectu diacriticorum, approximate (Damerau–Levenshtein), per formas flexas, per plenum textum in definitionibus et per signa vicaria (`?`, `*`). Historiam, dilecta, verbum diei, schedas cum repetitione intervallata, exportationem et orthographiae correctionem habet. Copia inclusa (431 lemmata Romanica originalia) est **copia demonstrativa, non lexicon completum**.

![screenshot](screenshot.en.png)

**Applicatio viva:** https://chiuta.github.io/apps/Lexicon/

## Novum in 2.0.0: scheda unita et index unitus

Cum verbum in pluribus lexicis activis apparet (aut synonyma habet), articulus **scheda unita** aperitur: una linea summaria pro singulis lexicis; **aequivalentia ex aliis lexicis** (breves significationes tamquam lemmata in aliis lexicis localibus quaeruntur, ita ut lexicon EN→RO et lexicon RO→EN se invicem compleant); **synonyma** (novus campus importationis `synonyms`, in exportatione servatus) et exempla ex omnibus lexicis, cum bullula "Schedam exscribe". In tabella **Lexica**, "Index unitus" lemmata pluribus lexicis communia semel computat et in IndexedDB servat; sponte reficitur solum cum copia lexicorum mutatur. Limites: nexus inter lexica in congruentiis exactis brevium significationum nituntur (sine analysi linguistica); quaestio approximata et quaestio simultanea in pluribus lexicis iam exstabant.

## Quomodo utaris
1. Aperi tabellam **Lexica** et fasciculos elige (plures simul importari possunt). Pro TSV/CSV/JSON praevisio et assignatio columnarum monstrantur.
2. Metadata imple: titulum, linguas, fontem et **licentiam** (necessaria; sine ea monitio apparet).
3. Lexica activa vel inactiva fac et ordinem monstrationis muta.
4. In **Quaestione** verbum scribe: suggestiones tempore reali apparent; `[[word]]` et nexus interni in articulis statim aperiuntur. Compendium: `/` cursorem ad campum quaestionis movet.
5. **Schedae** (SM-2 simplificatum), **Instrumenta** (exportatio dilectorum ut CSV/JSON/Markdown, exportatio subcopiae quaesitae, "Orthographiam textus inspice", tuta exemplaria `.fff.json`, "Dele omnia").

## Affer lexicon tuum
Fasciculus `exemple/` continet `model.tsv` et `model.json` (forma minima: verbum, definitio, optione formae, categoria, exempla, etymologia). Ambo fasciculi sunt lemmata exemplaria manu scripta, non ex ullo lexico tertiae partis sumpta; `model.json` ea "publici iuris (exemplum)" declarat, et licentia MIT repositorii (vide `LICENSE`) ea quoque comprehendit.

**Licentiam cuiusque fontis inspice (exempli gratia, data a dexonline edita suam licentiam condicionesque adscriptionis habent; condiciones praesentes non verificavi).** Applicatio nullum lexicon incertae licentiae nec includit nec deponit; responsabilitas pro datis importatis tua est.

## Formae sustentae
- **TSV / CSV** cum linea capitis (delimitator detegitur, campi inter virgulas, codificationes UTF-8, Windows-1250/1252, ISO-8859-2). Campi `forme` et `exemple` per `|` separantur.
- **JSON**: index obiectorum, obiectum verbum→definitio, index indicum aut forma nativa `lexicon-dict`.
- **StarDict**: `.ifo` + `.idx` (+ `.idx.gz`) + `.dict` aut `.dict.dz` (gzip/dictzip, per `DecompressionStream`), `.syn` (fiunt formae), offsetae 32 vel 64 bitorum, `sametypesequence`.
- **dictd**: `.index` + `.dict` / `.dict.dz`, offsetae in base-64.
- **XDXF** simplex (`<ar>`, `<k>`).

## Quae NON facit et limites eius
- Nullum contentum lexicographicum proprium habet praeter copiam demonstrativam.
- Fasciculus in importatione totus in memoriam legitur; fasciculi permagni (centena MB) memoriam navigatri excedere possunt.
- Quaestio in definitionibus omnia lemmata perlustrat (sine indice inverso) et congruentias textus heuristice ordinat (occurrentiae, congruentia cum lemmate, longitudo definitionis — non BM25).
- Nexus externi in articulis non sunt activi: ut textus cum inscriptione monstrantur.
- XDXF solum in forma simplici sustinetur; HTML ab analysatore proprio cum indice permissorum tagorum purgatur, itaque formatio complexa perditur.
- Importatio 300 000 lemmatum lenta est (vide infra); quaestio postea est instantanea.
- Orthographiae correctio solis lexicis activis nititur (verba et formae); analysin grammaticam non facit.
- Sine IndexedDB (modus privatus) data in memoria sola manent et recarcatione pereunt; applicatio te monet.

## Secretum
Localiter operatur et nihil mittit. Nullae petitiones retis sunt (`connect-src 'none'`). Lexica in IndexedDB sunt, historia, dilecta, lingua et thema in `localStorage` (claves `fff.lexicon.*`). "Dele omnia" omnia removet.

## Perficientia mensurata (in probatione, Chromium sine capite, machina onerata)
Copia synthetica 300 000 lemmatum (32,8 MB TSV, 100 000 cum formis):
- importatio et indicatio: 270–353 s (in IndexedDB scribitur; magnopere ab onere machinae pendet);
- suggestiones tempore reali: medium 0,02 ms, p95 0,1 ms, maximum 4 ms (708 petitiones; meta infra 50 ms erat);
- exacta 0,4 ms, praefixum 0,2 ms, signum vicarium cum `*` initiali 37–427 ms, approximata plena 49–464 ms, suggestiones approximatae sine praefixo 0,2–1,9 s;
- plenus textus in definitionibus: 2–3 s (5,7 s sine congruentia);
- recarcatio cum copia 300 000 in IndexedDB: 150–250 ms; acervus circiter 141 MB.

## Technica
Unum `index.html`, scriptum inlineatum cum hash in CSP (`script-src 'sha256-…'`, `default-src 'none'`, `connect-src 'none'`, sine tractatoribus inlineatis, sine `eval`; `worker-src blob:` ex exemplari hereditatur). Index in memoria (claves normalizatae ordinatae, quaestio binaria), IndexedDB pro lemmatibus et pleno textu. Contentum HTML per analysatorem proprium transit et per `createElement`/`textContent` aedificatur. Optione `window.FFF` detegit; sine eo plene operatur. Probationes: `node tests/test.mjs` (Playwright; 292 verificationes: analysis StarDict/dictd cum fasciculis in probatione generatis, petitiones, 28 onera XSS, perseverantia, 300 000 lemmata, axe 0, redundantia in 360×740 et 1280×800). Variabilis `LEXICON_SKIP_PERF=1` probationem magnam omittit.

## Tertiae partes
In applicatione nullus codex tertiarum partium est (axe-core solum in probationibus adhibetur).

## Translationes
Interfacies est Romanice (praeceptum), Anglice, Francogallice, Italice, Hispanice, Lusitanice, Hungarice et Germanice. Translationes fr/it/es/pt/hu/de automaticae sunt et a locutoribus nativis non verificatae.

## Licentia
MIT — vide fasciculum `LICENSE` in radice repositorii.

## Copia demonstrativa maior et manuductio ad lexica libera (2.1.0, 2026-10-27)

- **Copia demonstrativa:** 345 → **431 lemmata Romanica originalia** (86 nova, pro hoc proiecto scripta; eadem forma). Manet **copia demonstrativa, non lexicon completum**.
- **Manuductio in applicatione** ("Ubi lexica libera inveniantur", 8 linguae): FreeDict (StarDict/dictd; pagina inspecta nullum par Romanicum recensebat nec licentiam datorum declarabat), Wiktionary (CC BY-SA, adscriptio requiritur; excerpta ut Wiktextract/kaikki.org sunt opera derivata), dexonline.ro (articulus diarii telematici GNU GPL pro plerisque datis indicat; **in pagina verificandum**) et lexicon tuum. In rete inspectum die 2026-10-27, **non est consilium iuridicum**; applicatio **nihil deponit**.
- Translationes manuductionis praeter ro/en machinales sunt.

## Ordo pertinentiae in quaestione textuali (2.2.0, 2026-10-27)

- Quaestio textualis (in definitionibus) nunc eventus heuristice ordinat: occurrentiae in initio verbi, occurrentiae verbi integri (duplicatae), terminus etiam in lemmate apparens (+10), divisa per `1 + log10(longitudo definitionis)`. **Non est BM25** nec esse simulat; index textualis solas definitiones comprehendit, itaque bonus lemmatis solum valet cum definitio quoque terminum continet. Candidati usque ad 5 × limitem monstrationis colliguntur, deinde ordinantur; ultra apparet signum truncationis "+".
- **Nondum effectum:** lexicon Romanicum completum inclusum (licentiae datorum non confirmatae) et depositiones in applicatione (contra philosophiam sine rete).

## Historia

- 2.2.0 — 2026-10-27 (praecedens: 2.1.0): ordo pertinentiae in quaestione textuali; probationes renovatae.
- 2.1.0 — 2026-10-27 (praecedens: 1.0.0): copia demonstrativa 431 lemmatum; manuductio ad lexica libera.
- 1.0.0 — 2026-10-14: prima editio.
