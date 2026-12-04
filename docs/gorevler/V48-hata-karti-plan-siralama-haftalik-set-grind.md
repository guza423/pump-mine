# V48 · Siyah ekran yerine hata kartı, plan hareketlerini sürükleyerek sıralama, haftalık yükte set sayısı, grind basılı tutma animasyonu

Durum: **Claude (Claude Code) doğrudan uyguladı**, 2026-12-04.

## Kullanıcının isteği (birebir)

> Antrenman düzenle diyince siyah ekran verio öyle kalio. Büyük ihtimal normaldede diyicek. Bide planda seçtimiz harketlerin yerini sırasını basılı tutup değişebilelim listeden. Bide bu weekly load kısımdaki yapılan set kalabilir. Ama kaç set yapıldıysa. Yada planda yapılıcaksa. Öyle yani. Bide grind tuşuna basılı tutulabildiğini unutmayım o böyle basılı tutulabilir bir animayon olsun hissedelim.

Ekran görüntüsü: Plan & Insights › WEEKLY LOAD DONE (Nov 30 – today · 3 workouts · 27 hard sets · plan 23 · 90 contacts); her kasın sağında LOW / NONE.

## Yapılan

1. **Siyah ekran.** Uygulamada hata yakalayıcı yoktu: bir ekran çizilirken hata olursa React bütün ağacı kaldırıyor, geriye siyah arka plan kalıyordu. Artık `ErrorBoundary` (`src/app/ErrorBoundary.tsx`) üç yerde:
   - ekranın etrafında (sekme / plan düzenleyici / oturum; ekran değişince kendiliğinden sıfırlanır),
   - her pencerenin (sheet) içeriğinde,
   - uygulama kökünde (`main.tsx`).
   Hata olursa yalnız o ekran yerine kart çıkar: "Bir şeyler ters gitti", **hata metni + hangi ekran + bileşen adları** (ekran görüntüsüyle bildirilsin), **Geri dön** (pencereleri ve düzenleyiciyi kapatır) ve **Yeniden yükle**. Son hata `localStorage['outmove.lastError']`'a yazılır.
   - Kök neden bu oturumda bulunamadı: Homie benzeri planlarla (boyun, pogo, özel hareket, süren antrenman, hareket ayarları) Workout › plan › Edit ve Insights › ⋮ › Edit plan yolları hem jsdom'da hem gerçek Chromium'da (Playwright, mobil) denendi, hata çıkmadı. Kart çıkınca metnine göre düzeltilecek.
2. **Plan hareketlerini sürükleyerek sıralama.** Plan düzenleyicide hareket satırı ~0,4 sn basılı tutulunca kalkar (altın çerçeve, sıra numarası altın, ses + titreşim), parmağı izler, diğerleri yer açar (her yer değişiminde tık), bırakınca yeni sıra kaydedilir. Basılı tutma dolmadan kayarsa sayfa normal kayar; sürükleme sonrası tıklama hareket penceresini açmaz; kenara yaklaşınca liste kayar. Listede 2+ hareket varsa altında "Sırayı değiştirmek için hareketi basılı tutup sürükle." Hareket penceresindeki Yukarı / Aşağı düğmeleri duruyor. (`src/features/plan/useListReorder.ts`)
3. **Haftalık yükte set sayısı.** Yapılan haftalık yük penceresinde sağdaki LOW / NONE yerine **"4,5 set"** (durum rengiyle: az altın, iyi yeşil, fazla kırmızı, yok gri), bu hafta plan varsa altında **"plan 9"**. V46'daki "7/21" sütunu anlaşılmadığı için kalkmıştı; şimdi sayılar kelimeyle.
4. **Grind basılı tutma.** Zar zor (Grind) tuşunun köşesinde küçük mor "+" (seçiliyken yanıp söner): basılı tutulabildiği unutulmasın. Basılı tutarken 0,6 sn'de alttan mor dolgu yükselir, çerçeve mor titrer, 4 yükselen tık + artan titreşim; dolunca tükeniş ötesi açılır (kapatırken dolgu zar zor renginde). Erken bırakınca söner.

## Kontroller
`npm test` (222), lint, `tsc -b`, build, `test:layout`. Playwright'ta: plan sürükleme (1. hareket 3. sıraya), haftalık yük sayıları, grind basılı tutma (yarıda ve sonunda) ekran görüntüleriyle bakıldı.
