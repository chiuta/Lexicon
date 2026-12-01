# Lexicon

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.5.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam (ağ isteği yok; kılavuz yalnızca metindir)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Lexicon, tek bir HTML dosyasında tamamen çevrimdışı çalışan bir sözlük motorudur. Tam bir sözlükle birlikte gelmez: kendi sözlüklerinizi (TSV/CSV, JSON, StarDict, dictd, XDXF) getirirsiniz, IndexedDB içinde saklarsınız ve anında arama yaparsınız: önek, tam eşleşme, aksan duyarsız, yaklaşık (Damerau–Levenshtein), çekimli biçimler, tanımlarda tam metin ve joker karakter (`?`, `*`). Geçmiş, sık kullanılanlar, günün sözcüğü, aralıklı tekrarlı bilgi kartları, dışa aktarma ve yazım denetimi vardır. Birlikte gelen küme (431 özgün Rumence madde) bir **gösterim kümesidir, tam bir sözlük değildir**.

![ekran görüntüsü](screenshot.en.png)

**Canlı uygulama:** https://chiuta.github.io/apps/Lexicon/

## 2.0.0'daki yenilik: birleşik kart ve birleşik dizin

Bir sözcük etkin birkaç sözlükte geçtiğinde (veya eş anlamlıları olduğunda) madde **birleşik bir kartla** açılır: sözlük başına bir özet satırı; **diğer sözlüklerden karşılıklar** (kısa anlamlar diğer yerel sözlüklerde madde başı olarak aranır, böylece bir EN→RO ve bir RO→EN sözlüğü birbirini tamamlar); **eş anlamlılar** (yeni içe aktarma alanı `synonyms`, dışa aktarmada korunur) ve tüm sözlüklerden örnekler, bir "Kartı kopyala" düğmesiyle. **Sözlükler** sekmesinde "Birleşik dizin", birkaç sözlüğün ortak madde başlarını bir kez hesaplar ve IndexedDB içinde tutar; yalnızca sözlük kümesi değiştiğinde otomatik olarak yeniden oluşturulur. Sınırlar: sözlükler arası bağlantılar kısa anlamların tam eşleşmelerine dayanır (dilbilimsel çözümleme yok); bulanık arama ve eşzamanlı çoklu sözlük araması zaten vardı.

## Nasıl kullanılır
1. **Sözlükler** sekmesini açın ve dosyaları seçin (birkaçı aynı anda içe aktarılabilir). TSV/CSV/JSON için bir önizleme ve sütun eşleme gösterilir.
2. Üst verileri doldurun: başlık, diller, kaynak ve **lisans** (zorunlu; olmadan bir uyarı görünür).
3. Sözlükleri etkinleştirin/devre dışı bırakın ve görüntüleme sırasını değiştirin.
4. **Arama** bölümünde sözcüğü yazın: öneriler gerçek zamanlı görünür; maddelerdeki `[[sözcük]]` ve iç bağlantılar doğrudan açılır. Kısayol: `/` imleci arama alanına taşır.
5. **Bilgi kartları** (basitleştirilmiş SM-2), **Araçlar** (sık kullanılanları CSV/JSON/Markdown olarak dışa aktarma, aranan alt kümeyi dışa aktarma, "Bir metnin yazımını denetle", `.fff.json` yedeği, "Her şeyi sil").

## Kendi sözlüğünüzü getirin
`exemple/` klasörü `model.tsv` ve `model.json` dosyalarını içerir (en küçük biçim: sözcük, tanım, isteğe bağlı olarak biçimler, kategori, örnekler, köken bilgisi). Her iki dosya da elle yazılmış örnek maddelerdir, herhangi bir üçüncü taraf sözlüğünden alınmamıştır; `model.json` bunları "kamu malı (örnek)" olarak bildirir ve deponun MIT lisansı (bkz. `LICENSE`) da bunları kapsar.

**Her kaynağın lisansını denetleyin (örneğin dexonline tarafından yayımlanan verilerin kendi lisansı ve atıf koşulları vardır; güncel koşulları doğrulamadım).** Uygulama, lisansı belirsiz hiçbir sözlüğü ne içerir ne de indirir; içe aktarılan verilerin sorumluluğu size aittir.

## Desteklenen biçimler
- Başlık satırlı **TSV / CSV** (ayırıcı algılanır, tırnaklı alanlar, UTF-8, Windows-1250/1252, ISO-8859-2 kodlamaları). `forme` ve `exemple` alanları `|` ile ayrılır.
- **JSON**: nesne listesi, sözcük→tanım nesnesi, liste listesi veya yerel `lexicon-dict` biçimi.
- **StarDict**: `.ifo` + `.idx` (+ `.idx.gz`) + `.dict` veya `.dict.dz` (gzip/dictzip, `DecompressionStream` aracılığıyla), `.syn` (biçim olur), 32 veya 64 bit ofsetler, `sametypesequence`.
- **dictd**: `.index` + `.dict` / `.dict.dz`, base-64 ofsetleri.
- Basit **XDXF** (`<ar>`, `<k>`).

## Ne YAPMAZ ve sınırları
- Gösterim kümesi dışında kendine ait sözlükbilimsel içeriği yoktur.
- Dosya içe aktarmada tamamen belleğe okunur; çok büyük dosyalar (yüzlerce MB) tarayıcının belleğini aşabilir.
- Tanımlarda arama tüm maddeleri tarar (ters dizin yok) ve metin eşleşmelerini sezgisel olarak sıralar (geçiş sayısı, madde başı eşleşmesi, tanım uzunluğu — BM25 değil).
- Maddelerdeki dış bağlantılar etkin değildir: adresle birlikte metin olarak gösterilir.
- XDXF yalnızca basit biçimiyle desteklenir; HTML, izin verilen etiketler listesine sahip özel bir ayrıştırıcıyla temizlenir, bu yüzden karmaşık biçimlendirme kaybolur.
- 300.000 maddeyi içe aktarmak yavaştır (aşağıya bakın); sonrasındaki arama anlıktır.
- Yazım denetimi yalnızca etkin sözlüklere (sözcükler ve biçimler) dayanır; dil bilgisi çözümlemesi yapmaz.
- IndexedDB olmadan (gizli kip) veriler yalnızca bellekte kalır ve yeniden yüklemede kaybolur; uygulama sizi uyarır.

## Gizlilik
Yerel çalışır ve hiçbir şey göndermez. Ağ isteği yoktur (`connect-src 'none'`). Sözlükler IndexedDB içindedir; geçmiş, sık kullanılanlar, dil ve tema ise `localStorage` içindedir (`fff.lexicon.*` anahtarları). "Her şeyi sil" hepsini kaldırır.

## Ölçülen başarım (testte, başsız Chromium, yüklü makine)
300.000 maddelik sentetik küme (32,8 MB TSV, 100.000'i biçimli):
- içe aktarma ve dizinleme: 270–353 sn (IndexedDB'ye yazılır; makine yüküne çok bağlıdır);
- gerçek zamanlı öneriler: ortalama 0,02 ms, p95 0,1 ms, en çok 4 ms (708 sorgu; hedef 50 ms altıydı);
- tam eşleşme 0,4 ms, önek 0,2 ms, baştaki `*` ile joker karakter 37–427 ms, tam bulanık 49–464 ms, öneksiz bulanık öneriler 0,2–1,9 sn;
- tanımlarda tam metin: 2–3 sn (eşleşme yoksa 5,7 sn);
- 300.000'lik küme IndexedDB'deyken yeniden yükleme: 150–250 ms; yığın yaklaşık 141 MB.

## Teknik
Tek bir `index.html`, CSP'de özet (hash) içeren satır içi betik (`script-src 'sha256-…'`, `default-src 'none'`, `connect-src 'none'`, satır içi işleyici yok, `eval` yok; `worker-src blob:` şablondan devralınmıştır). Bellekte dizin (sıralı normalleştirilmiş anahtarlar, ikili arama), maddeler ve tam metin için IndexedDB. HTML içeriği özel bir ayrıştırıcıdan geçer ve `createElement`/`textContent` ile oluşturulur. İsteğe bağlı olarak `window.FFF` algılar; onsuz da tam çalışır. Testler: `node tests/test.mjs` (Playwright; 292 denetim: testte üretilen dosyalarla StarDict/dictd ayrıştırma, sorgular, 28 XSS yükü, kalıcılık, 300.000 madde, axe 0, 360×740 ve 1280×800'de taşma). `LEXICON_SKIP_PERF=1` değişkeni büyük testi atlar.

## Üçüncü taraflar
Uygulamada üçüncü taraf kodu yoktur (axe-core yalnızca testlerde kullanılır).

## Çeviriler
Arayüz Rumence (varsayılan), İngilizce, Fransızca, İtalyanca, İspanyolca, Portekizce, Macarca ve Almanca'dır. fr/it/es/pt/hu/de çevirileri otomatiktir ve anadili konuşanlarca doğrulanmamıştır.

## Lisans
MIT — deponun kök dizinindeki `LICENSE` dosyasına bakın.

## Daha büyük gösterim kümesi ve ücretsiz sözlük kılavuzu (2.1.0, 2026-10-27)

- **Gösterim kümesi:** 345 → **431 özgün Rumence madde** (86 yeni, bu proje için yazıldı; aynı biçim). **Gösterim kümesi olarak kalır, tam bir sözlük değildir**.
- **Uygulama içi kılavuz** ("Ücretsiz sözlükler nerede bulunur", 8 dil): FreeDict (StarDict/dictd; incelenen sayfada Rumence çifti listelenmiyordu ve veri lisansı belirtilmiyordu), Wiktionary (CC BY-SA, atıf zorunlu; Wiktextract/kaikki.org gibi çıkarımlar türev eserlerdir), dexonline.ro (bir blog yazısı verilerin çoğu için GNU GPL belirtiyor; sitede **doğrulanmalı**) ve kendi sözlüğünüz. 2026-10-27'de web'de denetlendi, **hukuki tavsiye değildir**; uygulama **hiçbir şey indirmez**.
- Kılavuzun ro/en dışındaki çevirileri makine üretimidir.

## Metin aramasında ilgi sıralaması (2.2.0, 2026-10-27)

- Metin araması (tanımlarda) artık sonuçları sezgisel olarak sıralar: sözcük başındaki geçişler, tam sözcük geçişleri (çift), terimin madde başında da bulunması (+10), `1 + log10(tanım uzunluğu)` değerine bölünür. **BM25 değildir** ve öyle olduğunu iddia etmez; metin dizini yalnızca tanımları kapsar, bu yüzden madde başı artışı yalnızca tanım da terimi içeriyorsa uygulanır. Adaylar görüntüleme sınırının 5 katına kadar toplanır, sonra sıralanır; bunun ötesinde "+" kesme işareti görünür.
- **Hâlâ uygulanmadı:** birlikte gelen tam bir Rumence sözlük (veri lisansları doğrulanmadı) ve uygulama içi indirmeler (çevrimdışı felsefeye aykırı).

## Geçmiş

- 2.2.0 — 2026-10-27 (önceki: 2.1.0): metin aramasında ilgi sıralaması; testler güncellendi.
- 2.1.0 — 2026-10-27 (önceki: 1.0.0): 431 maddelik gösterim kümesi; ücretsiz sözlük kılavuzu.
- 1.0.0 — 2026-10-14: ilk sürüm.
