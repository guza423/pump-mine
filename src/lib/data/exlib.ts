/* ================= HAREKET KÜTÜPHANESİ =================
   Satır: [id, Türkçe ad, İngilizce ad (arama), ana kas, ikincil kaslar, ekipman, yorgunluk maliyeti 1–3, direnç profili, ek]
   Yorgunluk maliyeti (fat): 3 = ağır, eksenel yüklü ya da çok büyük kas kütlesi çalıştıran serbest ağırlık;
   2 = çok eklemli makine / dumbbell; 1 = tek eklem (izolasyon). Pliometrikte yorgunluk temas sayısı × yoğunluktan gelir.
   Direnç profili (prof): a = kas uzunken en zor, u = kas kısalırken en zor, o = hareketin ortasında en zor, d = boyunca benzer.
   Ek: k = 'o' olimpik, 'p' pliometrik, 'b' beceri, 'w' antrenman öncesi ısınma (V33), 's' izometrik (V42: kilo × süre) · i = pliometrik yoğunluk 1–4 · r = dinlenme (sn)
   · bio = biyomekanik modeli · not = kısa not
   Mevcut kayıtların id'leri korunur.
   V35 · Kas başına set payı (haftalık set hesabı, exShare): bir zor set ana kasa 1 set, her yardımcı kasa 0,5 set sayılır
   (Pelland ve ark. 2024: dolaylı seti 0,5 saymak kas gelişimini en iyi açıklıyor). Dengeleyiciler (karın, ön kol, boyun) 0,25;
   trapez yalnızca hareket ettirdiğinde (çekiş, row, arka omuz, dik çekiş, olimpik) 0,5, yoksa 0,25; bel kalça menteşesinde
   (deadlift, RDL, swing) 0,5, squat ve row'da 0,25; tek eklem hareketlerinde (ISO_IDS) yardımcılar 0,25.
   Kurala uymayan satırda pay elle yazılır: 'H:.25' (ikincil kas listesindeki sıra ve kaslar değişmez). */
import { byLang } from '../../i18n';
import { V39_ROWS } from './exlib-v39';
import { MOB_ROWS, MOB_TAG } from './exlib-mob';

const MUS_CODE = { G: 'Göğüs', OO: 'Omuz (ön)', OY: 'Omuz (yan)', OA: 'Omuz (arka)', S: 'Sırt', T: 'Trapez', B: 'Bel', BI: 'Biceps', TR: 'Triceps', OK: 'Ön kol', K: 'Karın', Q: 'Quadriceps', H: 'Hamstring', KA: 'Kalça', AD: 'Adduktor', BA: 'Baldır', TI: 'Tibialis', BO: 'Boyun', TV: 'Tüm vücut' };
// Etiketler gösterim içindir; dile göre değişir (V21). Kas adları (MUS_CODE) ise veri olarak Türkçe saklanır.
const EQ = byLang('eq', {
  tr: { bb: 'Barbell', db: 'Dumbbell', kb: 'Kettlebell', ez: 'EZ bar', tb: 'Trap bar', sm: 'Smith', cb: 'Kablo', mk: 'Makine', bw: 'Vücut ağırlığı', bd: 'Band', lm: 'Landmine', mb: 'Sağlık topu', pl: 'Plaka', sb: 'Özel bar', kz: 'Kızak', kt: 'Kutu / engel', sg: 'Strongman', dg: 'Diğer' },
  en: { bb: 'Barbell', db: 'Dumbbell', kb: 'Kettlebell', ez: 'EZ bar', tb: 'Trap bar', sm: 'Smith', cb: 'Cable', mk: 'Machine', bw: 'Bodyweight', bd: 'Band', lm: 'Landmine', mb: 'Medicine ball', pl: 'Plate', sb: 'Specialty bar', kz: 'Sled', kt: 'Box / hurdle', sg: 'Strongman', dg: 'Other' },
});
const KIND = byLang('kind', { tr: { k: 'Kuvvet', o: 'Olimpik', p: 'Pliometrik', b: 'Beceri', w: 'Isınma', d: 'Dövüş', s: 'İzometrik', m: 'Mobilite' }, en: { k: 'Strength', o: 'Olympic', p: 'Plyometric', b: 'Skill', w: 'Warm-up', d: 'Combat', m: 'Mobility', s: 'Isometric' } });
const PLYO_INT = byLang('plyoint', { tr: ['', 'Düşük', 'Orta', 'Yüksek', 'Şok (reaktif)'], en: ['', 'Low', 'Moderate', 'High', 'Shock (reactive)'] });
type Extra = { k?: 'o' | 'p' | 'b' | 'w' | 'd' | 's' | 'm'; i?: 1 | 2 | 3 | 4; h?: 1; r?: number; bio?: 'bench' | 'rdl' | 'yanaacis'; not?: string };
export interface LibraryExercise {
  id: string; name: string; en: string; muscle: string; sec: string[];
  eq: keyof typeof EQ; kind: 'kuvvet' | 'olimpik' | 'plyo' | 'beceri' | 'isinma' | 'dovus' | 'izometrik' | 'mobilite'; fat: 1 | 2 | 3;
  prof: 'a' | 'u' | 'o' | 'd'; rest: number; int?: 1 | 2 | 3 | 4; h?: 1;
  /** V53 · başka türde olup mobiliteye de hizmet eder (Mobilite filtresinde görünür) */
  mob?: true;
  bio?: Extra['bio']; not?: string;
}
export type Row = [string, string, string, keyof typeof MUS_CODE, string, keyof typeof EQ, 1 | 2 | 3, LibraryExercise['prof'], Extra?];
const EX_ROWS: Row[] = [
  /* ---------- GÖĞÜS ---------- */
  ['duz-bench', 'Düz bench press', 'Barbell bench press', 'G', 'OO,TR', 'bb', 3, 'a', { r: 180 }],
  ['egimli-bench', 'Eğimli bench press', 'Incline barbell bench press', 'G', 'OO,TR', 'bb', 3, 'a', { r: 180, bio: 'bench' }],
  ['asagi-egimli-bench', 'Aşağı eğimli bench press', 'Decline barbell bench press', 'G', 'TR,OO', 'bb', 3, 'a'],
  ['genis-bench', 'Geniş tutuş bench press', 'Wide-grip bench press', 'G', 'OO', 'bb', 3, 'a'],
  ['duraklamali-bench', 'Duraklamalı bench press', 'Paused bench press', 'G', 'OO,TR', 'bb', 3, 'a'],
  ['spoto-press', 'Spoto press', 'Spoto press', 'G', 'OO,TR', 'bb', 3, 'a'],
  ['larsen-press', 'Larsen press', 'Larsen press', 'G', 'OO,TR', 'bb', 3, 'a'],
  ['ters-tutus-bench', 'Ters tutuş bench press', 'Reverse-grip bench press', 'G', 'OO,TR', 'bb', 3, 'a'],
  ['guillotine-press', 'Boyna doğru bench press (guillotine)', 'Guillotine press', 'G', 'OO', 'bb', 2, 'a'],
  ['floor-press', 'Yerde press (floor press)', 'Floor press', 'G', 'TR,OO', 'bb', 2, 'u'],
  ['pin-press', 'Pimden bench press (pin press)', 'Pin press', 'G', 'TR,OO', 'bb', 3, 'u'],
  ['board-press', 'Board press', 'Board press', 'TR', 'G,OO', 'bb', 3, 'u'],
  ['bantli-bench', 'Bantlı bench press', 'Banded bench press', 'G', 'TR,OO', 'bb', 3, 'u'],
  ['zincirli-bench', 'Zincirli bench press', 'Bench press with chains', 'G', 'TR,OO', 'bb', 3, 'u'],
  ['smith-bench', 'Smith makinede bench press', 'Smith machine bench press', 'G', 'OO,TR', 'sm', 2, 'a'],
  ['smith-egimli-bench', 'Smith makinede eğimli bench', 'Smith machine incline press', 'G', 'OO,TR', 'sm', 2, 'a'],
  ['smith-asagi-bench', 'Smith makinede aşağı eğimli bench', 'Smith machine decline press', 'G', 'TR,OO', 'sm', 2, 'a'],
  ['db-bench', 'Dumbbell bench press', 'Dumbbell bench press', 'G', 'OO,TR', 'db', 2, 'a'],
  ['egimli-db-press', 'Eğimli dumbbell press', 'Incline dumbbell press', 'G', 'OO', 'db', 2, 'a', { r: 120 }],
  ['asagi-egimli-db-press', 'Aşağı eğimli dumbbell press', 'Decline dumbbell press', 'G', 'TR,OO', 'db', 2, 'a'],
  ['notr-db-press', 'Nötr tutuş dumbbell press', 'Neutral-grip dumbbell press', 'G', 'TR,OO', 'db', 2, 'a'],
  ['tek-kol-db-bench', 'Tek kol dumbbell bench press', 'Single-arm dumbbell bench press', 'G', 'OO,TR,K', 'db', 2, 'a'],
  ['db-floor-press', 'Dumbbell yerde press', 'Dumbbell floor press', 'G', 'TR,OO', 'db', 2, 'u'],
  ['hex-press', 'Hex press (sıkıştırarak)', 'Squeeze press', 'G', 'TR', 'db', 1, 'o'],
  ['db-fly', 'Dumbbell fly', 'Dumbbell fly', 'G', 'OO', 'db', 1, 'a'],
  ['egimli-db-fly', 'Eğimli dumbbell fly', 'Incline dumbbell fly', 'G', 'OO', 'db', 1, 'a'],
  ['asagi-egimli-db-fly', 'Aşağı eğimli dumbbell fly', 'Decline dumbbell fly', 'G', 'OO', 'db', 1, 'a'],
  ['db-pullover', 'Dumbbell pullover', 'Dumbbell pullover', 'G', 'S,TR', 'db', 1, 'a'],
  ['svend-press', 'Svend press (plaka sıkıştırarak)', 'Svend press', 'G', 'OO', 'pl', 1, 'o'],
  ['gogus-press-mk', 'Göğüs press makinesi', 'Machine chest press', 'G', 'OO,TR', 'mk', 2, 'd'],
  ['egimli-press-mk', 'Eğimli göğüs press makinesi', 'Incline machine chest press', 'G', 'OO,TR', 'mk', 2, 'd'],
  ['asagi-press-mk', 'Aşağı eğimli göğüs press makinesi', 'Decline machine chest press', 'G', 'TR,OO', 'mk', 2, 'd'],
  ['plaka-gogus-press', 'Plaka yüklemeli göğüs press (iso-lateral)', 'Plate-loaded chest press', 'G', 'OO,TR', 'mk', 2, 'd'],
  ['pec-deck', 'Pec deck (kelebek)', 'Pec deck fly', 'G', 'OO', 'mk', 1, 'd'],
  ['kablo-crossover', 'Kablo crossover (yukarıdan aşağı)', 'High-to-low cable fly', 'G', 'OO', 'cb', 1, 'd'],
  ['kablo-fly', 'Aşağıdan yukarı kablo fly', 'Low-to-high cable fly', 'G', 'OO', 'cb', 1, 'd', { r: 90 }],
  ['orta-kablo-fly', 'Orta makarada kablo fly', 'Mid-pulley cable fly', 'G', 'OO', 'cb', 1, 'd'],
  ['tek-kol-kablo-fly', 'Tek kol kablo fly', 'Single-arm cable fly', 'G', 'OO', 'cb', 1, 'd'],
  ['sehpada-kablo-fly', 'Sehpada yatarak kablo fly', 'Flat-bench cable fly', 'G', 'OO', 'cb', 1, 'a'],
  ['egimli-kablo-fly', 'Eğimli sehpada kablo fly', 'Incline cable fly', 'G', 'OO', 'cb', 1, 'a'],
  ['ayakta-kablo-press', 'Ayakta kablo göğüs press', 'Standing cable chest press', 'G', 'OO,TR', 'cb', 1, 'd'],
  ['landmine-gogus-press', 'Landmine göğüs press (iki el)', 'Two-hand landmine press', 'G', 'OO,TR', 'lm', 2, 'd'],
  ['sinav', 'Şınav', 'Push-up', 'G', 'TR,OO,K', 'bw', 1, 'a'],
  ['agirlikli-sinav', 'Ağırlıklı şınav', 'Weighted push-up', 'G', 'TR,OO', 'pl', 2, 'a'],
  ['ayak-yuksek-sinav', 'Ayaklar yüksekte şınav', 'Decline push-up', 'G', 'OO,TR', 'bw', 1, 'a'],
  ['derin-sinav', 'Derin şınav (deficit)', 'Deficit push-up', 'G', 'TR,OO', 'bw', 1, 'a'],
  ['halka-sinav', 'Halkada şınav', 'Ring push-up', 'G', 'TR,OO,K', 'bw', 1, 'a'],
  ['gogus-dips', 'Göğüs dips (öne eğik)', 'Chest dip', 'G', 'TR,OO', 'bw', 2, 'a'],
  ['agirlikli-dips', 'Ağırlıklı dips', 'Weighted dip', 'G', 'TR,OO', 'pl', 2, 'a'],

  /* ---------- OMUZ (ÖN) ---------- */
  ['ayakta-ohp', 'Ayakta barbell omuz press (OHP)', 'Standing overhead press', 'OO', 'OY,TR,K', 'bb', 3, 'a'],
  ['oturarak-bb-press', 'Oturarak barbell omuz press', 'Seated barbell shoulder press', 'OO', 'OY,TR', 'bb', 2, 'a'],
  ['ense-press', 'Enseden press', 'Behind-the-neck press', 'OO', 'OY,TR', 'bb', 2, 'a'],
  ['z-press', 'Z press (yerde oturarak)', 'Z press', 'OO', 'OY,TR,K', 'bb', 2, 'a'],
  ['bradford-press', 'Bradford press', 'Bradford press', 'OO', 'OY,TR', 'bb', 2, 'o'],
  ['smith-omuz-press', 'Smith makinede omuz press', 'Smith machine shoulder press', 'OO', 'OY,TR', 'sm', 2, 'a'],
  ['db-omuz-press', 'Oturarak dumbbell omuz press', 'Seated dumbbell shoulder press', 'OO', 'TR,OY', 'db', 2, 'a', { r: 120 }],
  ['ayakta-db-press', 'Ayakta dumbbell omuz press', 'Standing dumbbell shoulder press', 'OO', 'TR,OY,K', 'db', 2, 'a'],
  ['tek-kol-db-press', 'Tek kol ayakta dumbbell press', 'Single-arm dumbbell press', 'OO', 'TR,OY,K', 'db', 2, 'a'],
  ['arnold-press', 'Arnold press', 'Arnold press', 'OO', 'OY,TR', 'db', 2, 'a'],
  ['omuz-press-mk', 'Omuz press makinesi', 'Machine shoulder press', 'OO', 'OY,TR', 'mk', 2, 'd'],
  ['landmine-press', 'Landmine press (tek kol)', 'Single-arm landmine press', 'OO', 'G,TR,K', 'lm', 2, 'd'],
  ['kb-press', 'Kettlebell omuz press', 'Kettlebell overhead press', 'OO', 'TR,OY', 'kb', 2, 'a'],
  ['bottoms-up-press', 'Ters kettlebell press (bottoms-up)', 'Bottoms-up kettlebell press', 'OO', 'OK,TR', 'kb', 1, 'a'],
  ['pike-sinav', 'Pike şınav', 'Pike push-up', 'OO', 'TR', 'bw', 1, 'a'],
  ['amut-sinav', 'Amutta şınav', 'Handstand push-up', 'OO', 'TR,T', 'bw', 2, 'a'],
  ['on-omuz-kaldiris', 'Ön omuz kaldırış', 'Dumbbell front raise', 'OO', '', 'db', 1, 'u', { r: 75 }],
  ['bb-on-kaldiris', 'Barbell ön kaldırış', 'Barbell front raise', 'OO', '', 'bb', 1, 'u'],
  ['plaka-on-kaldiris', 'Plaka ile ön kaldırış', 'Plate front raise', 'OO', '', 'pl', 1, 'u'],
  ['kablo-on-kaldiris', 'Kablo ön kaldırış', 'Cable front raise', 'OO', '', 'cb', 1, 'd'],
  ['kablo-ice-rotasyon', 'Kablo içe rotasyon', 'Cable internal rotation', 'OO', '', 'cb', 1, 'd'],

  /* ---------- OMUZ (YAN) ---------- */
  ['yana-acis', 'Yana açış', 'Dumbbell lateral raise', 'OY', 'T', 'db', 1, 'u', { r: 75, bio: 'yanaacis' }],
  ['oturarak-yana-acis', 'Oturarak yana açış', 'Seated lateral raise', 'OY', 'T', 'db', 1, 'u'],
  ['yan-yatarak-yana-acis', 'Yan yatarak yana açış', 'Side-lying lateral raise', 'OY', '', 'db', 1, 'a'],
  ['tutunarak-yana-acis', 'Tutunarak eğik yana açış', 'Lean-away lateral raise', 'OY', '', 'db', 1, 'o'],
  ['kablo-yana-acis', 'Kablo yana açış', 'Cable lateral raise', 'OY', 'T', 'cb', 1, 'd', { r: 75, bio: 'yanaacis' }],
  ['arkadan-kablo-yana-acis', 'Arkadan çapraz kablo yana açış', 'Behind-the-back cable lateral raise', 'OY', '', 'cb', 1, 'a'],
  ['band-yana-acis', 'Band yana açış', 'Band lateral raise', 'OY', 'T', 'bd', 1, 'u', { r: 60, bio: 'yanaacis' }],
  ['yana-acis-mk', 'Yana açış makinesi', 'Machine lateral raise', 'OY', '', 'mk', 1, 'd'],
  ['landmine-yana-acis', 'Landmine yana açış', 'Landmine lateral raise', 'OY', '', 'lm', 1, 'd'],
  ['y-kaldiris', 'Eğimli sehpada Y kaldırış', 'Incline Y-raise', 'OY', 'T,OA', 'db', 1, 'u'],
  ['bb-dik-cekis', 'Barbell dik çekiş (upright row)', 'Barbell upright row', 'OY', 'T,OO', 'bb', 2, 'u'],
  ['db-dik-cekis', 'Dumbbell dik çekiş', 'Dumbbell upright row', 'OY', 'T,OO', 'db', 1, 'u'],
  ['kablo-dik-cekis', 'Kablo dik çekiş', 'Cable upright row', 'OY', 'T,OO', 'cb', 1, 'd'],

  /* ---------- OMUZ (ARKA) ---------- */
  ['egilerek-arka-omuz', 'Eğilerek arka omuz açış', 'Bent-over rear delt fly', 'OA', 'T', 'db', 1, 'u'],
  ['sehpada-arka-omuz', 'Eğimli sehpada yüzüstü arka omuz açış', 'Chest-supported rear delt fly', 'OA', 'T', 'db', 1, 'u'],
  ['ters-pec-deck', 'Ters pec deck', 'Reverse pec deck', 'OA', 'T', 'mk', 1, 'd'],
  ['face-pull', 'Face pull', 'Face pull', 'OA', 'T', 'cb', 1, 'u'],
  ['kablo-arka-omuz', 'Çapraz kablo arka omuz açış', 'Cable rear delt fly', 'OA', 'T', 'cb', 1, 'd'],
  ['tek-kol-kablo-arka', 'Tek kol kablo arka omuz', 'Single-arm cable reverse fly', 'OA', '', 'cb', 1, 'd'],
  ['band-pull-apart', 'Band pull-apart', 'Band pull-apart', 'OA', 'T', 'bd', 1, 'u'],
  ['arka-omuz-row', 'Arka omuz row (dirsek açık)', 'Rear delt row', 'OA', 'T,S', 'db', 1, 'u'],
  ['yuzustu-t-kaldiris', 'Yüzüstü T kaldırış', 'Prone T-raise', 'OA', 'T', 'db', 1, 'u'],
  ['kablo-disa-rotasyon', 'Kablo dışa rotasyon', 'Cable external rotation', 'OA', '', 'cb', 1, 'd'],
  ['yan-yatarak-disa-rotasyon', 'Yan yatarak dumbbell dışa rotasyon', 'Side-lying external rotation', 'OA', '', 'db', 1, 'o'],
  ['cuban-press', 'Cuban press', 'Cuban press', 'OA', 'OY,T', 'db', 1, 'd'],

  /* ---------- SIRT ---------- */
  ['barfiks', 'Barfiks', 'Pull-up', 'S', 'BI,OA', 'bw', 2, 'd', { r: 150 }],
  ['agirlikli-barfiks', 'Ağırlıklı barfiks', 'Weighted pull-up', 'S', 'BI,OA', 'pl', 2, 'd'],
  ['chin-up', 'Chin-up (ters tutuş barfiks)', 'Chin-up', 'S', 'BI', 'bw', 2, 'd'],
  ['notr-barfiks', 'Nötr tutuş barfiks', 'Neutral-grip pull-up', 'S', 'BI,OA', 'bw', 2, 'd'],
  ['genis-barfiks', 'Geniş tutuş barfiks', 'Wide-grip pull-up', 'S', 'BI,OA', 'bw', 2, 'd'],
  ['negatif-barfiks', 'Negatif barfiks', 'Negative pull-up', 'S', 'BI', 'bw', 2, 'd'],
  ['destekli-barfiks-mk', 'Destekli barfiks makinesi', 'Assisted pull-up machine', 'S', 'BI', 'mk', 1, 'd'],
  ['muscle-up', 'Muscle-up', 'Muscle-up', 'S', 'TR,G', 'bw', 2, 'd'],
  ['lat-pulldown', 'Lat pulldown (geniş tutuş)', 'Wide-grip lat pulldown', 'S', 'BI,OA', 'cb', 2, 'd'],
  ['dar-pulldown', 'Dar tutuş (V tutamak) pulldown', 'Close-grip lat pulldown', 'S', 'BI', 'cb', 2, 'd'],
  ['ters-pulldown', 'Ters tutuş pulldown', 'Underhand lat pulldown', 'S', 'BI', 'cb', 2, 'd'],
  ['tek-kol-pulldown', 'Tek kol pulldown', 'Single-arm lat pulldown', 'S', 'BI', 'cb', 1, 'd'],
  ['diz-cokerek-pulldown', 'Diz çökerek tek kol kablo pulldown', 'Kneeling single-arm cable pulldown', 'S', 'BI', 'cb', 1, 'a'],
  ['ense-pulldown', 'Enseden pulldown', 'Behind-the-neck pulldown', 'S', 'BI,OA', 'cb', 2, 'd'],
  ['pulldown-mk', 'Pulldown makinesi (plaka yüklemeli)', 'Machine pulldown', 'S', 'BI', 'mk', 2, 'd'],
  ['duz-kol-pulldown', 'Düz kol pulldown', 'Straight-arm pulldown', 'S', 'TR', 'cb', 1, 'a'],
  ['kablo-pullover', 'Kablo pullover (halat)', 'Cable pullover', 'S', 'TR', 'cb', 1, 'a'],
  ['pullover-mk', 'Pullover makinesi', 'Pullover machine', 'S', 'TR', 'mk', 1, 'a'],
  ['bb-row', 'Barbell row', 'Barbell bent-over row', 'S', 'OA,BI,B', 'bb', 3, 'u'],
  ['pendlay-row', 'Pendlay row', 'Pendlay row', 'S', 'OA,BI,B', 'bb', 3, 'u'],
  ['yates-row', 'Yates row (ters tutuş)', 'Yates row', 'S', 'BI,OA,B', 'bb', 3, 'u'],
  ['seal-row', 'Seal row (sehpada yüzüstü)', 'Seal row', 'S', 'OA,BI', 'bb', 2, 'u'],
  ['t-bar-row', 'T-bar row', 'T-bar row', 'S', 'OA,BI,B', 'lm', 2, 'u'],
  ['destekli-t-bar-row', 'Göğüs destekli T-bar row', 'Chest-supported T-bar row', 'S', 'OA,BI', 'mk', 2, 'u'],
  ['meadows-row', 'Meadows row', 'Meadows row', 'S', 'OA,BI', 'lm', 2, 'u'],
  ['tek-kol-landmine-row', 'Tek kol landmine row', 'Single-arm landmine row', 'S', 'OA,BI', 'lm', 2, 'u'],
  ['smith-row', 'Smith makinede row', 'Smith machine row', 'S', 'OA,BI', 'sm', 2, 'u'],
  ['db-row', 'Tek kol dumbbell row', 'One-arm dumbbell row', 'S', 'OA,BI', 'db', 2, 'u'],
  ['kroc-row', 'Kroc row', 'Kroc row', 'S', 'OA,BI,OK', 'db', 2, 'u'],
  ['destekli-db-row', 'Eğimli sehpada dumbbell row (göğüs destekli)', 'Chest-supported dumbbell row', 'S', 'OA,BI', 'db', 2, 'u'],
  ['iki-kol-db-row', 'Eğilerek iki kol dumbbell row', 'Bent-over dumbbell row', 'S', 'OA,BI,B', 'db', 2, 'u'],
  ['renegade-row', 'Renegade row', 'Renegade row', 'S', 'K,OA', 'db', 2, 'u'],
  ['kb-row', 'Kettlebell row', 'Kettlebell row', 'S', 'OA,BI', 'kb', 1, 'u'],
  ['kablo-row', 'Oturarak kablo row (dar tutamak)', 'Seated cable row', 'S', 'OA,BI', 'cb', 2, 'd'],
  ['genis-kablo-row', 'Geniş tutuş oturarak kablo row', 'Wide-grip seated cable row', 'S', 'OA,T', 'cb', 2, 'd'],
  ['tek-kol-kablo-row', 'Tek kol kablo row', 'Single-arm cable row', 'S', 'OA,BI', 'cb', 1, 'd'],
  ['row-mk', 'Göğüs destekli row makinesi', 'Chest-supported machine row', 'S', 'OA,BI', 'mk', 2, 'd'],
  ['iso-row-mk', 'Plaka yüklemeli row makinesi (iso-lateral)', 'Iso-lateral row', 'S', 'OA,BI', 'mk', 2, 'd'],
  ['low-row-mk', 'Low row makinesi', 'Machine low row', 'S', 'BI,OA', 'mk', 2, 'd'],
  ['inverted-row', 'Ters barfiks (inverted row)', 'Inverted row', 'S', 'OA,BI', 'bw', 1, 'u'],
  ['halka-row', 'Halkada row', 'Ring row', 'S', 'OA,BI', 'bw', 1, 'u'],

  /* ---------- TRAPEZ ---------- */
  ['shrug', 'Shrug', 'Dumbbell shrug', 'T', '', 'db', 1, 'u', { r: 90 }],
  ['bb-shrug', 'Barbell shrug', 'Barbell shrug', 'T', 'OK', 'bb', 2, 'u'],
  ['arkadan-shrug', 'Arkadan barbell shrug', 'Behind-the-back shrug', 'T', 'OK', 'bb', 1, 'u'],
  ['trap-bar-shrug', 'Trap bar shrug', 'Trap bar shrug', 'T', 'OK', 'tb', 2, 'u'],
  ['smith-shrug', 'Smith makinede shrug', 'Smith machine shrug', 'T', '', 'sm', 1, 'u'],
  ['kablo-shrug', 'Kablo shrug', 'Cable shrug', 'T', '', 'cb', 1, 'd'],
  ['shrug-mk', 'Shrug makinesi', 'Shrug machine', 'T', '', 'mk', 1, 'u'],
  ['egimli-shrug', 'Eğimli sehpada dumbbell shrug', 'Incline dumbbell shrug', 'T', '', 'db', 1, 'u'],
  ['kelso-shrug', 'Kelso shrug (göğüs destekli)', 'Kelso shrug', 'T', 'OA', 'db', 1, 'u'],
  ['ciftci-yuruyusu', 'Çiftçi yürüyüşü (farmer’s walk)', "Farmer's walk", 'T', 'OK,K,Q', 'db', 2, 'd', { not: 'Tekrar = tur (ör. 20 m)' }],

  /* ---------- BEL / ARKA ZİNCİR ---------- */
  ['deadlift', 'Deadlift (klasik)', 'Conventional deadlift', 'KA', 'H,B,Q:.25,T,OK', 'bb', 3, 'a', { r: 210 }],
  ['sumo-deadlift', 'Sumo deadlift', 'Sumo deadlift', 'KA', 'Q,AD,B', 'bb', 3, 'a', { r: 210 }],
  ['deficit-deadlift', 'Yükseltiden deadlift (deficit)', 'Deficit deadlift', 'KA', 'H,B,Q:.25', 'bb', 3, 'a', { r: 210 }],
  ['duraklamali-deadlift', 'Duraklamalı deadlift', 'Paused deadlift', 'KA', 'H,B,Q:.25', 'bb', 3, 'a', { r: 210 }],
  ['snatch-tutus-deadlift', 'Snatch tutuş deadlift', 'Snatch-grip deadlift', 'KA', 'H,B,T,S', 'bb', 3, 'a', { r: 210 }],
  ['bantli-deadlift', 'Bantlı deadlift', 'Banded deadlift', 'KA', 'H,B', 'bb', 3, 'u', { r: 210 }],
  ['trap-bar-deadlift', 'Trap bar deadlift', 'Trap bar deadlift', 'KA', 'Q,H,B,T', 'tb', 3, 'a', { r: 180 }],
  ['rack-pull', 'Rack pull', 'Rack pull', 'B', 'KA,T,H,OK', 'bb', 3, 'u'],
  ['good-morning', 'Good morning', 'Good morning', 'H', 'B,KA', 'bb', 3, 'a'],
  ['oturarak-good-morning', 'Oturarak good morning', 'Seated good morning', 'B', 'KA', 'bb', 2, 'a'],
  ['back-extension', 'Back extension (45°)', '45-degree back extension', 'B', 'KA,H', 'bw', 1, 'u'],
  ['agirlikli-back-extension', 'Ağırlıklı back extension', 'Weighted back extension', 'B', 'KA,H', 'pl', 1, 'u'],
  ['reverse-hyper', 'Reverse hyper', 'Reverse hyperextension', 'B', 'KA,H', 'mk', 1, 'u'],
  ['jefferson-curl', 'Jefferson curl', 'Jefferson curl', 'B', 'H', 'bb', 1, 'a'],
  ['superman', 'Superman', 'Superman', 'B', 'KA', 'bw', 1, 'u'],
  ['bird-dog', 'Bird dog', 'Bird dog', 'B', 'K,KA', 'bw', 1, 'd'],

  /* ---------- KALÇA ---------- */
  ['hip-thrust', 'Barbell hip thrust', 'Barbell hip thrust', 'KA', 'H:.25,Q:.25', 'bb', 2, 'u'],
  ['hip-thrust-mk', 'Hip thrust makinesi', 'Hip thrust machine', 'KA', 'H:.25', 'mk', 2, 'u'],
  ['smith-hip-thrust', 'Smith makinede hip thrust', 'Smith machine hip thrust', 'KA', 'H:.25', 'sm', 2, 'u'],
  ['tek-bacak-hip-thrust', 'Tek bacak hip thrust', 'Single-leg hip thrust', 'KA', 'H:.25', 'bw', 1, 'u'],
  ['glute-bridge', 'Barbell glute bridge', 'Barbell glute bridge', 'KA', 'H:.25', 'bb', 2, 'u'],
  ['glute-bridge-bw', 'Glute bridge', 'Bodyweight glute bridge', 'KA', 'H:.25', 'bw', 1, 'u'],
  ['frog-pump', 'Frog pump', 'Frog pump', 'KA', 'AD', 'bw', 1, 'u'],
  ['kablo-pull-through', 'Kablo pull-through', 'Cable pull-through', 'KA', 'H', 'cb', 1, 'u'],
  ['kablo-glute-kickback', 'Kablo glute kickback', 'Cable glute kickback', 'KA', 'H', 'cb', 1, 'd'],
  ['glute-kickback-mk', 'Glute kickback makinesi', 'Glute kickback machine', 'KA', 'H', 'mk', 1, 'd'],
  ['dort-ayak-kickback', 'Dört ayak üzerinde kickback', 'Quadruped kickback', 'KA', 'H', 'bw', 1, 'u'],
  ['kalca-odakli-hiper', 'Kalça odaklı back extension', 'Glute-focused back extension', 'KA', 'H,B', 'bw', 1, 'u'],
  ['abduksiyon-mk', 'Kalça abduksiyon makinesi (dışa açma)', 'Hip abduction machine', 'KA', '', 'mk', 1, 'd'],
  ['kablo-abduksiyon', 'Kablo ayakta dışa açma', 'Cable hip abduction', 'KA', '', 'cb', 1, 'd'],
  ['yan-yatarak-bacak', 'Yan yatarak bacak kaldırma', 'Side-lying leg raise', 'KA', '', 'bw', 1, 'u'],
  ['band-yanal-yuruyus', 'Band yanal yürüyüş', 'Lateral band walk', 'KA', '', 'bd', 1, 'd'],
  ['clamshell', 'Clamshell', 'Clamshell', 'KA', '', 'bd', 1, 'u'],
  ['fire-hydrant', 'Fire hydrant', 'Fire hydrant', 'KA', '', 'bw', 1, 'u'],
  ['kb-swing', 'Kettlebell swing', 'Kettlebell swing', 'KA', 'H,B,K', 'kb', 2, 'd', { not: 'Balistik: tekrarları patlayıcı yap, tükenişe gitme' }],
  ['tek-kol-kb-swing', 'Tek kol kettlebell swing', 'Single-arm kettlebell swing', 'KA', 'H,B,K,OK', 'kb', 2, 'd'],
  ['curtsy-lunge', 'Çapraz geri lunge (curtsy)', 'Curtsy lunge', 'KA', 'Q,AD', 'db', 1, 'a'],

  /* ---------- QUADRICEPS ---------- */
  ['squat', 'Squat', 'Back squat (high bar)', 'Q', 'KA,AD,B', 'bb', 3, 'a', { r: 180 }],
  ['low-bar-squat', 'Low-bar squat', 'Low-bar back squat', 'Q', 'KA,H,B', 'bb', 3, 'a', { r: 180 }],
  ['front-squat', 'Front squat', 'Front squat', 'Q', 'KA,B,K', 'bb', 3, 'a', { r: 180 }],
  ['duraklamali-squat', 'Duraklamalı squat', 'Paused squat', 'Q', 'KA,B', 'bb', 3, 'a', { r: 180 }],
  ['box-squat', 'Box squat', 'Box squat', 'Q', 'KA,H', 'bb', 3, 'a'],
  ['pin-squat', 'Pimden squat (Anderson)', 'Anderson squat', 'Q', 'KA,B', 'bb', 3, 'o'],
  ['safety-bar-squat', 'Safety bar squat (SSB)', 'Safety squat bar squat', 'Q', 'KA,B,T', 'sb', 3, 'a', { r: 180 }],
  ['zercher-squat', 'Zercher squat', 'Zercher squat', 'Q', 'KA,B,BI,K', 'bb', 3, 'a'],
  ['bantli-squat', 'Bantlı squat', 'Banded squat', 'Q', 'KA', 'bb', 3, 'u'],
  ['arkadan-hack-squat', 'Arkadan barbell hack squat', 'Barbell hack squat', 'Q', 'KA', 'bb', 2, 'a'],
  ['landmine-squat', 'Landmine squat', 'Landmine squat', 'Q', 'KA', 'lm', 2, 'a'],
  ['smith-squat', 'Smith makinede squat', 'Smith machine squat', 'Q', 'KA', 'sm', 2, 'a'],
  ['hack-squat', 'Hack squat makinesi', 'Machine hack squat', 'Q', 'KA', 'mk', 2, 'a'],
  ['ters-hack-squat', 'Ters hack squat', 'Reverse hack squat', 'KA', 'Q,H', 'mk', 2, 'a'],
  ['pendulum-squat', 'Pendulum squat', 'Pendulum squat', 'Q', 'KA', 'mk', 2, 'a'],
  ['belt-squat', 'Belt squat', 'Belt squat', 'Q', 'KA,AD', 'mk', 2, 'a'],
  ['v-squat', 'V-squat makinesi', 'V-squat machine', 'Q', 'KA', 'mk', 2, 'a'],
  ['leg-press', 'Leg press (45°)', '45-degree leg press', 'Q', 'KA,AD', 'mk', 2, 'a'],
  ['yatay-leg-press', 'Yatay leg press', 'Horizontal leg press', 'Q', 'KA', 'mk', 2, 'a'],
  ['tek-bacak-leg-press', 'Tek bacak leg press', 'Single-leg leg press', 'Q', 'KA', 'mk', 1, 'a'],
  ['goblet-squat', 'Goblet squat', 'Goblet squat', 'Q', 'KA,AD', 'db', 2, 'a'],
  ['topuk-yuksek-goblet', 'Topuklar yüksekte goblet squat', 'Heels-elevated goblet squat', 'Q', 'KA', 'db', 2, 'a'],
  ['db-squat', 'Dumbbell squat', 'Dumbbell squat', 'Q', 'KA', 'db', 2, 'a'],
  ['kb-on-squat', 'Çift kettlebell ön squat', 'Double kettlebell front squat', 'Q', 'KA,K', 'kb', 2, 'a'],
  ['bulgarian-split-squat', 'Bulgarian split squat', 'Bulgarian split squat', 'Q', 'KA,AD', 'db', 2, 'a'],
  ['bb-bulgarian', 'Barbell Bulgarian split squat', 'Barbell Bulgarian split squat', 'Q', 'KA,AD', 'bb', 2, 'a'],
  ['smith-split-squat', 'Smith makinede split squat', 'Smith machine split squat', 'Q', 'KA', 'sm', 2, 'a'],
  ['split-squat', 'Split squat', 'Split squat', 'Q', 'KA', 'db', 2, 'a'],
  ['one-lunge', 'Öne lunge', 'Forward lunge', 'Q', 'KA,AD', 'db', 2, 'a'],
  ['geri-lunge', 'Geri lunge', 'Reverse lunge', 'Q', 'KA', 'db', 2, 'a'],
  ['deficit-geri-lunge', 'Yükseltiden geri lunge', 'Deficit reverse lunge', 'Q', 'KA', 'db', 2, 'a'],
  ['yuruyen-lunge', 'Yürüyen lunge', 'Walking lunge', 'Q', 'KA,AD', 'db', 2, 'a'],
  ['bb-lunge', 'Barbell lunge', 'Barbell lunge', 'Q', 'KA', 'bb', 2, 'a'],
  ['yan-lunge', 'Yan lunge', 'Lateral lunge', 'Q', 'AD,KA', 'db', 1, 'a'],
  ['step-up', 'Step-up (dumbbell)', 'Dumbbell step-up', 'Q', 'KA', 'db', 2, 'a'],
  ['bb-step-up', 'Barbell step-up', 'Barbell step-up', 'Q', 'KA', 'bb', 2, 'a'],
  ['yan-step-up', 'Yan step-up', 'Lateral step-up', 'Q', 'KA', 'db', 1, 'a'],
  ['pistol-squat', 'Pistol squat', 'Pistol squat', 'Q', 'KA', 'bw', 1, 'a'],
  ['shrimp-squat', 'Shrimp squat', 'Shrimp squat', 'Q', 'KA', 'bw', 1, 'a'],
  ['sissy-squat', 'Sissy squat', 'Sissy squat', 'Q', '', 'bw', 1, 'a'],
  ['bisikletci-squat', 'Bisikletçi squat (dar, topuk yüksek)', 'Cyclist squat', 'Q', '', 'db', 2, 'a'],
  ['leg-extension', 'Leg extension', 'Leg extension', 'Q', '', 'mk', 1, 'u'],
  ['tek-bacak-leg-extension', 'Tek bacak leg extension', 'Single-leg leg extension', 'Q', '', 'mk', 1, 'u'],
  ['ters-nordic', 'Ters nordic (reverse nordic)', 'Reverse Nordic', 'Q', '', 'bw', 1, 'a'],
  ['ispanyol-squat', 'İspanyol squat (bantlı)', 'Spanish squat', 'Q', '', 'bd', 1, 'o'],
  ['duvar-oturusu', 'Duvar oturuşu (wall sit)', 'Wall sit', 'Q', '', 'bw', 1, 'd', { k: 's' }],
  ['kizak-itme', 'Kızak itme (sled push)', 'Sled push', 'Q', 'KA,BA', 'kz', 2, 'd', { not: 'Tekrar = tur (ör. 20 m)' }],
  ['kizak-geri-cekme', 'Geri yürüyerek kızak çekme', 'Backward sled drag', 'Q', '', 'kz', 2, 'd', { not: 'Tekrar = tur (ör. 20 m)' }],

  /* ---------- HAMSTRING ---------- */
  ['rdl', 'Romanian deadlift', 'Romanian deadlift', 'H', 'KA,B', 'bb', 3, 'a', { r: 150, bio: 'rdl' }],
  ['db-rdl', 'Dumbbell Romanian deadlift', 'Dumbbell Romanian deadlift', 'H', 'KA,B', 'db', 2, 'a'],
  ['tek-bacak-rdl', 'Tek bacak Romanian deadlift', 'Single-leg Romanian deadlift', 'H', 'KA', 'db', 2, 'a'],
  ['b-stance-rdl', 'B-stance RDL', 'B-stance Romanian deadlift', 'H', 'KA', 'db', 2, 'a'],
  ['smith-rdl', 'Smith makinede RDL', 'Smith machine Romanian deadlift', 'H', 'KA,B', 'sm', 2, 'a'],
  ['kb-rdl', 'Kettlebell RDL', 'Kettlebell Romanian deadlift', 'H', 'KA', 'kb', 2, 'a'],
  ['sldl', 'Düz bacak deadlift (stiff-leg)', 'Stiff-leg deadlift', 'H', 'KA,B', 'bb', 3, 'a'],
  ['leg-curl', 'Yatarak leg curl', 'Lying leg curl', 'H', 'BA', 'mk', 1, 'd', { r: 90 }],
  ['oturarak-leg-curl', 'Oturarak leg curl', 'Seated leg curl', 'H', '', 'mk', 1, 'a'],
  ['ayakta-leg-curl', 'Ayakta tek bacak leg curl', 'Standing leg curl', 'H', '', 'mk', 1, 'd'],
  ['kablo-leg-curl', 'Kablo ayakta leg curl', 'Cable leg curl', 'H', '', 'cb', 1, 'd'],
  ['db-leg-curl', 'Dumbbell leg curl (yüzüstü)', 'Dumbbell lying leg curl', 'H', '', 'db', 1, 'a'],
  ['band-leg-curl', 'Band leg curl', 'Band leg curl', 'H', '', 'bd', 1, 'u', { r: 60 }],
  ['nordic-curl', 'Nordic hamstring curl', 'Nordic hamstring curl', 'H', '', 'bw', 2, 'a'],
  ['glute-ham-raise', 'Glute-ham raise (GHR)', 'Glute-ham raise', 'H', 'KA,BA', 'mk', 2, 'a'],
  ['slider-leg-curl', 'Kaydırak leg curl', 'Slider leg curl', 'H', 'KA', 'bw', 1, 'o'],
  ['top-leg-curl', 'Pilates topuyla leg curl', 'Swiss ball leg curl', 'H', 'KA', 'dg', 1, 'o'],

  /* ---------- ADDUKTOR ---------- */
  ['adduksiyon-mk', 'Kalça adduksiyon makinesi (içe kapama)', 'Hip adduction machine', 'AD', '', 'mk', 1, 'd'],
  ['kablo-adduksiyon', 'Kablo içe kapama', 'Cable hip adduction', 'AD', '', 'cb', 1, 'd'],
  ['copenhagen-plank', 'Copenhagen plank', 'Copenhagen plank', 'AD', 'K', 'bw', 1, 'd', { k: 's' }],
  ['sumo-db-squat', 'Sumo squat (dumbbell)', 'Dumbbell sumo squat', 'AD', 'Q,KA', 'db', 2, 'a'],
  ['kazak-squat', 'Kazak squat (cossack)', 'Cossack squat', 'AD', 'Q,KA', 'kb', 1, 'a'],

  /* ---------- BALDIR / TİBİALİS ---------- */
  ['ayakta-calf-raise', 'Ayakta calf raise (makine)', 'Standing calf raise machine', 'BA', '', 'mk', 1, 'd'],
  ['oturarak-calf-raise', 'Oturarak calf raise', 'Seated calf raise', 'BA', '', 'mk', 1, 'd'],
  ['leg-press-calf', 'Leg press’te calf raise', 'Leg press calf raise', 'BA', '', 'mk', 1, 'd'],
  ['hack-calf', 'Hack squat makinesinde calf raise', 'Hack squat calf raise', 'BA', '', 'mk', 1, 'd'],
  ['smith-calf', 'Smith makinede calf raise', 'Smith machine calf raise', 'BA', '', 'sm', 1, 'd'],
  ['bb-calf', 'Barbell calf raise', 'Barbell calf raise', 'BA', '', 'bb', 1, 'd'],
  ['tek-bacak-calf', 'Tek bacak dumbbell calf raise', 'Single-leg dumbbell calf raise', 'BA', '', 'db', 1, 'd'],
  ['donkey-calf', 'Donkey calf raise', 'Donkey calf raise', 'BA', '', 'mk', 1, 'a'],
  ['tibialis-raise', 'Tibialis raise (ayak ucu kaldırma)', 'Tibialis raise', 'TI', '', 'bw', 1, 'd'],
  ['tib-bar', 'Tib bar ile ayak ucu kaldırma', 'Tib bar raise', 'TI', '', 'dg', 1, 'd'],

  /* ---------- BICEPS ---------- */
  ['bb-curl', 'Barbell curl', 'Barbell curl', 'BI', 'OK', 'bb', 1, 'o'],
  ['ez-curl', 'EZ bar curl', 'EZ bar curl', 'BI', 'OK', 'ez', 1, 'o'],
  ['db-curl', 'Dumbbell curl', 'Dumbbell curl', 'BI', 'OK', 'db', 1, 'o'],
  ['sirayla-db-curl', 'Sırayla dumbbell curl', 'Alternating dumbbell curl', 'BI', 'OK', 'db', 1, 'o'],
  ['hammer-curl', 'Hammer curl', 'Hammer curl', 'BI', 'OK', 'db', 1, 'o'],
  ['capraz-hammer-curl', 'Çapraz hammer curl', 'Cross-body hammer curl', 'BI', 'OK', 'db', 1, 'o'],
  ['egimli-db-curl', 'Eğimli sehpada dumbbell curl', 'Incline dumbbell curl', 'BI', '', 'db', 1, 'a'],
  ['ez-preacher-curl', 'EZ bar preacher curl', 'EZ bar preacher curl', 'BI', '', 'ez', 1, 'a'],
  ['db-preacher-curl', 'Tek kol dumbbell preacher curl', 'Single-arm dumbbell preacher curl', 'BI', '', 'db', 1, 'a'],
  ['preacher-mk', 'Preacher curl makinesi', 'Machine preacher curl', 'BI', '', 'mk', 1, 'd'],
  ['spider-curl', 'Spider curl', 'Spider curl', 'BI', '', 'db', 1, 'u'],
  ['konsantrasyon-curl', 'Konsantrasyon curl', 'Concentration curl', 'BI', '', 'db', 1, 'o'],
  ['drag-curl', 'Drag curl', 'Drag curl', 'BI', '', 'bb', 1, 'u'],
  ['21-curl', '21’ler (barbell curl)', '21s barbell curl', 'BI', 'OK', 'bb', 1, 'o'],
  ['kablo-curl', 'Kablo curl (düz bar)', 'Cable curl', 'BI', 'OK', 'cb', 1, 'd'],
  ['tek-kol-kablo-curl', 'Tek kol kablo curl', 'Single-arm cable curl', 'BI', '', 'cb', 1, 'd'],
  ['bayesian-curl', 'Bayesian kablo curl (arkadan)', 'Bayesian cable curl', 'BI', '', 'cb', 1, 'a'],
  ['yuksek-makara-curl', 'Yüksek makarada kablo curl', 'Overhead cable curl', 'BI', '', 'cb', 1, 'u'],
  ['halat-hammer-curl', 'Halatla kablo hammer curl', 'Rope hammer curl', 'BI', 'OK', 'cb', 1, 'd'],
  ['curl-mk', 'Biceps curl makinesi', 'Machine biceps curl', 'BI', '', 'mk', 1, 'd'],
  ['zottman-curl', 'Zottman curl', 'Zottman curl', 'BI', 'OK', 'db', 1, 'o'],

  /* ---------- TRICEPS ---------- */
  ['dar-bench', 'Dar tutuş bench press', 'Close-grip bench press', 'TR', 'G,OO', 'bb', 3, 'a'],
  ['jm-press', 'JM press', 'JM press', 'TR', 'G', 'bb', 2, 'o'],
  ['triceps-pushdown', 'Triceps pushdown', 'Straight-bar pushdown', 'TR', '', 'cb', 1, 'd', { r: 75 }],
  ['halat-pushdown', 'Halatla triceps pushdown', 'Rope pushdown', 'TR', '', 'cb', 1, 'd'],
  ['ters-pushdown', 'Ters tutuş pushdown', 'Reverse-grip pushdown', 'TR', '', 'cb', 1, 'd'],
  ['tek-kol-pushdown', 'Tek kol pushdown', 'Single-arm pushdown', 'TR', '', 'cb', 1, 'd'],
  ['halat-bas-ustu', 'Halatla baş üstü triceps extension', 'Overhead rope triceps extension', 'TR', '', 'cb', 1, 'a'],
  ['tek-kol-kablo-bas-ustu', 'Tek kol kablo baş üstü extension', 'Single-arm overhead cable extension', 'TR', '', 'cb', 1, 'a'],
  ['capraz-kablo-ext', 'Çapraz kablo triceps extension', 'Cross-body cable extension', 'TR', '', 'cb', 1, 'a'],
  ['db-bas-ustu', 'Dumbbell baş üstü extension (iki el)', 'Two-hand overhead dumbbell extension', 'TR', '', 'db', 1, 'a'],
  ['tek-kol-db-bas-ustu', 'Tek kol dumbbell baş üstü extension', 'Single-arm overhead dumbbell extension', 'TR', '', 'db', 1, 'a'],
  ['ez-skull-crusher', 'EZ bar skull crusher', 'EZ bar skull crusher', 'TR', '', 'ez', 1, 'a'],
  ['db-skull-crusher', 'Dumbbell skull crusher', 'Dumbbell lying triceps extension', 'TR', '', 'db', 1, 'a'],
  ['tate-press', 'Tate press', 'Tate press', 'TR', '', 'db', 1, 'o'],
  ['db-kickback', 'Dumbbell triceps kickback', 'Dumbbell kickback', 'TR', '', 'db', 1, 'u'],
  ['kablo-kickback', 'Kablo triceps kickback', 'Cable kickback', 'TR', '', 'cb', 1, 'd'],
  ['dips', 'Dips (paralel bar, dik)', 'Triceps dip', 'TR', 'G,OO', 'bw', 2, 'a'],
  ['sehpa-dips', 'Sehpa dips', 'Bench dip', 'TR', 'OO', 'bw', 1, 'a'],
  ['dips-mk', 'Dips makinesi', 'Machine dip', 'TR', 'G', 'mk', 1, 'd'],
  ['triceps-ext-mk', 'Triceps extension makinesi', 'Machine triceps extension', 'TR', '', 'mk', 1, 'd'],
  ['elmas-sinav', 'Elmas şınav', 'Diamond push-up', 'TR', 'G', 'bw', 1, 'a'],

  /* ---------- ÖN KOL / KAVRAMA ---------- */
  ['ters-curl', 'Ters tutuş curl', 'Reverse curl', 'OK', 'BI', 'ez', 1, 'o'],
  ['bb-bilek-curl', 'Barbell bilek curl', 'Barbell wrist curl', 'OK', '', 'bb', 1, 'd'],
  ['db-bilek-curl', 'Dumbbell bilek curl', 'Dumbbell wrist curl', 'OK', '', 'db', 1, 'd'],
  ['ters-bilek-curl', 'Ters bilek curl', 'Reverse wrist curl', 'OK', '', 'bb', 1, 'd'],
  ['arkadan-bilek-curl', 'Arkadan barbell bilek curl', 'Behind-the-back wrist curl', 'OK', '', 'bb', 1, 'd'],
  ['bilek-cevirme', 'Bilek çevirme (wrist roller)', 'Wrist roller', 'OK', '', 'dg', 1, 'd'],
  ['dead-hang', 'Barda asılı durma (dead hang)', 'Dead hang', 'OK', 'S', 'bw', 1, 'd', { k: 's' }],
  ['plaka-sikistirma', 'Plaka sıkıştırma (pinch)', 'Plate pinch', 'OK', '', 'pl', 1, 'd'],
  ['tek-kol-tasima', 'Tek kol taşıma (suitcase carry)', 'Suitcase carry', 'K', 'OK,T', 'kb', 1, 'd', { not: 'Tekrar = tur (ör. 20 m)' }],

  /* ---------- KARIN ---------- */
  ['mekik', 'Mekik (crunch)', 'Crunch', 'K', '', 'bw', 1, 'u'],
  ['kablo-crunch', 'Diz çökerek kablo crunch', 'Kneeling cable crunch', 'K', '', 'cb', 1, 'd'],
  ['crunch-mk', 'Karın crunch makinesi', 'Ab crunch machine', 'K', '', 'mk', 1, 'd'],
  ['sit-up', 'Sit-up', 'Sit-up', 'K', '', 'bw', 1, 'a'],
  ['asagi-egimli-situp', 'Aşağı eğimli sit-up (ağırlıklı)', 'Weighted decline sit-up', 'K', '', 'pl', 1, 'a'],
  ['asili-bacak-kaldirma', 'Asılı bacak kaldırma', 'Hanging leg raise', 'K', 'OK', 'bw', 1, 'u'],
  ['asili-diz-cekme', 'Asılı diz çekme', 'Hanging knee raise', 'K', '', 'bw', 1, 'u'],
  ['kaptan-sandalyesi', 'Kaptan sandalyesinde diz çekme', "Captain's chair knee raise", 'K', '', 'mk', 1, 'u'],
  ['toes-to-bar', 'Toes to bar', 'Toes to bar', 'K', 'S,OK', 'bw', 1, 'u'],
  ['yerde-bacak-kaldirma', 'Yerde bacak kaldırma', 'Lying leg raise', 'K', '', 'bw', 1, 'a'],
  ['ters-mekik', 'Ters mekik (reverse crunch)', 'Reverse crunch', 'K', '', 'bw', 1, 'u'],
  ['v-up', 'V-up', 'V-up', 'K', '', 'bw', 1, 'o'],
  ['bisiklet-mekik', 'Bisiklet mekik', 'Bicycle crunch', 'K', '', 'bw', 1, 'o'],
  ['ab-wheel', 'Ab wheel (tekerlek)', 'Ab wheel rollout', 'K', 'S', 'dg', 1, 'a'],
  ['bb-rollout', 'Barbell rollout', 'Barbell rollout', 'K', 'S', 'bb', 1, 'a'],
  ['dragon-flag', 'Dragon flag', 'Dragon flag', 'K', '', 'bw', 1, 'a'],
  ['plank', 'Plank', 'Plank', 'K', '', 'bw', 1, 'd', { k: 's' }],
  ['agirlikli-plank', 'Ağırlıklı plank', 'Weighted plank', 'K', '', 'pl', 1, 'd', { k: 's' }],
  ['yan-plank', 'Yan plank', 'Side plank', 'K', 'KA', 'bw', 1, 'd', { k: 's' }],
  ['hollow-hold', 'Hollow hold', 'Hollow body hold', 'K', '', 'bw', 1, 'd', { k: 's' }],
  ['l-sit', 'L-sit', 'L-sit', 'K', 'TR', 'bw', 1, 'd'],
  ['dead-bug', 'Dead bug', 'Dead bug', 'K', '', 'bw', 1, 'd'],
  ['pallof-press', 'Pallof press', 'Pallof press', 'K', '', 'cb', 1, 'd'],
  ['kablo-woodchop', 'Kablo woodchopper', 'Cable woodchopper', 'K', 'OO', 'cb', 1, 'd'],
  ['landmine-rotasyon', 'Landmine rotasyon', 'Landmine rotation', 'K', 'OO', 'lm', 1, 'd'],
  ['russian-twist', 'Russian twist', 'Russian twist', 'K', '', 'pl', 1, 'd'],
  ['silecek', 'Silecek (windshield wiper)', 'Windshield wiper', 'K', '', 'bw', 1, 'd'],
  ['db-yana-egilme', 'Dumbbell yana eğilme', 'Dumbbell side bend', 'K', '', 'db', 1, 'd'],
  ['hiper-yana-egilme', '45° sehpada yana eğilme', 'Side bend on hyperextension bench', 'K', '', 'bw', 1, 'u'],

  /* ---------- BOYUN ---------- */
  ['boyun', 'Boyun çalışması', 'Neck training', 'BO', '', 'bw', 1, 'd', { r: 60 }],
  ['plaka-boyun-fleksiyon', 'Plaka ile boyun fleksiyonu (sırtüstü)', 'Plate neck flexion', 'BO', '', 'pl', 1, 'd'],
  ['plaka-boyun-ekstansiyon', 'Plaka ile boyun ekstansiyonu (yüzüstü)', 'Plate neck extension', 'BO', 'T', 'pl', 1, 'd'],
  ['kayisla-boyun', 'Kafa kayışıyla boyun ekstansiyonu', 'Neck harness extension', 'BO', 'T', 'dg', 1, 'd'],
  ['yana-boyun', 'Yana boyun fleksiyonu', 'Lateral neck flexion', 'BO', '', 'pl', 1, 'd'],
  ['boyun-mk', 'Boyun makinesi (4 yön)', '4-way neck machine', 'BO', '', 'mk', 1, 'd'],
  ['bantli-boyun', 'Bantla boyun çalışması', 'Banded neck training', 'BO', '', 'bd', 1, 'd'],

  /* ---------- TÜM VÜCUT / STRONGMAN ---------- */
  ['thruster', 'Thruster', 'Barbell thruster', 'TV', 'Q,OO,KA,TR', 'bb', 3, 'd'],
  ['db-thruster', 'Dumbbell thruster', 'Dumbbell thruster', 'TV', 'Q,OO', 'db', 2, 'd'],
  ['db-clean-press', 'Dumbbell clean & press', 'Dumbbell clean and press', 'TV', 'OO,KA,Q,T', 'db', 2, 'd'],
  ['turk-kalkisi', 'Türk kalkışı (Turkish get-up)', 'Turkish get-up', 'TV', 'OO,K,KA', 'kb', 2, 'd'],
  ['log-press', 'Log press', 'Log press', 'OO', 'TR,Q,K', 'sg', 3, 'a'],
  ['atlas-tasi', 'Atlas taşı', 'Atlas stone', 'TV', 'KA,B,BI', 'sg', 3, 'd'],
  ['lastik-cevirme', 'Lastik çevirme', 'Tire flip', 'TV', 'KA,Q,B', 'sg', 3, 'd'],
  ['yoke-yuruyusu', 'Yoke yürüyüşü', 'Yoke walk', 'TV', 'Q,K,T', 'sg', 3, 'd', { not: 'Tekrar = tur (ör. 20 m)' }],
  ['kum-torbasi-omuz', 'Kum torbası omuza alma', 'Sandbag to shoulder', 'TV', 'KA,B,BI', 'sg', 2, 'd'],

  /* ---------- OLİMPİK KALDIRIŞLAR VE TÜREVLERİ ---------- */
  ['power-clean', 'Power clean', 'Power clean', 'TV', 'KA,Q,H,T', 'bb', 3, 'd', { k: 'o' }],
  ['clean', 'Clean (tam squat)', 'Squat clean', 'TV', 'Q,KA,T', 'bb', 3, 'd', { k: 'o' }],
  ['hang-clean', 'Hang clean', 'Hang clean', 'TV', 'Q,KA,T', 'bb', 3, 'd', { k: 'o' }],
  ['hang-power-clean', 'Hang power clean', 'Hang power clean', 'TV', 'KA,T,H', 'bb', 3, 'd', { k: 'o' }],
  ['bloktan-clean', 'Bloktan clean', 'Clean from blocks', 'TV', 'Q,KA,T', 'bb', 3, 'd', { k: 'o' }],
  ['muscle-clean', 'Muscle clean', 'Muscle clean', 'TV', 'T,KA,OO', 'bb', 2, 'd', { k: 'o' }],
  ['clean-pull', 'Clean pull', 'Clean pull', 'KA', 'H,T,Q', 'bb', 2, 'd', { k: 'o' }],
  ['clean-high-pull', 'Clean high pull', 'Clean high pull', 'T', 'KA,H,OY', 'bb', 2, 'd', { k: 'o' }],
  ['clean-deadlift', 'Clean deadlift', 'Clean deadlift', 'KA', 'Q,H,B', 'bb', 3, 'a', { k: 'o' }],
  ['snatch', 'Snatch (koparma)', 'Squat snatch', 'TV', 'Q,KA,OO,T', 'bb', 3, 'd', { k: 'o' }],
  ['power-snatch', 'Power snatch', 'Power snatch', 'TV', 'KA,T,OO', 'bb', 3, 'd', { k: 'o' }],
  ['hang-snatch', 'Hang snatch', 'Hang snatch', 'TV', 'Q,KA,OO,T', 'bb', 3, 'd', { k: 'o' }],
  ['hang-power-snatch', 'Hang power snatch', 'Hang power snatch', 'TV', 'KA,T,OO', 'bb', 3, 'd', { k: 'o' }],
  ['muscle-snatch', 'Muscle snatch', 'Muscle snatch', 'OO', 'T,KA', 'bb', 2, 'd', { k: 'o' }],
  ['snatch-pull', 'Snatch pull', 'Snatch pull', 'KA', 'H,T,Q', 'bb', 2, 'd', { k: 'o' }],
  ['snatch-high-pull', 'Snatch high pull', 'Snatch high pull', 'T', 'KA,H,OY', 'bb', 2, 'd', { k: 'o' }],
  ['snatch-balance', 'Snatch balance', 'Snatch balance', 'Q', 'OO,T,K', 'bb', 2, 'd', { k: 'o' }],
  ['overhead-squat', 'Overhead squat', 'Overhead squat', 'Q', 'KA,OO,T,K', 'bb', 3, 'a', { k: 'o' }],
  ['clean-jerk', 'Silkme (clean & jerk)', 'Clean and jerk', 'TV', 'Q,KA,OO,TR', 'bb', 3, 'd', { k: 'o' }],
  ['split-jerk', 'Split jerk', 'Split jerk', 'OO', 'Q,TR,K', 'bb', 3, 'd', { k: 'o' }],
  ['power-jerk', 'Power jerk', 'Power jerk', 'OO', 'Q,TR', 'bb', 3, 'd', { k: 'o' }],
  ['push-jerk', 'Push jerk', 'Push jerk', 'OO', 'Q,TR', 'bb', 3, 'd', { k: 'o' }],
  ['push-press', 'Push press', 'Push press', 'OO', 'Q,TR,OY', 'bb', 3, 'a', { k: 'o' }],
  ['sicramali-shrug', 'Sıçramalı shrug (jump shrug)', 'Jump shrug', 'T', 'KA,BA', 'bb', 2, 'd', { k: 'o' }],
  ['db-snatch', 'Tek kol dumbbell snatch', 'Single-arm dumbbell snatch', 'TV', 'KA,OO,T', 'db', 2, 'd', { k: 'o' }],
  ['db-hang-clean', 'Dumbbell hang clean', 'Dumbbell hang clean', 'TV', 'KA,T,BI', 'db', 2, 'd', { k: 'o' }],
  ['kb-clean', 'Kettlebell clean', 'Kettlebell clean', 'TV', 'KA,T', 'kb', 2, 'd', { k: 'o' }],
  ['kb-snatch', 'Kettlebell snatch', 'Kettlebell snatch', 'TV', 'KA,OO,T', 'kb', 2, 'd', { k: 'o' }],

  /* ---------- PLİOMETRİK: ALT VÜCUT ----------
     Yoğunluk: 1 düşük (yerinde, kısa sıçramalar) · 2 orta (tek tekrar sıçramalar, kutu) · 3 yüksek (ardışık, tek bacak) · 4 şok (derinlikten reaktif) */
  ['pogo', 'Pogo sıçrama', 'Pogo hops', 'BA', 'Q:.25', 'bw', 1, 'd', { k: 'p', i: 1 }],
  ['tek-bacak-pogo', 'Tek bacak pogo', 'Single-leg pogo hops', 'BA', 'Q:.25', 'bw', 1, 'd', { k: 'p', i: 2 }],
  ['yanal-cizgi-sicrama', 'Yanal çizgi sıçrama (iki ayak)', 'Lateral line hops', 'BA', 'Q,AD', 'bw', 1, 'd', { k: 'p', i: 1 }],
  ['squat-jump', 'Squat jump (yerinde)', 'Squat jump', 'Q', 'KA,BA', 'bw', 1, 'd', { k: 'p', i: 2 }],
  ['cmj', 'Dikey sıçrama (CMJ)', 'Countermovement jump', 'Q', 'KA,BA', 'bw', 1, 'd', { k: 'p', i: 2 }],
  ['tuck-jump', 'Diz çekerek sıçrama (tuck jump)', 'Tuck jump', 'Q', 'KA,K', 'bw', 1, 'd', { k: 'p', i: 3 }],
  ['yildiz-sicrama', 'Yıldız sıçrama', 'Star jump', 'Q', 'KA,AD', 'bw', 1, 'd', { k: 'p', i: 2 }],
  ['makas-sicrama', 'Makas sıçrama (split jump)', 'Split squat jump', 'Q', 'KA', 'bw', 1, 'd', { k: 'p', i: 2 }],
  ['ardisik-makas', 'Ardışık makas sıçrama', 'Cycled split squat jump', 'Q', 'KA', 'bw', 1, 'd', { k: 'p', i: 3 }],
  ['kurbaga-sicrama', 'Kurbağa sıçrama', 'Frog jump', 'Q', 'KA,AD', 'bw', 1, 'd', { k: 'p', i: 2 }],
  ['dizden-sicrama', 'Dizden ayağa sıçrama', 'Kneeling jump', 'KA', 'Q', 'bw', 1, 'd', { k: 'p', i: 2 }],
  ['box-jump', 'Kutuya sıçrama (box jump)', 'Box jump', 'Q', 'KA,BA', 'kt', 1, 'd', { k: 'p', i: 2 }],
  ['oturarak-box-jump', 'Oturarak kutuya sıçrama', 'Seated box jump', 'KA', 'Q', 'kt', 1, 'd', { k: 'p', i: 2 }],
  ['yanal-box-jump', 'Yanal kutu sıçrama', 'Lateral box jump', 'Q', 'KA,AD', 'kt', 1, 'd', { k: 'p', i: 2 }],
  ['tek-bacak-box-jump', 'Tek bacak kutuya sıçrama', 'Single-leg box jump', 'Q', 'KA,BA', 'kt', 1, 'd', { k: 'p', i: 3 }],
  ['dusus-inisi', 'Düşüş inişi (drop landing)', 'Drop landing', 'Q', 'KA', 'kt', 1, 'd', { k: 'p', i: 2, not: 'Sıçrama yok: yumuşak ve dengeli iniş çalışması' }],
  ['koni-sicrama', 'Öne koni / engel sıçrama', 'Front cone hops', 'Q', 'BA,KA', 'kt', 1, 'd', { k: 'p', i: 2 }],
  ['yanal-koni-sicrama', 'Yanal koni sıçrama', 'Lateral cone hops', 'Q', 'BA,AD', 'kt', 1, 'd', { k: 'p', i: 2 }],
  ['engel-sicrama', 'Ardışık engel sıçrama (hurdle hops)', 'Hurdle hops', 'Q', 'BA,KA', 'kt', 1, 'd', { k: 'p', i: 3 }],
  ['uzun-atlama', 'Durarak uzun atlama', 'Standing broad jump', 'KA', 'Q,H', 'bw', 1, 'd', { k: 'p', i: 2 }],
  ['ardisik-uzun-atlama', 'Ardışık uzun atlama', 'Consecutive broad jumps', 'KA', 'Q,H', 'bw', 1, 'd', { k: 'p', i: 3 }],
  ['uc-adim-atlama', 'Durarak üç adım atlama', 'Standing triple jump', 'KA', 'Q,BA', 'bw', 1, 'd', { k: 'p', i: 3 }],
  ['bounding', 'Sıçrayarak koşu (bounding)', 'Alternate-leg bounding', 'KA', 'Q,H,BA', 'bw', 1, 'd', { k: 'p', i: 3 }],
  ['tek-bacak-bounding', 'Tek bacak bounding', 'Single-leg bounding', 'KA', 'Q,BA', 'bw', 1, 'd', { k: 'p', i: 4 }],
  ['yanal-bound', 'Yanal bound (paten sıçrama)', 'Lateral bound', 'KA', 'Q,AD', 'bw', 1, 'd', { k: 'p', i: 2 }],
  ['tek-bacak-hop', 'Tek bacak öne sıçrama', 'Single-leg forward hop', 'Q', 'KA,BA', 'bw', 1, 'd', { k: 'p', i: 3 }],
  ['tek-bacak-yanal-hop', 'Tek bacak yanal sıçrama', 'Single-leg lateral hop', 'Q', 'KA,AD,BA', 'bw', 1, 'd', { k: 'p', i: 3 }],
  ['tek-bacak-dikey', 'Tek bacak dikey sıçrama', 'Single-leg vertical jump', 'Q', 'KA,BA', 'bw', 1, 'd', { k: 'p', i: 3 }],
  ['sicra-dur', 'Tek bacak sıçra ve dur (hop and stick)', 'Hop and stick', 'Q', 'KA', 'bw', 1, 'd', { k: 'p', i: 2 }],
  ['power-skip', 'Yükseklik için skip (power skip)', 'Power skip', 'KA', 'BA,Q', 'bw', 1, 'd', { k: 'p', i: 2 }],
  ['mesafe-skip', 'Mesafe için skip', 'Skip for distance', 'KA', 'BA,Q', 'bw', 1, 'd', { k: 'p', i: 2 }],
  ['derinlik-sicrama', 'Derinlik sıçraması (depth jump)', 'Depth jump', 'Q', 'KA,BA', 'kt', 1, 'd', { k: 'p', i: 4, r: 180, not: 'Kutudan düş, yere değer değmez en yükseğe sıçra. 100 kg üstünde kutu 45 cm’yi geçmesin (NSCA)' }],
  ['drop-jump', 'Drop jump (kısa temas)', 'Drop jump', 'BA', 'Q,KA', 'kt', 1, 'd', { k: 'p', i: 4, r: 180, not: 'Temas süresi olabildiğince kısa; 100 kg üstünde kutu 45 cm’yi geçmesin' }],
  ['derinlikten-kutuya', 'Derinlikten kutuya sıçrama', 'Depth jump to box', 'Q', 'KA,BA', 'kt', 1, 'd', { k: 'p', i: 4, r: 180 }],
  ['derinlikten-uzun', 'Derinlikten uzun atlama', 'Depth jump to broad jump', 'KA', 'Q,H', 'kt', 1, 'd', { k: 'p', i: 4, r: 180 }],
  ['db-squat-jump', 'Dumbbell squat jump', 'Dumbbell squat jump', 'Q', 'KA,BA', 'db', 1, 'd', { k: 'p', i: 3 }],
  ['trap-bar-sicrama', 'Trap bar sıçrama', 'Trap bar jump', 'Q', 'KA,BA', 'tb', 2, 'd', { k: 'p', i: 3 }],
  ['bb-jump-squat', 'Barbell jump squat', 'Barbell jump squat', 'Q', 'KA,BA', 'bb', 2, 'd', { k: 'p', i: 3 }],

  /* ---------- PLİOMETRİK: ÜST VÜCUT VE SAĞLIK TOPU ---------- */
  ['egimli-plyo-sinav', 'Eğimli patlayıcı şınav', 'Incline plyo push-up', 'G', 'TR,OO', 'bw', 1, 'd', { k: 'p', i: 1 }],
  ['plyo-sinav', 'Patlayıcı şınav (plyo push-up)', 'Plyo push-up', 'G', 'TR,OO', 'bw', 1, 'd', { k: 'p', i: 2 }],
  ['alkisli-sinav', 'Alkışlı şınav', 'Clap push-up', 'G', 'TR,OO', 'bw', 1, 'd', { k: 'p', i: 3 }],
  ['derinlik-sinav', 'Derinlik şınavı (kutulardan)', 'Depth push-up', 'G', 'TR,OO', 'kt', 1, 'd', { k: 'p', i: 4, r: 180 }],
  ['mb-gogus-pasi', 'Sağlık topu göğüs pası', 'Medicine ball chest pass', 'G', 'TR,OO', 'mb', 1, 'd', { k: 'p', i: 2 }],
  ['mb-sirtustu-atis', 'Sırtüstü sağlık topu göğüs atışı', 'Supine medicine ball chest throw', 'G', 'TR,OO', 'mb', 1, 'd', { k: 'p', i: 2 }],
  ['mb-tek-kol-itme', 'Tek kol sağlık topu itme (shot put)', 'Medicine ball shot put', 'G', 'TR,OO,K', 'mb', 1, 'd', { k: 'p', i: 2 }],
  ['mb-bas-ustu-atis', 'Baş üstünden öne sağlık topu atışı', 'Overhead medicine ball throw', 'K', 'S,TR', 'mb', 1, 'd', { k: 'p', i: 2 }],
  ['mb-geri-atis', 'Geriye sağlık topu atışı (baş üstünden)', 'Backward overhead medicine ball throw', 'TV', 'KA,H,Q', 'mb', 1, 'd', { k: 'p', i: 2 }],
  ['mb-slam', 'Sağlık topu slam', 'Medicine ball slam', 'K', 'S,TR', 'mb', 1, 'd', { k: 'p', i: 2 }],
  ['mb-rotasyon', 'Rotasyonel sağlık topu atışı (duvara)', 'Rotational medicine ball throw', 'K', 'KA,OO', 'mb', 1, 'd', { k: 'p', i: 2 }],
  ['mb-kepce', 'Sağlık topu kepçe atışı (scoop toss)', 'Medicine ball scoop toss', 'TV', 'KA,H,Q', 'mb', 1, 'd', { k: 'p', i: 2 }],
  ['mb-squat-atis', 'Squat’tan yukarı sağlık topu atışı', 'Squat to overhead medicine ball throw', 'TV', 'Q,KA,OO', 'mb', 1, 'd', { k: 'p', i: 2 }],

  /* ---------- BECERİ ---------- */
  ['kip-up', 'Kip-up', 'Kip-up', 'K', 'KA,Q', 'bw', 1, 'd', { k: 'b' }],
  ['duvar-amut', 'Duvara karşı amut', 'Wall handstand', 'OO', 'TR,T', 'bw', 1, 'd', { k: 'b', h: 1 }],
  ['serbest-amut', 'Serbest amut', 'Freestanding handstand', 'OO', 'TR,T,K', 'bw', 1, 'd', { k: 'b', h: 1 }],
  ['amut-yurume', 'Amut yürüyüşü', 'Handstand walk', 'OO', 'TR,T,K', 'bw', 2, 'd', { k: 'b' }],
  ['bas-durusu', 'Baş duruşu', 'Headstand', 'K', 'OO,BO', 'bw', 1, 'd', { k: 'b', h: 1 }],
  ['karga-durusu', 'Karga duruşu', 'Crow pose', 'OO', 'TR,K', 'bw', 1, 'd', { k: 'b', h: 1 }],
  ['dirsek-dengesi', 'Dirsek dengesi', 'Elbow lever', 'K', 'OO,TR', 'bw', 1, 'd', { k: 'b', h: 1 }],
  ['tuck-front-lever', 'Toplu front lever', 'Tuck front lever', 'S', 'K,OA', 'bw', 1, 'd', { k: 'b', h: 1 }],
  ['front-lever', 'Front lever', 'Front lever', 'S', 'K,OA', 'bw', 2, 'd', { k: 'b', h: 1 }],
  ['back-lever', 'Back lever', 'Back lever', 'S', 'OO,BI,K', 'bw', 2, 'd', { k: 'b', h: 1 }],
  ['tuck-planche', 'Toplu planche', 'Tuck planche', 'OO', 'G,TR,K', 'bw', 2, 'd', { k: 'b', h: 1 }],
  ['planche', 'Planche', 'Full planche', 'OO', 'G,TR,K', 'bw', 3, 'd', { k: 'b', h: 1 }],
  ['insan-bayragi', 'İnsan bayrağı', 'Human flag', 'K', 'OY,S', 'bw', 2, 'd', { k: 'b', h: 1 }],
  ['v-sit', 'V-sit', 'V-sit', 'K', 'TR', 'bw', 1, 'd', { k: 'b', h: 1 }],
  ['manna', 'Manna', 'Manna', 'K', 'TR,OA', 'bw', 2, 'd', { k: 'b', h: 1 }],
  ['halka-muscle-up', 'Halkada muscle-up', 'Ring muscle-up', 'S', 'TR,G', 'bw', 2, 'd', { k: 'b' }],
  ['skin-the-cat', 'Skin the cat', 'Skin the cat', 'S', 'OO,K', 'bw', 1, 'd', { k: 'b' }],
  ['kopru', 'Köprü', 'Back bridge', 'B', 'OO,KA', 'bw', 1, 'd', { k: 'b', h: 1 }],
  ['ayaktan-kopru', 'Ayaktan köprüye iniş', 'Standing back bend to bridge', 'B', 'OO,KA', 'bw', 1, 'd', { k: 'b' }],
  ['yan-cember', 'Yan çember', 'Cartwheel', 'TV', 'OO', 'bw', 1, 'd', { k: 'b' }],
  ['round-off', 'Round-off', 'Round-off', 'TV', 'OO', 'bw', 1, 'd', { k: 'b' }],
  ['one-el-yaylanma', 'Öne el yaylanma', 'Front handspring', 'TV', 'OO,KA', 'bw', 2, 'd', { k: 'b' }],
  ['flik', 'Geri el yaylanma (flik)', 'Back handspring', 'TV', 'OO,KA', 'bw', 2, 'd', { k: 'b' }],
  ['one-salto', 'Öne salto', 'Front flip', 'TV', 'KA,Q', 'bw', 2, 'd', { k: 'b' }],
  ['geri-salto', 'Geri salto', 'Backflip', 'TV', 'KA,Q', 'bw', 2, 'd', { k: 'b' }],
  ['cift-gecis', 'İp atlama çift geçiş', 'Double under', 'BA', 'OY', 'dg', 1, 'd', { k: 'b' }],
  ['tek-kol-barfiks', 'Tek kol barfiks', 'One-arm pull-up', 'S', 'BI,OK', 'bw', 3, 'a', { k: 'b' }],
  ['tek-kol-sinav', 'Tek kol şınav', 'One-arm push-up', 'G', 'TR,K', 'bw', 2, 'a', { k: 'b' }],
  /* ---------- ISINMA (V33): listelerde en üstte gösterilir; yalnızca süre ve yoğunluk skalası girilir, hesaplara girmez ---------- */
  ['isinma', 'Antrenman öncesi ısınma', 'Pre-workout warm-up', 'TV', '', 'dg', 1, 'd', { k: 'w', r: 60 }],
  /* ---------- V35 eklemeleri (sona eklenir; listelerde kas grubuyla birlikte görünür) ---------- */
  ['bant-rotasyonel-row', 'Bantla tek kol rotasyonel row', 'Resistance band single-arm rotational row', 'S', 'K:.5,OA,BI', 'bd', 1, 'u', { r: 60 }],
  ['capraz-pogo', 'Çapraz pogo sıçrama (criss-cross)', 'Criss-cross hops', 'BA', 'AD,KA:.25', 'bw', 1, 'd', { k: 'p', i: 1 }],
  ['capraz-squat-jump', 'Çapraz squat sıçrama (criss-cross)', 'Criss-cross squat jumps', 'Q', 'KA,AD,BA', 'bw', 1, 'd', { k: 'p', i: 2 }],
  /* ---------- V39 eklemeleri: exlib-v39.ts ---------- */
  ...V39_ROWS,  /* ---------- V42 · İZOMETRİK: kilo × süre (sn) girilir; efor, ne kadar yandığına göre. Tutuşlar zor sete sayılır,
     tonaja ve 1RM'ye girmez. Plank, duvar oturuşu, asılı durma gibi mevcut tutuşlar da bu türe taşındı (id'leri aynı). ---------- */
  ['smith-izometrik-curl', 'Smith makinede izometrik curl (supine)', 'Smith machine isometric curl (supinated)', 'BI', 'OK', 'sm', 1, 'd', { k: 's', r: 90 }],
  ['smith-izometrik-ters-curl', 'Smith makinede izometrik ters curl (pronasyon)', 'Smith machine isometric reverse curl (pronated)', 'OK', 'BI', 'sm', 1, 'd', { k: 's', r: 90 }],
  ['db-izometrik-curl', 'Dumbbell izometrik curl (90° tutuş)', 'Dumbbell isometric curl hold', 'BI', 'OK', 'db', 1, 'd', { k: 's', r: 90 }],
  ['kablo-izometrik-curl', 'Kabloda izometrik curl', 'Cable isometric curl hold', 'BI', 'OK', 'cb', 1, 'd', { k: 's', r: 90 }],
  ['smith-izometrik-bench', 'Smith makinede izometrik bench tutuşu', 'Smith machine isometric bench press hold', 'G', 'OO,TR', 'sm', 2, 'd', { k: 's' }],
  ['izometrik-kablo-fly', 'Kabloda izometrik fly tutuşu', 'Isometric cable fly hold', 'G', 'OO:.25', 'cb', 1, 'd', { k: 's' }],
  ['izometrik-yana-acis', 'İzometrik yana açış tutuşu', 'Isometric lateral raise hold', 'OY', 'T', 'db', 1, 'd', { k: 's' }],
  ['izometrik-pushdown', 'Kabloda izometrik triceps tutuşu', 'Isometric cable pushdown hold', 'TR', '', 'cb', 1, 'd', { k: 's' }],
  ['izometrik-kablo-row', 'Kabloda izometrik row tutuşu', 'Isometric cable row hold', 'S', 'OA,BI', 'cb', 1, 'd', { k: 's' }],
  ['izometrik-barfiks', 'Barfikste yukarıda tutuş (izometrik)', 'Isometric pull-up hold', 'S', 'BI,OK', 'bw', 1, 'd', { k: 's' }],
  ['smith-izometrik-squat', 'Smith makinede izometrik squat tutuşu', 'Smith machine isometric squat hold', 'Q', 'KA,AD', 'sm', 2, 'd', { k: 's' }],
  ['izometrik-split-squat', 'İzometrik split squat tutuşu', 'Isometric split squat hold', 'Q', 'KA', 'db', 1, 'd', { k: 's' }],
  ['izometrik-leg-extension', 'İzometrik leg extension tutuşu', 'Isometric leg extension hold', 'Q', '', 'mk', 1, 'd', { k: 's' }],
  ['izometrik-leg-curl', 'İzometrik leg curl tutuşu', 'Isometric lying leg curl hold', 'H', 'BA:.25', 'mk', 1, 'd', { k: 's' }],
  ['smith-izometrik-hip-thrust', 'Smith makinede izometrik hip thrust tutuşu', 'Smith machine isometric hip thrust hold', 'KA', 'H:.25', 'sm', 1, 'd', { k: 's' }],
  ['smith-izometrik-calf', 'Smith makinede izometrik baldır tutuşu', 'Smith machine isometric calf raise hold', 'BA', '', 'sm', 1, 'd', { k: 's' }],
  /* V47 · kullanıcının yaptığı hareket, kütüphanede hep durur: sırtüstü, eller ve topuklar yerde, kalça açık tutuş.
     Arka zincir (bel dikleştiricileri, kalça, hamstring) + omuz ekstansiyonu (arka omuz) ve kilitli dirsek (triceps). */
  ['ters-plank', 'Ters plank', 'Reverse plank', 'B', 'KA,H,OA:.25,TR:.25', 'bw', 1, 'd', { k: 's' }],
  /* ---------- V53 · mobilite: exlib-mob.ts ---------- */
  ...MOB_ROWS,
];
const EX_LIB: LibraryExercise[] = EX_ROWS.map(([id, name, en, mus, sec, eq, fat, prof, x]) => {
  const o = x || {};
  const kind = o.k === 'o' ? 'olimpik' : o.k === 'p' ? 'plyo' : o.k === 'b' ? 'beceri' : o.k === 'w' ? 'isinma' : o.k === 'd' ? 'dovus' : o.k === 's' ? 'izometrik' : o.k === 'm' ? 'mobilite' : 'kuvvet';
  const rest = o.r || (kind === 'mobilite' ? 30 : kind === 'dovus' ? 60 : kind === 'beceri' ? 90 : kind === 'plyo' ? ((o.i || 2) >= 4 ? 180 : 120) : kind === 'olimpik' ? 150 : fat === 3 ? 180 : fat === 2 ? 120 : 75);
  const e: LibraryExercise = { id, name, en, muscle: MUS_CODE[mus], sec: sec ? sec.split(',').map((c) => MUS_CODE[c.split(':')[0] as keyof typeof MUS_CODE]) : [], eq, kind, fat, prof, rest };
  if (o.i) e.int = o.i;
  if (o.h) e.h = o.h;
  if (o.bio) e.bio = o.bio;
  if (o.not) e.not = o.not;
  if (MOB_TAG.has(id)) e.mob = true;
  return e;
});

/* V35 · Kas başına set payı. Kurallar dosya başında. */
const STAB = new Set(['K', 'OK', 'BO']);
const ISO_IDS = new Set([
  'db-fly', 'egimli-db-fly', 'asagi-egimli-db-fly', 'svend-press', 'pec-deck', 'kablo-crossover', 'kablo-fly', 'orta-kablo-fly', 'tek-kol-kablo-fly',
  'sehpada-kablo-fly', 'egimli-kablo-fly', 'db-pullover', 'kablo-pullover', 'pullover-mk', 'duz-kol-pulldown',
  'yana-acis', 'oturarak-yana-acis', 'kablo-yana-acis', 'band-yana-acis', 'leg-curl', 'slider-leg-curl', 'top-leg-curl',
  'kablo-glute-kickback', 'glute-kickback-mk', 'dort-ayak-kickback', 'frog-pump', 'superman', 'bird-dog',
  'ab-wheel', 'bb-rollout', 'yan-plank', 'l-sit', 'kablo-woodchop', 'landmine-rotasyon', 'toes-to-bar', 'asili-bacak-kaldirma', 'dead-hang',
  // V39
  'yerde-db-fly', 'bant-fly', 'tek-kol-pec-deck', 'bb-pullover', 'tek-kol-duz-kol-pulldown', 'bant-duz-kol-pulldown', 'lu-raise', 'kablo-y-kaldiris',
  'sehpada-yana-acis', 'tek-kol-yana-acis', 'bant-kickback', 'tek-bacak-yatarak-curl', 'tek-bacak-slider-curl', 'hamstring-walkout', 'body-saw',
  'ayakta-ab-wheel', 'yan-plank-kalca', 'asili-capraz-diz', 'top-pike', 'plank-omuz-dokunma', 'kablo-lift', 'kablo-krose', 'havluda-asili', 'tek-el-asili',
]);
function shareOf(id: string, k: Extra['k'], mus: string, code: string): number {
  if (STAB.has(code)) return 0.25;
  if (ISO_IDS.has(id)) return 0.25;
  if (code === 'T') return k === 'o' || ['OA', 'S', 'T'].includes(mus) || /dik-cekis|y-kaldiris|clean-press/.test(id) ? 0.5 : 0.25;
  if (code === 'B') return ['KA', 'H', 'TV', 'B'].includes(mus) ? 0.5 : 0.25;
  return 0.5;
}
const SHARE = new Map<string, [string, number][]>(EX_ROWS.map(([id, , , mus, sec, , , , x]) => {
  const list: [string, number][] = [[MUS_CODE[mus], 1]];
  (sec ? sec.split(',') : []).forEach((s) => {
    const [code, v] = s.split(':');
    list.push([MUS_CODE[code as keyof typeof MUS_CODE], v != null ? Number(v) : shareOf(id, x?.k, mus, code)]);
  });
  return [id, list];
}));
/** Bir zor setin kaslara payı: [[ana kas, 1], [yardımcı, 0.5 | 0.25], …] (kas adları Türkçe veri). */
const exShare = (ex: Pick<LibraryExercise, 'id' | 'muscle'>): [string, number][] => SHARE.get(ex.id) || [[ex.muscle, 1]];
const LIB_BY_ID = new Map(EX_LIB.map((e) => [e.id, e]));
/** Kayıttaki hareketin kas payları. Kütüphane dışı ya da kası değiştirilmiş harekette yalnız kendi kası 1. */
function itemShares(it: { exId?: string | null; muscle?: string }): [string, number][] {
  const lib = it.exId ? LIB_BY_ID.get(it.exId) : undefined;
  if (lib && (!it.muscle || it.muscle === lib.muscle)) return exShare(lib);
  return it.muscle ? [[it.muscle, 1]] : [];
}
/** Kas → set sayısı tablosuna n zor set ekler (paylarla). */
function addShares(map: Record<string, number>, it: { exId?: string | null; muscle?: string }, n: number) {
  if (!n) return;
  for (const [m, f] of itemShares(it)) map[m] = (map[m] || 0) + n * f;
}
/** Kütüphanedeki adla bulunamayan yaygın adlar (arama için). */
const SEARCH_ALIAS: Record<string, string> = {
  'ters-plank': 'reversed plank reverse plank ters plank',
  'ardisik-makas': 'jump lunge jumping lunge',
  'makas-sicrama': 'jump lunge',
  'dizden-sicrama': 'kneel to squat jump kneeling squat jump',
  'bant-rotasyonel-row': 'atletik rotasyon band row',
  // V53
  'tibialis-raise': 'toe raise toe raises ayak ucu kaldırma',
  'lu-raise': 'lu raises',
  'plaka-lu-raise': 'lu raises',
  'ice-donuk-calf': 'pigeon toe raises pigeon toed calf raises',
  'releve-calf': 'releve calf raises',
  'ayak-eversiyon': 'toe eversion ankle eversion',
  'ayak-inversiyon': 'toe inversion ankle inversion',
  'ayak-pompasi': 'ankle pumps',
  'kedi-deve': 'cat cow',
  'cocuk-pozu': 'childs pose',
  'dunyanin-en-iyi': 'worlds greatest stretch',
};
const searchAlias = (id: string) => SEARCH_ALIAS[id] || '';

/* V33 · Kilo sürgüsünde "vücut ağırlığı" seçeneği: ekipmanı vücut ağırlığı ya da plaka (ağırlıklı dips, barfiks vb.)
   olanlar ve ek yük olmadan da yapılan dumbbell hareketleri (lunge, split squat, step-up, tek bacak RDL). */
const BW_OK_IDS = new Set(['curtsy-lunge', 'bulgarian-split-squat', 'split-squat', 'one-lunge', 'geri-lunge', 'deficit-geri-lunge', 'yuruyen-lunge', 'yan-lunge', 'step-up', 'yan-step-up', 'tek-bacak-rdl']);
const canBodyweight = (ex?: Pick<LibraryExercise, 'id' | 'eq' | 'kind'> | null) =>
  !!ex && ex.kind !== 'isinma' && (ex.eq === 'bw' || ex.eq === 'pl' || BW_OK_IDS.has(ex.id));
/** V33 · ısınma (kardiyo) en üstte: listeler bununla sıralanır. */
const WARMUP_ID = 'isinma';
const warmFirst = <T extends { id?: string; exId?: string | null }>(list: T[]) => {
  const i = list.findIndex((e) => (e.exId || e.id) === WARMUP_ID);
  return i > 0 ? [list[i], ...list.slice(0, i), ...list.slice(i + 1)] : list;
};

/* V47 · Özel hareketin kütüphanede ikizi: kullanıcı kütüphanede olmayan bir hareketi özel olarak eklemiş, sonra hareket
   kütüphaneye girmişse (ör. "Reverse plank" / "Reversed plank" → Ters plank) seçicilerde yalnız kütüphanedeki görünür.
   Kayıtlar değişmez; eski setler kendi özel kimliğiyle kalır. Eşleşme ad (Türkçe, İngilizce) ve bilinen diğer adlarla. */
const ALT_NAMES: Record<string, string[]> = {
  'ters-plank': ['Reversed plank', 'Reverse planks', 'Reverse plank hold'],
};
const nameKey = (s: string) =>
  (s || '').toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
let twinIdx: Map<string, LibraryExercise> | null = null;
/** Ada göre kütüphanedeki karşılık (yoksa null). */
function libTwinOf(name: string | null | undefined): LibraryExercise | null {
  if (!name) return null;
  if (!twinIdx) {
    twinIdx = new Map();
    for (const e of EX_LIB) for (const n of [e.name, e.en, ...(ALT_NAMES[e.id] || [])]) if (!twinIdx.has(nameKey(n))) twinIdx.set(nameKey(n), e);
  }
  return twinIdx.get(nameKey(name)) || null;
}
/** Seçicilerde gösterilecek özel hareketler: kütüphanede ikizi olanlar çıkar. */
function customsNoTwin<T extends { name: string }>(custom: T[] = []): T[] {
  return custom.filter((c) => !libTwinOf(c.name));
}
/** Son yapılma haritası: ikizi olan özel hareketin tarihi kütüphanedeki karşılığına da yazılır (listede üste çıksın). */
function twinRecency(last: Map<string, number>, custom: { id: string; name: string }[] = []): Map<string, number> {
  let out = last;
  for (const c of custom) {
    const lib = libTwinOf(c.name);
    const at = lib ? Math.max(last.get(c.id) || 0, last.get(c.name) || 0) : 0;
    if (!lib || !(at > (out.get(lib.id) || 0))) continue;
    if (out === last) out = new Map(last);
    out.set(lib.id, at);
  }
  return out;
}

/** V53 · tür filtresi: "Mobilite" mobilite türünü ve mobiliteye de hizmet eden (mob) hareketleri gösterir. */
const kindMatch = (e: { kind?: string; mob?: boolean }, k: string) =>
  k === 'all' || (k === 'mobilite' ? e.kind === 'mobilite' || !!e.mob : (e.kind || 'kuvvet') === k);
/** V53 · süreyle girilen kütüphane hareketi: izometrik ya da süreli (h) mobilite. */
const timedLib = (e?: Pick<LibraryExercise, 'kind' | 'h'> | null) => !!e && (e.kind === 'izometrik' || (e.kind === 'mobilite' && !!e.h));
export { kindMatch, timedLib };
export { EX_LIB, MUS_CODE, EQ, KIND, PLYO_INT, canBodyweight, WARMUP_ID, warmFirst, exShare, itemShares, addShares, searchAlias, libTwinOf, customsNoTwin, twinRecency };
