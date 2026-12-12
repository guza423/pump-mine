// V46 · Hareket özellikleri: ağırlık seçici (yük tipi), tür (klasik / izometrik / pliometrik) ve ölçüm (tekrar|temas / süre).
// Kütüphane hareketinde varsayılanlar ekipmandan ve türden gelir; kullanıcı `settings › exAttrs` ile değiştirir.
// Özel harekette özellikler hareket belgesinde (`exercises` › load, type, measure) durur.
import { EX_LIB, type LibraryExercise } from './exlib';
import type { Exercise, Setting } from '../store/types';

/** bar: plakalı bar (barbell, Smith, EZ, trap bar; sağda solda plaka) · stack: makine / kablo (pim) ·
 *  free: dambıl / kettlebell · bw: vücut ağırlığı + ek kg (0 = VA) · none: düz kilo bandı */
export type LoadType = 'bar' | 'stack' | 'free' | 'bw' | 'none';
/** kuvvet: klasik (kasılıp uzayan) · izometrik: tutuş · plyo: sıçrama (temas) */
export type MoveType = 'kuvvet' | 'izometrik' | 'plyo';
/** tekrar: tekrar ya da temas sayısı · sure: saniye */
export type Measure = 'tekrar' | 'sure';
export interface ExAttrs { load: LoadType; type: MoveType; measure: Measure }
export type ExAttrsPatch = Partial<ExAttrs>;

export const LOAD_TYPES: LoadType[] = ['bar', 'stack', 'free', 'bw', 'none'];
export const MOVE_TYPES: MoveType[] = ['kuvvet', 'izometrik', 'plyo'];
export const MEASURES: Measure[] = ['tekrar', 'sure'];
/* V47 · Pliometrik sette süre girilir (kullanıcı: "süre seçilmesi gerekiyor, tıpkı izometrik gibi"); yorgunluk modeli
   temas sayısıyla çalıştığı için temas hareketin ritminden tahmin edilir (sn başına):
   ritmik ve sürekli (pogo, çizgi, ip, skip) ≈ 2,5 · sprint adımı ≈ 4 · ardışık sıçrama (engel, tuck, makas) ≈ 1 ·
   her tekrarda duruş / yeniden hazırlanma olan tek sıçrama, düşüş, atış ≈ 0,3 (bir tekrar ~3 sn). */
const CPS: Record<string, number> = {
  pogo: 2.5, 'yanal-pogo': 2.5, 'capraz-pogo': 2.5, 'one-bilek-sicrama': 2.5, 'dort-kare': 2.5, 'yanal-cizgi-sicrama': 2.5,
  'a-skip': 2.5, 'b-skip': 2.5, 'tek-bacak-pogo': 2, 'altigen-sicrama': 2, 'yuksek-diz': 3, 'topuk-vurma': 3,
  'kisa-sprint': 4, 'yokus-sprint': 4, 'kizakli-sprint': 3,
  bounding: 1.5, 'tek-bacak-bounding': 1.2, 'power-skip': 1.2, 'mesafe-skip': 1.2, 'landmine-punch': 0.8,
  'db-squat-jump': 0.6, 'bb-jump-squat': 0.5, 'uc-adim-atlama': 0.6, 'trap-bar-sicrama': 0.4, 'patlayici-barfiks': 0.4,
};
const SINGLE_CPS = 0.3;
const SINGLE = new Set([
  'derinlik-sicrama', 'drop-jump', 'derinlikten-kutuya', 'derinlikten-uzun', 'tek-bacak-derinlik', 'box-jump', 'oturarak-box-jump',
  'yanal-box-jump', 'tek-bacak-box-jump', 'dusus-inisi', 'tek-bacak-dusus-inisi', 'kosarak-dikey', 'kosarak-tek-ayak', 'cmj', 'kolsuz-cmj',
  'yelekli-sicrama', 'bant-destekli-sicrama', 'bant-direncli-sicrama', 'uzun-atlama', 'yanal-bound-dur', 'sicra-dur', 'tek-bacak-hop',
  'tek-bacak-yanal-hop', 'tek-bacak-dikey', 'yanal-bound', 'dizden-sicrama', 'smith-bench-atis', 'superman-sinav', 'kutuya-plyo-sinav',
  'derinlik-sinav',
]);
/** Süreyle ölçülen pliometrik sette saniye başına temas tahmini. Bilinmeyen (özel) hareket: ardışık sıçrama, 1. */
export function contactsPerSec(exId?: string | null): number {
  if (!exId) return 1;
  if (CPS[exId] != null) return CPS[exId];
  if (SINGLE.has(exId) || exId.startsWith('mb-')) return SINGLE_CPS;
  return 1;
}
/** Süreli pliometrik setin tahmini teması (en az 1). */
export const timedContacts = (exId: string | null | undefined, sec: number) => Math.max(1, Math.round((Number(sec) || 0) * contactsPerSec(exId)));

export function loadOfEq(eq?: string | null): LoadType {
  if (eq === 'bb' || eq === 'sm' || eq === 'ez' || eq === 'tb' || eq === 'sb') return 'bar';
  if (eq === 'mk' || eq === 'cb') return 'stack';
  if (eq === 'db' || eq === 'kb') return 'free';
  if (eq === 'bw' || eq === 'pl') return 'bw';
  return 'none';
}
const typeOfKind = (kind?: string | null): MoveType | null =>
  kind === 'izometrik' ? 'izometrik' : kind === 'plyo' ? 'plyo' : kind === 'kuvvet' || kind === 'olimpik' ? 'kuvvet' : null;

/** V47 · Seçicide özel hareketin türü ve ekipman etiketi kendi özelliklerinden: izometrik özel hareket "İzometrik"
 *  filtresinde, vücut ağırlığıyla yapılan "Vücut ağırlığı" ekipmanında görünür (önceden hepsi "Kuvvet · Diğer"). */
export function customPick(c: { type?: MoveType; load?: LoadType }): { kind: 'kuvvet' | 'izometrik' | 'plyo'; eq: string } {
  const kind = c.type === 'izometrik' ? 'izometrik' : c.type === 'plyo' ? 'plyo' : 'kuvvet';
  const eq = c.load === 'bw' ? 'bw' : c.load === 'free' ? 'db' : c.load === 'stack' ? 'mk' : c.load === 'bar' ? 'bb' : 'dg';
  return { kind, eq };
}

/** Beceri, ısınma ve dövüş hareketlerinin kendi ekranı var; özellikleri değişmez. */
export const attrsEditable = (lib?: Pick<LibraryExercise, 'kind'> | null) => !lib || typeOfKind(lib.kind) != null;

export function readExAttrs(settings: Setting[] = []): Record<string, ExAttrsPatch> {
  const v = settings.find((x) => x.key === 'exAttrs')?.value;
  return v && typeof v === 'object' ? (v as Record<string, ExAttrsPatch>) : {};
}

const clean = (a: ExAttrs): ExAttrs => {
  // izometrik her zaman süreyle ölçülür
  if (a.type === 'izometrik') return { ...a, measure: 'sure' };
  return a;
};

/** Hareketin etkin özellikleri. Kütüphanede yoksa (özel hareket) belgedeki alanlar, o da yoksa klasik · düz bant · tekrar. */
export function exAttrsOf(
  exId: string | null | undefined,
  name: string | undefined,
  custom: Exercise[] = [],
  overrides: Record<string, ExAttrsPatch> = {},
): ExAttrs {
  const lib = (exId ? EX_LIB.find((e) => e.id === exId) : null) || (name ? EX_LIB.find((e) => e.name === name) : null) || null;
  if (lib) {
    const base: ExAttrs = {
      load: loadOfEq(lib.eq),
      type: typeOfKind(lib.kind) || 'kuvvet',
      // V47 · pliometrik de süreyle ölçülür (Hareket ayarlarından temasa çevrilebilir)
      // V53 · süreli mobilite (esneme, asılış) de süreyle girilir
      measure: lib.kind === 'izometrik' || lib.kind === 'plyo' || (lib.kind === 'mobilite' && lib.h) ? 'sure' : 'tekrar',
    };
    if (!attrsEditable(lib)) return base;
    const o = overrides[lib.id] || {};
    // kütüphane hareketinin türü değişmez (kas payı, yorgunluk ve öneriler türüne göre); yük ve ölçüm değişir
    return clean({ ...base, load: o.load || base.load, measure: o.measure || base.measure });
  }
  const doc = custom.find((c) => c.id === exId) || (name ? custom.find((c) => c.name === name) : undefined);
  const o = (exId && overrides[exId]) || {};
  const type = o.type || (doc && doc.type) || 'kuvvet';
  return clean({
    load: o.load || (doc && doc.load) || 'none',
    type,
    measure: o.measure || (doc && doc.measure) || (type === 'plyo' ? 'sure' : 'tekrar'),
  });
}

/* V47 · Ayarı elinde olmayan yardımcılar (plan hedef metni, plan düzenleyici, yeni plan hareketi) için güncel özellikler.
   App her çizimde `syncExAttrs` ile besler; testte boş kalır (kütüphane varsayılanları). */
let liveOverrides: Record<string, ExAttrsPatch> = {};
let liveCustom: Exercise[] = [];
export function syncExAttrs(settings: Setting[] = [], custom: Exercise[] = []) {
  liveOverrides = readExAttrs(settings);
  liveCustom = custom || [];
}
/** Pliometrik hareket süreyle mi ölçülüyor (plan hedefi saniye mi)? */
export function plyoTimed(exId: string | null | undefined, name?: string): boolean {
  const a = exAttrsOf(exId, name, liveCustom, liveOverrides);
  return a.type === 'plyo' && a.measure === 'sure';
}

/** Ayar değişikliği: kütüphane hareketi settings'e, özel hareket kendi belgesine yazılır. */
export function patchExAttrs(
  exId: string,
  patch: ExAttrsPatch,
  custom: Exercise[] = [],
  settings: Setting[] = [],
): { kind: 'custom'; value: Exercise } | { kind: 'settings'; value: Setting } {
  const doc = custom.find((c) => c.id === exId);
  if (doc) return { kind: 'custom', value: { ...doc, ...patch } };
  const cur = readExAttrs(settings);
  const lib = EX_LIB.find((e) => e.id === exId);
  const next = { ...(cur[exId] || {}), ...patch };
  if (lib) delete next.type;
  return { kind: 'settings', value: { key: 'exAttrs', value: { ...cur, [exId]: next } } };
}
