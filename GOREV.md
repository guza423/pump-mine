# Görevler

Hangi AI olursa olsun: önce `git pull --rebase origin main`, sonra `AGENTS.md`'yi (özellikle "Kayıt kuralı"), `docs/PROJE.md`'yi ve bu dosyayı oku. "Bekleyen" listesindeki görevleri **sırayla** uygula. Her görev bitince satırını "Tamamlanan"a taşı (tarih + commit kısa kodu) ve `docs/KONUSMA-KAYDI.md`'ye "uygulandı" satırı ekle. `AGENTS.md`'deki "Her görevin sonunda" kuralı her görev için geçerli: test + build + layout geçsin, doğrudan `main`'e push.

## Bekleyen
Şu an bekleyen kod görevi yok. Play Store hazırlığı (V27) bitti; kalan adımlar kullanıcıda (`docs/PROJE.md` › Açık işler › Play Store). Dil geçişi (V21–V25) ve çok dil hazırlığı (V26) bitti; yeni dil eklemek için `AGENTS.md` › Dil › "Yeni dil ekleme".

## Tamamlanan
- [V54 · Haftalık yükte geçmiş haftalar ve kademeli bar, plansıza rastgele takvim sembolü, sayaçta 5 sn hazırlık ve ayırt edilir sesler](docs/gorevler/V54-haftalik-gecmis-kademe-sembol-hazirlik.md): 2026-12-23 · `df779be` · Claude doğrudan
- [V53 · Mobilite türü ve etiketi, 53 mobilite hareketi, istenen ayak/omuz hareketleri, bilgide Google araması](docs/gorevler/V53-mobilite-google-arama.md): 2026-12-12 · `fddab39` · Claude doğrudan
- [V52 · Süreli set sayacı, PUMP kilo/tekrarsız, Smith 0 kg, özel hareketin ağırlık türü, kas şeması yakınlaştırma, zaman aşımı etiketi, iki görünüm hatası](docs/gorevler/V52-sayac-pump-smith-kas-yakinlastirma.md): 2026-12-09 · `96e1373` · Claude doğrudan
- V51 · ACİL: Hareket ekle penceresi (plan oluştur, plana hareket ekle, bugüne plan ekle) yakında yapılan özel harekette "Cannot read properties of undefined (reading 'k')" ile çöküyordu; `exLine` özel harekette `prof` aramıyor, test eklendi: 2026-12-09 · `a9ecc21` · Claude doğrudan
- V50 · Play sürüm notu uygulamayı kullanana, iki dilde (`docs/play-store/whatsnew/`, `release.yml`, `whatsnew.test.ts`); mağaza metni ve görselleri güncel (799 hareket, set tarzı, 1RM grafiği), Türkçe mağaza girişi adımları (`docs/PLAY-MAGAZA.md`): 2026-12-06 · `a663a4c` · Claude doğrudan
- [V49 · Set tarzı çekmecesi (ODAK · PUMP · YÜK · DROP), elle 1RM, idman çöp kutusu, yarım setlerin kaynağı, ısınma set sayılmaz](docs/gorevler/V49-set-tarzi-elle-1rm-cop-kutusu.md): 2026-12-06 · `e959694` · Claude doğrudan
- [V48 · Siyah ekran yerine hata kartı, plan hareketlerini sürükleyerek sıralama, haftalık yükte set sayısı, grind basılı tutma animasyonu](docs/gorevler/V48-hata-karti-plan-siralama-haftalik-set-grind.md): 2026-12-04 · `95c4477` · Claude doğrudan
- [V47 · Sekme sesi, yüksek kontrastlı semboller, ters plank, + ile hareket, pliometrik izometrik ekranında](docs/gorevler/V47-ses-kontrast-ters-plank-pliometrik.md): 2026-12-04 · `8e50e07` · Claude doğrudan
- [V46 · Aralık geri bildirimleri: açılış, takvim, sürükle-bırak, hareket özellikleri, tükeniş ötesi, ROM](docs/gorevler/V46-aralik-geri-bildirimleri.md): 2026-12-02 · `1000008` · Claude doğrudan
- [V45 · Kas haritası: kullanıcının kendi görseli, tıklanabilir, hafif piksel](docs/gorevler/V45-kas-haritasi-kullanici-gorseli.md): 2026-11-29 · `9a6b49a` · Claude doğrudan
- [V44 · Kas haritası: düz önden / arkadan figür, hafif piksel](docs/gorevler/V44-kas-haritasi-duz-stil.md): 2026-11-29 · `d40f2ab` · Claude doğrudan
- [V43 · Lab › Kaslar: 2D piksel figürle kas seçip hareket bulma](docs/gorevler/V43-kaslar-sekmesi-piksel-figur.md): 2026-11-29 · `14bced4` · Claude doğrudan
- [V42 · Kısa ve ayrı bildirim sesleri, izometrik hareketler (kilo × süre), son yapılanlar listenin başında](docs/gorevler/V42-kisa-sesler-izometrik-son-yapilanlar.md): 2026-11-28 · `fc0a8d7` · Claude doğrudan
- [V41 · Takvimden geçmiş güne antrenman kaydı (plansız ya da kaçırılan plan), dinlenmesiz](docs/gorevler/V41-gecmis-gune-antrenman-kaydi.md): 2026-11-27 · `40bfcd4` · Claude doğrudan
- [V40 · Geçişte ekran ortasındaki çizgiler ve dokunma vurgusu](docs/gorevler/V40-gecis-cizgileri-dokunma-vurgusu.md): 2026-11-26 · `e94080e` · Claude doğrudan
- [V39 · Kütüphane 782 hareket (VG/fitness, halter drilleri, pliometrik, boks, güreş), dövüş türü (raund × süre + yoğunluk), ayrıntılı kaslar (iki katman, 52 kas)](docs/gorevler/V39-kutuphane-genisletme-dovus-ayrintili-kas.md): 2026-11-26 · `958014c` · Claude doğrudan
- [V38 · Plan ekranında Kaydet, plan tarihinden önce kaçırıldı yok, antrenman çeşidi sembolleri, yana kaymayan geçiş](docs/gorevler/V38-plan-kaydet-takvim-sembol-gecis.md): 2026-11-25 · `8ce4fcd` · Claude doğrudan
- [V37 · Metin seçimi kapalı, idmanda telefonu bırak (2 dk'da geri aç), 8-bit bildirim sesi, 40 dk sonrası titreşim](docs/gorevler/V37-metin-secimi-telefonu-birak-piksel-ses.md): 2026-11-25 · `6acbf09` · Claude doğrudan
- [V36 · Ekran modları (sakin, ısınma, idman, lab), geçişler, süren idman şeridi, idmanda koyu SETLER kutusu](docs/gorevler/V36-ekran-modlari.md): 2026-11-25 · `3fdc1f5` · Claude doğrudan
- [V35 · Kas başına set payı (kesirli haftalık set) ve yeni hareketler](docs/gorevler/V35-kas-payi-yeni-hareketler.md): 2026-11-25 · `d4c5337`
- [V34 · Sürgüde parmakla yavaşlama, ısınma seti yalnız ISN, set özelliği dinlenmede, RIR yerine setin 1RM'si, planlı kutucuklar iki satır](docs/gorevler/V34-surgu-hizi-isinma-set-ozelligi-1rm-kutucuk.md): 2026-11-24 · `02afb43` · Claude doğrudan
- [V33 · Isınma setleri ve ısınma seansı, bar 20 kg, set özellikleri, hedef aralık, sürgü hızı, planlı set kutucukları, basılı tutmalı plan penceresi, vücut ağırlığı, kalıcı antrenman bildirimi, plan hatırlatması, kaydırmalı takvim](docs/gorevler/V33-isinma-set-ozelligi-hatirlatma-takvim.md): 2026-11-22 · `290a6c1` · Claude doğrudan
- [V32 · Dönem yorgunluğu (7/10/30 gün) ve gece ortalaması uyku, yapılan/planlanan haftalık yük, hareket gelişimi, unutulan antrenman](docs/gorevler/V32-donem-yorgunlugu-yuk-gelisim-unutulan-idman.md): 2026-11-22 · `f2509d8` · Claude doğrudan
- V31 · Piksel logo ve bütün ikonlar (`scripts/brand-icons.py`), Play 1.0.1: 2026-11-22 · `fe64dd6` · Claude doğrudan
- [V29 · Planlı oturum da plansızın pixel ekranında](docs/gorevler/V29-planli-oturum-pixel.md): 2026-11-21 · `3e7f2dd`
- V28 · Play mağaza sayfası, görseller ve form cevapları (`docs/PLAY-MAGAZA.md`, `docs/play-store/`): 2026-11-20 · Claude doğrudan
- [V27 · Play Store hazırlığı: imzalı AAB ve alarm izni](docs/gorevler/V27-play-store-hazirligi.md): 2026-11-19 · `6216612`
- [V26 · Çok dil hazırlığı (yeni Latin alfabeli diller)](docs/gorevler/V26-cok-dil-hazirligi.md): 2026-11-19 · `ffa4c47`
- [V25 · İngilizce yasal metinler + son tarama](docs/gorevler/V25-ingilizce-yasal-son-tarama.md): 2026-11-19 · `bd32d3d`
- [V24 · İngilizce: Lab sekmesi](docs/gorevler/V24-ingilizce-lab.md): 2026-11-19 · `d0b1de3`
- [V23 · İngilizce: Gözlem sekmesi (Insights)](docs/gorevler/V23-ingilizce-gozlem.md): 2026-11-19 · `8416315`
- [V22 · İngilizce: Antrenman sekmesi](docs/gorevler/V22-ingilizce-antrenman.md): 2026-11-19 · `40fcfb8`
- [V21 · Dil altyapısı, İngilizce varsayılan, Hesap ve ayarlar'da dil seçimi + Dashboard](docs/gorevler/V21-dil-altyapisi-ingilizce.md): 2026-11-19 · `8fdf12e`
- [V20 · Yasal metinler (KVKK + GDPR), kabul kapısı, açık rıza, hesap/veri silme, akıcı animasyonlar](docs/gorevler/V20-yasal-metinler-hesap-silme.md): 2026-11-18 · `0af663b`
- [V19 · Basılı tutma düğmeleri, göreli/hassas sürükleme, hareketi bitir, başlık bilgisi](docs/gorevler/V19-basili-tut-goreli-surukleme.md): 2026-11-18 · `3021685`
- Düzeltme · Set inişi animasyonu: cihaz "animasyonları azalt" diyorsa yerinde yanıp söner; Hesap'ta "Animasyonlar" anahtarı tam oynatır: 2026-11-18 · `602a0d0`
- [V18 · Sürüklemeli plan ayarları, not seçenekleri, özette set ayrıntısı ve çalışan kaslar](docs/gorevler/V18-plan-ayarlari-ozet.md): 2026-11-18 · `5f9d460`
- Düzeltme · Yorgunluk ölçer ibresi kaydırıcılarla oynar (Şu an / Simülasyon): 2026-11-18 · `ef2d02b`
- [V17 · Pixel tema: Lab sekmesi, dersler, animasyonlar, biyomekanik + kalan ikonlar](docs/gorevler/V17-pixel-lab.md): 2026-11-18 · `b05be40`
- [V16 · Pixel tema: Gözlem sekmesi](docs/gorevler/V16-pixel-gozlem.md): 2026-11-17 · `cc057e8`
- [V15 · Pixel tema: Antrenman sekmesi, planlı oturum, plan düzenleyici, alt pencereler](docs/gorevler/V15-pixel-antrenman-alt-pencereler.md): 2026-11-17 · `2261af8`
- [V14 · Pixel tema: Dashboard ve alt sekme çubuğu](docs/gorevler/V14-pixel-dashboard-sekme-cubugu.md): 2026-11-17 · `cb32a9b`
- [V13.1 · Dengeli pixel dozu, belirgin setler, set iniş animasyonu, dinlenme çubuğu](docs/gorevler/V13.1-dengeli-doz-set-animasyon.md): 2026-11-17 · `cb32a9b`
- [V13 · Pixel arayüz: plansız idman akışı ve sürüklemeli set kaydı](docs/gorevler/V13-pixel-plansiz-idman.md): 2026-11-17 · `5366058`
- [V12 · Dashboard, antrenman planı, takvimli gözlem ve beceri öğrenme hedefleri](docs/gorevler/V12-dashboard-plan-gozlem-beceri.md): 2026-11-15 · `c2f274b`
- [V11 · Plansız antrenman, bildirimli dinlenme sayacı ve geri tuşu](docs/gorevler/V11-plansiz-antrenman-dinlenme-geri.md): 2026-11-14 · `c5c588d`
- [V10 · Ekran uyumu, boş hedef ve şablonsuz programlar](docs/gorevler/V10-ekran-uyumu-hedef-program.md): 2026-11-14 · `f7875cd`
- V09 · Firebase hesap, açık rıza, veri taşıma ve çevrimdışı bulut eşitleme: 2026-11-14 · `b9c35e2`
- V08 · 438 hareketlik kütüphane ve pliometrik kayıt: 2026-11-14 · `459a522`
- v0.7 arayüz taşıma: `4fb0bc1`
- Sabit APK imzası: `8e79ac6`
