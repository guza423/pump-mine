/* ================= V53 · MOBİLİTE =================
   Tür 'mobilite' (ek k: 'm'): hareket açıklığı, kontrol ve esneme. Kilo ve efor yok; tekrar ya da süre (h: 1) girilir.
   Zor sete, yorgunluğa, tonaja ve 1RM'ye girmez; set olarak kaydedilir ve gelişimde tekrar / süre izlenir.
   Tek taraflı harekette tekrar ve süre taraf başınadır.
   Ayrıca başka türde olup mobiliteye de hizmet eden hareketler MOB_TAG ile işaretlenir (kendi türünde sayılır,
   "Mobilite" filtresinde de görünür): ağır açıklıkta yüklenen squat/split squat varyantları, Jefferson curl, asılı durma,
   Lu raise ve ayak bileği / kaval hareketleri.
   Mevcut kayıtların id'leri korunur; satır biçimi exlib.ts ile aynı. */
import type { Row } from './exlib';

const M = { k: 'm' as const, r: 30 };
const MH = { k: 'm' as const, h: 1 as const, r: 30 };

export const MOB_ROWS: Row[] = [
  /* ---------- BOYUN ---------- */
  ['boyun-cars', 'Boyun çemberi (neck CARs)', 'Neck CARs', 'BO', 'T:.25', 'bw', 1, 'd', M],
  ['boyun-yan-esnetme', 'Boyun yana esnetme', 'Neck side stretch', 'BO', 'T', 'bw', 1, 'd', MH],
  /* ---------- OMUZ, GÖĞÜS OMURGASI, BİLEK ---------- */
  ['omuz-cars', 'Omuz çemberi (shoulder CARs)', 'Shoulder CARs', 'OO', 'OY,OA', 'bw', 1, 'd', M],
  ['bant-omuz-gecirme', 'Bantla omuz geçirme (pass-through)', 'Band shoulder pass-through', 'OA', 'OO,G', 'bd', 1, 'd', M],
  ['duvar-melegi', 'Duvar meleği (wall angel)', 'Wall angels', 'OA', 'T,S', 'bw', 1, 'd', M],
  ['kapi-gogus-esnetme', 'Kapı aralığında göğüs esnetme', 'Doorway pec stretch', 'G', 'OO', 'bw', 1, 'd', MH],
  ['dua-lat-esnetme', 'Sehpada dua pozu lat esnetmesi', 'Bench prayer lat stretch', 'S', 'TR', 'bw', 1, 'd', MH],
  ['sleeper-esnetme', 'Sleeper esnetme (omuz iç rotasyonu)', 'Sleeper stretch', 'OA', '', 'bw', 1, 'd', MH],
  ['capraz-kol-esnetme', 'Göğüs önünden kol çekme (arka omuz esnetme)', 'Cross-body shoulder stretch', 'OA', '', 'bw', 1, 'd', MH],
  ['triceps-esnetme', 'Baş arkasında triceps esnetme', 'Overhead triceps stretch', 'TR', 'S', 'bw', 1, 'd', MH],
  ['alman-asilis', 'Alman asılışı (german hang)', 'German hang', 'OO', 'G,BI', 'bw', 1, 'd', MH],
  ['open-book', 'Yan yatarak açılan kitap (open book)', 'Open book thoracic rotation', 'S', 'G', 'bw', 1, 'd', M],
  ['dortayak-thoracic', 'Dört ayak üstünde göğüs omurgası rotasyonu', 'Quadruped thoracic rotation', 'S', 'OA', 'bw', 1, 'd', M],
  ['igne-deligi', 'İğne deliği (thread the needle)', 'Thread the needle', 'S', 'OA,T', 'bw', 1, 'd', M],
  ['roller-thoracic', 'Foam roller üstünde göğüs omurgası açma', 'Foam roller thoracic extension', 'S', 'G', 'dg', 1, 'd', M],
  ['bilek-cars', 'El bileği çemberi (wrist CARs)', 'Wrist CARs', 'OK', '', 'bw', 1, 'd', M],
  ['bilek-fleksor-esnetme', 'Ön kol fleksör esnetme', 'Wrist flexor stretch', 'OK', '', 'bw', 1, 'd', MH],
  ['bilek-ekstansor-esnetme', 'Ön kol ekstansör esnetme', 'Wrist extensor stretch', 'OK', '', 'bw', 1, 'd', MH],
  /* ---------- OMURGA ---------- */
  ['kedi-deve', 'Kedi–deve (cat-cow)', 'Cat-cow', 'B', 'K', 'bw', 1, 'd', M],
  ['cocuk-pozu', 'Çocuk pozu (child’s pose)', 'Child’s pose', 'S', 'B,KA', 'bw', 1, 'd', MH],
  ['kobra-esnetme', 'Kobra esnetmesi', 'Cobra stretch', 'K', 'B', 'bw', 1, 'd', MH],
  ['sirtustu-burgu', 'Sırtüstü omurga burgusu', 'Supine spinal twist', 'B', 'KA,K', 'bw', 1, 'd', MH],
  ['yana-egilme-esnetme', 'Ayakta yana eğilme esnetmesi', 'Standing side bend stretch', 'K', 'S', 'bw', 1, 'd', MH],
  /* ---------- KALÇA VE KASIK ---------- */
  ['kalca-90-90', 'Kalça 90/90 geçişi', '90/90 hip switch', 'KA', 'AD', 'bw', 1, 'd', M],
  ['kalca-cars', 'Kalça çemberi (hip CARs)', 'Hip CARs', 'KA', 'AD', 'bw', 1, 'd', M],
  ['guvercin-esnetme', 'Güvercin esnetmesi (pigeon)', 'Pigeon stretch', 'KA', '', 'bw', 1, 'd', MH],
  ['kanepe-esnetme', 'Kanepe esnetmesi (couch stretch)', 'Couch stretch', 'Q', 'KA', 'bw', 1, 'd', MH],
  ['kalca-fleksor-esnetme', 'Yarım diz çökerek kalça fleksörü esnetme', 'Half-kneeling hip flexor stretch', 'Q', 'KA', 'bw', 1, 'd', MH],
  ['kurbaga-esnetme', 'Kurbağa esnetmesi (frog)', 'Frog stretch', 'AD', 'KA', 'bw', 1, 'd', MH],
  ['kelebek-esnetme', 'Kelebek esnetmesi', 'Butterfly stretch', 'AD', '', 'bw', 1, 'd', MH],
  ['yan-lunge-esnetme', 'Yan lunge esnetmesi (adduktor)', 'Side lunge adductor stretch', 'AD', 'KA', 'bw', 1, 'd', MH],
  ['pancake-esnetme', 'Pancake esnetmesi (bacaklar açık öne eğilme)', 'Pancake stretch', 'AD', 'H,B', 'bw', 1, 'd', MH],
  ['derin-squat-bekleme', 'Derin squatta bekleme', 'Deep squat hold', 'Q', 'KA,AD,BA', 'bw', 1, 'd', MH],
  ['dunyanin-en-iyi', 'Dünyanın en iyi esnetmesi (world’s greatest stretch)', 'World’s greatest stretch', 'KA', 'Q,H,S', 'bw', 1, 'd', M],
  ['orumcek-lunge', 'Örümcek adam lunge (dirsek yere)', 'Spiderman lunge', 'KA', 'AD,Q', 'bw', 1, 'd', M],
  ['figur-4-esnetme', 'Sırtüstü figür-4 esnetmesi (piriformis)', 'Figure-4 stretch', 'KA', '', 'bw', 1, 'd', MH],
  ['bacak-sallama-on', 'Öne arkaya bacak sallama', 'Front-to-back leg swings', 'KA', 'H,Q', 'bw', 1, 'd', M],
  ['bacak-sallama-yan', 'Yana bacak sallama', 'Side-to-side leg swings', 'AD', 'KA', 'bw', 1, 'd', M],
  ['kalca-kapisi', 'Kalça kapısı açma–kapama (gate opener)', 'Hip gate openers', 'KA', 'AD', 'bw', 1, 'd', M],
  ['dortayak-geri-sallanma', 'Dört ayak geriye sallanma (rock back)', 'Quadruped rock back', 'KA', 'B,AD', 'bw', 1, 'd', M],
  /* ---------- HAMSTRING ---------- */
  ['ayakta-hamstring-esnetme', 'Ayakta hamstring esnetme', 'Standing hamstring stretch', 'H', 'BA', 'bw', 1, 'd', MH],
  ['bant-hamstring-esnetme', 'Sırtüstü bantla hamstring esnetme', 'Supine band hamstring stretch', 'H', '', 'bd', 1, 'd', MH],
  ['pike-esnetme', 'Oturarak pike esnetmesi', 'Seated pike stretch', 'H', 'B,BA', 'bw', 1, 'd', MH],
  /* ---------- DİZ, AYAK BİLEĞİ, AYAK ---------- */
  ['diz-duvar-mob', 'Diz duvara ayak bileği mobilitesi', 'Knee-to-wall ankle mobility', 'BA', 'TI', 'bw', 1, 'd', M],
  ['ayak-bilegi-cars', 'Ayak bileği çemberi (ankle CARs)', 'Ankle CARs', 'BA', 'TI', 'bw', 1, 'd', M],
  ['duvar-baldir-esnetme', 'Duvarda baldır esnetme (diz düz)', 'Wall calf stretch', 'BA', '', 'bw', 1, 'd', MH],
  ['soleus-esnetme', 'Diz bükük soleus esnetmesi', 'Bent-knee soleus stretch', 'BA', '', 'bw', 1, 'd', MH],
  ['basamak-topuk-esnetme', 'Basamakta topuk düşürme esnetmesi', 'Step heel-drop calf stretch', 'BA', '', 'bw', 1, 'd', MH],
  ['ayak-parmak-esnetme', 'Diz çökerek ayak parmağı esnetmesi (toe sit)', 'Kneeling toe stretch', 'BA', 'TI', 'bw', 1, 'd', MH],
  ['kaval-esnetme', 'Diz çökerek kaval esnetmesi (ayak üstü)', 'Kneeling shin stretch', 'TI', 'Q', 'bw', 1, 'd', MH],
  // kullanıcının istediği ayak bileği hareketleri (vücut ağırlığıyla, oturarak ya da ayakta; bantlı eversiyon kuvvette)
  ['ayak-eversiyon', 'Ayak eversiyonu (dışa çevirme)', 'Toe eversions', 'TI', 'BA:.25', 'bw', 1, 'd', M],
  ['ayak-inversiyon', 'Ayak inversiyonu (içe çevirme)', 'Toe inversions', 'TI', 'BA:.25', 'bw', 1, 'd', M],
  ['ayak-pompasi', 'Ayak pompası (ayak bileği aşağı–yukarı)', 'Foot pumps', 'BA', 'TI', 'bw', 1, 'd', M],
  /* ---------- KUVVET: mobiliteye de hizmet eden (MOB_TAG ile işaretli) ---------- */
  ['releve-calf', 'Relevé calf raise (topuklar bitişik, bale)', 'Relevé calf raise', 'BA', '', 'bw', 1, 'u'],
  ['ice-donuk-calf', 'Ayak uçları içe calf raise (pigeon-toed)', 'Pigeon-toed calf raise', 'BA', '', 'bw', 1, 'u'],
  ['plaka-lu-raise', 'Plakayla Lu raise', 'Plate Lu raise', 'OY', 'T,OO', 'pl', 1, 'u'],
];

/** Başka türde olup mobilite filtresinde de görünen hareketler. */
export const MOB_TAG = new Set([
  'cene-ice', 'jefferson-curl', 'jefferson-squat', 'atg-split-squat', 'kazak-squat', 'kalca-ucagi', 'ters-nordic', 'dead-hang', 'skin-the-cat',
  'lu-raise', 'plaka-lu-raise', 'tibialis-raise', 'bant-tibialis', 'kb-tibialis', 'bant-eversiyon', 'releve-calf', 'ice-donuk-calf',
]);
