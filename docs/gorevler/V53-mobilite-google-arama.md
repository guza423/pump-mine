# V53 · Mobilite türü ve etiketi, 53 mobilite hareketi, istenen ayak/omuz hareketleri, bilgide Google araması

Durum: **Claude (Claude Code) doğrudan uyguladı**, 2026-12-12.

## Kullanıcının isteği (birebir)

> Bizim kütüphanede şimdi mobilite hareketleri falan ne durumda monilite olan hareketleride işaretleyelim mi? Ve bir sürü mobilite hareketi ekle. İstersek infoya basınca direkt google araması yapsın o hareket ismini tüm hareketlerin.
> Ayrıca;
> -lu raises
> -toe raises
> -toe EVERSIONS
> -toe INVERSIONS
> - foot pumps
> -releve calf raises
> -pigeon to raises
> Bu Hareketletide ekle gerekli kategorilerde görünsün. Bunlar daha çok mobilite gibi bişi. Şuanki kategoriue uyuso onlarıda ekle. Uyguları ekle işte
>
> Bekliom

## Durum (önce)
Kütüphanede mobilite türü yoktu; esneme, CARs, eklem hareketleri hiç yoktu. Lu raise (dumbbell), tibialis raise (toe raise) ve bantlı ayak bileği eversiyonu kuvvette vardı.

## Yapılan

### Tür ve etiket (`exlib-mob.ts`, `exlib.ts`)
- **Yeni tür `mobilite`** (ek `k: 'm'`, süreliyse `h: 1`, dinlenme 30 sn): hareket açıklığı, kontrol, esneme. Kilo ve efor yok; tekrar ya da süre girilir.
- **`mob` etiketi**: başka türde olup mobiliteye de hizmet edenler (kendi türünde sayılır, "Mobilite" filtresinde de görünür): Jefferson curl, Jefferson squat, ATG split squat, Kazak squat, kalça uçağı, ters nordic, asılı durma, skin the cat, çene içe, Lu raise (dumbbell ve plaka), tibialis raise (üç çeşit), bantlı eversiyon, relevé ve içe dönük calf raise.
- Filtreler (Lab › Hareketler, Hareket ekle, plan seçicisi): yeni "Mobilite" sekmesi = tür + etiketliler (70 hareket). Kas haritası listesinde de görünür.

### Eklenen hareketler (56)
- **53 mobilite** (boyun, omuz/göğüs omurgası/bilek, omurga, kalça ve kasık, hamstring, diz/ayak bileği/ayak): CARs (boyun, omuz, bilek, kalça, ayak bileği), bantla omuz geçirme, duvar meleği, kapı aralığında göğüs, lat (dua pozu), sleeper, kol çekme, triceps, alman asılışı, open book, dört ayak thoracic rotasyon, iğne deliği, foam roller thoracic, bilek fleksör/ekstansör, kedi–deve, çocuk pozu, kobra, omurga burgusu, yana eğilme, 90/90 geçişi, güvercin, kanepe, kalça fleksörü, kurbağa, kelebek, yan lunge, pancake, derin squat bekleme, dünyanın en iyi esnetmesi, örümcek adam lunge, figür-4, bacak sallama (öne-arkaya, yana), kalça kapısı, rock back, hamstring (ayakta, bantla, pike), diz duvara, baldır (duvar, soleus, basamak), ayak parmağı, kaval.
- **İstenenler:**
  - Lu raise: zaten vardı (dumbbell). **Plakayla Lu raise** eklendi; ikisi de mobilite etiketli.
  - Toe raise: zaten vardı (**Tibialis raise**). "toe raise" araması artık onu buluyor, mobilite etiketli.
  - Toe eversions, toe inversions, foot pumps: **mobilite** (vücut ağırlığı).
  - Relevé calf raise, pigeon-toed calf raise (ayak uçları içe): **kuvvet** (baldır, zor sete sayılır) + mobilite etiketi.

### Mobilite set ekranı (`FreePixelSession.tsx`)
- Kilo görseli ve barı yerine "MOBİLİTE" paneli. Süreli harekette süre barı + V52 sayacı, tekrarlıda tekrar barı. Efor/hız, ısınma seti, set tarzı ve ROM yok. Alt satır: TÜR · BU SET · TOPLAM.
- Set: süreli `{ kg: 0, reps: 1, hold, iso: true, mob: true, rir: 9 }`, tekrarlı `{ kg: 0, reps, mob: true, rir: 9 }`. Zor sete, yorgunluğa, tonaja, 1RM'ye ve planlanan yüke girmez (`isHard`, `setTon`, `e1Ok`, `planStats`, `simulatePlan`); set sayısına girer. Gelişimde süre / tekrar izlenir. Set kutucukları yeşil "MOB".
- Plan hedefi: 2 set, süreliyse 30–45 sn, değilse 8–10 tekrar (tek taraflıysa taraf başına), RPE yok.

### Google araması
- Bütün hareketlerin (özel dahil) bilgi penceresinin en üstünde "Google'da ara: <hareket adı>"; tarayıcıda açılır. Bilgi düğmesinin kendisi pencereyi açmaya devam eder, arama tek dokunuş ötede.

## Kontroller
`npm test` (250), lint, `tsc -b`, build, `test:layout` (yeni: `seans-mobilite`). Playwright'ta Lab › Mobilite listesi, seçici, süreli/tekrarlı mobilite ekranı ve bilgi penceresi ekran görüntüleriyle bakıldı.
