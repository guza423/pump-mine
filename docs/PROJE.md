# OUTMOVE · proje belgesi (tek kaynak)

> **Bu dosya projenin hafızasıdır.** Hangi yapay zekâ ya da kişi bu repoda çalışırsa çalışsın:
> 1. önce `AGENTS.md`'yi,
> 2. sonra bu dosyayı,
> 3. sonra `GOREV.md`'yi okur.
>
> Konuşmaların kronolojik kaydı `docs/KONUSMA-KAYDI.md`'de. Kalıcı her karar bu dosyaya da işlenir (bkz. §9 Karar günlüğü).
> Repo **herkese açık**. Buraya şifre, token ya da kişisel sağlık/vücut verisi yazılmaz.

Son güncelleme: 2026-11-22 · V32 (dönem yorgunluğu ve gece ortalaması uyku, yapılan/planlanan haftalık yük, hareket gelişimi listesi, unutulan antrenmanın kendiliğinden bitmesi).

---

## 1) Ürün

**OUTMOVE**, her türlü antrenmanı takip eden ve yorgunluğu yöneten bir telefon uygulaması.
- Ağırlık, olimpik kaldırış, pliometri ve beceri (kip-up, amut, front lever…) kaydı.
- Arayüz **İngilizce (varsayılan) ve Türkçe** (V21–V25): dört sekme, pencereler, bildirimler ve yasal metinler iki dilde. Hedef platform Android (APK). Aynı kod PWA olarak da çalışır.
- Eski adı **PERFORMANCE**.

**Kimin için:** önce proje sahibinin kendisi için. Yıllardır antrenmanlarını sadece kendisinin olduğu bir WhatsApp grubuna yazıyor; OUTMOVE'un bulut veritabanı bundan sonra onun kalıcı antrenman kaydı olacak. Uygulama başkalarının da kullanabileceği biçimde tasarlanıyor: hesap, misafir modu, her kullanıcının verisi ayrı.

**Ürün ilkeleri** (kullanıcının söyledikleri, öncelik sırasıyla):
1. **Tüm sürecin doğruluğu.** Yorgunluk, uyku, set eforu ve 1RM hesapları fizyolojik olarak doğru olmalı. Her ağırlığın dayanağı yazılı; tahmin olduğu açıkça söylenir.
2. **Hiçbir kayıt kaybolmaz.** Önce telefona, sonra buluta yazılır. Bekleyen yazma varken çıkış yapılamaz.
3. **Sadelik.** Ana kullanım: programsız salona gidip antrenmanı çok hızlı kaydetmek. Uzun açıklama metinleri, sahte varsayılanlar, hazır şablonlar yok. Uygulama boş başlar.
4. **Her telefona oturur.** 320–430 px genişlik, %115'e kadar sistem yazısı. Ana eylem düğmeleri kaydırmadan görünür.
5. **Son kullanıcı uygulaması, ders platformu değil.** Program kurma ve antrenman kaydı merkezde. Yorgunluk ve biyomekanik karar anında yardımcı. Bilgi tek yerde: Lab.

---

## 2) Bugünkü uygulama (V13 sonrası)

Alt menü: **Dashboard · Antrenman · Gözlem · Lab**.

| Sekme (id) | İçerik |
|---|---|
| **Dashboard** (`bugun`) | Hesap düğmesi (eşitleme durumu: sarı bekleyen, yeşil eşit, gri çevrimdışı). Yorgunluk halkası + kırılım: **seçili dönemin ortalaması** (SON 7 · 10 · 30 gün, V32), uyku girişi = dönemin gece ortalaması (5–9 sa), plan kartı (bugün plan var / sıradaki / plan yok; hazır plansız oturumda `başlamadı`), bu hafta şeridi. **Hedefler:** güç (1RM) ve öğrenme (beceri, 4 aşama, "Pratik et"). |
| **Antrenman** (`antrenman`) | `Plansız antrenman` ve `Yeni plan` düğmeleri; **Planlarım**; ay başlıklı, kaydırılabilir **geçmiş**. Aktif oturum ekranı da burada. |
| **Gözlem** (`gozlem`, başlık "Antrenman plan ve gözlem") | Aylık takvim (yapılan ●, planlı ○, kaçırılan ·). Gün paneli: yapılanlar, planlar, uyku, yorgunluk, "Bu güne plan ekle" (tek gün ya da her hafta). Ay özeti, uyarılar, **Hareket gelişimi** düğmesi (yapılmış bütün hareketler; son 20 gün belirgin, eskiler soluk + son tarih; hareket penceresinde türüne göre ölçüler, V32), **Haftalık yük: Yapılan / Planlanan** (planlanan, bu hafta plan yoksa kapalı, V32). |
| **Lab** (`lab`) | 01 Temeller: sinir sistemi dersleri, "Yorgunluk nasıl ölçülür?", yorgunluk ölçer. 02 Hareketler: 798 hareket (en üstte antrenman öncesi ısınma; V39), arama (ayrıntılı kas adlarıyla da) + tür (Dövüş dahil) + kas + ekipman filtresi, biyomekanik kartlar, hareket bilgisinde kas payları ve ayrıntılı kaslar. 03 Kaslar (V43; V45'te kullanıcının kendi görseli): düz önden / arkadan kas haritası (`reference/kas-haritasi.png`, kaslar koyu kırmızı, aralar deri çizgisi, hafif piksel, 122 × 267), dokunarak birden çok kas seçilir (52 ayrıntılı kas; derinler üstteki kas seçilince çip), altında o kaslara vuran hareketler pay sırasıyla. |

**Ekran modları (V36):** zemin paleti, ortam efekti ve geçişler moda göre değişir; anlamı olan renkler (yeşil yapıldı, kırmızı kaçırıldı/kötü, altın vurgu/seçili, ateş ana eylem, mavi beceri) her modda aynı. **Sakin** (Dashboard, Gözlem, plan düzenleyici, bitiş özeti; mor, seyrek yıldız), **ısınma** (Antrenman sekmesi, idman yokken ya da hazır oturum; mor-kor, alttan kor ve kıvılcım, listeler kart dağıtır gibi düşer), **idman** (süren idman; kor, **sabit**: durağan çerçeve, ısı bantları, alev; SETLER kutusu koyu kuyu), **lab** (soğuk lacivert, veri pikselleri, tarama çizgileri). Geçişler: idman başlarken BAŞLA! pixel blok dalgası, bitince mor soğuma, süren idmana girip çıkarken şerit, ısınmaya girerken ısı dalgası. İdman sürerken Antrenman dışındaki ekranlarda sekme çubuğunun üstünde **süren idman şeridi** (süre, set, dokun: idmana dön). Ayrıntı `docs/gorevler/V36-ekran-modlari.md`.

**Oturum ekranları:**
- **Plansız oturum** (`dayId == null`, V13 pixel arayüz `.px`):
  - **Hazır akışı ve liste:** oturum `ready: true` (`HAZIR · başlamadı`) açılır; hareket listesi + çoklu seçimli hareket seçici (`N HAREKET EKLE`) + `İDMANI BAŞLAT` / `İDMANI BİTİR`. Set ekranı açılınca ya da ilk set kaydedilince süre kendiliğinden başlar ve altın bildirim çıkar.
  - **Set ekranı (kuvvet / olimpik):** ekipmana göre ağırlık görseli (bar plakaları, makine/kablo yığını ve pim, dambıl), sürüklemeli kilo barı (kenarda hızlanma, bırakınca ortalama), 1–30 merdiven tekrar barı, 5 bölgeli sürüklemeli hız seçici (RPE çipleri yok; RIR/RPE hızdan), canlı `RIR · RPE · e1RM · ROM` (%10–100 sürüklenebilir, sonraki sette %100'e döner). Setler yeniden eskiye 3 sütunlu kutucuklarda; dokununca set ayrıntısı penceresi açılır.
  - **Pliometrik / Beceri:** plansız oturumda `.px` kabuğunun içinde mevcut temas/ek yük/deneme/süre/kalite girişleriyle çalışır.
  - **Büyük dinlenme ekranı (`#rest-big`):** set kaydında açılır; sürükleyerek ve `-15 SN`/`+15 SN` düğmeleriyle ayarlanır, `GİZLE` ile kaydet düğmesinin solunda küçük çipe küçülür, `GEÇ` ile biter.
  - **Ses ve titreşim:** her adımda WebAudio kare/testere dalga sesleri, parçacık/pop/sarsıntı efektleri ve titreşim; **Hesap ve yedek** penceresinden (`Sesler`, `Titreşim`) kapatılabilir.
  - **Pixel özet:** süre, tonaj (dambılda iki el; `Tek ` ile başlayanlar tek el), set · zor set, 25 parçalı yorgunluk çubuğu, `recoveryHours()`, hareket başına e1RM (`ROM ≥ %90`), `Plan olarak kaydet`.
- **Planlı oturum (V29):** plansızla aynı pixel ekranı (`FreePixelSession`). Listede plan günü adı, kartta `n/m set`, HEDEF satırı ve hareket notu; set ekranında `SET n/m · not`, set kutusu başlığında HEDEF, set yokken "Son sefer". İlk set hedef kilo ve en çok tekrardan başlar; RPE son tekrarın hızından gelir.
- **Geçmişe kayıt (V41):** Gözlem gün panelinde geçmiş gün için `+ Bu güne antrenman kaydet` ve kaçırılan planda `Kaydet`. Aynı pixel ekranı; başlıkta o günün tarihi ve `GEÇMİŞ KAYIT`, dinlenme ekranı yok. Set saatleri o güne dizilir (ilk set 18:00, sonra dinlenme süresi aralıkla).
- **İzometrik (V42):** set ekranında TEKRAR yerine SÜRE (SN) barı (30 kare × 5 sn, −1/+1 ile 1 sn), SON TEKRARIN HIZI yerine EFOR (Rahat … Tükeniş, aynı RIR/RPE), altta RPE · TUTUŞ · TOPLAM; 1RM ve ROM yok. Set `{ kg, reps: 1, hold, iso: true }`.
- **Plan düzenleyici (V18):**
  - hareket seçilince eklenir ve ayar penceresi kendiliğinden açılır;
  - set (1–12), tekrar aralığı (1–30), RPE aralığı (5–10) sürüklemeli merdiven; aralıkta dokunulan yere en yakın uç oynar;
  - kilo isteğe bağlı sürüklemeli bant (40 kg pencere, kenarda tutunca kayar, "Kilo hedefini kaldır");
  - "Nasıl yapılacak" hazır seçenekleri (Hissederek yap, Altta beklet, Pump seti …) + ek not; seçilenler notta ` · ` ile birleşir, plan menüsünde ve hedef kartında görünür.
- **Antrenman özeti (geçmiş, V18):**
  - set kutucuğuna dokununca salt okunur ayrıntı: RPE, kalan tekrar, zor set, e1RM, son tekrar hızı, ROM, tonaj;
  - "Bu antrenmanda çalışan kaslar" (zor set, yardımcılar ½ / ¼ payla);
  - son 7 gün kas başına zor set çubukları (az / iyi / fazla, bu antrenmanın katkısı `+n`) ve uyarılar (az, bu hafta hiç, fazla).
- **Unutulan antrenman (V32):** başlamış antrenmanda 10 dk giriş yoksa bildirim + titreşim ve "Hâlâ orada mısın?"; 5 dk daha cevap yoksa antrenman son giriş saatinde kendiliğinden biter (`autoEnd`), geçmişte ve özette belirtilir. Set yoksa oturum hazır durumuna döner.
- **Android geri tuşu:** sheet'i / pixel pencereyi kapatır → büyük dinlenmeyi küçültür → set ekranından listeye döner → oturumdan Dashboard'a (oturum sürer) → sekmeden Dashboard'a → Dashboard'da iki kez basınca çıkar.

**Hesap ve ayarlar** (eski adı Hesap ve yedek; Dashboard sağ üst):
- En üstte **Language · Dil** seçici: English / Türkçe (cihazda saklanır, varsayılan English).
- Misafir ya da Google / e-posta hesabı. İlk girişte açık rıza.
- Sesler / Titreşim / Animasyonlar anahtarları (`settings.fx`: `sound`, `haptic`, `motion`). `motion` açıksa cihaz "animasyonları azalt" dese de pixel ekran animasyonları tam oynar. Cihaz azaltıyorsa altında not çıkar.
- Verilerimi dışa aktar (JSON), Yedekle / Geri yükle.
- Gizlilik sayfası, hesap silme ("SİL" onayı).

---

## 3) Mimari

- **Uygulama:** Vite + React 19 + TypeScript. El yapımı CSS (Tailwind / UI kütüphanesi yok). El yapımı SVG grafikler. Fontlar `@fontsource` ile gömülü: Saira, IBM Plex Sans, JetBrains Mono.
- **Mobil:** Capacitor 8 (`app.performance.training` paket adı **değişmez**). Yerel kod:
  - `MainActivity`: kenardan kenara koyu sistem çubukları, metin yakınlaştırma 100–115.
  - `RestTimerPlugin` + `RestTimerReceiver`: dinlenme bildirimi, kesin alarm. `idleArm` / `idleStop` + `IdleReceiver` (V32): unutulan antrenman bildirimleri ("Hâlâ orada mısın?" 10. dk, "bitti" 15. dk; kanal `workout-idle`).
  - `@capacitor/app`: geri tuşu.
  - `@capacitor-firebase/authentication`: Google girişi.
- **Dil (V21–V26):** `src/i18n/` (diller `langs.ts`, paketler `dicts.ts`). Kaynak metin Türkçe ve anahtar; `t()` / `tc()` / `byLang()`; İngilizce sözlük `src/i18n/en/*.ts`. Veri Türkçe saklanır, gösterimde `muscleName()` / `exName()` / `dayLabel()` çevirir. Dil değişince `.device-wrap` `key={lang}` ile yeniden kurulur. Ek dil: eksik metin İngilizce, çoğul `Intl.PluralRules`, `byLang` sabitleri sözlükten türer. Yasal metinler `src/legal/texts/<dil>/<taban>.md`; uygulama `appDocs.ts` ile etkin dildekini (yoksa İngilizcesini) açar, `legal.html` metnin yazılı olduğu dillere bağlantı verir.
- **Veri:** misafirde Dexie (IndexedDB `performance-training`). Hesapta Firebase Auth + Firestore, kalıcı yerel önbellekle (çevrimdışı önce telefona). Ayrıntı §5.
- **CI** (`.github/workflows/`):
  - `android.yml`: her push'ta debug APK (artifact `outmove-<no>`), sabit debug anahtarıyla imzalı.
  - `pages.yml`: test + build + yerleşim testi + GitHub Pages (https://guza423.github.io/pump-mine/).
- **Testler:**
  - `npm test` (Vitest: modeller, store, ekranlar)
  - `npm run build`
  - `npm run test:layout` (Playwright: 320×568 … 430×932, %115 yazı, 884×1104 tablet)
- **Klasörler:** `src/app` (kabuk, App.tsx), `src/features/{bugun,antrenman,plan,programlar,hesap,lab}`, `src/lib/{data,models,store,cloud,native}`, `src/styles`, `reference/` (Claude prototipleri: v03, v09), `docs/gorevler/` (görev dosyaları).
- Ayrıntılı teknik kurallar ve veri şeması: `AGENTS.md`.

---

## 4) Çalışma düzeni (kim ne yapar)

- **Tasarım ve görev yazımı:** Claude (claude.ai PERFORMANCE projesi / Claude Code oturumu).
  - Prototipi tasarlar: claude.ai artifact https://claude.ai/artifact/M5m8Sgmk91es5hxGozf3gk; kaynaklar `reference/v09/`.
  - Teşhis yapar (gerekirse uygulamayı Playwright'la birçok ekran boyutunda açıp ölçer).
  - Görevi `docs/gorevler/Vxx-*.md` olarak **doğrudan repoya** yazar, `GOREV.md` "Bekleyen"e ekler, `main`'e push eder.
- **Uygulama:** kodlayan yapay zekâ.
  - Şimdiye kadar: OpenAI Codex (masaüstü) ve V12'de Google Antigravity (Gemini 4 Argon).
  - Kullanıcı tek satır yazar: `AGENTS.md'yi oku ve uygula`.
  - Kodlayan AI `git pull` → görevi uygular → test + build + layout → `main`'e push → `GOREV.md`'de "Tamamlanan"a taşır.
- **Kontrol:** Claude push'u kontrol eder, kullanıcı APK'yı telefonda dener (her görev dosyasının sonunda "Telefonda kabul" listesi var).
- **Kullanıcının kuralları:**
  - Zip yok, dosya taşıma yok, PR yok; her şey doğrudan repoya ve `main`'e.
  - Kısa, net Türkçe yanıt.
  - Promptlar sohbete yazılmaz, repoya yazılır.
  - Her şey her zaman repoya kaydedilir (bkz. `AGENTS.md` → "Kayıt kuralı").

---

## 5) Veri modeli (özet; şemanın tamamı `AGENTS.md` → "Veri")

- **Firestore:** `users/{uid}` (`email, createdAt, consent {v: 2, at, text}, terms {v, at}, appVersion`; rıza geri alınınca yalnızca `consent {v: 0, withdrawnAt}`). Alt koleksiyonlar: `programs`, `sessions`, `exercises`, `checkins`, `settings`. `firestore.rules`: yalnızca `request.auth.uid == uid`, yalnızca bu 5 alt koleksiyon. **Yeni koleksiyon açmak kuralların konsolda yeniden yayınlanmasını gerektirir**; bu yüzden V12'de planlar `programs` içinde tutuldu.
- **Plan** = program belgesinin günü. Yeni plan = tek günlük program belgesi.
  - Takvim alanları: `weekdays: number[]` (JS `getDay()`, 0 = Pazar), `dates: string[]` ve `skip: string[]` (`'YYYY-MM-DD'`, yerel).
  - Eski `weekday` okunurken diziye çevrilir.
- **Oturum:** `{ id, programId, dayId, dayName, startedAt, endedAt, status, ready?, items[{ exId, name, target, sets[] }], rest?, autoEnd? }`. Plansız = `dayId == null`. `trashedAt?` (V49): silinen idman 30 gün çöp kutusunda; listelere ve hesaplara girmez. `ready: true` iken süre başlamamıştır (`dur = 0`). `autoEnd: { at, last }` (V32): 15 dk giriş olmadığı için kendiliğinden bitti; `endedAt = last` (son giriş).
- **Uyku girişi (`checkins`):** `{ id: 'c_<YYYY-MM-DD>', sleep, at, span? }`. V32'den beri Dashboard'dan girilen değer, o tarihle biten `span` (7 / 10 / 30) gecenin **günlük ortalaması**; `span` yoksa yalnızca o tarihin gecesi (eski giriş). Bir geceyi birden çok giriş kapsıyorsa en son yapılan geçerli.
- **Set:**
  - Kuvvet: `{ kg, reps, lvl 0–4, vl, rpe, rir, rom?, style?, at }` (`rom` yoksa 100 sayılır)
  - Mobilite seti (V53): `mob: true`, kilo 0, `rir: 9`; süreliyse `iso: true, hold`, değilse `reps`. Zor sete, yorgunluğa, tonaja ve 1RM'ye girmez; set sayısına girer.
  - Set tarzı (V49): `style?: 'focus' | 'pump' | 'load' | 'drop'` (ODAK, PUMP, YÜK, DROP); yoksa eskisi gibi. DROP seti `{ kg: 0, reps: 0, lvl: 4, rpe: 10, rir: 0, rom: 100, style: 'drop', tags: ['Tükeniş ötesi'] }`. PUMP seti (V52) `{ kg: 0, reps: 0, lvl: 4, rpe: 10, rir: 0, rom: 100, style: 'pump' }`; kilo/tekrarsız set `noLoad()` (eski, kilolu PUMP setleri dışında).
  - Pliometrik: `{ kg, reps (temas), plyo: true, q 0–2, rir: 9 }`
  - Beceri: `{ kg: 0, reps (deneme), hold?, skill: true, q 0–2, rir: 9 }`
  - Dövüş raundu (V39): `{ kg: 0, reps: 1, dur (dk, 0,5 adım), z 1–5, fight: true, lvl: null, rpe: null, rir: 9 }`; zor sete, tonaja, 1RM'ye girmez, yorgunluğa seans-RPE ile girer.
  - Isınma seti (V33): `{ kg, reps, warm: true, lvl: null, rpe: null, rir: 9 }`; antrenman öncesi ısınma hareketi (`exId: 'isinma'`): `{ kg: 0, reps: 1, warm: true, dur (dk), z 1–5, rir: 9 }`. `warm` setler hiçbir hesaba girmez.
  - Set özellikleri `tags: string[]` içinde: set tipi (V33: Drop set, Tükenişe kadar, Rest-pause…), durum (V34: Hasta, Yorgun, Uykusuz, Stresli, Ağrı), nasıl geçti (Kolay geldi, Form bozuldu…). V34'ten beri set kaydedildikten sonra yazılır (dinlenme ekranı ya da set ayrıntısı); hesapları değiştirmez, "Tükenişe kadar" hızı Zar zor (RIR 0) yapar.
- **Oturum hareketi (V33):** `range?: { lo, hi }` plansız antrenmanda hareketin hedef tekrar aralığı. **Plan hareketi:** ısınma ve dövüş hareketinde `dur`, `z` (dövüşte `sets` = raund).
- **Ayarlar:** `goals: Goal[]` (`perf` / `skill`; eski tekil `goal` otomatik taşınır), `restPrefs: { [exId]: sn }`, `fx: { sound: boolean, haptic: boolean, motion: boolean }` (V33'teki `slow` V34'te kaldırıldı: yavaşlama parmağın konumuyla), `repRanges: { [exId]: [lo, hi] }` (V33), `reminders: { plan, back, end: boolean }` (V33 plan hatırlatması; V37 `back` 2 dk'da geri aç, `end` 40 dk sonrası titreşim; hepsi varsayılan açık).
- **Misafir → hesap taşıma kuralları:**
  - Programlarda `updatedAt` yeni olan, oturumlarda seti fazla olan (eşitse bulut) kazanır.
  - Uyku girişlerinde `at` yeni olan kazanır. Özel hareketler birleşir, ayarlarda bulut kazanır.
  - Sunucu onayından sonra yerel veri 30 günlük anlık görüntüye alınır.
- **Firebase projesi:** `outmove-cd140`, bölge europe-west3. Analytics başlatılmaz.
  - Android SHA-1 `C5:34:1E:AF:12:E4:35:0E:1A:48:D4:69:BB:6B:90:85:02:C3:1F:64` ve SHA-256 kayıtlı. Bu, repodaki sabit debug anahtarına ait; gizli değil.
  - `firebase-config.json` ve `google-services.json` repoda. Bunlar gizli değildir; veriyi koruyan şey kurallardır.

---

## 6) Modeller ve formüller

- **Son tekrar hızı → kalan tekrar (RIR), yükten bağımsız:**

  | Hız | Kalan tekrar | RPE |
  |---|---|---|
  | Aynı hız | 5+ | ≤6 |
  | Biraz yavaş | ~3 | 7 |
  | Belirgin yavaş | ~2 | 8 |
  | Çok yavaş | ~1 | 9 |
  | Zar zor | 0 | 10 |

  m/s değeri yalnızca bench hareketlerinde gösterilir; diğerlerinde temsili yüzde.
- **e1RM:** Epley, `kg × (1 + (tekrar + RIR) / 30)`. Yalnızca RIR ≤ 4, tekrar + RIR ≤ 12 ve `ROM ≥ %90` (eski setlerde varsayılan 100) setlerden. Kontrol: `e1rm(75, 8, 2) = 100`.
- **Tonaj:** tek kaynak `sessionStats().tonnage`. Dambıl (`eq === 'db'`) setlerinde iki el (`kg × tekrar × 2`), adı `Tek ` ile başlayanlar ×1.
- **Antrenman yorgunluğu:**
  - Kapsam: son 7 günün zor setleri (RIR ≤ 4 ya da DROP; `isHard`).
  - DROP seti (V49) = tükeniş ötesi 2,0 × 2 = 4,0.
  - Set ağırlığı = yakınlık (RIR 0…4 → 1,6 / 1,3 / 1,1 / 1 / 0,8) × hareket maliyeti (fat 3/2/1 → 1,5 / 1 / 0,6).
  - Pliometrik set = temas × `[0, .03, .05, .08, .12][yoğunluk]`.
  - Beceri set = deneme × `[0, .02, .04, .06][fat]`.
  - Dövüş raundu (V39, seans-RPE, Foster ve ark. 2001) = dk × CR-10 (Teknik 2 · Hafif 4 · Orta 6 · Sert 8 · Maç 10) × 0,035 × maliyet (fat 1/2/3 → 0,8 / 1 / 1,25). Kontrol: ağır torba 3 dk Sert = 0,84.
  - Azalma `e^(−saat/36)`. Skor = `100 × (1 − e^(−toplam/20))`.
- **Uyku puanı:** `20 × clamp((7,5 − dün gece)/2,5) + 10 × clamp((7 − son 3 gece ort.)/2) × (bilinen gece/3)`. Gece değerleri `sleepNights()`'tan: dönem ortalaması girişi kapsadığı her gecenin değeri sayılır (V32).
- **Dönem yorgunluğu (Dashboard, V32):** `periodFatigue(st, N)`, N = 7 / 10 / 30 gün.
  - Antrenman payı = dönem boyunca saatlik örneklenen antrenman skorunun ortalaması (aynı set ağırlıkları ve azalma). Kayıtlar dönemden sonra başlıyorsa ilk kayıt gününden itibaren.
  - Uyku payı = `sleepPts(ort, ort, 3) × bilinen gece / N` (her gece aynı saat uyunmuş gibi, eski ölçekle). Kontrol: ort. 5 sa → 30, 6 sa → 17, 7 sa → 4, 8 sa → 0.
  - Toparlanma süresi şimdiki yükten. Anlık model (seans başı/sonu, "Şu an", gün paneli) değişmedi.
- **Set tarzı (V49, `training.ts`):** kas başına zor set payı `setCredit` = ROM payı × tarz (ODAK 1,1 · PUMP 0,9 · YÜK ve seçilmemiş 1); DROP = 2 (ROM yok sayılır), set sayısında 1. DROP ve PUMP 1RM'e girmez; DROP ve kilo/tekrarsız PUMP (V52) tonaja girmez. Kontrol: ODAK + PUMP + YÜK tam ROM = 3,0; + DROP = 5,0.
- **Isınma setleri (V49):** hiçbir set sayısına girmez (`sessionStats().n`, `workSets()`).
- **Bu haftanın yükü (V32):** yapılan = Pazartesi 00:00'dan şu ana kas başına zor set (süren antrenman dahil); planlanan = `thisWeekProgram()` (haftalık tekrar + bu haftaya düşen tek gün, atlanan gün hariç) ile `planStats`.
- **Hareket gelişimi (V32, `progress.ts`):**
  - Ağırlıklı: seans başına en iyi e1RM ve tonaj. Ek yüksüz: tekrar kapasitesi = tekrar + RIR (RIR ≤ 4, ROM ≥ %90).
  - Pliometrik puan: set = temas × kalite (1 / 0,75 / 0,5) × (1 + ek kg / 75); seans = en iyi set. 75 kg referans vücut ağırlığı (uygulama tutmuyor); göreli ölçek.
  - Beceri: en uzun tutuş (en az kısmen çıkan), temiz oran (temiz 1, kısmen 0,5, olmadı 0).
  - Dövüş (V39): seans yükü (AU = dk × CR-10), seansta dakika, raund.
  - "Son 20 gün" listesi; daha eskiler soluk + son tarih.
- **Unutulan antrenman (V32, `idle.ts`):** son girişten (dinlenme sürüyorsa dinlenme bitişinden) 10 dk → sor, +5 dk → son giriş saatinde bitir (`autoEnd`). Set yoksa oturum hazıra döner.
- **Bölgeler:** 0–39 Yönetilebilir · 40–69 Birikiyor · 70+ Yüksek.
- **Kontrol değerleri** (testlerde sabit):
  - antrenman yok + tek 5 sa gece = 23
  - üç 5 sa gece = 30
  - dün "Ağır gün" + 8 sa = 52; + 5 sa = 75
  - `simulatePlan(hipertrofiProgram())` ≈ 21 / ≈ 76
- **Pliometrik doz (NSCA):**
  - Seans başına temas: 80–100 (başlangıç), 100–120 (orta), 120–140 (ileri).
  - Seanslar arası 48–72 sa. 100 kg üstünde derinlik sıçramasında kutu en fazla 45 cm.
- **Hareket kütüphanesi** (`src/lib/data/exlib.ts`):
  - 782 hareket (V39): 575 kuvvet, 56 olimpik, 91 pliometrik, 31 beceri, 28 dövüş, 1 ısınma (V33; süre + nabız skalası, hesaplara girmez). V35 ve V39 eklemeleri sona eklenir (ilk 438 kayıt referansla aynı, ilk 470'in sırası değişmez); V39 satırları `exlib-v39.ts`. V42 izometrikler ve V47 **ters plank** (reverse plank, kullanıcının yaptığı hareket; kütüphanede hep durur) ile 799.
  - **Pliometrik ölçüm (V47):** varsayılan süre (sn); temas hareketin ritminden tahmin edilir (`contactsPerSec`: ritmik 2,5/sn, sprint 4, ardışık sıçrama 1, tek tek sıçrama/düşüş/atış 0,3). Yorgunluk ve NSCA temas sınırı bu tahminle çalışır.
  - **Ayrıntılı kaslar (V39, `exdetail.ts`):** 19 grubun altında 52 ayrıntılı kas (üst/orta/alt göğüs, serratus, deltoid başları, rotator cuff, lat, romboid, trapez bölümleri, biceps/triceps başları, brachialis, brachioradialis, oblik, TVA, vastuslar, rectus femoris, iliopsoas, hamstring başları, gluteus max/med, TFL, soleus, peroneus, boyun kasları…). Pay = grup payı × bölge ağırlığı (1 / ½ / ¼), ¼ altı gösterilmez; kurallar İngilizce addan (`RULES`), istisnalar `DET_BY_ID`. Hareket bilgisinde, antrenman özetinde (Ayrıntılı kaslar) ve aramada; kayıtlar ve haftalık set grupla çalışmaya devam eder.
  - **Kas başına set payı (V35):** zor set ana kasa 1, yardımcı kasa ½, dengeleyiciye (karın, ön kol, boyun) ¼ sayılır; trapez yalnızca hareket ettirdiğinde ½, bel menteşede ½ squat/row'da ¼, tek eklem hareketlerinde yardımcılar ¼; satırda `KAS:pay` ile elle (`exShare`, `itemShares`, `addShares` · `exlib.ts`). Haftalık, son 7 gün, plan ve antrenman özeti kas tabloları payla toplar; "bu hafta n zor set" gibi toplamlar gerçek set sayısıdır. Kaynak: Pelland ve ark. 2024 (dolaylı set = 0,5).
  - Her hareket: Türkçe + İngilizce ad, 19 kas grubu, 18 ekipman, fat 1–3, direnç profili (a altta / u üstte / o ortada / d dengeli ağır).
  - İlk 17 id korunur.

---

## 7) Sürüm geçmişi

| Sürüm | Tarih | Ne oldu | Commit / görev |
|---|---|---|---|
| CNS anlatıcı | 2026-10-20 | Kullanıcının isteğiyle "Ağırlık Kaldırmada Merkezi Sinir Sistemi" etkileşimli anlatıcı (5 aşama: sinyal, motor ünite, ateşleme hızı, yorgunluk, toparlanma simülatörü) | artifact EJRCLGUmkjHivBQyYjLYQj |
| v0.1–v0.4 | 2026-10-20 → 23 | Anlatıcı telefona uygun bir uygulamaya dönüştü: "PERFORMANCE Uygulaması" prototipi (yorgunluk sekmesi, biyomekanik, Günlük/kayıt). Codex web/PWA ve Android APK fazlarını yaptı. Mobil düzeltme ve çökme onarımı. | artifact M5m8Sgmk91es5hxGozf3gk · `c412f3c` · `docs/gorevler/arsiv/` |
| v0.5–v0.7 | 2026-10-23 → 25 | Eğitim platformundan son kullanıcı uygulamasına: program yazma, set set kayıt, hız seçici, hedef kartı, set tablosu, Geçmiş, Lab. Yorgunluk modeli doğruluk için yeniden kuruldu. APK imzası sabitlendi. | `6f88ddb`, `8e79ac6`, `4fb0bc1` |
| V08 | 2026-11-03 → 14 | 438 hareketlik kütüphane + pliometrik kayıt | `459a522` |
| V09 | 2026-11-03 → 14 | Firebase hesap, açık rıza, misafir → hesap taşıma, çevrimdışı bulut | `b9c35e2` |
| Ad | 2026-11-06 | PERFORMANCE → **OUTMOVE** | `03700a1` |
| V10 | 2026-11-14 | Android beyaz üst şerit düzeltmesi, her telefona oturma + `test:layout`, varsayılan hedef ve hazır şablonlar kaldırıldı | `f7875cd` |
| V11 | 2026-11-14 | Sade plansız antrenman, bildirimli dinlenme sayacı, Android geri tuşu | `c5c588d` |
| V12 | 2026-11-15 | Dashboard, antrenman planları (program katmanı kalktı), Gözlem takvimi, satır içi geçmiş, öğrenme hedefleri, 28 beceri hareketi | `c2f274b` (Antigravity) |
| V14–V20 | 2026-11-17 → 18 | Pixel tema bütün sekmelere (V14–V17), plan ayarları ve özet (V18), basılı tutma ve göreli sürükleme (V19), yasal metinler, kabul kapısı, hesap/veri silme (V20) | `docs/gorevler/V14…V20` |
| V54 | 2026-12-23 | Haftalık yükte ‹ › ile geçmiş haftalar; kas barı kademeli (1–5 korur, 5–10 büyütür, 10–20 en iyi, 20+ yüksek); plansız antrenmanın takvim sembolü özetten / süren idmandan rastgele değişir; sayaçta 5 sn hazırlık (−5), 0'da ses + titreşim; sayaç sesleri ayrı tınılarda | `docs/gorevler/V54-haftalik-gecmis-kademe-sembol-hazirlik.md` |
| V53 | 2026-12-12 | Yeni tür **Mobilite** (53 hareket; tekrar ya da süre, hesaplara girmez) + mobiliteye de hizmet eden 17 hareketin etiketi, "Mobilite" filtresi; plakayla Lu raise, relevé ve içe dönük calf raise, ayak eversiyonu/inversiyonu, ayak pompası; bütün hareketlerin bilgisinde Google araması | `docs/gorevler/V53-mobilite-google-arama.md` |
| V52 | 2026-12-09 | Süreli setlerde sayaç (planlıda geri, plansızda ileri; her 10 sn kısık ton + titreşim; durdurunca set kaydedilir); PUMP da DROP gibi kilo/tekrarsız; Smith barı 0 kg; ağırlık türü seçilmemiş özel harekette "Ağırlık türünü seç"; Lab kas şeması iki parmakla yakınlaştırma; zaman aşımı etiketi; haftalık yük 25.1999… ve Lab kas listesi düzeltmesi | `docs/gorevler/V52-sayac-pump-smith-kas-yakinlastirma.md` |
| V51 | 2026-12-09 | ACİL düzeltme: yakında yapılan özel hareket listenin üstüne çıkınca Hareket ekle penceresi çöküyordu (`exLine`'da `PROF[undefined].k`); test `V51 · yakında yapılan özel hareket…` | — |
| V50 | 2026-12-06 | Play sürüm notu commit başlığı yerine uygulamayı kullanana yazılmış, dile göre ayrı metin (`docs/play-store/whatsnew/`); mağaza metni ve 16 görsel yeniden (799 hareket, set tarzı, Hareket gelişimi grafiği); Türkçe mağaza girişi eklenecek (canlıda makine çevirisi) | `docs/PLAY-MAGAZA.md` |
| V49 | 2026-12-06 | Set ekranında 1RM yerine basılı tutulan 4 raflı **set tarzı** çekmecesi (ODAK, PUMP, YÜK, DROP; her set boş başlar, her tarzın rengi); DROP'ta kilo/tekrar yok, 2 set payı, tükeniş ötesi yorgunluk; Insights'ta elle 1RM (basılı tutarak kayıt, kalem işareti); silinen idman 30 gün çöp kutusunda; özette yarım setlerin kaynağı; ısınma setleri hiçbir yerde set sayılmaz | `docs/gorevler/V49-set-tarzi-elle-1rm-cop-kutusu.md` |
| V48 | 2026-12-04 | Siyah ekran yerine hata kartı (ekran, pencere ve kökte `ErrorBoundary`); plan hareketleri basılı tutup sürüklenerek sıralanır; haftalık yükte sağda "4,5 set" + "plan 9"; Grind basılı tutma dolgusu ve köşe işareti | `docs/gorevler/V48-hata-karti-plan-siralama-haftalik-set-grind.md` |
| V47 | 2026-12-04 | Bütün sekme geçişlerinde ses; takvim sembollerinde yüksek kontrastlı renkler (macenta, turkuaz, turuncu; plansız limon); ters plank kütüphanede, aynı adlı özel kopyalar seçicide gizli; hareket seçicide + ile yeni hareket; pliometrik izometrik ekranında (kilo + süre sürgüsü, kalite) | `docs/gorevler/V47-ses-kontrast-ters-plank-pliometrik.md` |
| V39 | 2026-11-26 | Kütüphane 470 → 782 (VG/fitness varyasyonları, halter drilleri, +38 pliometrik, boks ve güreş); yeni **Dövüş** türü (raund × süre + yoğunluk, yorgunluğa seans-RPE ile); iki katmanlı kaslar: 19 grup + 52 ayrıntılı kas (hareket bilgisi, özet, arama) | `docs/gorevler/V39-kutuphane-genisletme-dovus-ayrintili-kas.md` |
| V37 | 2026-11-25 | Metinlere basılı tutunca seçim/kopyala menüsü yok; idmanda telefonu bırak: uygulamadan çıkınca ya da ekran kapanınca 2 dk'da uygulama kendiliğinden açılır (izin: diğer uygulamaların üzerinde göster; yoksa sesli bildirim); 8-bit yüksek bildirim sesi; 40 dk sonra 3 dk dokunulmazsa her 3 dk titreşim | `docs/gorevler/V37-metin-secimi-telefonu-birak-piksel-ses.md` |
| V36 | 2026-11-25 | Ekran modları: sakin / ısınma / idman / lab paletleri (anlamı olan renkler sabit), ortam efektleri (idman set ekranı sabit), BAŞLA! · soğuma · şerit · ısı dalgası geçişleri, süren idman şeridi, idmanda koyu SETLER kutusu | `docs/gorevler/V36-ekran-modlari.md` |
| V34 | 2026-11-24 | Sürgüde parmak aşağı iyice inince %40 hız (bütün yatay sürgüler, gösterge yok; HIZ düğmesi ve ayar kaldırıldı); ısınma seti her yerde yalnız ISN; set özelliği sete ait, dinlenme ekranında sorulur (set tipi, durum: hasta/yorgun…, nasıl geçti), set ayrıntısından düzenlenir, sağ üst yalnız hareket notu; RIR kutusu yerine setin 1RM'si (güvenilir aralık dışında ≈); planlı kutucuklar iki satır (SET n · kg / 4–8 tekrar), kaydırma çubuğu yok, sıradaki hizalanır | `docs/gorevler/V34-surgu-hizi-isinma-set-ozelligi-1rm-kutucuk.md` |
| V33 | 2026-11-22 | Isınma seti (RPE 6'nın solunda, hesaplara girmez) ve kütüphanede antrenman öncesi ısınma (süre + nabız skalası, listenin başında); bar 20 kg altına inmez; plan düzenleyicide vücut ağırlığı ve Onayla; set özellikleri (drop set, tükenişe kadar…); plansızda hareketin hedef tekrar aralığı; sürgü hızı %40 seçeneği; planlı sette "son sefer" yok, hedef setler dolan kutucuklar; plan penceresinde günler, Başlat ve Çoğalt basılı tutmalı, Başlat hazır açar; bildirim panelinde süren antrenman sayacı; planlı günden bir gün önce 20:00 hatırlatma; takvim parmakla kaydırılır | `docs/gorevler/V33-isinma-set-ozelligi-hatirlatma-takvim.md` |
| V32 | 2026-11-22 | Dashboard yorgunluğu seçili dönemin ortalaması (7/10/30 gün) ve uyku = dönemin gece ortalaması; Gözlem'de haftalık yük Yapılan / Planlanan; Hareket gelişimi listesi ve türüne göre gelişim penceresi (1RM + tonaj, tekrar kapasitesi, pliometrik puan, beceri); unutulan antrenman 10 dk'da sorulur, 15 dk'da son giriş saatinde kendiliğinden biter | `docs/gorevler/V32-donem-yorgunlugu-yuk-gelisim-unutulan-idman.md` |
| V26 | 2026-11-19 | Çok dil hazırlığı: dil listesi ve paketleri, İngilizceye düşme, `Intl` çoğul ve sayı, yasal metinler dil klasörlerinde, sözde dil taraması, iş listesi komutu, yerleşim akışı her dilde, uzun dillere CSS | `docs/gorevler/V26-cok-dil-hazirligi.md` |
| V25 | 2026-11-19 | Yasal metinlerin İngilizcesi (Terms of Use, KVKK Privacy Notice, Explicit Consent Notice, Account and data deletion; Privacy Policy Türkçeyle eşitlendi), `legal.html` iki dilde, son tarama | `docs/gorevler/V25-ingilizce-yasal-son-tarama.md` |
| V24 | 2026-11-19 | Lab sekmesi İngilizce: temeller, yorgunluk ölçümü, sinir sistemi dersleri, biyomekanik, hareket sayfası | `docs/gorevler/V24-ingilizce-lab.md` |
| V23 | 2026-11-19 | Gözlem sekmesi İngilizce (Plan & insights): takvim, gün paneli, ay özeti, uyarılar, 1RM, haftalık yük | `docs/gorevler/V23-ingilizce-gozlem.md` |
| V22 | 2026-11-19 | Antrenman sekmesi İngilizce (plansız/planlı oturum, plan düzenleyici, özet, dinlenme bildirimi ve Android kanal adları) | `docs/gorevler/V22-ingilizce-antrenman.md` |
| V21 | 2026-11-19 | Dil altyapısı; **İngilizce varsayılan**, Türkçe seçenek (Hesap ve ayarlar); ortak katman, Dashboard, Hesap, yasal kapı arayüzü İngilizce | `docs/gorevler/V21-dil-altyapisi-ingilizce.md` |
| V13 | 2026-11-17 | Plansız idman pixel arayüzü (liste, çoklu seçici, sürüklemeli kilo/tekrar/hız/ROM, ekipman görselleri, dinlenme ekranı, ses/titreşim, pixel özet), `ROM ≥ %90` e1RM, dambıl iki el tonaj, `ready` otomatik başlatma | `5366058` (Antigravity) |

---

## 8) Açık işler / yol haritası

**Herkese açmadan önce:**
- Firebase Blaze planına geç, 1 $ bütçe uyarısı kur, günlük Firestore yedeğini aç (7 gün saklama).
- Yasal (V20): `src/legal/meta.ts`'ye şirket adresi ve gizlilik e-postası; VERBİS kaydı (Türkiye'de veri sorumlusu temsilcisi); Google ile KVKK standart sözleşmesi + 5 iş günü içinde Kuruma bildirim; AB kullanıcısı alınacaksa GDPR m.27 temsilcisi; Play'de gizlilik ve hesap silme bağlantısı `legal.html#gizlilik` / `#silme` (İngilizce: `#privacy-en` / `#deletion-en`); metinleri hukukçuya kontrol ettir. Firestore günlük yedeği açılırsa saklama süresi Gizlilik Politikası Bölüm 8'e yazılır.
- Play Store (19 Kasım'da başladı):
  - Play Console hesabı açıldı: **kuruluş hesabı "wworks"**, PRWAGON LLC adına. Kuruluş hesabı olduğu için 12 test kullanıcısı / 14 gün kapalı test şartı yok.
  - Hesap kurulumu bitmeden "Uygulama oluştur" kapalı: (1) kuruluş web sitesi doğrulaması, (2) telefon doğrulaması (Google kuruluş ve kimlik belgelerini onaylayınca açılır).
  - Web sitesi: alan adı alınmayacak; `https://guza423.github.io/pump-mine/` Search Console'da URL öneki + HTML dosyası ile doğrulanıyor: `public/googlee79f34a5cab79898.html` (**silinmez**). Search Console'da Play Console'daki Google hesabı kullanılmalı (aynı hesapsa istek otomatik onaylanır). Google bu adresi kabul etmezse tek yol alan adı.
  - Hesap kurulumu bitti (web sitesi + telefon, 19 Kasım). Uygulama oluşturuldu; ilk AAB (1.0.0) **dahili testte** (`test1`). Uygulama incelenene kadar testçiler geçici adı görür: "app.performance.training (unreviewed)".
  - Paket adı `app.performance.training` kalıyor (önceki karar: güncelleme sürekliliği; mağazada yalnızca adreste görünür). İlk yüklemeden sonra değişmez.
  - **V27 bitti:** yayın anahtarı + `release.yml` (imzalı AAB), `USE_EXACT_ALARM` kaldırıldı (`SCHEDULE_EXACT_ALARM` + Hesap ve ayarlar'da izin uyarısı). Ayrıntı `docs/gorevler/V27-play-store-hazirligi.md`.
  - Yapıldı (19 Kasım): GitHub Secrets eklendi, AAB üretildi ve dahili teste yüklendi, Play App Signing SHA-1/SHA-256 Firebase'e eklendi (parmak izleri V27 dosyasında). Play'den kurmadan önce debug APK kaldırılır.
  - Google girişi Play sürümünde çalışıyor (20 Kasım). **Ders:** Play uygulama imzalama sayfasında birden çok anahtar olabilir (klasik, kuantum sonrası, önceki). Credential Manager ile Google girişi için her SHA-1'e Google Cloud › Credentials'ta web istemcisiyle aynı projede bir Android OAuth istemcisi gerekir. "Tüm sertifika parmak izlerini kopyala" ile hepsini al; Firebase'e eklemek tek başına yetmeyebilir. Hata belirtisi: `[16] Account reauth failed`. Parmak izleri V27 dosyasında.
  - **Mağaza sayfası hazır (V28, 20 Kasım):** `docs/PLAY-MAGAZA.md` (EN+TR ad, kısa/uzun açıklama, mağaza ayarları, Uygulama içeriği formlarının tüm cevapları, üretim adımları). Görseller `docs/play-store/` (ikon 512 RGBA, `en|tr/feature-graphic.png`, `en|tr/01…08-*.png` 1080×1920). Yeniden üretim: `node scripts/store-shots.mjs en|tr` (örnek veri, ham ekranlar `raw/`), sonra `node scripts/store-art.mjs`. Kullanıcı Play Console'a girecek.
  - **Logo (V31, 22 Kasım):** `scripts/brand-icons.py` (Pillow) → web/PWA ikonları (`icon.svg`, 192, 512, maskable 512, apple-touch), Android adaptive ön plan (logo ~%59, güvenli daire içinde) + eski ikonlar, adaptive arka plan `#100E1B`, Play ikonu `docs/play-store/icon-512.png`. Öne çıkan görsellerde logo var. Uygulama ikonunun değişmesi için Play sürümü **1.0.1** (`android/release.txt`); üretime 1.0.1 gönderilir.
  - Herkese açmadan önce kalan: Play Console'da mağaza sayfası ve formları doldurmak (`docs/PLAY-MAGAZA.md`), Firebase Blaze + bütçe uyarısı + günlük yedek, yasal adımlar (VERBİS vb.). Adres ve e-posta (`wworksof@gmail.com`) metinlerde (20 Kasım).
  - **V30 (22 Kasım):** `main`'e her kod push'u imzalı AAB'yi Play **dahili test** kanalına kendisi yükler (`release.yml`, secret `PLAY_SERVICE_ACCOUNT_JSON`; kurulum `docs/PLAY-MAGAZA.md` › 4b). Kullanıcı uygulamayı yalnızca Play'den günceller; debug APK yan yükleme değil, yedek. **Kurulum tamam (22 Kasım):** hizmet hesabı `play-upload@outmove-cd140.iam.gserviceaccount.com` (yalnız test kanallarına yayın izni), secret eklendi; ilk otomatik yükleme versionCode 5 başarılı. Sürüm adı `android/release.txt` (üretim sürümünde artırılır), versionCode iş akışının çalışma sayısı.
  - **Ders (25 Kasım):** Play sayfasında yalnız "Kaldır / Aç" çıkıp güncelleme görünmüyorsa telefonda GitHub'dan kurulmuş debug APK vardır. Debug APK'nin versionCode'u `android.yml` çalışma sayısı (25 Kasım: 70), Play AAB'ninki `release.yml` çalışma sayısı (11); Play kurulu sürümü daha yeni sanar, imza da farklı. Kontrol: Ayarlar › Uygulamalar › OUTMOVE › sürüm `0.7.x` = debug APK, `1.0.x` = Play. Çözüm: giriş yapıp eşitle, kaldır, Play'den kur.
  - **Ders (27 Kasım):** Play Console'da dahili testten başka bir **kapalı test kanalı "alpha"** var (22 Kasım, versionCode 5, 1.0.1) ve otomatik yükleme ona gitmez. O kanalın bağlantısıyla katılan testçi 5'te kalır, güncelleme görmez. Testçilere yalnız **Dahili test › Test kullanıcıları › Web'de katılın** bağlantısı verilir; katılım Play Store'daki aynı Google hesabıyla onaylanır. İki kanalda da sürüm adı 1.0.1 olduğu için telefondaki sürüm adından kanal anlaşılmaz.
  - **4 Aralık:** ilk inceleme gönderildi, ama **açık test** kanalı (versionCode 23, 1.0.1, 177 ülke + dünyanın geri kalanı). 4 Aralık'ta onaylandı. **5 Aralık: üretim sürümü incelemeye gönderildi.**
  - Play Console formları: mağaza sayfası (EN ana, TR ek), gizlilik `legal.html#privacy-en`, hesap silme `#deletion-en`, veri güvenliği, içerik derecelendirmesi, hedef kitle 18+, sağlık uygulaması beyanı (Fitness), inceleme için test hesabı.

**İstendi, ertelendi:**
- **Plan hatırlatması e-postası (V33):** kullanıcı "şimdilik sadece telefon" dedi. Gerekenler: Firebase Blaze, e-posta gönderici (ör. Trigger Email eklentisi + SMTP ya da bir e-posta API'si), zamanlanmış Cloud Function (planlı günden bir gün önce 20:00, kullanıcının saat diliminde), hesabı olanların `users/{uid}.email` adresi, ayarlarda ayrı anahtar ve gizlilik metnine ek.

**Önerildi, henüz istenmedi:**
- **WhatsApp içe aktarma:** yıllardır WhatsApp grubuna yazılan antrenmanlar. WhatsApp → Sohbeti dışa aktar → Medya olmadan → .txt → uygulama biçimine çevir.
- **Drive yedeği:** haftalık otomatik JSON yedeğini Google Drive'a alma.
- **Ad kontrolü:** OUTMOVE için alan adı ve TÜRKPATENT marka kontrolü.
- **Yeni diller:** hazırlık bitti (V26). Kullanıcı "bir iki dil" ekleyecek; hangileri henüz söylenmedi. Yöntem `AGENTS.md` › Dil › "Yeni dil ekleme". Arapça yapılmayacak (yalnız Latin alfabeli diller).

**Dil (V21'den itibaren, sekme sekme):**
- **Dil geçişi bitti** (V21–V25): uygulamanın tamamı ve yasal metinler İngilizce (varsayılan) ve Türkçe.
- İngilizce yasal metinler de hukukçu kontrolüne girmeli (Türkçelerle birlikte). Play Store İngilizce girişinde gizlilik `legal.html#privacy-en`, hesap silme `#deletion-en`.

**Tasarım (pixel):**
- **Pixel geçişi bitti.** V13–V13.1 plansız idman; V14 Dashboard + alt sekme çubuğu; V15 alt pencereler, Antrenman sekmesi, planlı oturum, plan düzenleyici; V16 Gözlem; V17 Lab + kalan ikonlar.
- İleride istenirse: Lab için kare kare sprite animasyonları (retro oyun karakteri gibi), ayrı iş.

**Teknik borç:**
- Claude prototipi (`reference/v09/`) V10–V12'nin gerisinde: şablonlar, varsayılan hedef ve eski sekmeler hâlâ orada. Yeni bir referans gerekirse önce V12'ye göre güncellenmeli. V10'dan beri görev dosyaları referansa göre önceliklidir.
- Eski çok günlü program belgeleri bölünmeden plan olarak listeleniyor (V12 kararı). Gerekirse ileride tek günlük belgelere bölünebilir.

---

## 9) Karar günlüğü

| Tarih | Karar | Gerekçe |
|---|---|---|
| 2026-10-20 | CNS anlatıcısı telefon uygulamasına dönüşecek, ayrı proje | Kullanıcı isteği |
| 2026-10 | Kodlamayı Codex yapar; Claude tasarlar ve görev yazar | Kullanıcı isteği; telefonda APK olsun |
| 2026-10 | Sunucusuz başla: web/PWA + Capacitor APK, GitHub Actions'ta derleme | Android Studio gerekmesin |
| 2026-10 | PR yok, doğrudan `main`'e push; her görevin başında `git pull`, sonunda test + build | Kullanıcı PR ile uğraşmak istemiyor |
| 2026-10 | Eğitim platformundan son kullanıcı uygulamasına; tek sayfaya sığan ekranlar | Kullanıcı isteği |
| 2026-10 | Doğruluk önce: hız → RIR yükten bağımsız; yorgunluk modeli yeniden kuruldu | "Önemli olan tüm sürecin doğruluğu" |
| 2026-10-25 | Sabit debug imza anahtarı repoda | APK güncellemesi "yüklenmedi" hatası veriyordu |
| 2026-11-03 | Bulut: **Firebase** (Railway ve Supabase yerine), Google + e-posta, misafir modu sonra bağlanır | Kendi sunucu/auth/senkron yazmak gerekmez; çevrimdışı senkron hazır; ücretsiz kota yeterli |
| 2026-11-03 | Görev dosyaları zip değil, doğrudan repoya | Kullanıcı: "ya bu ne ya…" |
| 2026-11-06 | Ad **OUTMOVE**. MOVEOUT taşınma uygulamalarıyla, REZERV aynı adlı fitness uygulamasıyla çakışıyordu. Paket adı ve veritabanı adı değişmez. | Her türlü antrenmanı kapsayan, tek kelime |
| 2026-11-06 | Google Analytics başlatılmaz | KVKK; ayrı rıza gerekir |
| 2026-11-14 | Android tema kökü düzeltildi; tüm temalar koyu; dikey kilit | Beyaz şerit = beyaz splash teması + erken `EdgeToEdge` |
| 2026-11-14 | Varsayılan hedef ve hazır şablonlar yok; uygulama boş başlar | Kullanıcı isteği |
| 2026-11-14 | Sade ekran **yalnızca plansız** antrenmanda; hız + RPE sistemi aynen kalır; canlı geri sayımlı bildirim | Kullanıcının seçimleri |
| 2026-11-15 | "Antrenman türü" → **antrenman planı**; program katmanı kalkar; Programlar → **Gözlem** takvimi | "Antrenman planı varken programlara ihtiyaç yok" |
| 2026-11-15 | Takvim: haftalık tekrar + tek gün; sekme adı "Gözlem"; grafikler takvimin altına | Kullanıcının seçimleri |
| 2026-11-15 | "Bugün" → **Dashboard** | Kullanıcı isteği |
| 2026-11-15 | Öğrenme hedefleri: 4 aşama + 28 beceri hareketi, deneme + kalite kaydı | "Sadece performans değil, istediğim hareketi öğrenmeyi planlayayım (kip-up)" |
| 2026-11-15 | Planlar `programs` koleksiyonunda, her plan ayrı belge | Firestore kuralları değişmesin; cihazlar arası çakışma olmasın |
| 2026-11-16 | **Kayıt kuralı:** her konuşma, karar ve prompt repoya; hangi AI olursa olsun | Kullanıcı: "her şey her zaman repoya kaydolsun, promptlar repoya gitsin ekrana yazılmasın" |
| 2026-11-17 | **Pixel arayüz** (Press Start 2P yalnızca büyük sayılarda, geri kalan Pixelify Sans); küçük tuş yok, kontroller sürüklemeli; her adımda ses + titreşim + efekt. Önce plansız idmanda (V13), sonra tüm sekmelerde (V14) | "komple tüm uygulama biraz böyle pixel art gibi olsun … küçük tuşlara basarak kontrol etmek istemiyorum" |
| 2026-11-17 | Plansız idmanda RPE çipleri kalkar; RPE ve RIR son tekrar hızından gelir (2026-11-14 kararını değiştirir) | Konseptte onaylandı; set kutucuğunda RPE hızdan gösterilir |
| 2026-11-17 | Sete **ROM** (%10–100, varsayılan 100) eklenir; **ROM < %90 olan set e1RM'e girmez** | Kullanıcı: "o set rom %100 kaçtı onu puanlayalım"; yarım tekrar 1RM tahminini şişirir |
| 2026-11-17 | Dambılda tonaj iki el (`kg × tekrar × 2`); adı `Tek ` ile başlayanlar ×1 | Dambıl kilosu tek el giriliyor |
| 2026-11-17 | Plansız idman: hareket listesi + çoklu seçim + İdmanı başlat / bitir; başlatılmazsa set ekranı açılınca ya da set kaydedilince süre kendiliğinden başlar ve bildirim çıkar | Kullanıcı: "unutsak bile … idman süresini başlatmış ol" |
| 2026-11-17 | Pixel stillerinde sınıf adları `px-` önekli olur; global CSS'te tek başına tanımlı bir adı kullanmak yasak (`pixel-classes.test.mjs` denetler) | V13'te global `.sl` listeyi 30 px'e sıkıştırdı |
| 2026-11-17 | **Dengeli pixel dozu:** Press Start 2P yalnızca büyük sayılarda ve büyük düğmelerde, yalnızca 8'in katı boyutlarda; başlıklar Saira, metin ve küçük sayılar IBM Plex Sans; Pixelify Sans kalkar | Kullanıcı: "yazılar okunmuyor … daha düzgün pikseller olsun"; "dengeli doz kalsın" |
| 2026-11-17 | Plansız set düğmesi `SET n BİTTİ`, rengi son tekrar hızının rengi; dinlenme sürerken düğme yerine dinlenme çubuğu (iptal büyük sayaçtan) | Kullanıcı isteği |
| 2026-11-17 | Pixel dil tüm uygulamaya yayılacak: **yalnızca stil değişir, her özellik ve akış korunur**; sekme sekme, önce tuvalde tasarım | Kullanıcı: "herşey korunucak … sadece stil değişicek" |
| 2026-11-18 | Silme düğmeleri 1 sn, İDMANI BİTİR / HAREKETİ BİTİR 0,5 sn **basılı tutulur** (`HoldButton`). "Emin misin" adımları kalktı; klavye/ekran okuyucu basılı tutmadan çalıştırır | Kullanıcı: "hemen basar basmaz çalışmasın … basılı tutulması gerektiği belli olsun" |
| 2026-11-18 | Kilo/tekrar barları (set ekranı ve plan ayarları) **göreli** sürüklenir: dokunmak değeri değiştirmez; parmak bardan uzaklaştıkça hassaslık 1/2, 1/4, 1/8 | Kullanıcı: "dokundumuz yere ışınlanmasın … youtube dan videoyu ileri yada geri sarmak gibi" |
| 2026-11-18 | Hareket "bitti" olarak işaretlenebilir (`item.done`); yeni set kaydı işareti kaldırır. `fx.motion` varsayılanı açık | Kullanıcı: "hareketi bitir tuşu", "o tam şekilde koyalım" |
| 2026-11-18 | Cihaz "animasyonları azalt" diyorsa set inişi uçmaz, yeni kutucuk yerinde yanıp söner, dinlenme ekranı 650 ms sonra açılır. Hesap'taki **Animasyonlar** anahtarı (`fx.motion`, varsayılan kapalı) sistemi geçer. `cns.css`'teki genel azaltma kuralı `.px` ekranlarına dokunmaz | Kullanıcı: "set gridine yerleşiyordu. O yok şuan"; kod sağlamdı, cihazın azaltma ayarı animasyonu tamamen kapatıyordu |
| 2026-11-18 | Plan ayarlarında sayılar elle yazılmaz, set kaydı gibi **sürüklenir**; hareket seçilince ayar penceresi kendiliğinden açılır; not için hazır "nasıl yapılacak" seçenekleri | Kullanıcı: "tekrar tıklayıp doldurmayım", "setleri kaydeder gibi", "ihtimaller listesi" |
| 2026-11-18 | Geçmiş özetinde set ayrıntısı salt okunurdur (silme yok); kas bölümü bu antrenmanda çalışan kasları ve haftalık durumu uyarılarla gösterir | Kullanıcı: "detayı görebileyim", "o bi ifade vermio … uyarılan kaslar" |
| 2026-11-18 | Makine/kablo ağırlık yığını, bar plakaları ve pim **temsilidir**: kaydedilen ve hesaba giren tek şey girilen kilo. Salona göre plaka değeri ya da pim numarası tutulmaz | Kullanıcı: "plaka zaten göstermelik. Önemli olan bizim verdimiz sayı … pim sırası falan … O temsili biraz" |
| 2026-11-18 | Yorgunluk ölçerde iki görünüm: **Şu an** (kayıtlar + uyku) ve **Simülasyon** (kaydırıcılar). Kaydırıcıya dokununca ibre simülasyona geçer, "Şu an" ile geri döner | Kullanıcı: "bar hiç hareket etmio artırıp azaltsamda"; ibre yalnızca kayıtlardan gelen değeri gösteriyordu |
| 2026-11-18 | Lab animasyonları pixel'e **boyanarak** geçer (seçenek 2): aynı çizim ve hareket, pixel palet, keskin kenar, kare uç, parlama yok; Lab'da sinir sinyali mavi. Kare kare sprite ileride ayrı iş | "sadece stil değişicek"; animasyonların öğrettiği her şey korunur |
| 2026-11-18 | Ortak `Icon` bileşeni, `PxIcon`'da karşılığı olan ikonu pixel çizer (boyut 12/18/24'e yuvarlanır) | Bütün uygulamada ikon dili tek |
| 2026-11-18 | Veri sorumlusu **PRWAGON LLC**. Yasal metinler `src/legal/texts/*.md` tek kaynaktır; uygulamada pencere, webde `legal.html` olarak açılır. Yer tutucular `meta.ts`'de; EIN ve kişisel bilgi depoya yazılmaz | Kullanıcı: "firma adı prwagon llc", "çok detaylı koy başa iş almayak"; depo herkese açık |
| 2026-11-18 | İlk açılışta kabul kapısı: Kullanım Koşulları **kabul edilir**, aydınlatma yalnızca **okundu** işaretlenir; açık rıza ayrı metin ve ayrı beyanla yalnızca hesap açarken istenir (rıza v2). `LEGAL.VERSION` yalnızca önemli değişiklikte artar | KVKK İlke Kararı 2026/347 (aydınlatma ve açık rıza ayrı; aydınlatmaya onay istenmez); GDPR m.7 ve m.9 |
| 2026-11-18 | Açık rızayı geri almak bulut kayıtlarını siler, e-posta hesabı kalır ve kayıtlar cihazda misafir olarak devam eder; misafir cihaz verisini tek düğmeyle silebilir | Rızanın geri alınması verilmesi kadar kolay olmalı (GDPR m.7/3); hesap silme ayrı ve daha sıkı kalır |
| 2026-11-18 | Animasyonlar yalnızca `transform`/`opacity` ile ve daha çok adımla oynar; dinlenmede ekran saniyede 1 çizilir | Kullanıcı: "animasyonlar bir tık kasio gibi" |
| 2026-11-19 | **Dil seçeneği; varsayılan İngilizce** (telefon dili ne olursa olsun), Türkçe seçilebilir. Seçim cihazda saklanır. Çeviri sekme sekme (V21 altyapı + Dashboard + Hesap, V22–V25 kalanlar) | Kullanıcı: "İngilizce ile başlayalım ve asıl default dil olsun … Ayarlardan dil seçeneği olsun" |
| 2026-11-19 | Kaynak metin Türkçe kalır ve sözlük anahtarıdır (gettext yöntemi); veri (kas, hareket, gün adı) Türkçe saklanır, yalnızca ekranda çevrilir | Mevcut kayıtlar ve testler bozulmaz; dil değişince geçmiş veri de doğru dilde görünür |
| 2026-11-19 | "Hesap ve yedek" penceresi **Hesap ve ayarlar** oldu; dil seçici en üstte, etiketi iki dilde (`Language · Dil`) | Dil bir ayar; yanlış dilde kalan da bulsun |
| 2026-11-19 | **Yalnızca Latin alfabeli diller** eklenecek (Arapça ve sağdan sola diller yok). Yeni dil = dil satırı + sözlük + (isteğe bağlı) hareket adları + yasal metinler; eksik metin İngilizce görünür | Kullanıcı: "arapça yapmayız sadece latin alfebeler … sonra bir iki dil daha eklemek isterim" |
| 2026-11-19 | Yasal metinlerin İngilizcesi ayrı metinler (`*-en.md`), Türkçeyle bölüm bölüm aynı. Türkiye'deki kullanıcı için Türkçe, diğerleri için İngilizce metin esas; KVKK Aydınlatma'nın İngilizcesi bilgi amaçlı çeviri. `LEGAL.VERSION` ve `CONSENT_VERSION` artırılmadı (içerik anlamca değişmedi, kullanıcılar kapıyı yeniden görmez) | V25 görev dosyası; kullanıcı: "onada bitsin sona" |
| 2026-11-19 | İngilizce adlar: sekmeler Dashboard · Workout · Insights · Lab; Plansız antrenman → **Quick workout**; hesap silme onayı **DELETE** | Kısa ve doğal İngilizce; "Free workout" ücretsiz gibi okunuyordu |
| 2026-11-19 | Play Store: PRWAGON LLC adına kuruluş hesabı "wworks"; kuruluş web sitesi olarak alan adı yerine GitHub Pages adresi (`guza423.github.io/pump-mine/`) doğrulanacak | Kullanıcı: "github syafasıın verelim ya üff uraşmiyim github linki iyidir" |
| 2026-11-19 | Play Store: `USE_EXACT_ALARM` kaldırıldı, `SCHEDULE_EXACT_ALARM` kullanılır (izin yoksa gecikmeli alarm). Play AAB'si ayrı iş akışında (`release.yml`), yükleme anahtarı GitHub Secrets'ta; paket adı değişmedi | Play politikası `USE_EXACT_ALARM`'ı yalnızca çekirdek işlevi alarm/takvim olan uygulamalara veriyor; anahtar herkese açık repoya giremez |
| 2026-11-22 | Yeni logo: piksel halter + "seviye atla" oku (kullanıcı 3 seçenekten C'yi seçti: "3 iyi"). Kaynak `scripts/brand-icons.py` içindeki 32×32 ızgara; bütün ikonlar oradan üretilir | Eski şimşek ikon piksel temaya uymuyordu; kullanıcı "münhasır ve güzel, pixel art" istedi |
| 2026-11-21 | Planlı oturum da plansızın pixel set ekranını kullanır; eski planlı görünüm (`SessionView2`) silindi. Ayrı RPE çipleri yok: RPE son tekrarın hızından gelir. Hedef ve not ek yükseklik almadan set kutusu başlığında ve üst satırda | Kullanıcı: "Planlamış idmanı seçince ekran bu hala"; her telefonda kaydet düğmesi kaydırmadan görünmeli |
| 2026-11-22 | Test dağıtımı Play dahili test kanalından: her kod push'u AAB'yi otomatik yükler; debug APK telefona kurulmaz | Kullanıcı: "direkt play stora atsak hemen ordan indirip denesem bundan sonaki her güncellemeyi"; debug ve Play imzaları farklı, aynı paket yan yana kurulamaz |
| 2026-11-17 | Pixel'e geçiş bir **tema katmanıyla** yapılır (`px-theme.css`, kök sınıf `.pxt`): var olan DOM ve kimlikler aynen kalır, yalnızca görünüm değişir. Yeni pixel bileşenleri `pixel.css`'te `px-` önekiyle yazılır | "sadece stil değişicek"; testler ve akışlar bozulmasın |
| 2026-11-22 | Dashboard yorgunluğu **seçili dönemin ortalaması**: son 7 gün varsayılan, 10 ve 30 gün seçilebilir (cihazda saklanır). Antrenman payı dönem boyunca saatlik skorun ortalaması; toparlanma süresi şimdiki yükten | Kullanıcı: "son 7 gün baz alınsın hep … istersek son 10 gün ve son 30 günde seçelim"; anlık skor dünkü seansa çok bağlıydı |
| 2026-11-22 | Uyku girişi **dönemin gece ortalaması** (`checkins.span`); her gece ayrı girilmez. Puan eski ölçekle (`sleepPts(ort, ort, 3)`), bilinmeyen gece varsayılmaz. Ortalamadan gelen değere "dün gece" denmez | "o hafta günlük ortalama kaç saat uyuduğumuzu girelim her günün uykusu değil" |
| 2026-11-22 | Haftalık yük ikiye ayrıldı: **Yapılan** (Pazartesi'den şu ana) ve **Planlanan** (bu takvim haftasının planı); bu hafta plan yoksa Planlanan kapalı | "bir yapılan weekly load bide planned weekly load … planı olmayanlar için o buton deaktif" |
| 2026-11-22 | Hareket gelişimi grafik değil düğme: yapılmış bütün hareketler, son 20 gün belirgin, eskiler soluk + son tarih; harekete göre ölçü (1RM + tek seans tonajı; ek yüksüzde tekrar kapasitesi; pliometrik puan; beceride tutuş ve temiz oran). Pliometrik puan göreli ölçek, 75 kg referans | "direkt böyle chart olmayacak … plyometrics'te … ağırlık var mı yok mu bunları bir skala yapacağız"; vücut ağırlığı tutulmuyor, pliometrikte süre kaydı yok |
| 2026-11-22 | Unutulan antrenman: 10 dk giriş yoksa bildirim + titreşim ve "Hâlâ orada mısın?", 5 dk daha cevap yoksa **son giriş saatinde** biter ve kayda `autoEnd` yazılır; set yoksa kayıt açılmaz, oturum hazıra döner | Kullanıcı isteği; bitiş saati son giriş olunca süre ve yorgunluk doğru kalır, boş kayıt oluşmaz |
| 2026-12-02 | **Hareket özellikleri (V46):** her hareketin ağırlık seçicisi (plakalı bar / makine-kablo / dambıl / vücut ağırlığı + kg / düz), türü (klasik / izometrik / pliometrik; yalnız özel harekette seçilir) ve ölçümü (tekrar|temas / süre) `src/lib/data/exattrs.ts`'den gelir. Kütüphanede varsayılan ekipmandan (Smith, EZ, trap bar plakalı bar); kullanıcı değişikliği `settings › exAttrs`'e, özel harekette belgeye. Süreli klasik set izometrik kuralıyla (`iso, timed`), süreli pliometrikte temas sn × 2 tahmin | Kullanıcı: Smith shrug'da ağırlık simgesi yok; pogo bazen süreyle; neck curl vücut ağırlığıyla işaretlenemedi |
| 2026-12-02 | **ROM, tükeniş ötesi, RIR (V46):** tonaj ve zor set hacmi ROM payıyla (`romF` = ROM/100, en az 0,1); yorgunluk ROM'dan etkilenmez. Zar zor basılı tutulunca "Tükeniş ötesi" (+"Kısmi tekrar") etiketi; yorgunlukta set ağırlığı 2,0 (tükeniş 1,6). Ay özetinde ort. RIR; RPE kayıtta yoksa hızdan (`setRpe`) | Kullanıcı: yarım formla tam form aynı hacim olmaz; grind basılı tut; "avg RPE 0" |
| 2026-12-23 | **Haftalık kademe (V54):** kas başına haftalık zor set 1–5 korur, 5–10 büyütür, 10–20 en iyi, 20+ yüksek; "az/eksik/fazla" yerine bu adlar, 20+ altın. Haftalık yük penceresi ‹ › ile geçmiş haftalar (Pazartesi–Pazar) | Kullanıcı: "bir set bile kası korur, demoralize edecek bir şey yazmayalım … geçen hafta ne yaptım görebilelim"; Bickel 2011, Spiering 2021, Schoenfeld 2017, Pelland 2026 |
| 2026-12-23 | **Plansız sembol (V54):** `Session.sym`; özette ve süren idmanda gizli düğme, her basış 7 şekil × 5 renkten rastgele (anlamlı renkler yok, aynısı arka arkaya yok); planlının sembolü planınki | Kullanıcı: "bir tuş olsun, rastgele seçsin, kurallar dahilinde" |
| 2026-12-23 | **Sayaç hazırlığı (V54):** 5 sn hazırlık sayılmaz; 0'da BAŞLA sesi + titreşim; hazırlıkta dokunmak iptal. Sayaç sesleri tınıyla ayrılır (kayan üçgen, tıkırtı, kayan ıslık, kısık çan, arpej) | Kullanıcı: "−5'ten başlasın … sesler birbirine çok karışıyor" |
| 2026-12-12 | **Mobilite (V53):** yeni tür `mobilite` (kilo ve efor yok, tekrar ya da süre; zor set, yorgunluk, tonaj, 1RM ve planlanan yük dışı; plan hedefi 2 set × 8–10 tekrar ya da 30–45 sn) ve başka türdeki hareketler için `mob` etiketi; "Mobilite" filtresi ikisini birlikte gösterir. Ayak eversiyon/inversiyon ve ayak pompası mobilite; relevé ve içe dönük calf raise kuvvet + etiket; Lu raise ve toe raise (tibialis raise) zaten vardı, etiketlendi ve aramada bulunur | Kullanıcı: "mobilite olan hareketleri de işaretleyelim mi … bir sürü mobilite hareketi ekle … şu anki kategoriye uyuyorsa onları da ekle" |
| 2026-12-12 | **Google araması (V53):** bütün hareketlerin bilgi penceresinin başında "Google'da ara: <ad>" (dil neyse o addır); bilgi düğmesi pencereyi açmaya devam eder | Kullanıcı: "istersek infoya basınca direkt Google araması yapsın"; "istersek" seçenek olarak okundu |
| 2026-12-09 | **Süreli set sayacı (V52):** izometrik ve süreyle ölçülen her harekette SET BİTTİ'nin solunda saat; planlı sette süre hedefinden geri (hedef dolunca + ile devam), plansızda ve ısınmada ileri sayar; her 10 sn titreşim + öteki seslerden çok kısık sinüs tonu; ✕ iptal, DURDUR geçen saniyeyle seti kaydeder | Kullanıcı: "planlanan set ise geri doğru saysın, quick set ise ileri … her 10 sn titresin … çok daha kısık … başka bir ses tonu … durdurunca direkt seti de kaydetmiş olacak" |
| 2026-12-09 | **PUMP kilo/tekrarsız (V52):** PUMP seçilince kilo, tekrar ve hız yok; 0,9 kas payı, yorgunluk tükenişe giden set (RIR 0), tonaj ve 1RM dışı. Eski kilolu PUMP setleri eskisi gibi | Kullanıcı: "tıpkı drop gibi pump stilinde de ağırlık ve tekrar önemli değil"; hileli tekrar tükenişe kadar gider, kısmi/yardımlı tekrar kadar ağır sayılmadı (tükeniş ötesi değil) |
| 2026-12-09 | **Smith barı 0 kg (V52):** plaka hesabında Smith barı 0 kg, geçmişsiz Smith hareketi 0 kg'dan başlar | Kullanıcı: "Smith machine boş ağırlığı 0 kg'dır, bar ağırlığı yoktur" |
| 2026-12-09 | **Kas şeması yakınlaştırma (V52):** iki parmakla 1–5×, yakınken tek parmakla gezdirme, çift dokunuş / ↺ sıfırlar; yakın değilken tek parmak sayfayı kaydırır | Kullanıcı: "zoom yapılabilsin iki parmakla, ayrıca gezdirebilelim" |
| 2026-12-09 | **Zaman aşımı etiketi (V52):** kendiliğinden biten idman geçmişte ve Gözlem gün panelinde "⏱ Zaman aşımı · OUTMOVE bitirdi" | Kullanıcı: "kendisinin sonlandırdığını ve zaman aşımına uğradığını belirtsin idman kayıtlarında" |
| 2026-12-06 | **Play sürüm notu (V50):** `release.yml` notu `docs/play-store/whatsnew/whatsnew-en-US` ve `-tr-TR`'den alır (yoksa ya da 500 karakteri aşarsa durur). Not uygulamayı kullanana yazılır: ekrandaki adlar, sürüm kodu / dosya / "kullanıcı istedi" yok, her dil kendi metni; kullanıcıya görünen her değişiklikte aynı committe yeniden yazılır (`AGENTS.md` › Her görevin sonunda › 10) | Kullanıcı: "sanki bana yazarmışsın gibi güncelleme notu yazıyorsun, Play Store'da paylaşıyor, öyle olmaz"; commit başlığı İngilizce nota da Türkçe gidiyordu |
| 2026-12-06 | **Türkçe mağaza sayfası (V50):** tr-TR girişi Play Console'a eklenmemişti; Türkçe kullanıcı İngilizce metnin makine çevirisini ve İngilizce görselleri görüyordu. Kendi Türkçe metnimiz + `tr/` görselleri eklenecek (kullanıcı, Play Console) | Kullanıcı: "bu ne, Türkçe yazıyor Play Store'da şu an, onu düzeltelim" |
| 2026-12-06 | **Set tarzı (V49):** set ekranında 1RM kutusu yerine TARZ; basılı tutunca yukarı 4 raflı çekmece (alttan ODAK, PUMP, YÜK, DROP), parmak hangi rafta çekilirse o. Her set boş başlar; seçilmezse eskisi gibi. Renk: ODAK turkuaz, PUMP limon, YÜK turuncu, DROP mor; set kutucuklarında tarzın rengi. "pump" Türkçede de PUMP | Kullanıcı: "Basılı tutup hangi seçenekte ya da rafta elimizi çekersek o seçilmiş olacak", "her set default başlasın hiçbir şeysiz", "pump pompa değil" |
| 2026-12-06 | **Set tarzı kazanımı (V49):** ODAK × 1,1 (içsel odak: Schoenfeld ve ark. 2018 dirsek fleksöründe %12,4 / %6,9, bacakta fark yok; Calatayud ve ark. 2016 aktivite %20–60 1RM'de artar, %80'de artmaz), PUMP × 0,9 ve 1RM dışı (hile tekrarında yük momentumla/yardımcılarla), YÜK × 1 | Kullanıcı: "odaklı yapınca kas kazanım puanı yüksek oluyor"; küçük ve bölgeye bağlı etki, temkinli çarpanlar |
| 2026-12-06 | **DROP (V49):** kilo ve tekrar kaydedilmez; set sayısında 1, kas payında 2 (Ozaki 2018, Fink 2018: tek drop set ≈ 3 normal set büyümesi; Sødal 2023 meta-analizi: benzer büyüme ½–⅓ sürede), yorgunlukta 2 tükeniş ötesi set (Sports Medicine – Open 2026 meta-analizi: RPE, laktat, nöromüsküler yorgunluk belirgin yüksek); 1RM ve tonaj dışı | Kullanıcı: "ağırlığın bir önemi kalmasın sadece beyond failure olsun … set sayılacak … gerçek bilimsel verilerle" |
| 2026-12-06 | **Isınma seti sayılmaz (V49):** ısınma setleri hareket listesi, özet, geçmiş, süren idman şeridi, Insights ve bildirimlerde hiçbir set sayısına girmez | Kullanıcı: "7 set yazıyor, içine giriyorum 2'si warm up … olmaz öyle" |
| 2026-12-06 | **Elle 1RM (V49):** Insights › Hareket gelişimi › En iyi 1RM'ye dokununca kg alanı, basılı tutarak kayıt (0,7 sn), mini kalem + "elle · tarih"; OUTMOVE'un hesapladığı daha yüksekse hesaplanan görünür. `settings › manual1rm` | Kullanıcı: "dış kaynaktan hesaplamış olabiliriz … basılı tutacağız kayıt için", "OUTMOVE hesapladığı daha yüksekse OUTMOVE hesaplanan yazsın" |
| 2026-12-06 | **Çöp kutusu (V49):** seti olan idman silinince 30 gün çöp kutusunda (`trashedAt`), Ayarlar › Çöp kutusu'ndan geri getirilir ya da basılı tutarak kalıcı silinir; süre dolunca kendiliğinden silinir. Setsiz idman ve **planlar doğrudan silinir** | Kullanıcı: "dalgınlık olup silebiliriz", "silinen planlar bitsin gitsin" |
| 2026-12-06 | **Yarım setlerin kaynağı (V49):** idman özetinde kasa basınca hareket başına set → pay × rol (ana 1, yardımcı ½, dengeleyici ¼); haftalık yük değişmedi | Kullanıcı: "o set sayısına basınca yazsın hangi hareketlerden ön omuza yarım setler geldi" |
| 2026-12-04 | **Hata kartı (V48):** ekran, pencere ya da kök çizilirken hata olursa siyah ekran yerine hata kartı: metin + ekran + bileşen adları, Geri dön, Yeniden yükle; son hata `localStorage['outmove.lastError']` | Kullanıcı: "Antrenman düzenle diyince siyah ekran veriyor, öyle kalıyor" (kök neden henüz bulunamadı) |
| 2026-12-04 | **Plan sıralama (V48):** plan düzenleyicide hareket ~0,4 sn basılı tutulup sürüklenir; Yukarı/Aşağı düğmeleri de kalır | Kullanıcı: "planda seçtiğimiz hareketlerin yerini sırasını basılı tutup değiştirebilelim" |
| 2026-12-04 | **Haftalık yük sayısı (V48):** yapılan haftalık yükte sağda kaç zor set (durum rengiyle) ve altında plan sayısı; LOW/NONE yazısı kalktı | Kullanıcı: "yapılan set kalabilir. Ama kaç set yapıldıysa. Ya da planda yapılacaksa" |
| 2026-12-04 | **Grind basılı tutma (V48):** köşede mor + işareti; basılı tutarken 0,6 sn'de dolan mor dolgu, titreyen çerçeve, yükselen tık | Kullanıcı: "basılı tutulabildiğini unutmayayım … basılı tutulabilir bir animasyon olsun hissedelim" |
| 2026-12-04 | **Sekme sesi (V47):** Dashboard, Gözlem ve Lab'a geçişte de kısa 8-bit üç nota (her sekmenin kendi akoru, `TAB_NOTES`); Antrenman'ın sesi ve görsel geçişi aynı | Kullanıcı: "antrenmana basınca güzel bir ses çıkıyor, diğerinde de çıksın" |
| 2026-12-04 | **Sembol renkleri (V47):** takvim/hafta sembolleri yalnız birbirinden çok uzak tonlar: planlar macenta → turkuaz → turuncu, plansız limon, beceri mavi. Yeşil ve mor çıktı (yeşil yapıldı rengine, mor macentaya yakın). Renk az, çeşit şekille (6 × 3 = 18). Test: semboller arası CIELAB ΔE > 60, anlamlı renklere > 40 | Kullanıcı: "çok yüksek kontrastlı, gözüm çok hızlı ayırt edebildiği renkler tercih olsun her zaman" |
| 2026-12-04 | **Kütüphane ikizi (V47):** özel hareketin adı (Türkçe, İngilizce ya da bilinen diğer adı) kütüphanedekiyle aynıysa seçicilerde yalnız kütüphanedeki görünür, son yapılma tarihi ona geçer; kayıtlar değişmez. + ile eklerken kütüphanede varsa o seçilir. Özel hareket seçicide kendi türü ve ekipmanıyla (izometrik filtresinde görünür) | Kullanıcı: "reverse plank her zaman bizim kütüphanemizde olsun" |
| 2026-12-04 | **Pliometrik ekranı (V47):** pliometrik izometrik gibi: kilo (VA + kg) ve süre sürgüyle, efor yerine son tekrarların kalitesi; varsayılan ölçüm süre, temas ritimden tahmin. Tuşlu (− +) giriş kalktı; temas seçilirse temas sürgüsü | Kullanıcı: "tuşlarla hâlâ seçiliyor … süre seçilmesi gerekiyor. Tıpkı izometrik imiş gibi davranacak" |
| 2026-12-02 | **Takvim ve özet (V46):** idman özetinde tek antrenman hedefi kas başına 3–15 zor set (haftalık 10–20 ayrı). Plansız antrenman sembolü limon yeşili, beyaz kullanılmaz. Plan düzenleyicide haftalık gün tuşları basılı tutulur. Yapılan antrenman yapılmamış plana sürükle-bırakla sayılır (`linkSessionToPlan`, yalnız ad ve plan bağlantısı). Açılışta veriler gelene kadar açılış ekranı; hesaplı cihazda boş yerel veri gösterilmez (`outmove.acct`) | Kullanıcı istekleri 1–8 |
| 2026-11-29 | **Kas haritası görseli (V45):** Kaslar sekmesi figürü kullanıcının kendi ürettiği düz kas haritasından (`reference/kas-haritasi.png`) `scripts/body-map.py` ile üretilir: kas bileşenleri tohum listesiyle ayrıntılı kas koduna bağlanır, 2 × 2 piksel bir hücre (122 × 267), aynalanır. Görsel değişirse betik yeniden çalıştırılır, tohumlar gerekirse güncellenir | Kullanıcı: "3 resim gibi yapak. direkt"; görseli kendisi üretti |
| 2026-11-29 | **Kas haritası stili:** düz (flat) önden / arkadan figür, izometrik değil, hafif piksel (94 × 252 hücre). Kaslar koyu kırmızı, aralarındaki çizgiler ve siluet deri rengi. Referans görseller kopyalanmaz; kendi çizimimiz (`scripts/body-map.py`). Konseptler Design tuvalinde | Kullanıcı: "3 resim gibi yapak. direkt. hafif pxiel art effekt koy … isometric olmasın" |
| 2026-11-29 | **Kaslar sekmesi (2D):** Lab'a 03 Kaslar. Figür 2D piksel (ön / arka; 3D değil, kullanıcı: "2 d daha havalı"), 60 × 130 hücre, `scripts/body-map.py` üretir. 52 ayrıntılı kasın 41'i çizili, 11 derin kas üstteki kas seçilince çip. Seçilen kaslara vuran hareketler: önce kapsadığı seçili kas sayısı, sonra toplam pay, sonra son yapılan | Kullanıcı: "kaslar sekmesi … tüm kaslarını seçecek bir hareketler seçecek" |
| 2026-11-28 | **Sesler, izometrik, son yapılanlar:** Her bildirim olayına ayrı ve kısa (≤0,17 sn) 8-bit ses: dinlenme bitti "ti-ding", uyarı aşağı inen iki nota, telefona dön çift bip, plan hatırlatması tek ding; kanallar `-8b` kimliği aldı. Yeni tür **izometrik**: set kilo × süre (sn) + efor (ne kadar yandı); zor sete sayılır, tonaja ve 1RM'ye girmez; saf tutuşlar (plank, duvar oturuşu, dead hang …) bu türe taşındı. Hareket listelerinde daha önce yapılanlar son yapılandan eskiye en üstte | Kullanıcı: "bildirim sesi … çok hızlı bitsin", "her çıkan ses birbirinden ayrı", "izometrikler … süre ve kilo", "son kullanmış olduğum egzersizler hep en öne çıksın" |
| 2026-11-27 | **Geçmişe kayıt:** Gözlem'de geçmiş gün seçilince o güne plansız ya da kaçırılan planla antrenman kaydedilir; dinlenme ekranı ve sayacı yok, set hemen kaydedilir. Oturum `backfill: true`, başlangıç o gün 18:00, set saatleri dinlenme süresiyle dizilir, bitiş son set + 1 dk; süren idman sayılmaz (bildirim, şerit, bekçiler yok) | Kullanıcı: "geçmişte yaptımız idmanı kaydedebilelim … dinlenme yerine hemen seti kaydetme" |
| 2026-11-26 | Süren idmana girip çıkış geçişi tek parça perde (opaklık); şerit yok. WebView dokunma vurgusu her yerde kapalı | Kullanıcı: "çizgiler var aniden çıkıo ekran ortasında"; video: kapanan şeritler ve mavi-yeşil dokunma bandı |
| 2026-11-25 | Plan ekranının ana düğmesi **Kaydet** (başlatmaz); haftalık plan günü eklendiği tarihten sayılır (`wdFrom`, eski kayıtta `createdAt`); takvimde her plan kendi şekil+rengiyle (plansız kare; dolu yapıldı, içi boş planlı, kırmızı çizgi kaçırıldı); sekme geçiş şeritleri yana kaymaz | Kullanıcı: "o tuş kaydetme tuşu olucak", "plan yapılınca yapıldığı günden itibaren sayıcak", "her idmana göre başka bir sembolle", "sağ taraftan bişiler çıkıo" |
| 2026-11-25 | Haftalık kas seti kesirli sayılır: ana kas 1, yardımcı ½, dengeleyici ¼ (kural + satırda elle pay). Pliometrik ve beceri setleri yine zor sete girmez (temas/deneme), ama kas payları kütüphanede yazılı | Kullanıcı: "yarım set ön omuz yarım set triceps … haftalık setimi düzgün hesaplayabileyim"; Pelland ve ark. 2024 dolaylı seti 0,5 sayar |
| 2026-11-22 | **Isınma seti** set başına seçilir (RPE 6'nın solunda), kayıttan sonra kapanır; `warm: true` + `rir: 9` ile 1RM, tonaj, zor set, yorgunluk, gelişim ve önerilerin dışında. Dinlenme en çok 60 sn | "ne kilo ne rpe ne tekrar önemli olacak, progress takibi de olmayacak"; ısınma setleri fizyolojik olarak yorgunluğa anlamlı katkı yapmaz |
| 2026-11-22 | Antrenman öncesi ısınma yeni tür (`isinma`): yalnız süre + 5 basamaklı nabız skalası (konuşma testiyle tarif, sayı yok); listelerde en üstte; yük hesaplarına girmez | Kullanıcı: "nabız sayılarla değil bir skala ile" |
| 2026-11-22 | Bar hareketleri 20 kg altına inmez (olimpik bar); vücut ağırlığı seçeneği yalnız ekipmansız, barfiks/paralel ve dambıl ya da ekipmansız yapılabilen tek bacak hareketlerinde (lunge, split squat, step-up, tek bacak RDL) | Kullanıcı isteği; barlı harekette vücut ağırlığı anlamsız |
| 2026-11-22 | Set özelliği "Tükenişe kadar" hızı Zar zor (RIR 0) yapar | Yorgunluk modeli RIR'den hesaplar; özellik ile hız çelişmesin |
| 2026-11-22 | Hedef tekrar aralığı hareketin hedefidir (setler tek sayı), yalnız plansızda; hareket başına hatırlanır (`settings.repRanges`) | Kullanıcı seçimi "Hareketin hedef aralığı" |
| 2026-11-22 | Planlı antrenman da **hazır** açılır, sayaç ekrandaki BAŞLAT ile başlar; plan penceresinde günler (0,45 sn), Başlat ve Çoğalt (0,6 sn) basılı tutmalı | "yanlışlıkla elim değiyor … Start'a basalım ready desin sonra bir daha basınca başlasın" |
| 2026-11-22 | Plan hatırlatması planlı günden bir gün önce 20:00, yalnız telefon (14 gün, en çok 30 alarm; açılışta ve plan değişince yeniden kurulur, yeniden başlatmada `BootReceiver`); e-posta ertelendi | Kullanıcı seçimleri "Bir gün önce 20:00", "Şimdilik sadece telefon" |
| 2026-11-22 | Antrenman sürerken bildirim panelinde kronometreli kalıcı bildirim (ayrı düşük önemli kanal, ses yok) | Kullanıcı isteği; sesli dinlenme bildiriminden ayrı tutuldu |
| 2026-11-24 | Sürgü hızı ayarı yerine jest: parmak sürgünün alt kenarından 56 px aşağı inince %40, 36 px'e dönünce %100; ekranda gösterge yok; bütün yatay sürgüler (kilo, tekrar, ROM, dinlenme, plan düzenleyici) | Kullanıcı: "normal çekince 100, aşağı iyice kaydırıp çekersek 40 … oranın hassasiyeti yazmayacak"; V33'teki düğme ve `fx.slow` kaldırıldı |
| 2026-11-24 | Isınma setinde kilo ve tekrar hiçbir yerde gösterilmez (yalnız ISN/WU); kayda geçmeye devam eder | Kullanıcı: "ağırlık falan önemsiz" |
| 2026-11-24 | Set özelliği sıradaki sete değil **kaydedilmiş sete** yazılır: dinlenme ekranında sorulur, set ayrıntısından düzenlenir; durum grubu (hasta, yorgun, uykusuz, stresli, ağrı) eklendi; sağ üst yalnız hareket notu | "hareketin attributesi yerine setlerin olacak"; durumlar hesapları değiştirmez (kullanıcı istemedi) |
| 2026-11-24 | Set ekranında RIR kutusu kalktı (RPE aynı bilgi); setin 1RM'si her zaman yazılır, güvenilir aralık (RIR ≤ 4, tekrar + RIR ≤ 12, ROM ≥ %90) dışında ≈ ile ve gelişime/1RM serisine girmez | Kullanıcı 1RM'yi her sette görmek istedi; yüksek tekrarda ve belirsiz RIR'de tahmin formülleri sapar, seriyi bozmasın |
| 2026-11-24 | Planlı hedef kutucukları iki satır × üç, fazlası dikey kayar, kaydırma çubuğu yok; sıradaki kutucuğun satırı üste hizalanır; kutucukta "SET n · kg" ve "4–8 tekrar"; kullanılabilir yükseklik ≤ 540 px'te tek satır; ≤ 820 px'te iki satıra çıkınca plaka çizimi gizlenir | Kullanıcı isteği; küçük ekranlarda BİTTİ düğmesi sekmelerin altına kaymasın |
| 2026-11-25 | **Ekran modları**: sakin (Dashboard, Gözlem, plan, özet), ısınma (Antrenman sekmesi, hazır oturum), idman (süren idman), lab. Moda göre yalnız zemin paleti, ortam efekti ve geçiş değişir; yeşil/kırmızı/altın/ateş/mavi anlamları her modda aynı | Kullanıcı: "renk paletleri farklı olsa … ekranlar arası gezinirken idman adrenalini hemen anlaşılmıyor", "anlamı olanlar aynı kalsın … onun dışında efekt yapalım" |
| 2026-11-25 | İdman set ekranında döngülü efekt yok: çerçeve, ısı bantları ve alev durağan; hareket yalnız SET BİTTİ geri bildiriminde | "idman set ekranındaki o flicker olmasa iyi, ora sabit kalsın" |
| 2026-11-25 | Antrenman sekmesi ısınma modu: girerken ısı dalgası ve ikon "kaldırma", alttan kor ve kıvılcım, listeler kart dağıtır gibi düşer, İDMANI BAŞLAT halka yayar; süren idmanda sekme doğrudan idmana girer | "antrenman sekmesine tıklayınca … ona da bir şeyler yapalım" |
| 2026-11-25 | Süren idman şeridi sekme çubuğunun **üstünde** (tasarım tuvalinde ekranın üstündeydi) | Android'de durum çubuğu şeffaf ve ekranlar üst güvenli alan payını kendisi veriyor; alt konum başparmağa yakın |
| 2026-11-25 | Tasarım tuvalindeki mod ekranları temsilîdir; uygulamaya yalnız mod katmanı (palet, efekt, geçiş, şerit) girer, ekran düzenleri değişmez | Kullanıcı: "burdaki arayüzler temsili … bu misali olsun yeter" |
| 2026-11-25 | Uygulamada metin seçilemez, basılı tutma menüsü açılmaz (yazı alanları hariç) | "yazılara basılı tutunca kopyala ekranı açılıyor, textlerle etkileşime geçilemeyecek" |
| 2026-11-25 | **İdmanda telefonu bırak**: süren idmanda uygulamadan çıkınca ya da ekran kapanınca 2 dk sonra uygulama kendiliğinden açılır (ekranı yakar, kilit üstünde), öne gelene dek her 2 dk; arka plandan açmak için "Diğer uygulamaların üzerinde göster" izni, yoksa sesli bildirim. Kendiliğinden açılış giriş sayılmaz (unutulan idman 15 dk'da yine biter). Ayarda kapatılabilir, varsayılan açık | "2 dk da bir otomatik uygulama açılacak … telefonla meşgul olmayacağız"; Android 10+ arka plandan açmayı yalnız bu izinle veriyor |
| 2026-11-25 | Sesli bildirimler 8-bit OUTMOVE sesiyle (kare dalga arpej, tam genlik); kanal sesi sonradan değişmediği için yeni `-px` kanallar, eskiler silinir; ses telefonun bildirim düzeyine bağlı (alarm akışı kullanılmadı: sessiz modu ezmesin) | "bildirim sesi güzel pixelli bir şey olsun, yüksek ses olsun" |
| 2026-11-25 | İdman 40 dk'yı geçince uygulamaya 3 dk dokunulmazsa telefon titrer, dokunulmadıkça her 3 dk; ön planda yalnız titreşim, arka planda sessiz titreşimli bildirim. Ayarda kapatılabilir | "40 dk olunca … her 3 dk etkileşime girmeme süresi için titresin … sonlandırmayı hatırlatmak için" |

| 2026-11-26 | Kütüphane ~750'ye büyür (782): vücut geliştirme, fitness, halter drilleri, pliometrik, boks, güreş; ilk 470 kaydın kimliği ve sırası değişmez | Kullanıcı: "kütüphaneyi büyütelim"; boyut soru kartında "~750" seçildi |
| 2026-11-26 | **İki katmanlı kas:** 19 grup aynı kalır (kayıt, haftalık set, hedef), altına 52 ayrıntılı kas; set ayrıntıya grup payı × bölge ağırlığıyla sayılır | Kullanıcı "neredeyse çalışılan her kası yazalım" dedi ve soru kartında "iki katman"ı seçti: geçmiş kayıtlar ve haftalık hesap bozulmasın |
| 2026-11-26 | **Dövüş türü:** boks/güreş/kondisyon raundları raund × süre (0,5 dk adım) + 5 kademeli yoğunlukla kaydedilir; zor sete ve tonaja girmez, yorgunluğa seans-RPE (dk × CR-10 × 0,035 × maliyet) ile girer | Soru kartında "yeni tür: Dövüş" seçildi; driller tekrarla değil raund ve süreyle yapılıyor; seans-RPE dövüş sporlarında yaygın iç yük ölçüsü (Foster ve ark. 2001) |
---

## 10) Sözlük

- **RIR:** kalan tekrar.
- **RPE:** algılanan zorluk; RPE = 10 − RIR.
- **e1RM:** tahmini tek tekrar maksimumu.
- **Zor set:** RIR ≤ 4.
- **fat:** hareketin yorgunluk maliyeti, 1–3.
- **Plan:** eski "antrenman türü"; hareketleri ve hedefleri yazılı antrenman.
- **Plansız antrenman:** plan olmadan başlatılan oturum (`dayId == null`).
- **Gözlem:** takvim + ay özeti sekmesi.
- **Temas:** pliometrik iniş/sıçrama sayısı.
- **Deneme:** beceri girişimi.
- **Görev dosyası:** `docs/gorevler/Vxx-*.md`; kodlayan AI'nın uyguladığı ayrıntılı iş tanımı.
- **Çeviri anahtarı:** Türkçe kaynak metin; `t('Kaydet')` İngilizcede `Save`. Sözlük `src/i18n/en/*.ts`.

---

## 11) Dosya haritası

| Dosya | Ne |
|---|---|
| `AGENTS.md` | Bütün AI'lar için kurallar, teknik şema, test kuralları, kayıt kuralı |
| `docs/PROJE.md` | Bu belge: ne, neden, nasıl, kararlar |
| `docs/KONUSMA-KAYDI.md` | Tüm konuşmaların kronolojik kaydı |
| `GOREV.md` | Bekleyen / tamamlanan görevler |
| `docs/gorevler/` | Görev dosyaları (V08–V39), `arsiv/` eski görevler |
| `src/i18n/` | Dil katmanı (`index.ts`, `names.ts`) ve İngilizce sözlük (`en/`) |
| `docs/FIREBASE-KURULUM.md` | Firebase konsol kurulumu |
| `reference/` | Claude prototipleri (tarihçe ve tasarım kaynağı) |
| `reference/v13-pixel/` | V13 pixel tasarım konsepti (Design tuvali kaynağı, `README.md` nasıl okunacağını anlatır) |
| `CLAUDE.md`, `GEMINI.md`, `.agent/rules/`, `.cursor/rules/`, `.github/copilot-instructions.md` | Farklı AI araçlarını `AGENTS.md`'ye yönlendiren kısa dosyalar |
