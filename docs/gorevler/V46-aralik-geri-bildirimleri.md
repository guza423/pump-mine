# V46 · Aralık geri bildirimleri: açılış, takvim, sürükle-bırak, hareket özellikleri, tükeniş ötesi, ROM

Durum: **Claude (Claude Code) doğrudan uyguladı**, 2026-12-02.

## Kullanıcının isteği (birebir)

> eveet baya bir eklenecekler var. şimdi:
>
> 1. appi  kapatıp açınca ekrana yükleme 2sn falan sürüyor yada 1sn onu lütfen düzeltelim .  ya hemen veriler düşüsn yada veriler düşene kadar bir yükleme ekranı olsun sorun değil .
> 2.  ilk resimdeki yerde her idmanın workout summarysinde target nasıl 10-20 oluyor. bir idman içinde bir kas okdr olmaz. bir set içinde en fazla o kas 3 ila 15 set arası olucak
> 3.  ikinci resimdede takvim ay değişince homie idman planımın tarihleri değişmiş. ben her cuma yapiodum onu.
> 4.  bak orda beyaz şekilde bir işaretleme var ya beyaz kare. hiçbizaman o renk beyaz olmasın ya kötüymüş . her idman başka işaretle gösterilsin ama o renk olmasın. beyaz asla.
> 5. takvimde aynı gün iki yada daha fazla antrenman planlamış olabiliir onu dikkate alıp takvimi ayarla.
> 6. takvim her ay geçisinde baya bir kayıyor metin uzunluğuna göre onu düzelt.
> 7. mesela dün homie idmanım varmış planlamış onun yerine quic workout yapmışım çünkü başka egzersizler yaptım ama mesela 4. resimdede attığım gibi diyelim üstteki o yaptım idaman basılı tutup elimle kaydırıp homie yapılmamış planın üstüne bırakırsam o günkü idman homie idmanı olsun adı . yani basit homie olucak ama sadece isim. içinde yaptığım idmanlar aynı şekilde kalıcak. sadece homie yapılmamış gibi durmucak. zaten haftalık çalışan kaslara bakiom
> 8. 5 resimdeki ordaki o sayılar ne anlam ifade bilmiom ama onları kaldıralım çok gereksiz.
> 9. Hareket kütüphanemizde hala eksikler var. onu şöyle çözelim. bir hareket ekledimizde o hareketinde attributeleri olucak . mesela. smith machine bench press yada shrug diyelim . bu hareket mesela
>    1. serbets ağırlıkmı yoksa ağırlıklar aynı cable gibi mi bizim o ekrandaki ağırlık seçici ona göre gelicek. smith machine otomatikmen yuvarlak halter ağırlıkları oluyor yani onu öyle göstermek için barın sağ solunu gösteren o simge gelicek.
>    2. hareket izometrik mi yoksa klasik kasma hareketemi oldunu seçicez kategori amaçlı işte bazı hareketler izometrik. oluyor ya belki reverse plank eklicem ki şuan kütüphanede yok o mesela.
>    3. hareket tekrar sayılı mı yoksa sürelimi
>    4. bu dediklerimin işte anladın mı aklıma gelmio ama mesela bugün smith machine shrug seçtim ama ekranda o ağırlık simgesi yerde bişi yoktu. gibi. yada mesela pogo hops yapiom ama pogo hops yere temas sayısı ziyade bazen süreyle ölçüyorum. gibi. süre ile ölçemek başka bişi . ekipmansız yapılabilen egzersizlerde vücut ağırlı ile başlaması lazım sonra üstüne +kg diyerek kg eklenmeli . mesela neck curl yaptım ama vücut ağırlığı ile dün . ama işaretleyemedim.
> 10. 6. resimdeki yerde mesela grind tuşu var ya o tuşa basılı tutunca beyond failrue and partial reps. kısmı olarak işaretlensin. ve tabiki daha fazla yorgunluk puanı tıpkı gerçek egzersizlerdeki gibi işte.
> 11.  rom miktarımız idman hacmine katkı sağlamalı. aynı kilo hareketi 10set tam formda yapanla yarım formda yapan  aynı hacim ve tonaj ile çalışmış olmaz.
> 12. 7. resimdeki o işaretlediğim yerdeki rpe0 nedir ya rir mı demek istedin.
>
> tamam bunları parça parça yap. şimdi  . madde madde bitir en son build al . falan

Ekran görüntülerindeki işaretler: (1) idman özetinde "target 10–20"; (2) takvimde Cuma ve sonraki haftalarda Homie halkaları; (3) bugünün hücresindeki beyaz kare; (4) 1 Aralık kartında Quick workout ve "Homie · Every Tue", oklarla plana sürükleme; (5) haftalık yük penceresinde "7/21, 5.5/0…" sütunu; (6) set ekranında Grind tuşu; (7) Aralık özetinde "Volume · avg RPE 0".

## Yapılan

1. **Açılış.** Misafirde yerel veri Firebase paketini beklemeden gelir (`LogController.prime()`). Hesaplı cihazda (`localStorage['outmove.acct']` = son uid) boş yerel veri gösterilmez; bulut önbelleği gelene kadar durum `loading` kalır (en çok 6 sn, sonra yerele düşer). Onay kontrolü önce Firestore önbelleğinden okunur (sunucu turu beklenmez). Veriler gelene kadar açılış ekranı (`index.html` içinde JS'ten önce, sonra `App › BootScreen`; en çok 8 sn).
2. **İdman özeti.** Bu antrenmanın kas başına zor setleri çubukla, hedef şeridi **3–15** (tek antrenman). Son 7 günün uyarıları ayrı başlıkla kalır ("haftalık hedef 10–20").
3. **Homie günleri.** Takvim ay değişince günleri kaydıran bir kod yok: plan haftanın gününe göre çizilir. Ekranda "Homie · Every Tue" görünüyor; planına Pazartesi ve Salı da eklenmiş (30 Kasım / 1 Aralık'tan beri, öncesinde görünmüyor). Önlem ve çözüm:
   - Plan düzenleyicide gün tuşları artık **basılı tutularak** değişir (V33'teki plan menüsüyle aynı); yanlışlıkla dokunmayla gün eklenmez.
   - Gün kartındaki ⋮ menüsünde haftalık planlar için "Her {gün} · başlangıç {tarih}" bilgisi ve **"Her {gün} tekrarını kaldır"**.
4. **Beyaz yok.** Plansız antrenmanın sembolü limon yeşili kare (`#c3e33c`).
5. **Aynı günde çoklu antrenman/plan.** Takvim hücresinde 3'e kadar tam boy işaret, fazlasında 3 küçük işaret + "+"; Dashboard hafta şeridinde günde 2 işarete kadar (yapılan dolu, kalan plan boş).
6. **Ay geçişinde kayma.** Takvim başlığı üç sütun: oklar sabit yerde, ay adı ortada. Bugün düğmesi gün kartı başlığına taşındı (başka ay ya da başka gün seçiliyken görünür).
7. **Yapılan antrenmanı plana say.** Gün kartında yapılan antrenmanı ~0,4 sn basılı tutup yapılmamış planın üstüne sürükle-bırak: antrenmanın adı ve plan bağlantısı plana geçer (`linkSessionToPlan`: `programId`, `programName`, `dayId`, `dayName`); hareketler ve setler aynen kalır. Plan ⋮ menüsünde aynı iş için düğme (“X” antrenmanını Homie say). Kartta kısa ipucu.
8. **Haftalık yük.** Yapılan/planlanan sayı sütunu kaldırıldı; çubuk, plan çizgisi ve durum kalır.
9. **Hareket özellikleri** (`src/lib/data/exattrs.ts`, `ExAttrsPicker`):
   - **Ağırlık seçici:** plakalı bar (barbell, Smith, EZ, trap bar: barın iki yanında plakalar; barbell 20 kg'dan, diğerleri 0'dan), makine / kablo (pim), dambıl / kettlebell, **vücut ağırlığı + kg** (0 = VA, üstüne kilo), düz kilo.
   - **Tür** (özel harekette): klasik, izometrik, pliometrik.
   - **Ölçüm:** tekrar (pliometrikte temas) ya da **süre**. Süreli klasik set izometrik ekranını kullanır (`iso: true, timed: true`); süreli pliometrik sette saniye girilir, temas saniye başına ~2 tahmin edilir (`plyo: true, timed: true, hold`).
   - Kütüphanede varsayılan ekipmandan gelir (Smith shrug artık plakalı bar). Değiştirmek için set ekranında hareket adına dokun → **Hareket ayarları**. Kütüphane hareketinde yük ve ölçüm `settings › exAttrs`'e, özel harekette belgeye yazılır. Yeni özel hareket eklerken üç seçim aynı ekranda.
10. **Tükeniş ötesi.** Set ekranında Zar zor (Grind) ~0,6 sn basılı tutulunca açılır / kapanır: mor, "+" ve "Tükeniş ötesi · kısmi tekrar / yardım", RPE 10+. Sete `tags: ['Tükeniş ötesi', 'Kısmi tekrar']` yazılır; yorgunlukta set ağırlığı 2,0 (tükenişe giden set 1,6). Set özelliklerinden de eklenebilir.
11. **ROM hacme girer.** `romF` = ROM / 100 (en az 0,1). Tonaj = kilo × tekrar × ROM payı; zor set hacmi (kas başına set, haftalık yük, özet) ROM payıyla sayılır. Yorgunluk değişmez.
12. **RPE 0.** Piksel set ekranı RPE'yi yazmıyordu; ortalama 0 çıkıyordu. Ay özeti artık **ort. RIR** gösterir; RPE gereken yerde hızdan türetilir (`setRpe`).

## Kontroller
`npm test` (215), lint, `tsc -b`, build, `test:layout`. Telefon boyutunda dokunmatik sürükle-bırak ve set ekranları ayrıca denendi.
