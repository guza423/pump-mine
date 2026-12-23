export interface ProgramItem {
  id: string;
  exId: string | null;
  name: string;
  muscle: string;
  sets: number;
  repMin: number;
  repMax: number;
  kg: number | null;
  rpeMin: number | null;
  rpeMax: number | null;
  rest: number;
  note: string;
  /** V33 · antrenman öncesi ısınma: süre (dk) ve yoğunluk skalası 1–5 (sayısız nabız kademesi). */
  dur?: number;
  z?: number;
}

export interface ProgramDay {
  id: string;
  name: string;
  weekday?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | null;
  weekdays?: number[];
  /** V38: haftalık gün hangi tarihten beri planda (gün → 'YYYY-MM-DD'). Öncesi "kaçırıldı" sayılmaz. */
  wdFrom?: Record<string, string>;
  dates?: string[];
  skip?: string[];
  items: ProgramItem[];
}

export interface Program {
  id: string;
  name: string;
  createdAt: number;
  updatedAt: number;
  days: ProgramDay[];
}

export interface RecordedSet {
  kg: number;
  reps: number;
  lvl: 0 | 1 | 2 | 3 | 4 | null;
  vl: number;
  rpe: number | null;
  rir: number;
  rirEst?: number;
  rom?: number;
  plyo?: boolean;
  skill?: boolean;
  hold?: number;
  q?: 0 | 1 | 2;
  at: number;
  note?: string;
  /** Nasıldı etiketleri ve V33 set özellikleri (Drop set, Tükenişe kadar …); Türkçe anahtar, gösterimde çevrilir. */
  tags?: string[];
  /** V33 · ısınma seti: kilo, tekrar ve hız önemsiz; 1RM, yorgunluk, zor set, tonaj ve gelişime girmez (rir 9). */
  warm?: boolean;
  /** V33 · antrenman öncesi ısınma (kardiyo) seti: süre (dk) ve yoğunluk 1–5. `warm` da true'dur.
   *  V39 · dövüş raundunda da süre (dk, yarımlık) ve yoğunluk 1–5 (Teknik … Maç); `fight` true'dur. */
  dur?: number;
  z?: number;
  /** V39 · dövüş raundu (boks, güreş, kondisyon): zor sete, tonaja, 1RM'ye girmez; yorgunluğa seans-RPE ile girer (rir 9). */
  fight?: boolean;
  /** V42 · izometrik tutuş: kilo (`kg`) × süre (`hold`, sn), `reps` 1; efor (lvl → rir) ne kadar yandığı. Zor sete sayılır,
   *  tonaja ve 1RM'ye girmez. */
  iso?: boolean;
  /** V49 · set tarzı (set bitmeden çekmeceden; yoksa çarpan 1): focus ODAK ×1,1 kazanım · pump ×0,9, 1RM'e girmez ·
   *  load YÜK 1 · drop: kilo ve tekrar 0 ve anlamsız, tükeniş ötesi, 2 set payı, yorgunluk 2 × tükeniş ötesi. */
  style?: 'focus' | 'pump' | 'load' | 'drop';
  /** V53 · mobilite seti: tekrar ya da süre (iso + hold); zor sete, yorgunluğa, tonaja ve 1RM'ye girmez */
  mob?: boolean;
}

export interface FxSettings {
  sound: boolean;
  haptic: boolean;
  /** Cihaz "animasyonları azalt" dese de oyun animasyonları (set inişi vb.) tam oynasın. */
  motion: boolean;
}

export type PerfGoal = {
  id: string;
  type: 'perf';
  exId: string;
  name: string;
  base: number;
  target: number;
  createdAt: number;
};

export type SkillGoal = {
  id: string;
  type: 'skill';
  exId: string | null;
  name: string;
  stage: 0 | 1 | 2 | 3;
  due?: string;
  createdAt: number;
  doneAt?: number;
};

export type Goal = PerfGoal | SkillGoal;

export interface SessionItem {
  id: string;
  exId: string | null;
  name: string;
  muscle: string;
  note: string;
  srcId?: string | null;
  memo?: string;
  target: Omit<ProgramItem, 'id' | 'exId' | 'name' | 'muscle' | 'note'>;
  sets: RecordedSet[];
  /** V33 · plansız antrenmanda hareketin hedef tekrar aralığı (setler yine tek sayı kaydolur). */
  range?: { lo: number; hi: number };
  done?: boolean;
}

export interface SessionRest {
  start: number;
  total: number;
  exId: string | null;
  setNo: number;
}

export interface Session {
  id: string;
  programId: string | null;
  programName: string;
  dayId: string | null;
  dayName: string;
  startedAt: number;
  endedAt: number | null;
  status: 'active' | 'done';
  ready?: boolean;
  fatigue?: { v: 2; pre: number; post: number | null };
  rest?: SessionRest;
  /** V32 · 15 dk giriş olmadığı için kendiliğinden bitti: `at` bitirildiği an, `last` son giriş (= endedAt). */
  autoEnd?: { at: number; last: number };
  /** V49 · çöp kutusuna atıldığı an: 30 gün durur, Ayarlar › Çöp kutusu'ndan geri getirilir; hiçbir hesaba girmez. */
  trashedAt?: number;
  /** V54 · plansız antrenmanın takvim sembolü (rastgele seçildi); yoksa plansız kare */
  sym?: { shape: string; color: string } | null;
  items: SessionItem[];
}

export interface Exercise {
  id: string;
  name: string;
  muscle: string;
  createdAt: number;
  pending: true;
  fat?: 1 | 2 | 3;
  prof?: 'alt' | 'ust' | 'dengeli' | 'a' | 'u' | 'o' | 'd';
  sec?: string[];
  bio?: 'bench' | 'rdl' | 'yanaacis';
  /** V46 · ağırlık seçici, tür ve ölçüm (src/lib/data/exattrs.ts) */
  load?: 'bar' | 'stack' | 'free' | 'bw' | 'none';
  type?: 'kuvvet' | 'izometrik' | 'plyo';
  measure?: 'tekrar' | 'sure';
}

export interface Checkin {
  id: `c_${string}`;
  sleep: number;
  at: number;
  /** V32 · varsa `sleep`, bu tarihle biten `span` gecenin günlük ortalaması (Dashboard dönemi 7/10/30). */
  span?: number;
}

export interface Setting {
  key: string;
  value: unknown;
}

export interface BackupData {
  programs: Program[];
  sessions: Session[];
  exercises: Exercise[];
  checkins: Checkin[];
  settings: Setting[];
}

export interface PerformanceBackup {
  format: 'performance-backup';
  version: 2;
  exportedAt: string;
  data: BackupData;
}
