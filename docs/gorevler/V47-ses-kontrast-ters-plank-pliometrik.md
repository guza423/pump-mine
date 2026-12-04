# V47 · Sekme sesi, yüksek kontrastlı semboller, ters plank, + ile hareket, pliometrik ekranı

Durum: **Claude (Claude Code) doğrudan uyguladı**, 2026-12-04.

## Kullanıcının isteği (birebir)

> outmove eklenicekler:
>
> 1. Ilk resimde gördüğün gibi bu diğer sekmelerden geçerken de ses çıksın sadece antrenman sekmesine değil, antrenmana basınca güzel bir ses çıkıyor, diğerinde de çıksın.
> 2. Ikinci resimde gördüğün gibi o küçük böyle işaretler var ya renkli renkli o işaretlerin renk kontrastı çok yüksek olsun ya bak iki renk birbirine çok benziyor. Çok yüksek kontrastlı, böyle gözüm çok hızlı ayırt edebildiği renkler tercih olsun her zaman.
> 3. Bu üçüncü resimde de reversed plank ile reverse plank var da birini ben ekledim. Birini sen ekledin ama hata var bir şekilde çıkmıyor da biri revers plank her zaman bizim kütüphanemizde olsun. O yaptığım bir harekettir.
> 4. Bu dördüncü resimde gördüğün yerde bir+ butonu olsun da istediğim zaman hareket ekleyebilirim. Olmayan hareketleri buraya yazabilirim.
> 5. Şu pogo hopstur  ne bileyim plometriklerdeki egzersiz arayüzlü hâlâ eskisi gibi onu düzeltelim. Orada tuşlarla hâlâ seçiliyor. Ve orada işte contact sayısını seçiyorsun. Hayır süre mürre seçilmesi gerekiyor. Tıpkı izometrik imiş gibi davranacak yanlış orası.
>
> Bu söylediklerimi bu seçimin içerisinde hallet tıpkı diğer sessionlar  yaptığın gibi tutup da işte bir yere biz prompt atmayacağız. Sen yapacaksın. Buradan iki dakikada erişip repoya yap. Diğer sessionlar  öyle yapıyoruz.

Ekran görüntülerindeki işaretler: (1) alt çubukta Dashboard, Insights ve Lab daire içinde; (2) Aralık takviminde 1 (yeşil Homie dairesi), 2 (limon Quick workout karesi) ve 4'e oklar; (3) "Reverse" aramasında "Reverse plank" ve "Reversed plank" (ikisi de Other · Back) çizili; (4) ADD EXERCISE başlığının sağ üstündeki boş yer kırmızı kutu içinde.

## Yapılan

1. **Sekme sesi.** Dashboard, Gözlem ve Lab'a geçişte de Antrenman'daki gibi kısa üç nota; her sekmenin kendi akoru (`TAB_NOTES`, `pixelFx.tabTap`: Dashboard C majör, Gözlem D açık beşli, Lab E majör). Antrenman'ın sesi ve görsel geçişi değişmedi; ses ayarı ("Ses") kapalıysa çalmaz.
2. **Yüksek kontrastlı semboller.** Eski çift yeşil daire / limon kare (CIEDE2000 ≈ 20) birbirine çok benziyordu. Yeni palet yalnız birbirinden çok uzak tonlar: planlar sırayla **macenta, turkuaz, turuncu**; plansız **limon**; beceri ağırlıklı plansız mavi. Yeşil (yapıldı rengine ve limona yakın) ve mor (macentaya yakın) çıktı. Renk sayısı az tutuldu, çeşit şekille artar (6 şekil × 3 renk = 18; ardışık iki planın şekli de rengi de farklı). Test: semboller arası CIELAB ΔE > 60, altın/kırmızı/beyaza > 40.
3. **Ters plank kütüphanede.** `ters-plank` (Reverse plank): izometrik, vücut ağırlığı, ana kas bel; kalça, hamstring, arka omuz ¼, triceps ¼; ayrıntıda gluteus max, hamstring, arka deltoid, triceps. Arama "reversed plank" ile de bulur.
   - Özel hareketin adı (Türkçe, İngilizce ya da bilinen diğer adı) kütüphanedekiyle aynıysa seçicilerde yalnız kütüphanedeki görünür (`libTwinOf`, `customsNoTwin`); son yapılma tarihi ona geçer (listenin başında kalır). Eski kayıtlar kendi özel kimliğiyle aynen durur.
   - "Çıkmıyor" hatası: özel hareketler seçicide hep "Kuvvet · Diğer" sayılıyordu; izometrik eklenen özel hareket İzometrik filtresinde görünmüyordu. Artık seçicide kendi türü ve ekipmanıyla (`customPick`).
   - Aramada İngilizce adı yazınca (ör. "Reverse plank") artık "özel ekle" önerilmez; kütüphanedeki çıkar.
4. **+ ile yeni hareket.** HAREKET EKLE başlığının sağ üstünde **+**: arama ve liste yerine form açılır (ad alanı, kas grubu, ağırlık seçici, tür ve ölçüm; küçük ekranda kendi içinde kayar). Alttaki büyük düğme **EKLE** olur; hareket seçime eklenir, form kapanır. Yazılan ad kütüphanede varsa "Kütüphanede var: …" der ve EKLE kütüphanedekini seçer (kopya açılmaz). Pliometrik ya da izometrik seçilince ölçüm süreye geçer. Tekrar dokunmak (×) ya da geri tuşu kapatır.
5. **Pliometrik ekranı izometrik gibi.**
   - Tuşlu (− +) giriş kalktı. Set ekranı izometrikle aynı: kilo sürgüsü (vücut ağırlığı + kg) ve **süre sürgüsü** (5 sn kareler, −1 / +1); efor yerine **son tekrarların kalitesi** (korundu / biraz düştü / belirgin düştü; pliometrik puanı ve uyarılar bununla çalışır). Altta YOĞUNLUK · bu setin TEMASI (≈) · seanstaki TOPLAM temas (140 üstü kırmızı).
   - Bütün pliometriklerin varsayılan ölçümü **süre**. Hareket ayarlarından temasa çevrilirse temas sürgüsü.
   - Yorgunluk modeli temasla çalıştığı için temas hareketin ritminden tahmin edilir (`contactsPerSec`): ritmik (pogo, çizgi, skip, ip) 2,5/sn, sprint 4, ardışık sıçrama (engel, tuck, makas) 1, her tekrarda duruş olan tek sıçrama / düşüş / atış 0,3. Eski sabit 2/sn depth jump'ta yorgunluğu ~7 kat şişirirdi.
   - Plan: süreli pliometrikte hedef saniye (yeni harekette 3 × 20–30 sn; plan düzenleyicide Süre sürgüsü, hedef metninde "sn"). Set metinleri her yerde süreliyse "30 sn · ~75 temas".

## Açık / not
- Var olan planlardaki pliometrik hedefleri temas sayısıydı (ör. 5); süreyle ölçülen harekette artık saniye okunur. Plan düzenleyiciden saniye olarak güncellenmeli.

## Kontroller
`npm test` (219), lint, `tsc -b`, build, `test:layout` (yeni ekran: `hareket-sec-yeni`).
