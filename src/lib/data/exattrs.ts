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
/** Süreyle ölçülen pliometrik sette temas tahmini (sn başına; ip, pogo ≈ 2–3 Hz). */
export const CONTACTS_PER_SEC = 2;

export function loadOfEq(eq?: string | null): LoadType {
  if (eq === 'bb' || eq === 'sm' || eq === 'ez' || eq === 'tb' || eq === 'sb') return 'bar';
  if (eq === 'mk' || eq === 'cb') return 'stack';
  if (eq === 'db' || eq === 'kb') return 'free';
  if (eq === 'bw' || eq === 'pl') return 'bw';
  return 'none';
}
const typeOfKind = (kind?: string | null): MoveType | null =>
  kind === 'izometrik' ? 'izometrik' : kind === 'plyo' ? 'plyo' : kind === 'kuvvet' || kind === 'olimpik' ? 'kuvvet' : null;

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
      measure: lib.kind === 'izometrik' ? 'sure' : 'tekrar',
    };
    if (!attrsEditable(lib)) return base;
    const o = overrides[lib.id] || {};
    // kütüphane hareketinin türü değişmez (kas payı, yorgunluk ve öneriler türüne göre); yük ve ölçüm değişir
    return clean({ ...base, load: o.load || base.load, measure: o.measure || base.measure });
  }
  const doc = custom.find((c) => c.id === exId) || (name ? custom.find((c) => c.name === name) : undefined);
  const o = (exId && overrides[exId]) || {};
  return clean({
    load: o.load || (doc && doc.load) || 'none',
    type: o.type || (doc && doc.type) || 'kuvvet',
    measure: o.measure || (doc && doc.measure) || 'tekrar',
  });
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
