# V42 · Kısa ve ayrı sesler, izometrik hareketler, son yapılanlar listenin başında

Durum: **Claude (Claude Code) doğrudan uyguladı**, 2026-11-28.

## Kullanıcının isteği (birebir)

> Şimdi eklenmesi gereken bazı şeyler var. Hemen ben sessizce söyleyeyim. Bildirim sesimiz çok güzel de çok uzun böyle 3-4 hece sürüyor. Yani böyle tık bildirim sesi böyle ding yani çok hızlı bitsin yani anladın mı? Şu anki bildirim sesinin bir saniye hani ilk duyumu olsun. Ve uyarma sesi ayrı bir pik hani sonuçta 8 bit gibi gelecek ya. Uyarma sesi ayrı. Normal işte telefona bak demesi için ayrı ses. Setin süresi bitince ayrı ses. Ve işte bu yani ses birbirinden ayrı. Her çıkan ses birbirinden ayrı olsun. Dediğim gibi de yani o ses çok uzun. Onu kısaltalım, bayağı kısaltalım. Onun dışında başka izometrik egzersizleri de ekleyelim kütüphaneye. İzometrikler diye. Çünkü şey yapıyorum. Smith Machine'de static curl, supinated, pronated curl duruyorum. Bunları eklemem gerekiyor. Bunları eklerken de tabii süre yani bunun performansını süreyle ölçüyoruz ya izometriklerin. Süreyle ölçelim ve kilo. Süre ve kilo bu kadar. Başka bir şey olmasın. Efor zaten altta belli. Efor'da işte ne kadar ağrıdı işte gibi. O kadar olsun. Yani son bar hızlı değil çünkü bar hareket etmiyor izometrik olduğu için. İzometrikleri ekleyelim. Başka bir de şu mesela son kullanmış olduğum egzersizler hep en öne çıksın. Yani mesela diyelim barbell bench press yaptım geçen haftada. O yukarılarda olsun. Yani o hızlıca ulaşabileyim tekrardan yapacağım belli ki onu. Öyle. Yani geçmiş tarafına da önce yaptığımız egzersizler en yukarıya çıksın. Ondan sonra yani sıralı. Herkes için en son olsun tabii ki. Onun dışında şu an için çok güzel. Bir şeyler eklemeye gerek yok. Tamamdır.

## 1. Sesler: kısa ve her olaya ayrı
- `scripts/pixel-sound.py` dört ses üretir (`android/app/src/main/res/raw/`, 8-bit kare dalga, en çok 0,17 sn). V37'nin 0,5 sn'lik `outmove_ping.wav`'ı silindi.
  - **Dinlenme bitti** `outmove_rest.wav`: "ti-ding", yukarı iki nota (C6 → G6), yani eski sesin ilk duyumu. 0,13 sn.
  - **Uyarı** (unutulan idman, "Hâlâ orada mısın?") `outmove_alert.wav`: aşağı inen iki nota (A5 → E5). 0,17 sn.
  - **Telefona dön** (V37 bekçisi) `outmove_back.wav`: aynı tiz notada çift bip. 0,12 sn.
  - **Plan hatırlatması** `outmove_remind.wav`: tek ding. 0,11 sn.
- Android kanal sesini sonradan değiştirmez, bu yüzden sesli kanallar yeni kimlik aldı: `rest-done-8b`, `workout-idle-8b`, `workout-back-8b`, `plan-reminder-8b`. Eski `-px` kanalları açılışta silinir.
- Uygulama içi karşılıklar `fx.ts`: `restDone`, `idleAlert`. Eski 0,36 sn'lik `chime` kalktı.

## 2. İzometrik hareketler (kilo × süre)
- **Kütüphane:** yeni tür `izometrik` ("İzometrik" sekmesi; satır eki `k: 's'`).
  - Yeni 16 hareket: Smith izometrik curl (supine), Smith izometrik ters curl (pronasyon), dumbbell ve kablo izometrik curl, Smith izometrik bench / squat / hip thrust / baldır, kablo fly / triceps / row, yana açış, split squat, leg extension, leg curl, barfikste yukarıda tutuş.
  - Saf tutuşlar da bu türe taşındı (id, ad, kas ve dinlenme aynı): plank, ağırlıklı plank, yan plank, hollow hold, duvar oturuşu, Copenhagen plank (iki tür), dead hang, tek el asılı, havluda asılı, fat grip tutuş, back extension tutuşu, hamstring köprüsü tutuşu, top sıkıştırma, izometrik boyun.
  - Toplam 798 hareket.
- **Set ekranı:**
  - KİLO barı aynı.
  - TEKRAR yerine **SÜRE (SN)**: 30 kare × 5 sn (5–150 sn) sürüklenir; −1 / +1 düğmeleri ve ok tuşları 1 sn; en çok 300 sn.
  - SON TEKRARIN HIZI yerine **EFOR**, ne kadar yandığına göre: Rahat / Hafif / Belirgin / Çok / Tükeniş. Aynı RIR/RPE sayıları kullanılır; "Rahat" zor sete sayılmaz.
  - Altta RPE · TUTUŞ (kg×sn) · TOPLAM (sn). 1RM, ROM, hedef tekrar aralığı yok. Isınma seti yine seçilebilir.
- **Kayıt:** `{ kg, reps: 1, hold: sn, iso: true, lvl, rir }`.
  - Zor sete ve haftalık kas setine sayılır; tonaja ve 1RM'ye girmez.
  - Set metni `20×30sn` (ek yük yoksa `30sn`). Set ayrıntısında Kilo, Süre, Efor ve Zor set gösterilir.
- **Gelişim:** tür `iso`. Grafik seçenekleri en ağır tutuş (kg) ve en uzun tutuş (sn). İstatistikler: en ağır tutuş, en uzun tutuş, seansta toplam süre ve seans sayısı.
- **Plan:** izometrikte tekrar aralığı yerine süre aralığı (5 sn adımla 5–120 sn); varsayılan 3 × 20–30 sn, RPE 8–9. Planlı seansta ilk tutuş hedefin üst ucundan başlar.

## 3. Son yapılan hareketler en üstte
`src/lib/models/recent.ts` (`lastDoneMap`, `recentFirst`) şu üç listede uygulanır: oturumdaki hareket seçici, plan editörü seçici ve Lab › Hareketler.
- Daha önce yapılan hareketler son yapılandan eskiye en üstte durur, ardından listenin kendi sırası gelir (antrenman öncesi ısınma, kütüphane).
- Yalnız bitmiş antrenmanlar sayılır. Arama ve filtrelerde de aynı sıra geçerli.

## Kontroller
- `npm test` 201 test geçti; yeni `v42.test.ts` ve iki ekran testi eklendi.
- lint, `tsc -b` ve build geçti.
- `test:layout` geçti; yeni ekran `seans-izometrik`.
