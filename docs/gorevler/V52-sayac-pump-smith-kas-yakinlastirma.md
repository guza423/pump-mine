# V52 · Süreli set sayacı, PUMP kilo/tekrarsız, Smith 0 kg, özel hareketin ağırlık türü, kas şeması yakınlaştırma, zaman aşımı etiketi, iki görünüm hatası

Durum: **Claude (Claude Code) doğrudan uyguladı**, 2026-12-09.

## Kullanıcının isteği (birebir)

> (üç ekran görüntüsü: Haftalık yük penceresinde "25.19999999999999 hard sets"; Lab › Kaslar anatomi figürü; Lab › Kaslar seçili kas listesinde hareket adları harf harf alt alta)
>
> tamam bak bi şimdi. hatalar bu . direkt resimden anlarsın zaten bariz hatalar. 3. resimde ordaki sayı saçma sapan uzamış . gitsin o . bide 2. resimde o kas anatomi şeması adam varya o zoom yapılabilsin iki parmakla ayrıca gezdirebilelim falan. . 1. resim malum. yazı bile yok .
>
> bide izometrik egzerzilerde yada süreye bağlı olan egzersizlerde pardon. bir de sayaş butonu koy saat şeklinde kişi seti kaç sn de yaptını bilebilsin. planlanan bir set ise sayaç geri doğru saysın quick bir set se sayaç ileri saysın . biri kronomtore biri sayaç . sayaç her 10 sn olunca titresin telefon. ve şuanki seslerden çok daha kısık bir bildirim sesi çıkarsın. başka bir ses tonu ile. sayacı durdurunca direkt seti de kaydemiş olucak tabiki ama basit ve sade bir şey olucak hızlı kullanım.
>
> smith machine olan hareketlerde hala smith machinanin boş ağırlığının 20 kg olması duruyor. smith machine boş ağırlı 0 kg dir. olay o zaten. bar ağırlığı yoktur.
>
> bide mesela kendim bir hareket ekledim zamanında sol col cable pull over diye. bu hareket ağırlık sitemi plaklar ve makara ile yapioz işte malum makinede ama hala eklenmemiş ve düzenleip ekleyeceğim yer yok o hareket için nasıl bir ağırlık oldunu.
>
> bide tıpkı drop set set stilinde olduğu gibi pump stilindede ağırlık ve tekrar önemli değil. aynı şekilde dropa benzio .
>
> bide şu var idman bitince ben unutup idmanı bitir yapmayıp kendisi eğer otomatik sonlandırırsa idmanı ozmn idmanı kendisinin sonlandırdığını ve zaman aşımına uğradını belirtsin idman kayıtlarında.

## Yapılan

### Hatalar
- **Haftalık yük "25.19999…"**: `weekDoneStats().hard` bir ondalığa yuvarlanır; Gözlem kartında ve pencerede `nf()` (25,2).
- **Lab › Kaslar listesi harf harf**: satırda yalnız metin var, `.lablist.ex` ızgarasının 10 px nokta sütununa düşüyordu → `.ks-list .labrow` tek sütun. `layout-check`'e genel kural: 6+ harfli metin 2,5 em'den dar ve 4 satırdan uzunsa hata.

### Kas şeması yakınlaştırma (`kaslar/zoom.ts`, `MusclesPart.tsx › ZoomBox`)
- İki parmakla 1–5× yakınlaştırma (parmakların ortasındaki nokta yerinde kalır), yakınken tek parmakla gezdirme; figür kutunun içinde kalır. Yakın değilken tek parmak sayfayı kaydırır. Çift dokunuş ya da köşedeki "3,5× ↺" 1×'e döner. Masaüstünde ctrl + tekerlek / dokunmatik yüzey, yakınken fareyle sürükleme. Gezdirme sonrası gelen dokunuş kas seçmez.

### Süreli set sayacı (`antrenman/setTimer.ts`, `FreePixelSession.tsx`)
- İzometrik ve süreyle ölçülen her harekette (süreli pliometrik, süreli kuvvet dahil) SET BİTTİ'nin solunda saat düğmesi. Geçmişe kayıtta yok.
- **Planlı set:** süre hedefinden geri sayar; hedef dolunca ayrı işaret, sonra "+0:05" diye devam eder. **Plansız (hızlı) set ve ısınma:** kronometre, ileri sayar.
- Her 10 sn: titreşim + öteki seslerden çok kısık, farklı tınıda (kare dalga değil sinüs) kısa ton. Geri sayımda kalan 20, 10…'da.
- Çalışırken: ✕ (iptal, set yazılmaz) + büyük süre ve DURDUR. DURDUR'a basınca geçen saniye sete yazılır ve set kaydedilir (dinlenme başlar). Başlatınca süren dinlenme biter.

### PUMP da kilo ve tekrarsız (`training.ts › noLoad / styleTag`)
- PUMP seçilince kilo, tekrar ve hız yerine PUMP paneli (limon, damlalar). Set `{ kg: 0, reps: 0, rir: 0, rpe: 10, lvl: 4, style: 'pump' }`.
- Kas payı 0,9 (ROM yok sayılır), yorgunluk tükenişe giden set (RIR 0, `proxW(0)` = 1,6), tonaj ve 1RM yok. DROP gibi set kutucuğunda "PUMP" yazar.
- Eski PUMP setleri (kilo × tekrar yazılı) eskisi gibi sayılır: `noLoad` = DROP ya da tekrarı 0 olan PUMP.
- DROP / PUMP setinden sonra sonraki set son kilolu setten başlar (`freeEntry`).

### Smith barı 0 kg
- `barKgOf('sm') = 0`: taraf başına plaka hesabında girilen kilonun tamamı plaka; geçmişi olmayan Smith hareketi 0 kg'dan başlar. Olimpik bar 20 kg (EZ ve trap bar değişmedi).

### Özel hareketin ağırlık türü
- Ağırlık türü hiç seçilmemiş özel hareket (V46 öncesi eklenenler): set ekranında ağırlık görselinin altında **"Ağırlık türünü seç ›"** → Hareket ayarları (plakalı bar, makine/kablo, dambıl, vücut ağırlığı…). Seçilince düğme kaybolur, seçici o türe döner.
- Hareket ekle penceresinde özel hareketlerin satırında kalem düğmesi, plan düzenleyicide özel hareket kartında "Hareket ayarları ve geçmiş".

### Zaman aşımı
- Kendiliğinden biten idman (V32'den beri `autoEnd`) geçmiş listesinde ve artık Gözlem gün panelinde de "⏱ Zaman aşımı · OUTMOVE bitirdi"; özette "Zaman aşımı: 15 dakika giriş olmadığı için antrenmanı OUTMOVE bitirdi…".

## Kontroller
`npm test` (248), lint, `tsc -b`, build, `test:layout` (yeni: `seans-pump`, `seans-sayac`, dar metin kuralı). Playwright'ta 393 ve 320'de kas listesi, CDP ile iki parmak yakınlaştırma + gezdirme, sayaç (başlat, çalışırken, durdurunca set) ekran görüntüleriyle bakıldı.
