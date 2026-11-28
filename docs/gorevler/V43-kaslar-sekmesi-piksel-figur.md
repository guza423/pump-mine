# V43 · Lab › Kaslar: 2D piksel figürle kas seçip hareket bulma

Durum: **Claude (Claude Code) doğrudan uyguladı**, 2026-11-29.

## Kullanıcının isteği (birebir)

> pekii şeyi merak ediom böyle kaslar sekmesi yapıp oraya 3 d bir insan figürü koyup onu böyle tüm kaslarını seçecek bir hareketler seçecek bişi yapabilir miyiz

> vücuttaki tüm kaslar yapılabilir mi peki gerçekten bide 2 d daha havalı bencede

## Yapılan
- **Yeri:** Lab'a üçüncü sekme **03 Kaslar** (`#lab-part-kas`). Dar ekranda (≤430 px) sekme numaraları ve hareket sayısı gizlenir.
- **Figür:** 2D piksel insan, ÖN / ARKA (`#ks-front`, `#ks-back`); geçişte piksel "dönme" animasyonu var, azaltılmış harekette kapalı.
  - Izgara 60 × 130 hücre ve aynalı. Kas sınırları tek piksel çizgi, siluet koyu, üst kenarlarda ışık; karın kareleri, omurga ve kalça yarığı süs çizgisi.
  - Veri `src/features/kaslar/bodyGrid.ts`. Bu dosyayı `scripts/body-map.py` üretir: yarım figür çokgenleri taranıp aynalanır, önizleme PNG'si de verir.
- **Kaslar:** V39'daki 52 ayrıntılı kasın hepsi seçilebilir.
  - 41'i figürde çizili: üst / orta / alt göğüs, serratus, ön / yan / arka deltoid, dış rotatorlar, teres major, lat, trapez üst / orta / alt, bel, biceps iki baş, brachialis, triceps uzun ve yan baş, ön kol, düz karın, oblik, quadriceps üç baş, kalça fleksörü, TFL, adduktorlar, hamstring, gluteus maximus ve medius, baldır, soleus, tibialis, peroneus, boyun ön ve arka.
  - 11 derin kas (küçük göğüs, subskapularis, supraspinatus, romboidler, levator scapulae, quadratus lumborum, transversus, derin kalça rotatorları, biceps femoris kısa baş, derin boyun fleksörleri, pronator / supinatör) figürde yok. Üstündeki kas seçilince "Altında:" çipi olarak çıkar (`DEEP_UNDER`).
  - "Listeden seç" açılınca 52 kasın hepsi grup grup çip olarak listelenir; erişilebilirlik ve kesin seçim için.
- **Seçim:** figüre dokunulur, birden çok kas seçilebilir. Boşluğa ya da deriye denk gelen dokunuş en yakın kasa (2 hücre içinde) gider. Seçili kas altın sarısı olur; seçim ön ve arka görünümde ortaktır. Temizle düğmesi var.
- **Hareketler:** seçilen kaslara vuran hareketler listelenir (ısınma hariç).
  - Sıra: önce daha çok seçili kasa vuranlar, sonra toplam pay, sonra son yapılan.
  - Her satırda kas başına pay yazar: "Üst göğüs 1 · Ön deltoid ½".
  - Satıra dokununca hareket bilgisi açılır. Liste 30'ar 30'ar uzar.

## Kontroller
- `npm test` 206 test geçti; yeni testler `kaslar.test.ts` ve bir ekran testi.
  - "ana akışları hatasız tamamlar" testi V38'den beri pazar günleri düşüyordu: o gün oluşturulan plan haftaya gün katmıyordu. Test planı artık iki hafta önce oluşturulmuş sayılıyor.
- lint, `tsc -b` ve build geçti.
- `test:layout` geçti; yeni ekranlar `lab-kaslar`, `lab-kaslar-secili`, `lab-kaslar-arka`.
