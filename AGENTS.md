# OUTMOVE · antrenman takip uygulaması

Android telefonda çalışan, sunucusuz, çevrimdışı bir antrenman uygulaması. Arayüz **İngilizce (varsayılan) ve Türkçe**; kaynak metinler Türkçe yazılır ve `t()` ile çevrilir (bkz. "Dil").

## Kayıt kuralı (her AI için zorunlu: Claude, Codex, Gemini/Antigravity, Cursor, Copilot…)
Bu repo projenin **tek hafızası**. Sohbetler kaybolabilir, oturumlar değişir, AI değişir; repo kalır. Bu yüzden:

1. **Başlarken oku**, bu sırayla:
   1. `git pull --rebase origin main`
   2. bu dosya
   3. `docs/PROJE.md` (ürün, mimari, modeller, kararlar)
   4. `GOREV.md`
   5. `docs/KONUSMA-KAYDI.md`'nin son bölümü
2. **Her kullanıcı mesajını kaydet.** `docs/KONUSMA-KAYDI.md`'nin sonuna dosyanın başındaki biçimde ekle: tarih, AI adı ve aracı, kullanıcının sözleri **birebir**, ne yapıldığı / karar, commit ya da görev dosyası. Ekran görüntüsündeki notları da birebir yaz. Yanıtın tamamını değil, özünü yaz.
3. **Kalıcı kararı işle.** Ad, kapsam, mimari, veri modeli, kural, model ya da formül değiştiyse `docs/PROJE.md`'de ilgili bölümü güncelle ve §9 Karar günlüğüne tarihli satır ekle. Teknik şema değiştiyse bu dosyanın "Veri" bölümünü de güncelle.
4. **Promptlar repoya, sohbete değil.** Başka bir AI'nın uygulayacağı her iş `docs/gorevler/Vxx-kisa-ad.md` olarak yazılır ve `GOREV.md` "Bekleyen"e eklenir. Prompt metni sohbete yazılmaz. Sohbette yalnızca dosya yolu ve kullanıcının kodlayan AI'ya yazacağı tek satır verilir: `AGENTS.md'yi oku ve uygula`.
5. **Kaydet, sonra konuş.** İş bitince (kod, belge ya da sadece karar) kayıt dosyalarını güncelle, commit et ve `main`'e push et. Push edilmemiş hiçbir şey "kaydedildi" sayılmaz. Sadece soru-cevap olan konuşmalar da kayda girer; o zaman tek commit yeterli (`docs: konuşma kaydı`).
6. **Gizli ve kişisel bilgi yazma.** Repo herkese açık. Şifre, token, kişisel sağlık/vücut verisi ve e-posta adresi kayda girmez.
7. **Kodlayan AI olarak** görevi bitirince: `GOREV.md`'de görevi "Tamamlanan"a taşı (tarih + commit). `docs/KONUSMA-KAYDI.md`'ye "uygulandı" satırı ekle; görev dosyasından sapma ya da açık kalan iş varsa onu da yaz.

Kullanıcı yeni bir AI'ya yalnızca şunu yazar: **`AGENTS.md'yi oku ve uygula`**. Bekleyen görev varsa onu uygula; yoksa kullanıcıya ne yapmak istediğini sor ve konuşmayı yukarıdaki kurala göre kaydet.

## Her görevin başında (zorunlu, kullanıcıya sorma)
`git pull --rebase origin main` çalıştır. Claude repoya doğrudan görev, referans ve yapılandırma dosyası gönderiyor; yerel klasör geride olabilir. Çekme bitmeden hiçbir dosyayı okuma ya da değiştirme.

## Görevler
Yapılacak işler `GOREV.md`'de sırayla listelidir; görev ayrıntıları `docs/gorevler/` altında (eski görevler `docs/gorevler/arsiv/`). Kullanıcı "AGENTS.md'yi oku ve uygula" ya da "GOREV.md'yi uygula" dediğinde bekleyen ilk görevden başla.

## Referans prototip

V10 ve sonraki görev dosyaları referanstan farklı bir şey söylüyorsa görev dosyası geçerlidir.
`reference/v13-pixel/` V13 ile gelen pixel tasarım dilinin kaynağıdır (bkz. içindeki `README.md`). `reference/v09/` klasörü, Claude'da yapılmış ve çalışan güncel prototiptir. Bu projenin tasarım ve davranış kaynağıdır. Önceki prototip `reference/v03/` altında yalnızca tarihçe için tutulur.

- `performance.html`: tek dosyalık çalışan hali. Tarayıcıda açıp davranışı gör.
- `app.jsx`: dört sekmeli uygulama kabuğu (Bugün, Antrenman, Programlar, Lab), ekranlar, sheet yığını, hesap ekranları.
- `exlib.js`: 438 hareketlik kütüphane (kuvvet, olimpik, pliometrik).
- `core.jsx`: sabitler, şablonlar, hız/RIR modeli, pliometrik yardımcılar ve ortak antrenman bileşenleri.
- `bio-ui.jsx` + `biomech.js`: biyomekanik hareket kartları ve tork modelleri.
- `cns.jsx` + `cns.css`: sinir sistemi dersleri, göstergeler ve yorgunluk simülatörü.
- CSS sırası: `cns.css → app.css → log.css → mobile.css → app5.css`.

Görünüm, Türkçe metinler, animasyonlar, formüller ve modeller birebir korunacak. Kodu düzenleyip bölebilirsin, davranışı değiştirme.

## Teknoloji
- Vite + React + TypeScript
- Mevcut CSS'i taşı. Tailwind veya UI kütüphanesi ekleme.
- Fontlar (Saira, IBM Plex Sans, JetBrains Mono) `@fontsource` ile pakete gömülü, internet gerektirmesin.
- Grafikler ve animasyonlar el yapımı SVG/canvas olarak kalsın, grafik kütüphanesi ekleme.
- PWA: `vite-plugin-pwa`. Çevrimdışı çalışsın, ana ekrana eklenebilsin.
- Android: Capacitor. APK GitHub Actions'ta üretilsin, Android Studio gerekmesin.
- Testler: Vitest.

## Veri

Misafir veri katmanı Dexie'dir. Hesapta Firebase Auth ve Firestore kullanılır: `users/{uid}` profilinde `{ email, createdAt, consent: { v: 1, at }, appVersion }`, altındaki `programs`, `sessions`, `exercises`, `checkins`, `settings` koleksiyonlarında bugünkü belgeler tutulur; settings belge kimliği `key`'dir. Her kullanıcı yalnızca kendi ağacına erişir (`firestore.rules`). Analytics başlatılmaz.

İlk girişte açık rıza alınır. Misafir verisi tam sunucu okumasıyla birleştirilir: programda yeni updatedAt, seansta fazla set (eşitse bulut), checkin'de yeni at; özel hareketler birleşir ve buluttaki settings korunur. En fazla 400'lük batch ve `waitForPendingWrites` onayından sonra Dexie snapshots tablosuna `{ at, uid, data }` kopyalanır, aktif tablolar atomik boşaltılır; snapshotlar 30 gün tutulur. Başarısız/çevrimdışı taşıma yereli korur ve yeniden denenir. Çıkış bekleyen yazma varken engellenir; çıkışta Firestore önbelleği temizlenir ve boş misafir alanı açılır. Hesap silme çevrimiçi, yeniden doğrulamayla tüm kullanıcı belgelerini ve Auth hesabını siler. Yedekleme aktif arka ucu kullanır; hesapta geri yükleme buluta yazar.
Prototip `window.claude.use('db')` kullanıyor; bu yalnızca Claude artifact ortamında var. Kaldır.

Yerine cihazda IndexedDB (Dexie) kullan, veri modeli aynı kalsın:
- `programs`: plan belgelerini taşır: `{ id, name, createdAt, updatedAt, days: [{ id, name, weekdays: number[] (0=Pazar … 6=Cumartesi), dates?: string[] ('YYYY-MM-DD'), skip?: string[] ('YYYY-MM-DD'), weekday?: number | null (geriye uyumlu), items: [{ id, exId, name, muscle, sets, repMin, repMax, kg, rpeMin, rpeMax, rest (sn), note, dur?, z? }] }] }`. `kg: 0` vücut ağırlığına uygun harekette vücut ağırlığı demektir. Antrenman öncesi ısınma (`exId: 'isinma'`, V33) yalnız `dur` (dk) ve `z` (nabız skalası 1–5) taşır; set sayıları ve yük hesapları onu atlar.
- `sessions`: `{ id, programId, programName, dayId, dayName, startedAt, endedAt, status: 'active' | 'done', ready?: true, trashedAt?, items: [{ id, exId, name, muscle, note, target: { sets, repMin, repMax, kg, rpeMin, rpeMax, rest, dur?, z? }, range?: { lo, hi }, sets: [{ kg, reps, lvl (0–4), vl, rpe, rir, rirEst, rom?, plyo?, skill?, iso?, hold?, q?, warm?, fight?, dur?, z?, style?, tags?, at }] }] }`
- **Set tarzı, çöp kutusu, elle 1RM (V49):** `style: 'focus' | 'pump' | 'load' | 'drop'` (yoksa eskisi gibi). Zor set ve kas payı **yalnız** `isHard()` / `setCredit()` (`training.ts`) ile hesaplanır: ROM payı × tarz (ODAK 1,1, PUMP 0,9), DROP hep zor ve 2 pay; yorgunlukta DROP `setProx` = 4,0. DROP setinde `kg: 0, reps: 0`: tonaj, 1RM ve gelişim dışı; PUMP 1RM dışı (`e1Ok`). Isınma setleri hiçbir set sayısına girmez: sayarken `sessionStats().n` ya da `workSets()`. `trashedAt` olan oturum `st.sessions`'ta yoktur (`st.trash`, 30 gün, `controller.ts` temizler); silme `App.tsx` › `del` üzerinden. Mobilite (V53): tür `mobilite` (`exlib-mob.ts`), başka türde olup mobiliteye de hizmet eden hareketlerde `mob: true` (`MOB_TAG`); tür filtresi için `kindMatch(e, k)`, süreli kütüphane hareketi için `timedLib(e)` kullan. Mobilite seti `mob: true` (süreliyse `iso` + `hold`), `rir: 9`; hesaplardan `isHard` / `setTon` / `e1Ok` ile düşer, plan yükünden `isMob`. PUMP (V52) da kilo/tekrarsız: kilo ve tekrarı gösterirken, tonaj, 1RM ve gelişimde `noLoad(set)` / `styleTag(set)` kullan (`style === 'drop'` diye ayrı bakma). Elle 1RM `settings › manual1rm = { [hareket gelişimi anahtarı (`progress.ts` entry.key)]: { kg, at } }`, gösterim `best1rm()` (`ProgressSheets.tsx`).
- **İzometrik (V42):** `kind: 'izometrik'` harekette set = tutuş `{ kg, reps: 1, hold (sn), iso: true, lvl (efor 0–4, hızla aynı RIR/RPE), rir, rom: 100 }`; planda `repMin/repMax` saniyedir. Zor sete ve kas setine sayılır; tonaj ve 1RM (`e1Ok`/`setE1`) dışındadır; gelişim türü `iso`. Yeni tonaj/1RM hesabında `!x.iso` koşulunu düşün.
- **Dövüş (V39):** `kind: 'dovus'` harekette set = raund `{ kg: 0, reps: 1, dur (dk, 0,5 adım), z 1–5, fight: true, lvl: null, rpe: null, rir: 9 }`; plan hareketinde `sets` = raund, `dur`, `z`. Zor set, kas seti, tonaj, 1RM ve güç hedefinin dışındadır; yorgunluğa `fightW()` (seans-RPE) ile girer. Yeni hesap yazarken `!x.fight` koşulunu düşün. Ayrıntılı kaslar (`exdetail.ts`) yalnız gösterim ve aramadır; kayıtta `muscle` 19 grup adından biridir.
- **Isınma (V33):** `warm: true` setler (ısınma seti `{ lvl: null, rpe: null, rir: 9 }`, ısınma hareketi `{ kg: 0, reps: 1, dur, z }`) 1RM/e1RM, tonaj, zor set, yorgunluk, haftalık yük, hareket gelişimi, öneri ve şablonların **dışındadır**; yeni hesap yazarken `!x.warm` koşulunu ekle. Set özellikleri `tags` içinde (`SET_ATTRS` set tipi, `SET_CONDS` durum, `SET_FEEL` nasıl geçti; `core.tsx`); V34'ten beri kaydedilmiş sete yazılır (dinlenme ekranı `#set-attr-btn`, set ayrıntısı), hesapları değiştirmez ("Tükenişe kadar" hızı Zar zor / RIR 0 yapar). Isınma setinde kilo ve tekrar gösterilmez (yalnız ISN). Setin 1RM'si `setE1()` (`training.ts`): güvenilir aralık dışında `ok: false` (≈), gelişime yalnız `e1Ok` setler girer. `range` plansızda hareketin hedef tekrar aralığıdır (setler tek sayı).
- `sessions` belgesinde isteğe bağlı `rest: { start, total, exId, setNo }` dinlenme sayacını saklar. `start` epoch ms, `total` saniye, `setNo` biten setin numarasıdır.
- `sessions` belgesinde isteğe bağlı `autoEnd: { at, last }` (V32): 15 dk giriş olmadığı için kendiliğinden bitti; `endedAt = last` (son giriş). Son giriş cihazda `localStorage['outmove.idle'] = { sid, at }`.
- `checkins`: `{ id: 'c_<YYYY-MM-DD>', sleep, at, span? }`. `span` (V32) varsa `sleep` o tarihle biten `span` gecenin günlük ortalamasıdır; yoksa yalnızca o gece. Okuma `sleepNights()` ile (bir geceyi kapsayan en son giriş). Dashboard dönemi `localStorage['outmove.fspan']` (7/10/30).
- `settings` içinde `key: 'restPrefs'`, `value: { [exId]: saniye }` plansız hareketlerin dinlenme tercihleridir; hesapta buluta eşitlenir.
- `settings` içinde `key: 'fx'`, `value: { sound: boolean, haptic: boolean, motion: boolean }` ses, titreşim ve animasyon tercihleridir. Sürgü hızı ayar değildir (V34): parmak sürgünün alt kenarından aşağı iyice inince %40 (`dragRate`, `pixelHelpers.ts`); yeni yatay sürgü yazarken aynı işlevi kullan, değeri artımlı biriktir.
- `settings` içinde `key: 'repRanges'`, `value: { [exId]: [lo, hi] }` (V33) plansızda hareket başına hatırlanan hedef tekrar aralığı; `key: 'reminders'`, `value: { plan: boolean, back?: boolean, end?: boolean }` (hepsi varsayılan açık): `plan` (V33) planlı günden bir gün önce 20:00 telefon hatırlatması (`src/features/plan/reminders.ts`, native `RestTimerPlugin.remindSet`, `ReminderReceiver`, `BootReceiver`); `back` ve `end` (V37) idmanda telefonu bırak: süren idmanda uygulamadan çıkınca 2 dk'da geri aç, 40 dk sonra 3 dk dokunulmazsa titret (native `FocusGuard`, `FocusReceiver`; dokunuşu `MainActivity.dispatchTouchEvent` sayar; kendiliğinden açılış giriş sayılmaz, `focusResume`). Değeri yazarken `remindPrefs()` ile tamamını koru. Sesli bildirim kanalları 8-bit `res/raw/outmove_ping.wav` kullanır (V37, `-px` kanal kimlikleri).
- `settings` içinde `key: 'goals'`, `value: Goal[]` güç (`perf`) ve öğrenme (`skill`) hedeflerini tutar; eski tekil `key: 'goal'` kaydı okuma sırasında otomatik taşınır.
- Plansız oturum tanımı `dayId == null` koşuludur (`isFree`); görünen ada göre belirlenmez.
- `exercises`: kullanıcının eklediği özel hareketler `{ id, name, muscle, createdAt, pending: true, load?, type?, measure? }` (V46: `load` 'bar' | 'stack' | 'free' | 'bw' | 'none' ağırlık seçici, `type` 'kuvvet' | 'izometrik' | 'plyo', `measure` 'tekrar' | 'sure'; çözümleme `src/lib/data/exattrs.ts` › `exAttrsOf`)
- `settings` içinde `key: 'exAttrs'`, `value: { [exId]: { load?, measure? } }` (V46): kütüphane hareketinin ağırlık seçici ve ölçüm değişikliği (türü değişmez). Süreli klasik set izometrik biçimindedir (`iso: true, timed: true, hold`); süreli pliometrik set `{ plyo: true, timed: true, hold, reps: timedContacts(exId, hold) }` (V47: temas hareketin ritminden, `contactsPerSec`: pogo 2,5/sn, sprint 4, ardışık 1, tek tek sıçrama/atış 0,3). **V47:** pliometriğin varsayılan ölçümü süre (izometrik ekranı: kilo + süre sürgüsü, efor yerine kalite); temas seçilirse temas sürgüsü. Plan hedefi (`repMin/repMax`) süreli pliometrikte saniyedir; ayarı elinde olmayan yardımcılar `plyoTimed()` okur (App her çizimde `syncExAttrs`). Özel hareketin kütüphanede ikizi varsa (`libTwinOf`, ad + `ALT_NAMES`) seçicilerde yalnız kütüphanedeki görünür (`customsNoTwin`); kayıtlar değişmez.
- **ROM ve tükeniş ötesi (V46):** tonaj (`setTon`) ve zor set hacmi ROM payıyla (`romF` = ROM/100) sayılır; yeni tonaj/hacim hesabında `romF`'yi kullan. `tags` içinde 'Tükeniş ötesi' yorgunlukta set ağırlığını 2,0 yapar (`setProx`). RPE kayıtta boşsa `setRpe` (hızdan). Açılışta `localStorage['outmove.acct']` son hesabın uid'sidir: varsa yerel veri gösterilmez, bulut beklenir (`LogController.prime`).

Store arayüzü prototiptekiyle aynı mantıkta olsun (`put`, `del`, canlı liste). İlk açılışta veri yoktur; uygulama boş başlar (örnek program, şablon ve varsayılan hedef yok).

Veri yedekleme/geri yükleme ("Yedekle / Geri yükle") **Hesap ve ayarlar** (eski adı Hesap ve yedek) penceresinin altındadır: tüm veriyi JSON olarak dışa aktar, JSON'dan içe aktar. Android'de Capacitor Filesystem + Share kullan.

## Klasör yapısı
```
src/
  app/            kabuk, sekme çubuğu (Dashboard / Antrenman / Gözlem / Lab), yönlendirme
  features/
    bugun/        Dashboard ve hedefler (goals.ts)
    antrenman/
    plan/         plan modeli ve takvim yardımcıları (plans.ts)
    programlar/   yedekleme bileşeni
    lab/
  lib/
    models/       biomech, hız/RIR/e1RM modeli (saf fonksiyonlar)
    store/        IndexedDB katmanı
  styles/
```

## Kurallar
- Her telefona oturma: 320–430 px genişlik, 568 px'ten itibaren yükseklik ve %115'e kadar sistem yazısı desteklenir. Ana eylem düğmeleri kaydırmadan görünür. Her görevde `npm run test:layout` geçmeli.
- Android: pencereye/temaya `super.onCreate()` öncesinde dokunma; tüm temalar koyu ve başlıksız; sistem çubukları şeffaf, simgeler açık.
- Mobil öncelikli, 360–430 px genişlik. `env(safe-area-inset-*)` paylarını koru.
- Animasyonlar `requestAnimationFrame` ile. `prefers-reduced-motion` desteklensin.
- Hata yakalama (V48): ekran, her pencere ve kök `ErrorBoundary` (`src/app/ErrorBoundary.tsx`) içinde; hata olursa siyah ekran yerine hata kartı (metin + ekran + bileşen), son hata `localStorage['outmove.lastError']`. Kullanıcı kartın görüntüsünü gönderirse kök neden oradan bulunur.
- Modeller birim testleriyle korunsun. Prototipten alınan kontrol değerleri:
  - Uyku yok → 0; tek 5 saatlik gece → ≈23; üç 5 saatlik gece → 30
  - Dönem uykusu (V32): gece ortalaması 5 sa → 30, 6 sa → 17, 7 sa → 4, 8 sa → 0 (bilinen gece oranıyla küçülür)
  - `rirFromSpeed(20, 4)` = 0, `rirFromSpeed(20, 2)` = 2, `rirFromSpeed(5, 0)` = 5
  - `e1rm(75, 8, 2)` = 100
  - `bestE1([{ kg: 40, reps: 20, rir: 1 }])` = 0
  - `simulatePlan(hipertrofiProgram())` ve `simulatePlan(weekProgram([hipertrofiProgram()]))` (test fikstürü, `src/test/fixtures.ts`): seans başı ortalama ≈21, en yüksek tepe ≈76
- Her PR'da `npm run build` ve `npm test` geçmeli.

## Dil (V21–V26; ayrıntı `docs/gorevler/V21-dil-altyapisi-ingilizce.md`, `V26-cok-dil-hazirligi.md`)
- Diller `src/i18n/langs.ts`'de. Varsayılan ve yedek dil **İngilizce**; kullanıcı **Hesap ve ayarlar › Language · Dil**'den seçer (`localStorage['outmove.lang']`). Yalnızca Latin alfabeli, soldan sağa diller (kullanıcı kararı; Arapça yok).
- Arayüze giren **her yeni metin** `t('Türkçe metin')`, `tc('bağlam', '…')` ya da `byLang('bağlam', { tr, en })` ile yazılır ve İngilizcesi **aynı committe** `src/i18n/en/*.ts`'ye eklenir; ek dil varsa onun sözlüğüne de (test eksiği yakalar). `byLang` bağlam adı tek ve küçük harf. Sayı/yüzde/saat için `num()`, `numIn()`, `pct()`, `clock()`; ondalık ayırıcı `decimalSep()`; `toLocaleString('tr-TR')` ya da `getLang() === 'tr'` ile biçim kurma.
- Veri Türkçe saklanır (kas adı, kütüphane hareket adı, `Plansız antrenman`, `1. gün`); gösterimde `muscleName()`, `exName()`, `dayLabel()` ile çevrilir. Metne göre karar verme (regex/eşitlik); kimlik kullan.
- `t` adını yerel değişkene verme (`i18n.test.ts` gölgelemeyi yakalar). Testler Türkçe başlar (`src/test/setup.ts`); İngilizce ve sözde dil ekran testleri `src/test/i18n-screens.test.tsx`, Türkçe dışı yerleşim `layout-check.mjs` → `flowLang` (ekran adları sözlükten).
- `t(değişken)` ile çevrilen metinler (sabit listeler, `SHEET_TITLES`, hata mesajları, kütüphane notları) tarayıcıya görünmez: sözlüğe elle ekle. İngilizce ekran testleri Türkçe harfi ve Türkçe harf taşımayan Türkçe kelimeyi ("Tekrar", "dirsek") yakalar; **sözde dil testi** sözlükten geçmeyen her metni (koda gömülü İngilizce dahil) yakalar. Yeni ekranı bu testlere ekle.
- **Yasal metinler dillere göre klasörde**: `src/legal/texts/<dil>/<taban>.md` (taban: kosullar, gizlilik, aydinlatma, riza, silme). Bir metni değiştirirsen her dildeki karşılığını **aynı committe** değiştir; `legal.test.ts` bölüm, madde ve tablo satırı sayılarını Türkçeyle karşılaştırır. Metin içi bağlantı taban adla (`#doc:riza`) yazılır, okunan metnin dilinde açılır. Uygulama metne taban adla başvurur, `appDocId()` etkin dildekini (yoksa İngilizcesini) açar. Adresler: Türkçe taban ad (Play bağlantıları, değişmez), diğerleri `<kısa ad>-<dil>` (`privacy-en`). Yer tutucular `meta.ts` › `LEGAL_L10N`.

### Yeni dil ekleme (V26)
1. `src/i18n/langs.ts` › `LANG_META`: `{ id: 'de', label: 'Deutsch', locale: 'de-DE' }`.
2. İş listesi: `I18N_WORKLIST=de npm run i18n:worklist` → `i18n-worklist-de.json` (depoya girmez): çevrilecek her metin İngilizcesiyle (`bağlam|metin` anahtarları dahil), hareket adları, eksik yasal metinler.
3. `src/i18n/de/index.ts`: `export const DE: Dict = { … }` (anahtar = iş listesindeki anahtar; çoğul `[tekil, çoğul]` ya da `{ one, few, many, other }`, seçimi `Intl.PluralRules` yapar), isteğe bağlı `DE_EXERCISES` (hareket kimliği → ad; yoksa İngilizce ad görünür). `src/i18n/dicts.ts`: `de: { dict: DE, exercises: DE_EXERCISES }`.
4. Yasal: `src/legal/texts/de/` altına beş metin (İngilizceden çevrilir; yapı aynı kalır; "hangi metin esas" cümlesi o dile göre) ve `meta.ts` › `LEGAL_L10N.de`. Hukukçu kontrolü gerekir. Yoksa uygulama İngilizcesini gösterir.
5. Kontrol: `npm test` (eksik/fazla anahtar, değişken, çoğul, yasal yapı), `LAYOUT_LANGS=de npm run test:layout` (`LAYOUT_SHOTS=1` ile ekran görüntüsüne bak; uzun kelimeler en çok 320 px ve %115 yazıda taşar), sonra tam `test:layout`.

## Fazlar
1. **Web uygulaması.** Vite + React + TS iskeleti, prototipin birebir taşınması, IndexedDB store, yedekleme, PWA. Her push'ta GitHub Pages'e deploy eden workflow (Vite `base` ayarını repo adına göre yap).
2. **Android APK.** Capacitor Android projesi. Her push'ta debug APK üreten GitHub Actions workflow'u; APK, Actions çalıştırmasının "Artifacts" bölümünden indirilebilsin. Uygulama adı: OUTMOVE (eski adı PERFORMANCE). Paket adı `app.performance.training` **değişmez**: kurulu uygulama güncellenebilsin, Firebase kaydı ve yerel veriler korunsun. IndexedDB adı (`performance-training`) ve kod içindeki `Performance*` tip adları da aynı kalır.
3. **Arayüz.** Sekmeler: **Dashboard** (`bugun`), **Antrenman** (`antrenman`), **Gözlem** (`gozlem`, başlık "Antrenman plan ve gözlem") ve **Lab** (`lab`); güç ve beceri hedefleri, satır içi geçmiş, aylık takvim, gözlem metrikleri ve yorgunluk simülatörü.

## Teslim
Her fazın sonunda README'yi güncelle: yerelde nasıl çalıştırılır, canlı adres, APK nereden indirilir ve telefona nasıl kurulur.

## Her görevin sonunda (zorunlu, kullanıcıya sorma)
1. `npm test` ve `npm run build` çalıştır.
2. İkisi de geçerse: `git add -A`, kısa ve anlamlı bir mesajla commit, ardından `git push origin HEAD:main`.
3. PR veya ayrı branch açma; her zaman doğrudan `main`'e push et.
4. `GOREV.md` ve `docs/KONUSMA-KAYDI.md` güncel olsun (bkz. Kayıt kuralı); kalıcı karar varsa `docs/PROJE.md` de.
5. Bitince `git log -1 --oneline`, push çıktısını ve `git status` çıktısını göster.
6. Derleme çıktılarını asla commit etme: `dist/`, `android/app/build/`, `android/app/src/main/assets/public/`, `android/app/src/main/assets/capacitor.config.json`, `android/app/src/main/assets/capacitor.plugins.json`, `android/app/src/main/res/xml/config.xml`, `android/capacitor-cordova-android-plugins/`.
7. Testler veya build geçmezse hatayı düzelt ve tekrar dene; geçmeyen kodu push etme.
8. `[skip ci]` yalnızca sadece belge içeren push'larda kullanılır. Bir push'un **en son** commit'i `[skip ci]` taşırsa GitHub o push'taki kod commit'leri için de APK ve Pages çalıştırmaz; kayıt commit'ini kodla aynı push'ta gönderiyorsan `[skip ci]` yazma (kaçarsa: `gh workflow run android.yml --ref main` ve `pages.yml`).
9. Kod push'u Play **dahili test** kanalına da gider (`release.yml`, V30). Kullanıcıya debug APK bağlantısı yerine "Play'den güncelle" denir; `release.yml` başarısızsa APK bağlantısı yedek olarak verilir.
10. **Play sürüm notu (V50):** uygulamada kullanıcının göreceği bir değişiklik varsa `docs/play-store/whatsnew/whatsnew-en-US` ve `whatsnew-tr-TR`'yi aynı committe yeniden yaz. Bu metin mağazada herkese görünür: uygulamayı kullanana yazılır ("sen" / "you"), sürüm kodu (V50), dosya, commit, "kullanıcı istedi", teknik terim yok; ekrandaki adlarla (Gözlem › Hareket gelişimi); her dil kendi metni (İngilizcede Türkçe yok); en fazla 500 karakter; yalnızca son üretim sürümünden bu yana yeni olanlar, kısa maddeler. `release.yml` dosyası yoksa ya da 500'ü aşarsa durur, `src/test/whatsnew.test.ts` iç dili yakalar. Commit başlığı Play'e gitmez.
