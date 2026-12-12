export const SPEED = [
  { key: 'same', label: 'Aynı hız', rir: 5, rpe: 6, velocityLoss: 0.05 },
  { key: 'slightly-slow', label: 'Biraz yavaş', rir: 3, rpe: 7, velocityLoss: 0.18 },
  { key: 'clearly-slow', label: 'Belirgin yavaş', rir: 2, rpe: 8, velocityLoss: 0.32 },
  { key: 'very-slow', label: 'Çok yavaş', rir: 1, rpe: 9, velocityLoss: 0.47 },
  { key: 'grinding', label: 'Zar zor', rir: 0, rpe: 10, velocityLoss: 0.62 },
] as const;

const V_MIN = 0.17;

export const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

export const pctFromRepsRir = (reps: number, rir: number) =>
  1 / (1 + (reps + rir) / 30);

export function velocityFromPct(pct: number): number {
  const percentage = clamp(pct, 0.3, 1) * 100;
  const a = 8.4326;
  const b = -73.501;
  const c = 112.33 - percentage;
  return (-b - Math.sqrt(Math.max(0, b * b - 4 * a * c))) / (2 * a);
}

export const lastRepVelocityFromRir = (rir: number) => V_MIN + 0.05 * rir;

export function velocityLossFor(reps: number, rir: number): number {
  if (reps <= 1) return 0;
  const first = velocityFromPct(pctFromRepsRir(reps, rir));
  return clamp(1 - Math.min(first, lastRepVelocityFromRir(rir)) / first, 0, 0.9);
}

export function rirFromSpeed(reps: number, level: number): number {
  if (level < 0 || level >= SPEED.length) throw new RangeError('Hız seviyesi 0–4 olmalı.');
  void reps;
  return SPEED[level].rir;
}

export const e1rm = (kg: number, reps: number, rir: number) =>
  Number(kg) * (1 + (reps + rir) / 30);

export const isE1rmEligible = (reps: number, rir: number) =>
  rir <= 4 && reps + rir <= 12;

export function repVelocities(reps: number, rir: number, velocityLoss: number): number[] {
  const count = Math.max(1, reps);
  const first = velocityFromPct(pctFromRepsRir(count, rir));
  const last = first * (1 - (count <= 1 ? 0 : velocityLoss));
  return Array.from({ length: count }, (_, index) =>
    count <= 1 ? first : first - (first - last) * Math.pow(index / (count - 1), 1.4),
  );
}

export const animVl = (reps: number, rir: number) => velocityLossFor(Math.max(1, reps), rir);

/** V46 · hareket açıklığı payı: ROM %100 → 1, %50 → 0,5 (en az 0,1). Tonaj ve zor set hacmi bu payla sayılır:
 *  aynı kiloyla yarım açıklıkta yapılan set tam açıklıktakiyle aynı hacim ve tonaj değildir. Yorgunluk etkilenmez. */
export const romF = (set: { rom?: number | null }) =>
  Math.min(1, Math.max(0.1, (set.rom == null || !Number.isFinite(Number(set.rom)) ? 100 : Number(set.rom)) / 100));
/* ---------- V49 · set tarzı ----------
   Set ekranındaki çekmeceden, set bitmeden seçilir; her set boş başlar (seçilmezse eskisi gibi, çarpan 1).
   Kazanım = kas başına zor set payı çarpanı:
   - focus (ODAK) 1,1: içsel odakla (kası sıkarak) 8 haftada dirsek fleksör kalınlığı %12,4'e karşı %6,9 arttı, bacakta fark
     çıkmadı (Schoenfeld ve ark. 2018); kas aktivitesi %20–60 1RM'de arttı, %80'de artmadı (Calatayud ve ark. 2016).
     Etki gerçek ama küçük ve bölgeye bağlı: temkinli +%10.
   - pump (PUMP) 0,9: hileli tekrarlarda yükün bir kısmını momentum ve yardımcı kaslar taşır, hedef kastaki gerilim düşer.
     Doğrudan çalışma az; temkinli −%10. Hile tekrarı gerçek gücü göstermez: 1RM serisine girmez.
   - load (YÜK) 1: dış odak ("ağırlığı kaldır") kuvvet üretimini destekler; büyüme referansı, 1RM verisi en temiz set.
   - drop (DROP) 2: tükeniş + ardışık yük düşüşleri. Tek drop set 3 normal setle benzer ya da daha fazla büyüme verdi
     (Ozaki ve ark. 2018; Fink ve ark. 2018); meta-analizde drop set geleneksel setlerle benzer büyüme, ½–⅓ sürede
     (Sødal ve ark. 2023). Temkinli 2 set payı. Kilo ve tekrar anlamsız: tonaja, 1RM'e girmez. Yorgunluk DROP_FAT. */
export type SetStyle = 'focus' | 'pump' | 'load' | 'drop';
export const SET_STYLES: SetStyle[] = ['focus', 'pump', 'load', 'drop'];
export const STYLE_GAIN: Record<SetStyle, number> = { focus: 1.1, pump: 0.9, load: 1, drop: 2 };
/** Drop set yorgunluğu ≈ iki tükeniş ötesi set: RPE, laktat ve nöromüsküler yorgunluk geleneksel setten belirgin yüksek
 *  (drop set akut + kronik meta-analizi, Sports Medicine – Open 2026). */
export const DROP_FAT = 2;
type StyledSet = { style?: SetStyle | null; rom?: number | null; rir?: number | null; plyo?: boolean; skill?: boolean; warm?: boolean; fight?: boolean; mob?: boolean };
export const isDrop = (set: StyledSet | null | undefined) => !!set && set.style === 'drop';
/** V52 · kilo ve tekrarı sayılmayan set: DROP ve PUMP (PUMP V52'den beri; eski PUMP setlerinde kilo/tekrar var, onlar eskisi gibi).
 *  PUMP: hileli tekrarlarla tükenişe kadar; kas payı 0,9 (ROM yok sayılır), yorgunluk tükenişe giden set (RIR 0). */
export const noLoad = (set: { style?: SetStyle | null; reps?: number | null } | null | undefined) =>
  !!set && (set.style === 'drop' || (set.style === 'pump' && !Number(set.reps)));
export const styleTag = (set: { style?: SetStyle | null }) => (set.style === 'drop' ? 'DROP' : 'PUMP');
/** Zor set (kas başına set payına ve yorgunluğa girer): ısınma, pliometrik, beceri, dövüş girmez; drop her zaman zor. */
export const isHard = (set: StyledSet | null | undefined) =>
  !!set && !set.plyo && !set.skill && !set.warm && !set.fight && !set.mob && (isDrop(set) || Number(set.rir) <= 4);   // V53: mobilite zor set değil
/** Setin kas başına zor set payı (kazanım): ROM payı × tarz çarpanı; drop'ta 2. */
export const setCredit = (set: StyledSet) =>
  isDrop(set) ? STYLE_GAIN.drop : romF(set) * ((set.style && STYLE_GAIN[set.style]) || 1);
/** V49 · ısınma setleri hiçbir yerde set sayılmaz. */
export const workSets = <T extends { warm?: boolean }>(sets: T[] | null | undefined): T[] => (sets || []).filter((x) => !x.warm);

/** V46 · setin tonajı: kilo × tekrar × (dambılda 2) × ROM payı. Pliometrik, beceri, ısınma, izometrik, dövüş ve drop girmez. */
export const setTon = (set: { kg?: number | null; reps?: number; rom?: number | null; plyo?: boolean; skill?: boolean; warm?: boolean; iso?: boolean; fight?: boolean; mob?: boolean; style?: SetStyle | null }, mult = 1) =>
  set.plyo || set.skill || set.warm || set.iso || set.fight || set.mob || noLoad(set) ? 0 : (Number(set.kg) || 0) * (Number(set.reps) || 0) * mult * romF(set);

// V33 · ısınma setleri (warm) 1RM'e girmez. V42 · izometrik tutuş (iso: kilo × süre) da girmez.
// V49 · drop (kilo anlamsız) ve pump (hileli tekrar) setleri de girmez.
export const e1Ok = (set: { kg: number; reps: number; rir: number; plyo?: boolean; skill?: boolean; warm?: boolean; iso?: boolean; mob?: boolean; rom?: number; style?: SetStyle | null }) =>
  !set.plyo && !set.skill && !set.warm && !set.iso && !set.mob && set.style !== 'drop' && set.style !== 'pump' && (set.rom ?? 100) >= 90 && Number(set.kg) > 0 && isE1rmEligible(set.reps, set.rir);

// V34 · Setin kendi 1RM tahmini her zaman gösterilir. `ok`: gelişim ve 1RM serisine giren güvenilir aralık
// (RIR ≤ 4, tekrar + RIR ≤ 12, ROM ≥ %90). Dışındaysa yaklaşık (≈): yüksek tekrarda ya da kalan tekrar belirsizken
// (hız "Aynı" = RIR 5+, 5 alınır) formüller sapar; kısmi tekrarda tam hareketin 1RM'si olmaz.
export function setE1(set: { kg: number; reps: number; rir?: number | null; plyo?: boolean; skill?: boolean; warm?: boolean; iso?: boolean; mob?: boolean; rom?: number; style?: SetStyle | null }): { v: number; ok: boolean } | null {
  if (!set || set.plyo || set.skill || set.warm || set.iso || set.mob || noLoad(set)) return null;
  const kg = Number(set.kg);
  const reps = Number(set.reps);
  if (!(kg > 0) || !(reps > 0)) return null;
  const rir = Math.min(5, Math.max(0, Number(set.rir ?? 0)));
  const v = Math.round(e1rm(kg, reps, rir) * 2) / 2;
  return { v, ok: e1Ok({ ...set, rir }) && rir <= 4 };
}

export const bestE1 = (sets: Array<{ kg: number; reps: number; rir: number; plyo?: boolean; skill?: boolean; warm?: boolean; iso?: boolean; rom?: number; style?: SetStyle | null }>) =>
  sets.filter(e1Ok).reduce((best, set) => Math.max(best, e1rm(set.kg, set.reps, set.rir)), 0);

export function e1Series(sessions: any[], exId?: string | null, name?: string) {
  return sessions.filter((session) => session.status === 'done').map((session) => {
    let best = 0;
    session.items.forEach((item: any) => {
      if ((exId && item.exId === exId) || (!exId && item.name === name)) best = Math.max(best, bestE1(item.sets));
    });
    return { t: session.startedAt, v: best };
  }).filter((point) => point.v > 0).sort((a, b) => a.t - b.t);
}

export function prevPerf(sessions: any[], item: any, beforeTs: number) {
  const session = sessions.filter((candidate) => candidate.status === 'done' && candidate.startedAt < beforeTs)
    .sort((a, b) => b.startedAt - a.startedAt)
    .find((candidate) => candidate.items.some((entry: any) => (item.exId && entry.exId === item.exId) || entry.name === item.name));
  if (!session) return null;
  const entry = session.items.find((candidate: any) => (item.exId && candidate.exId === item.exId) || candidate.name === item.name);
  return entry?.sets.length ? entry.sets.map((set: any) => (noLoad(set) ? styleTag(set) : `${Number(set.kg).toLocaleString('tr-TR')}×${set.reps}`)).join(', ') : null;
}

const sameDay = (left: number | Date, right: number | Date) => {
  const a = new Date(left), b = new Date(right);
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
};

export function nextPlanned(programs: any[], sessions: any[], now = Date.now()) {
  const today = new Date(now);
  const days = programs.flatMap((program) => program.days.map((day: any) => ({ program, day })));
  for (let offset = 0; offset < 7; offset += 1) {
    const weekday = (today.getDay() + offset) % 7;
    const result = days.find(({ day }) => day.weekday === weekday
      && !(offset === 0 && sessions.some((session) => session.dayId === day.id && sameDay(session.startedAt, today))));
    if (result) return { ...result, off: offset };
  }
  return null;
}
