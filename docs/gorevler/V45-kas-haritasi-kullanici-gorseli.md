# V45 · Kas haritası: kullanıcının kendi görseli, tıklanabilir, hafif piksel

Durum: **Claude (Claude Code) doğrudan uyguladı**, 2026-11-29.

## Kullanıcının isteği (birebir)

> ya hayır işte nerdeyse birerbir y ap üff ne malsın . uğraşsam seni kandırır çizdirirmde neyse. lisanssız bulim dur . al lisanssızlar bunlar. 3. resim daha iyi gibi ama ya . 3cü gibi mi yapsak aynını koyak kaslara tıklaya tıkalya seçek daha tıklanabilir çünkü. gel. 3 resim gibi yapak. direkt. hafif pxiel art effekt koy bakim . isometric olmasın

> kaynağını bulmadığın için teyit mi edemedin?? ulan başka ai ile ypatıdım attım işte şaka mısın ya

## Öncesi
- V44'te üçüncü görselin stili kendi çizimimizle kurulmuştu; görselin kaynağı bilinmediği için birebir kullanılmamıştı.
- Kullanıcı görseli kendisinin (başka bir yapay zekâyla) ürettiğini söyledi. Görsel artık doğrudan kaynak.

## Yapılan
- **Kaynak:** `reference/kas-haritasi.png` (576 × 578, önden ve arkadan düz kas haritası). `reference/**` CI'da yok sayılır.
- **Dönüşüm:** `scripts/body-map.py` (v3) görseli okur:
  - Koyu kırmızı pikseller kas, açık çizgiler ve deri "skin", beyaz boş.
  - Her figürün sol yarısında kaslar bağlı bileşenlere ayrılır. Her bileşen, betikteki tohum listesinde ağırlık merkezine en yakın tohumun ayrıntılı kas kodunu alır.
  - Bölünen bileşenler: deltoid (dış yarı yan deltoid, iç yarı ön / arka deltoid), göğüs (üst / orta / alt), trapez (üst / orta / alt). Aralarına çizgi eklenmez, görseldeki gibi tek parça görünür.
  - 2 × 2 piksel bir hücre: ızgara 122 × 267 (V44: 94 × 252). Görseldeki kas arası çizgiler ve bileşen sınırları korunur, sonra aynalanır.
- **Seçim:** aynı. 41 kas figürde, 11 derin kas üstteki kas seçilince çip. Seçili kas altın sarısı.
- **Ekran:** figür biraz büyüdü (`.ks-svg` genişlik çarpanı 0,457 = sütun / satır, en çok 270 px).
- `muscles.ts`: kas arası çizgiler artık yalnız ızgaradan gelir (komşu farklı kas kuralı kalktı).

## Kontroller
`npm test` (206), lint, `tsc -b`, build, `test:layout` (`lab-kaslar`, `lab-kaslar-secili`, `lab-kaslar-arka`).
