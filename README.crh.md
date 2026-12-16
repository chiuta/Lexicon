# Lexicon

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.5.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** sabit · **Oflayn:** tam (tarmaq istekleri yoq; rehber sadece metindir)

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Lexicon — bir tek HTML dosyasında tamamen oflayn çalışqan lugat motorıdır. Tam bir lugat ile beraber kelmey: öz lugatlarıñıznı (TSV/CSV, JSON, StarDict, dictd, XDXF) alıp kelesiñiz, olarnı IndexedDB içinde saqlaysıñız ve derhal qıdırasıñız: ög-ek boyunca, tam eşleşme, diakritikke bîtaraf, yaqınlaştırılğan (Damerau–Levenshtein), çekimli şekiller, tarifler içinde tam metin ve joker işaret (`?`, `*`). Tarih, sevgili sözler, künniñ sözü, aralıqlı tekrarlı kartlar, ihraç ve imla teşkerüvi bar. Berilgen toplam (431 asıl romen maddesi) — **tanıtma toplamıdır, tam lugat degil**.

![ekran körünişi](screenshot.en.png)

**Canlı ilova:** https://chiuta.github.io/apps/Lexicon/

## 2.0.0 içinde yañılıq: birleşik kart ve birleşik indeks

Bir söz birqaç faal lugatta ögrense (yaki sinonimleri olsa), madde **birleşik kart** ile açıla: lugat başına bir hulâsa satırı; **diger lugatlardan muqabiller** (qısqa manalar diger yerli lugatlarda baş söz olaraq qıdırıla, boylece EN→RO ve RO→EN lugatı bir-birini tamamlay); **sinonimler** (yañı ithal sahası `synonyms`, ihraçta saqlana) ve bütün lugatlardan misaller, «Kartnı kopyala» tüğmesi ile. **Lugatlar** sekmesinde «Birleşik indeks» birqaç lugatqa ortaq baş sözlerni bir kere esaplay ve IndexedDB içinde tuta; sadece lugatlar toplamı deñişkende özü yañıdan tüzüle. Sınırlar: lugatlar arası bağlantılar qısqa manalarnıñ tam eşleşmelerine dayana (tilcilik tahlili yoq); bulanıq qıdırma ve birden çoq lugatta aynı vaqıtta qıdırma evelden bar edi.

## Nasıl qullanıla
1. **Lugatlar** sekmesini açıñız ve dosyalarnı seçiñiz (birqaçını bir vaqıtta ithal etmek mümkün). TSV/CSV/JSON içün ögden körünüş ve sütun eşleştirmesi köstere.
2. Meta-malümatnı toldurıñız: ad, tiller, menba ve **lisanse** (mecburiy; onsız ihtar çıqa).
3. Lugatlarnı faallaştırıñız/faalsızlaştırıñız ve körsetilüv sırasını deñiştiriñiz.
4. **Qıdırma** içinde sözni yazıñız: teklifler real vaqıtta çıqa; maddelerdeki `[[söz]]` ve içki bağlantılar toğruden açıla. Qısqa yol: `/` imlecni qıdırma sahasına köçüre.
5. **Kartlar** (sadeleştirilgen SM-2), **Aletler** (sevgililerni CSV/JSON/Markdown olaraq ihraç, qıdırılğan alt toplamnı ihraç, «Metin imlasını teşkeriñiz», `.fff.json` yedegi, «Hepsini sil»).

## Öz lugatıñıznı alıp keliñiz
`exemple/` ruzname `model.tsv` ve `model.json` dosyalarını ihtiva etti (eñ az şekil: söz, tarif, ister olsa şekiller, kategoriya, misaller, etimologiya). Eki dosya da qol ile yazılğan misal maddelerdir, hiç bir üçünci taraf lugatından alınmağan; `model.json` olarnı «ümumiy mal (misal)» dep beyan eter ve deposnıñ MIT lisansesi (bak `LICENSE`) olarnı da qapsay.

**Er menbanıñ lisansesini teşkeriñiz (meselâ, dexonline tarafından neşir etilgen malümatnıñ öz lisanseleri ve atıf şartları bar; kerçek şartlarnı tasdiqlamadım).** İlova lisansesi belgisiz hiç bir lugatnı ne ihtiva eter ne de endirmey; ithal etilgen malümat içün mesullik sizdedir.

## Desteklengen şekiller
- Başlıq satırlı **TSV / CSV** (ayırıcı añlana, tırnaqlı sahalar, UTF-8, Windows-1250/1252, ISO-8859-2 kodlamaları). `forme` ve `exemple` sahaları `|` ile ayırıla.
- **JSON**: obyektler cedveli, söz→tarif obyekti, cedvellerniñ cedveli yaki asıl `lexicon-dict` şekli.
- **StarDict**: `.ifo` + `.idx` (+ `.idx.gz`) + `.dict` yaki `.dict.dz` (gzip/dictzip, `DecompressionStream` vastasıyla), `.syn` (şekil ola), 32- yaki 64-bitlik ofsetler, `sametypesequence`.
- **dictd**: `.index` + `.dict` / `.dict.dz`, base-64 ofsetleri.
- Sade **XDXF** (`<ar>`, `<k>`).

## Ne ETMEY ve onıñ sınırları
- Tanıtma toplamından başqa özüne ait leksikografik mundericesi yoq.
- Dosya ithalde tamamen hafızağa oquna; pek büyük dosyalar (yüzlerce MB) brauzerniñ hafızasını aşabilir.
- Tariflerde qıdırma bütün maddelerni tarayıp (ters indeks yoq) metin eşleşmelerini evristik olaraq sıralay (ögrenüv sayısı, baş söz eşleşmesi, tarif uzunlığı — BM25 degil).
- Maddelerdeki tış bağlantılar faal degil: adres ile beraber metin olaraq körsetile.
- XDXF sadece sade şeklinde desteklene; HTML ruhset berilgen etiketler cedveli olğan hususiy ayrıştırıcı ile arıtıla, onıñ içün mürekkep biçimlendirme yoq ola.
- 300.000 maddeni ithal etmek yavaştır (aşağıda bakıñ); soñra qıdırma ânîdir.
- İmla teşkerüvi sadece faal lugatlarğa (sözler ve şekiller) dayana; gramatika tahlili yapmay.
- IndexedDB olmasa (hususiy cereyan) malümat sadece hafızada qala ve yañıdan yüklengende yoq ola; ilova sizni ihtar eter.

## Mahremiyet
Yerli çalışa ve hiç bir şey yibermey. Tarmaq istekleri yoq (`connect-src 'none'`). Lugatlar IndexedDB içinde, tarih, sevgililer, til ve tema ise `localStorage` içinde (`fff.lexicon.*` açarları). «Hepsini sil» hepsini çıqara.

## Ölçülgen performans (sınavda, başsız Chromium, yüklengen makine)
300.000 maddelik sintetik toplam (32,8 MB TSV, 100.000 şekilli):
- ithal ve indekslev: 270–353 san. (IndexedDB'ke yazıla; makine yükine pek bağlı);
- real vaqıtta teklifler: ortaça 0,02 ms, p95 0,1 ms, azamiy 4 ms (708 soruv; maqsat 50 ms altında edi);
- tam 0,4 ms, ög-ek 0,2 ms, başta `*` ile joker 37–427 ms, tam bulanıq 49–464 ms, ög-eksiz bulanıq teklifler 0,2–1,9 san.;
- tariflerde tam metin: 2–3 san. (eşleşme olmasa 5,7 san.);
- 300.000'lik toplam IndexedDB'de olğanda yañıdan yüklev: 150–250 ms; yığın taqriben 141 MB.

## Teknik
Bir tek `index.html`, CSP'de heş ile satır içi skript (`script-src 'sha256-…'`, `default-src 'none'`, `connect-src 'none'`, satır içi işleyici yoq, `eval` yoq; `worker-src blob:` şablondan mirasqa alınğan). Hafızada indeks (tizilgen normallaştırılğan açarlar, ikilik qıdırma), maddeler ve tam metin içün IndexedDB. HTML mundericesi hususiy ayrıştırıcıdan keçe ve `createElement`/`textContent` ile tüzüle. İsteke bağlı olaraq `window.FFF` añlay; onsız da tam çalışa. Sınavlar: `node tests/test.mjs` (Playwright; 292 teşkerüv: sınavda yaratılğan dosyalar ile StarDict/dictd ayrıştırması, soruvlar, 28 XSS yükü, devamlılıq, 300.000 madde, axe 0, 360×740 ve 1280×800 çözünürlikte taşma). `LEXICON_SKIP_PERF=1` deñişkeni büyük sınavnı atlay.

## Üçünci taraflar
İlovada üçünci taraf kodu yoq (axe-core sadece sınavlarda qullanıla).

## Tercimeler
Arayüz romence (ög tanımlı), inglizce, fransızca, italyanca, ispanca, portekizce, macarca ve nemisçe. fr/it/es/pt/hu/de tercimeleri avtomatik olıp, ana tilli adamlar tarafından teşkerilmegen.

## Lisanse
MIT — deponıñ kök ruznamesindeki `LICENSE` dosyasına bakıñ.

## Daha büyük tanıtma toplamı ve bedava lugatlar rehberi (2.1.0, 2026-10-27)

- **Tanıtma toplamı:** 345 → **431 asıl romen maddesi** (86 yañı, bu proyekt içün yazılğan; aynı şekil). **Tanıtma toplamı olaraq qala, tam lugat degil**.
- **İlova içi rehber** («Bedava lugatlarnı neredem tapmaq», 8 til): FreeDict (StarDict/dictd; baqılğan saifede romen jüft sanalmağan ve malümat lisansesi kösterilmegen), Wiktionary (CC BY-SA, atıf lâzim; Wiktextract/kaikki.org kibi çıqarımlar türev eserlerdir), dexonline.ro (bir blog yazısı malümatnıñ çoğu içün GNU GPL kösterile; saytta **tasdiqlanmalı**) ve öz lugatıñız. 2026-10-27 tarihinde vebde teşkerildi, **huquqiy tavsiye degil**; ilova **hiç bir şey endirmey**.
- Rehberniñ ro/en dışındaki tercimeleri maşina yaratqan.

## Metin qıdırmasında alâqa sıralaması (2.2.0, 2026-10-27)

- Metin qıdırması (tariflerde) endi netice evristik olaraq sıralay: söz başındaki ögrenüvler, bütün söz ögrenüvleri (eki kerre), termin baş sözde de bulunsa (+10), `1 + log10(tarif uzunlığı)` degerine bölünür. **BM25 degil** ve öyle degil dep da iddia etmey; metin indeksi sadece tariflerni qapsay, onıñ içün baş söz artımı sadece tarifte de termin olsa tatbiq etile. Namzetler körsetilüv sınırınıñ 5 mislige çeñli toplana, soñra sıralana; ondan ötesi «+» kesilme işareti çıqa.
- **Daa yapılmadı:** berilgen tam romen lugatı (malümat lisanseleri tasdiqlanmadı) ve ilova içi endirmeler (oflayn felsefege qarşı).

## Tarih

- 2.2.0 — 2026-10-27 (evelki: 2.1.0): metin qıdırmasında alâqa sıralaması; sınavlar yañartıldı.
- 2.1.0 — 2026-10-27 (evelki: 1.0.0): 431 maddelik tanıtma toplamı; bedava lugatlar rehberi.
- 1.0.0 — 2026-10-14: ilk neşir.
