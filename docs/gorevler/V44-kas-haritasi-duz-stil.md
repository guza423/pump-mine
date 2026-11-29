# V44 · Kas haritası: düz (flat) önden / arkadan figür, hafif piksel

Durum: **Claude (Claude Code) doğrudan uyguladı**, 2026-11-29.

## Kullanıcının isteği (birebir)

> ya hayır işte nerdeyse birerbir y ap üff ne malsın . uğraşsam seni kandırır çizdirirmde neyse. lisanssız bulim dur . al lisanssızlar bunlar. 3. resim daha iyi gibi ama ya . 3cü gibi mi yapsak aynını koyak kaslara tıklaya tıkalya seçek daha tıklanabilir çünkü. gel. 3 resim gibi yapak. direkt. hafif pxiel art effekt koy bakim . isometric olmasın

## Öncesi
- V43'teki 60 × 130 piksel figür kullanıcıya "aşırı kötü" geldi.
- Design tuvalinde konseptler çizildi ("OUTMOVE · Kas haritası konseptleri"): A vektör, B yumuşak piksel, C cel, D ve E 3/4 açı.
- Kullanıcı sonunda düz, önden ve arkadan kas haritası stilini (üçüncü referans görsel) istedi.
- Referans görsellerin kaynağı bilinmediği için kopyalanmadı; aynı stil kendi çizimimizle kuruldu.

## Yapılan
- **Figür:** düz önden ve arkadan çizim, izometrik değil.
  - Kaslar koyu kırmızı; aralarındaki çizgiler, baş, el, diz, ayak bileği ve ayak deri rengi; siluet koyu deri kenar.
  - Karında kareler, sırtta omurga, kalçada yarık deri çizgisi. Kasın üst kenarında 1 piksel ışık var.
- **Hafif piksel:** ızgara 94 × 252 hücre (V43: 60 × 130). Telefonda hücre yaklaşık 2,5 px olduğu için piksel hissi var ama kaba değil.
- **Çizim:** `scripts/body-map.py` baştan yazıldı.
  - Kas şekilleri Tur 3 konseptindeki anatomik çizimden alındı (yelpaze göğüs, serratus dişleri, sartorius, iki başlı baldır …).
  - Catmull-Rom ile yumuşatılıp taranır ve aynalanır.
  - Kas arası boşluklar deri olur (kapama + kapalı boşluk doldurma); bacak arası boş kalır. Kollar hafif A duruşunda, gövdeden ayrık, böylece tıklaması kolay.
- **Seçim:** dokunma toleransı 4 hücre.
  - Seçili kasın gövdesi altın sarısı; çizgileri deri renginde kalır.
  - 52 ayrıntılı kasın 41'i çizili, derinler eskisi gibi çip.
- **Teknik:**
  - `cellsOf` yeni tonlar üretir: 0 gövde, 1 ışık, 2 kas arası deri çizgisi, 3 siluet.
  - Yollarda `data-tone` var. Hücreler kesirli ölçekte arada boşluk kalmasın diye hafif taşar.
- Not: ekrandaki ince yatay çizgiler figürden değil, uygulamanın genel CRT tarama efektinden (`.px-md-scan`).

## Kontroller
`npm test` (206), lint, `tsc -b`, build, `test:layout` (`lab-kaslar`, `lab-kaslar-secili`, `lab-kaslar-arka`).
