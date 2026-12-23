# V54 · Haftalık yükte geçmiş haftalar ve kademeli bar, plansız antrenmana rastgele takvim sembolü, sayaçta 5 sn hazırlık ve ayırt edilir sesler

Durum: **Claude (Claude Code) doğrudan uyguladı**, 2026-12-23.

## Kullanıcının isteği (birebir)

> (üç ekran görüntüsü: Reverse plank set ekranı, sol altta sayaç düğmesi; Gözlem takvimi, plansız antrenmanlar limon kare; "Weekly load done" penceresi)
>
> Ve şimdi bir takım güncelleştirmeler ekleyelim. Bunlar iyi olacak ya, geliştirmeler. Şimdi ilk resimde gördüğün gibi weekly load down var ya, hani haftalık kaç set yaptığımızı görebiliyoruz. Orada mesela geçen haftaları göremiyoruz. Orada bir tane yukarıya şey koy, o bu sekmenin içine işte sağ sol tuşlar koy da bir önceki haftaya bakabilelim falan fistan gibi. Sürekli bir önceki haftaya bir sonraki haftaya gidebilelim. Yani geçen hafta ne yaptım falan fistan görebilelim. Ya bir de optimal set aralığı, yani bence 6 set falan ya da 5 set falan okey. Yani en azından kası korur. Yani orada bir kademasyon yok. Yani mesela oraya biz koymuşuz da yeşille böyle işaretlemişiz. Evet yani iyi diyoruz, az diyoruz, eksik diyoruz ama mesela kası korur. Bir set yapınca mesela diyelim bu hafta ben sadece göğsüme bir set yaptım. Ama o bir set göğüs kasını koruyacağı için hani böyle demoralize edecek bir şey de yazmayalım. Yani ne bileyim, kötü değil ama kası kurur sadece, o kadar. Yani tabii ki iyi değil ama hani anladın mı? Oradaki bar böyle olsa daha iyi olur. Neyse, ikinci resme geçiyorum. İkinci resimde bu gördüğün gibi o takvim var ya, o takvimde bu insight'ta oradaki işaretler böyle kare kare güzel, işte o gün idmanlar yapılmış, tıklayınca görebiliyorum. Çok güzel ama ya quick workout deyince bir de yani o hepsinin şeklini değiştirebilelim ya da idman anında değiştirebilelim falan fistan. O mesela hepsi kare ama bazılarını böyle gözüm ayırt etmiyor. Onu bazılarını üçgen yapabileyim ya da başka renk ve başka şekil, sembol yapabilelim. Yani onu biz seçmemize gerek yok. Sadece bir tane tuş olsun orada, rastgele seçsin, yani anladın mı? İşte basayım rastgele başka bir şekil gelsin, kurallar dahilinde. Sonra basayım başka bir şekil gelsin, kurallar dahilinde. Zaten şu anki o randomize şekli nasıl seçiyorsak onu elle triggerladığımı düşün yani. Bu bir quick workout'ı tıkladığım an üstte böyle gizli bir yerde seçebileyim gibi. Onun dışında üçüncü resimde şimdi mesela böyle kendi sayacımızı ekledik. Sol altta gördüğün gibi işte reverse plank'te orada sayacımız var. Basıyoruz falan fistan. O sayaç şöyle, bir sayaca basar basmaz şey olmayacak ki. Başlamayacak yani set. O yüzden böyle bir 5 saniye saysın geriye. Yani şöyle -5'ten başlasın sayaç. Anladın mı demek istediğimi? -5 yani benim hazırlanıp harekete geçme sürem aslında. Oraya sayılmayacak gerçekte. -5 sadece benim hani sayacın başlamasına 5 saniye var gibi düşün. Sayaç sıfıra geldiği anda bir ses çıksın ve telefon titresin. Ama artık başka sesler kullan biraz da, yani farklı sesler kullan. Başlayınca, çünkü sesler artık birbirine çok karışıyor. Hangisi ayırt edemiyorum. Olunca da şey olsun. Sayaç başlasın. Bunların hepsini yaptıktan sonra işte merge edelim, yayınlayalım. Play Store'a da düşüyorum, umarım güncelleriz.

## Yapılan

### Haftalık yük (`App.tsx › WeekDoneBody`, `MuscleBars tiers`, `fatigue.ts › WEEK_TIERS / tierOf`)
- Pencerenin üstünde ‹ tarih aralığı ›: önceki / sonraki haftalar (geçmiş hafta Pazartesi–Pazar, bu hafta "– bugün", bir önceki "Geçen hafta"). En eski kaydın haftasından geriye, bu haftadan ileriye gidilmez. Plan çizgisi o haftanın planı.
- **Kademe** (kas başına haftalık zor set): **1–5 korur · 5–10 büyütür · 10–20 en iyi · 20+ yüksek**. Barın arkasında üç şerit (açık turkuaz, seyrek limon çizgi, yeşil tarama); dolgu ve set sayısı kademenin renginde, altında kademe adı ("korur"). "Az", "eksik", "fazla" yok; 20+ turuncu değil altın.
- Dayanak: haftada 1 set bile genç yetişkinde kas kütlesini korur (Bickel ve ark. 2011: 1/9 hacim 32 hafta; Spiering ve ark. 2021); büyüme <5, 5–9, 10+ set kademelerinde artar (Schoenfeld ve ark. 2017); 20'nin üstünde artış sürer ama azalarak (Pelland ve ark. 2026).
- Planlanan haftalık yük penceresinde de aynı kademe.

### Plansız antrenmanın takvim sembolü (`planSymbols.ts › randomFreeSymbol`, `Session.sym`)
- Özette (Gözlem gün panelinden plansız antrenmana dokun) tarih satırının sağında kesik çizgili küçük düğme; süren plansız idmanda başlığın yanında. Her basış kurallar içinde rastgele başka şekil + renk: 7 şekil (kare + plan şekilleri) × 5 renk (limon, macenta, turkuaz, turuncu, beceri mavisi); anlamlı renkler (kırmızı, altın, yeşil) gelmez, aynısı arka arkaya gelmez.
- Takvim, gün paneli, Dashboard hafta şeridi ve takvim açıklaması seçilen sembolü gösterir. Planlı antrenmanın sembolü planınki kalır.

### Sayaç (`setTimer.ts › PREP_S / timerView`, `fx.ts`)
- Saate basınca önce **5 sn hazırlık**: −5 … −1 (altın, "HAZIRLAN"; sayılmaz). 0'da BAŞLA sesi + titreşim (180 ms), turkuaza döner ve 0:00'dan sayar. Hazırlıkta dokunmak iptal (set yazılmaz).
- Sesler artık ayrı tınılarda: hazırlık = aşağı kayan yumuşak üçgen; son 3 sn = kısa tahta tıkırtısı; BAŞLA = yukarı kayan ıslık; her 10 sn = çok kısık sinüs çan; hedef doldu = üç notalı çan arpeji. Öteki uygulama sesleri kare dalga, bunlar değil.

## Kontroller
`npm test` (255), lint, `tsc -b`, build, `test:layout`. Playwright'ta hazırlık (−4 HAZIRLAN), çalışan sayaç, başlıkta sembol düğmesi, haftalık yük kademeleri ekran görüntüleriyle bakıldı.
