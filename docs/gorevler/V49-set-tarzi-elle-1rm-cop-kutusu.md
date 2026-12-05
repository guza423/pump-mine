# V49 · Set tarzı çekmecesi (ODAK · PUMP · YÜK · DROP), elle 1RM, idman çöp kutusu, yarım setlerin kaynağı, ısınma set sayılmaz

Durum: **Claude (Claude Code) doğrudan uyguladı**, 2026-12-06.

## Kullanıcının istekleri (birebir)

> Şimdi ilk resimde diyormki antrenman anında setleri kaydederken yeni attribute ekleyelim mesela şu 1 rm yazan yere. Bir buton olsun bu buton ile attribute seçelm. Meslea şöyle. O butona basılmıyacak. O bir çeşit Dropdown. Ama ona basılı tutunca açılan bir çekmece gibi. Yukarıya doğru 4 raflı çekmece. Basılı tutup hangi seçenekte yada rafta elimizi çekersek o seçilmiş olucak. Default olarak bişi seçili gelmiyecek. Seçenekler şı olsun; 1. Set odaklanarak yapıldı mind muscle sağlandı kas hissedildi her tekrar düzgünce sayıldı anlatan bir seçenek 2. Biraz cheatingler ve pump odaklı yapıldı 3. Ağırlığı itemye odaklandık sadece 4. Süperset oldu ağırlığı seçip başlayıp sona değiştim giderek  bir sürü ağırlık azalttım ve iyice tükendimi anlatan bir attribute. Tüm bunları o küçük raflara sığdırmak imkansız gibi ama bir şekilde temsil etsin. Bunları çok kısa anlatsn kelimeler seç. Bu 4 seçeneği. Üstüne gelinmişken ve dururken onu anlatsn bir text çıksın ayrıca.   Mesela süperset olan attribute seçilirse o setin ağırlığının bir önemi kalmasın sadece beyond failed olsun ve yorgunluk yönetimi ona göre hesaplansın. Tabikide set sayılacak. Ama diğer hiçbiyin önemi yok süpersette ya. Ağırlık tekrar falan boşa çıkıo biraz. Bunu süperset olarak işaretleyeim sistemde onun yorgunluk ve kazanç dengesini ona göre hesaplayalım geröek bilimsel verilerle. Diğer 3 seçnek içinse 4 için anlattığım şekilde gidelim. Şimdi bana söyle bakalım neler anladın mimari konuşalım önce.  Bişi yapma. Kısa öz maddeler halinde yaz

> 1rm zaten Insight sekmesinde var harketlerin gidişatına baktımız sekmede. Orda son 20 gün baz alınarak 1rm hesaplanıyor ordan baksın bakan.
> Drop seçince tabi ağırlık ve tekrar ypk olsun ve adıda Drop olsun
> İşte seti bitir diyoz ya tuşta ona basmadan seçmiş olacaz tıpkı ağırlık gibi
> Not olarak bide pump kelimesi türkçedede pump pompa değil onu sakın pompa yazma
>
> Bide exercises peogress içinde isterdek 1rm kendimiz belirleyebilelim çünkü dış kanyaktan hesaplamış olabiliriz onu not edelim ama not edildiyse (yani maks 1rm bizim yazığımız ise) yanına ibare olarak bunu biz editlediğimiz belli olsun. Best 1rm değişicek yani sadce istersek. O yüzden dedim. Mini bir kalem ibaresi ile okdr. Ama basılı tutucaz kayıt için yoksa saçma.
>
> Geçmişteki hiçbir idman günü yada hiçbir idman silinince hemen gitmiycek. 30gün trashte tutalım. Ayarlara girince istersek onu geri getirelim ama 30gün dursun yani. Dalgınlık olup silebiliriz çünkü. Nolur nolmaz.
>
> Bu weekly loaddaki buçuklu setler varya son ekledik. Yada idmanın özetindeki ordaki buçuklu setler. Onların nerden geldini yazalım. Weekly loada değilde idman özetinde yazılan o buçukları nerden geldini o set sayısına basınca yazsın işte hangi hareketlerden meseka ön omuza yarım setler geldi diye.

> Yok set tarzı her set default başlasın hiçbişeysiz
>
> Outmove hespladığı daha yüksekse outmove hesaplanan yazsın
>
> Silinen planlarda bitsin gitsin.
>
> Set tarzı sürgüsündeki seçeneklerin herbiri rengi olsun kendime özel o renl ile temsil edilsin o set renkli yerlerde. Deafultsa şuanki gibi boşbaş. Bişi olmasın. Eskisi gibi yani. Ordaki tuşunda basılı tutulup seçiliceği falan anlaşılsın animasyon falan ekle yani. Unutma odaklı yapınca mesela kas kazanım puanı yüksek oluyor faln falan.....
>
> Haaa bide warm up setler asla hiçbiryerde set olaraktan sayılmasın. Bazen harketin üstünde yazio 7 set did içine giriom 2 si warm up mesela olmaz öyle.
>
> Direkt yap sen artık herşeyi anlattım başla

## Yapılan

### 1. Set tarzı çekmecesi (`SetStylePicker.tsx`, model `training.ts`)
- Kuvvet set ekranında RPE · **TARZ** · ROM; 1RM kutusu kalktı (1RM: Insights › Hareket gelişimi).
- Dokunmak seçmez ("BASILI TUT" ipucu çıkar, kutu zıplar). ~0,23 sn basılı tutunca kutunun üstünde yukarı doğru **4 raflı çekmece** açılır (alttan: ODAK, PUMP, YÜK, DROP; en çok şeyi değiştiren DROP en uzakta). Parmağın altındaki raf yanar, çekmecenin üstünde adı, kısa açıklaması ve etkisi yazar; parmak çekilince o raf seçilir. Seçili rafa bırakmak seçimi kaldırır, rafların dışı hiçbir şeyi değiştirmez. Açılış, raf değişimi ve seçimde ses + titreşim.
- Kutuda basılı tutulacağını anlatan, yukarı doğru dolan üç piksel basamak (sürekli yanıp söner).
- **Her set boş başlar** (set kaydedilince ve hareket değişince sıfırlanır). Seçilmezse eskisi gibi: renk yok, çarpan 1.
- Renkler (birbirinden çok uzak): ODAK turkuaz, PUMP limon, YÜK turuncu, DROP mor (tükeniş ötesi rengi). Set kutucukları (set ekranı, hareket listesi, antrenman özeti) tarzın renginde çerçeve + alt şerit; set ayrıntısında tarzın adı, açıklaması, etkisi.
- "pump" Türkçede de **PUMP**; hiçbir yerde "pompa" yok.
- **DROP**: kilo ve tekrar sürgüleri, ağırlık görseli ve hız seçimi kalkar, yerine DROP paneli. Set `{ kg: 0, reps: 0, rir: 0, rpe: 10, style: 'drop', tags: [Tükeniş ötesi] }`. RPE 10+, ROM yok.

### 2. Kazanım ve yorgunluk (bilimsel dayanak `training.ts` yorumunda)
| Tarz | Kas başına zor set payı (kazanım) | Yorgunluk | 1RM / tonaj |
|---|---|---|---|
| — (seçilmedi) | ROM payı × 1 | eskisi gibi | eskisi gibi |
| ODAK | × 1,1 | eskisi gibi | girer |
| PUMP | × 0,9 | eskisi gibi | 1RM'e girmez, tonaja girer |
| YÜK | × 1 | eskisi gibi | girer (en temiz veri) |
| DROP | 2 set payı (ROM yok sayılır) | tükeniş ötesi (2,0) × 2 = 4,0 | ikisine de girmez |

- ODAK: içsel odakla 8 haftada dirsek fleksörü kalınlığı %12,4'e karşı %6,9 arttı, bacakta fark çıkmadı (Schoenfeld ve ark. 2018); kas aktivitesi %20–60 1RM'de arttı, %80'de artmadı (Calatayud ve ark. 2016). Küçük, bölgeye bağlı etki: temkinli +%10.
- PUMP: hile tekrarlarında yükün bir kısmı momentumla ve yardımcı kaslarla taşınır; doğrudan çalışma az, temkinli −%10.
- DROP: tek drop set 3 normal setle benzer ya da daha fazla büyüme verdi (Ozaki ve ark. 2018; Fink ve ark. 2018); meta-analizde drop set geleneksel setlerle benzer büyüme, ½–⅓ sürede (Sødal ve ark. 2023); RPE, laktat ve nöromüsküler yorgunluk geleneksel setten belirgin yüksek (Sports Medicine – Open 2026 meta-analizi). Set sayısında 1 set, kas payında 2, yorgunlukta 2 tükeniş ötesi set.
- Ortak: `isHard` (ısınma, pliometrik, beceri, dövüş girmez; drop hep zor), `setCredit` (ROM × tarz), `setProx` (drop = BEYOND_W × DROP_FAT). Haftalık yük, idman özeti, plan karşılaştırması, 7 gün uyarısı, yorgunluk bunları kullanır.

### 3. Elle 1RM (Insights › Hareket gelişimi)
- "En iyi 1RM" satırına dokununca alan açılır; kg yazılır, **basılı tutarak kaydedilir** (Kaydet 0,7 sn). Elle yazılan geçerliyse yanında mini kalem, altında "elle · tarih".
- OUTMOVE'un hesapladığı daha yüksekse hesaplanan görünür (not: "elle yazdığın X kg hesaplanandan düşük"). Elle yazılan basılı tutularak silinir. Ayar: `settings['manual1rm'] = { [hareket]: { kg, at } }`.

### 4. Çöp kutusu
- Seti olan bir idman silinince hemen gitmez: `trashedAt` ile **30 gün** durur (süren idmansa bitmiş sayılır). Çöptekiler hiçbir listeye ve hesaba girmez (`st.sessions` dışında, `st.trash`'te).
- Ayarlar (hesap penceresi) › **Çöp kutusu**: idman adı, tarih, set sayısı, kalan gün; **Geri getir** ya da basılı tutarak **Kalıcı sil**. 30 gün dolunca kendiliğinden kalıcı silinir. Hiç seti olmayan idman doğrudan silinir.
- Planlar çöpe gitmez (kullanıcı: "silinen planlar bitsin gitsin").

### 5. Yarım setlerin kaynağı (idman özeti)
- "Bu antrenman · kas başına zor set" listesinde bir kasa basınca altında kaynak açılır: hareket başına "3 set → 4,1 pay × yardımcı · ½ = 2,05" (pay: ROM ve set tarzı), toplam ve açıklama. Tekrar basınca kapanır. Haftalık yük değişmedi.

### 6. Isınma setleri hiçbir yerde set sayılmaz
- Hareket listesindeki "n set", antrenman özeti ve özet ekranı, geçmiş satırları, süren idman şeridi, Dashboard'daki süren idman kartı, Insights ay özeti, hareket gelişimindeki set sayısı, egzersiz bitti efekti, dinlenme bildirimi ("n. set sırada") iş setlerinden. `sessionStats().n` ısınmasız set sayısı; `workSets()`.
- Hareket gelişiminde tonaj ve en ağır set ısınma ve drop setlerini saymaz.

## Kontroller
`npm test` (231), lint, `tsc -b`, build, `test:layout` (yeni: `seans-drop`). Playwright'ta çekmece (basılıyken raf vurgusu), DROP paneli, özet kaynak paneli, elle 1RM ve 320 × 568'de çekmece ekran görüntüleriyle bakıldı.
