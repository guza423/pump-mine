import { EQ } from '../../lib/data/exlib';
import type { LoadType } from '../../lib/data/exattrs';
import { byLang, decimalSep, getLang, t } from '../../i18n';

export type VisKind = 'bar' | 'mk' | 'db' | 'bw' | 'other';

export interface EqConfig {
  vis: VisKind;
  step: number;
  min: number;
  max: number;
  W: number;
}

// V33 · barbell 20 kg'ın altına inemez (boş olimpik bar); 0 kg seçeneği yok.
export const EQT: Record<VisKind, EqConfig> = {
  bar: { vis: 'bar', step: 2.5, min: 20, max: 300, W: 50 },
  // V46 · vücut ağırlığı + ek kilo: 0 = VA
  bw: { vis: 'bw', step: 2.5, min: 0, max: 150, W: 50 },
  mk: { vis: 'mk', step: 5, min: 0, max: 200, W: 100 },
  db: { vis: 'db', step: 2.5, min: 0, max: 80, W: 50 },
  other: { vis: 'other', step: 2.5, min: 0, max: 300, W: 50 },
};

export function eqConfig(eq?: string): EqConfig {
  if (eq === 'bb') return EQT.bar;
  if (eq === 'mk' || eq === 'cb') return EQT.mk;
  if (eq === 'db') return EQT.db;
  return EQT.other;
}

/** V46 · ağırlık seçici hareketin yük tipinden: plakalı bar (barbell 20 kg'dan; Smith, EZ, trap bar 0'dan), makine/kablo,
 *  dambıl, vücut ağırlığı + kg, düz bant. */
export function loadConfig(load: LoadType, eq?: string): EqConfig {
  if (load === 'bar') return eq === 'bb' ? EQT.bar : { ...EQT.bar, min: 0 };
  if (load === 'stack') return EQT.mk;
  if (load === 'free') return EQT.db;
  if (load === 'bw') return EQT.bw;
  return EQT.other;
}

export function eqLabel(eq?: string): string {
  if (!eq) return t('Özel');
  return (EQ as Record<string, string>)[eq] || t('Diğer');
}

// V34 · Bütün yatay sürgülerde iki hız: normal sürükleme %100; parmak bardan aşağı iyice inince (alt kenarın
// 56 px altı) %40. Geri dönüşte 36 px eşiği (titremesin diye). Ekranda gösterge yok.
export const SLOW_RATE = 0.4;
export function dragRate(clientY: number, r: { bottom: number }, prev = 1): number {
  const below = clientY - r.bottom;
  return below > (prev < 1 ? 36 : 56) ? SLOW_RATE : 1;
}

export const PX_SPEED_COLORS = ['#52e07c', '#c6e04a', '#ffc53d', '#ff8a3a', '#ff3b4e'] as const;

// Etiketler dile göre (V21/V22); sayılar (rir, rpe, vl) iki dilde aynı.
const PX_SPEED_TR = [
  { k: 'Aynı', d: 'İlki kadar hızlı · 5+ kaldı', rir: 5, rpe: 6, vl: 0.05 },
  { k: 'Hafif', d: 'Biraz yavaşladı · ~3 kaldı', rir: 3, rpe: 7, vl: 0.18 },
  { k: 'Belirgin', d: 'Belirgin yavaş · ~2 kaldı', rir: 2, rpe: 8, vl: 0.32 },
  { k: 'Çok', d: 'Çok yavaş · ~1 kaldı', rir: 1, rpe: 9, vl: 0.47 },
  { k: 'Zar zor', d: 'Zar zor çıktı · tükeniş', rir: 0, rpe: 10, vl: 0.62 },
] as const;
const PX_SPEED_EN = [
  { ...PX_SPEED_TR[0], k: 'Same', d: 'As fast as the first · 5+ left' },
  { ...PX_SPEED_TR[1], k: 'Slight', d: 'Slowed a little · ~3 left' },
  { ...PX_SPEED_TR[2], k: 'Clear', d: 'Clearly slower · ~2 left' },
  { ...PX_SPEED_TR[3], k: 'Big', d: 'Very slow · ~1 left' },
  { ...PX_SPEED_TR[4], k: 'Grind', d: 'Barely got it · failure' },
] as const;
export const PX_SPEED = byLang<readonly (typeof PX_SPEED_TR)[number][]>('pxspeed', { tr: PX_SPEED_TR, en: PX_SPEED_EN as never });
/* V42 · İzometrik: bar hareket etmediği için son tekrar hızı yerine efor (ne kadar yandı). Aynı beş basamak ve aynı
   RIR/RPE sayıları: "Rahat" zor sete sayılmaz (RIR 5), diğerleri sayılır. */
export const PX_ISO_EFFORT = byLang<readonly { k: string; d: string }[]>('pxiso', {
  tr: [
    { k: 'Rahat', d: 'Rahat tuttum · çok daha tutardım' },
    { k: 'Hafif', d: 'Hafif yandı · rahat devam ederdim' },
    { k: 'Belirgin', d: 'Belirgin yandı · biraz daha tutardım' },
    { k: 'Çok', d: 'Çok yandı · birkaç saniye kaldı' },
    { k: 'Tükeniş', d: 'Daha fazla tutamadım · bıraktım' },
  ],
  en: [
    { k: 'Easy', d: 'Easy hold · could go much longer' },
    { k: 'Light', d: 'Light burn · could keep going' },
    { k: 'Clear', d: 'Clear burn · a bit more left' },
    { k: 'Hard', d: 'Heavy burn · a few seconds left' },
    { k: 'Failure', d: "Couldn't hold longer · let go" },
  ],
});

export const PX_PLYO_Q = byLang('pxplyoq', {
  tr: [
    { k: 'Korundu', d: 'Yükseklik ve hız korundu', c: '#52e07c' },
    { k: 'Biraz düştü', d: 'Son tekrarlar biraz alçaldı', c: '#ffc53d' },
    { k: 'Belirgin düştü', d: 'Kalite bozuldu; seti bitir', c: '#ff3b4e' },
  ],
  en: [
    { k: 'Held', d: 'Height and speed held', c: '#52e07c' },
    { k: 'Dropped a bit', d: 'The last reps got a little lower', c: '#ffc53d' },
    { k: 'Clearly dropped', d: 'Quality broke down; end the set', c: '#ff3b4e' },
  ],
});

export const PX_SKILL_Q = byLang('pxskillq', {
  tr: [
    { k: 'Temiz', d: 'Temiz tekrar', c: '#52e07c' },
    { k: 'Kısmen', d: 'Kısmen çıktı', c: '#ffc53d' },
    { k: 'Olmadı', d: 'Henüz çıkmadı', c: '#ff3b4e' },
  ],
  en: [
    { k: 'Clean', d: 'Clean rep', c: '#52e07c' },
    { k: 'Partly', d: 'Partly there', c: '#ffc53d' },
    { k: 'Missed', d: 'Not there yet', c: '#ff3b4e' },
  ],
});

export const PL_COLORS: Record<number, string> = {
  25: '#e8384f',
  20: '#3d7fe0',
  15: '#f5c542',
  10: '#3fbf6a',
  5: '#ece8f4',
  2.5: '#4a4466',
  1.25: '#b8b4c8',
};

export const PL_DIM: Record<number, [number, number]> = {
  25: [10, 66],
  20: [10, 60],
  15: [9, 52],
  10: [8, 44],
  5: [7, 34],
  2.5: [6, 26],
  1.25: [5, 18],
};

const fan = (n: number, from: number, to: number) =>
  Array.from({ length: n }, (_, i) => ({
    a: Math.round(from + ((to - from) * i) / (n - 1)),
    far: i % 2 === 1,
  }));

export const P_UP = fan(8, -168, -12);
export const P_ALL = fan(14, -180, 154);

export function upTr(s: string): string {
  if (getLang() !== 'tr') return String(s).toUpperCase();
  return String(s)
    .split(' ')
    .map((w) => (/[ğüşöçıİĞÜŞÖÇ]/.test(w) ? w.toLocaleUpperCase('tr') : w.toUpperCase()))
    .join(' ');
}

// Kilo yazısı: Türkçede 82,5 · İngilizcede 82.5 (binlik ayırıcı yok; ayırıcı dilden gelir)
export function fk(v: number): string {
  return String(Math.round(v * 100) / 100).replace('.', decimalSep());
}

export function hms(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const x = s % 60;
  return (h ? h + ':' + String(m).padStart(2, '0') : String(m)) + ':' + String(x).padStart(2, '0');
}

export function par(n: number, a: string, b: string): string {
  return n === 0 ? '' : n % 2 ? a : b;
}

/** V52 · boş barın ağırlığı: olimpik bar 20 kg; Smith barı makineye bağlı, dengelenmiş sayılır → 0 kg (girilen kilo = plakalar). */
export const barKgOf = (eq?: string) => (eq === 'sm' ? 0 : 20);

export function computeBarPlates(kg: number, barKg = 20): number[] {
  let side = Math.max(0, (kg - barKg) / 2);
  const plates: number[] = [];
  [25, 20, 15, 10, 5, 2.5, 1.25].forEach((p) => {
    while (side >= p - 1e-9) {
      plates.push(p);
      side -= p;
    }
  });
  return plates;
}
