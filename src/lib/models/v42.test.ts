import { describe, expect, it } from 'vitest';
import { lastDoneMap, recentFirst } from './recent';
import { exerciseIndex, kindOf, METRICS } from './progress';
import { bestE1, e1Ok, setE1 } from './training';
import { freeEntry } from './session';
import { sessionStats, targetTxt, itemFromEx } from '../../features/antrenman/core';
import { EX_LIB } from '../data/exlib';

const DAY = 864e5;
const done = (id: string, at: number, items: Array<{ exId: string | null; name: string; sets: Array<Record<string, unknown>> }>) =>
  ({ id, status: 'done', startedAt: at, endedAt: at + 3600e3, items }) as never;

describe('V42 · son yapılan hareketler listelerin başında', () => {
  it('yapılanlar son yapılandan eskiye üstte, kalanlar kendi sırasında; süren ya da hazır oturum sayılmaz', () => {
    const t0 = Date.now() - 10 * DAY;
    const sessions = [
      done('a', t0, [{ exId: 'squat', name: 'Squat', sets: [{ at: t0 + 1000, kg: 100, reps: 5 }] }]),
      done('b', t0 + 3 * DAY, [{ exId: 'duz-bench', name: 'Düz bench press', sets: [{ at: t0 + 3 * DAY + 1000, kg: 80, reps: 5 }] }]),
      { id: 'c', status: 'active', startedAt: t0 + 5 * DAY, items: [{ exId: 'rdl', name: 'RDL', sets: [{ at: t0 + 5 * DAY }] }] },
      { id: 'd', status: 'done', ready: true, startedAt: t0 + 6 * DAY, items: [{ exId: 'leg-curl', name: 'Yatarak leg curl', sets: [{ at: t0 + 6 * DAY }] }] },
      done('e', t0 + 7 * DAY, [{ exId: null, name: 'Benim hareketim', sets: [] }]),
    ];
    const last = lastDoneMap(sessions as never);
    expect([...last.keys()]).toEqual(expect.arrayContaining(['squat', 'duz-bench']));
    expect(last.has('rdl')).toBe(false);
    expect(last.has('leg-curl')).toBe(false);
    expect(last.has('Benim hareketim')).toBe(false);
    const list = [{ id: 'isinma', name: 'Isınma' }, { id: 'egimli-bench', name: 'Eğimli' }, { id: 'squat', name: 'Squat' }, { id: 'duz-bench', name: 'Düz bench press' }, { id: 'rdl', name: 'RDL' }];
    expect(recentFirst(list, last).map((e) => e.id)).toEqual(['duz-bench', 'squat', 'isinma', 'egimli-bench', 'rdl']);
    // geçmiş yoksa liste aynen döner
    expect(recentFirst(list, new Map())).toBe(list);
  });
});

describe('V42 · izometrik tutuş', () => {
  const iso = { kg: 20, reps: 1, hold: 30, iso: true, lvl: 3, rir: 1, rom: 100, at: 1 };

  it('1RM ve tonaja girmez, zor set sayılır', () => {
    expect(e1Ok(iso as never)).toBe(false);
    expect(setE1(iso as never)).toBeNull();
    expect(bestE1([iso] as never)).toBe(0);
    const s = { id: 's', status: 'done', startedAt: 0, endedAt: 60e3, items: [{ exId: 'smith-izometrik-curl', name: 'x', sets: [iso, { ...iso, lvl: 0, rir: 5 }] }] };
    const st = sessionStats(s);
    expect(st.tonnage).toBe(0);
    expect(st.hard).toHaveLength(1);
  });

  it('gelişim türü iso: en ağır ve en uzun tutuş, seansta toplam süre', () => {
    const t0 = Date.now() - 2 * DAY;
    const sessions = [
      done('a', t0, [{ exId: 'smith-izometrik-curl', name: 'Smith makinede izometrik curl (supine)', sets: [
        { ...iso, kg: 20, hold: 40, at: t0 + 1 }, { ...iso, kg: 30, hold: 20, at: t0 + 2 }, { ...iso, warm: true, kg: 10, hold: 60, at: t0 + 3 },
      ] }]),
    ];
    const [e] = exerciseIndex(sessions as never);
    expect(e.kind).toBe('iso');
    expect(METRICS.iso).toEqual(['isoKg', 'hold']);
    // ısınma seti gelişime girmez
    expect(e.points[0]).toMatchObject({ isoKg: 30, isoKgHold: 20, hold: 40, holdKg: 20, holdTot: 60 });
    expect(kindOf('plank', 'Plank', [])).toBe('iso');
  });

  it('serbest başlangıç 30 sn; plan hedefi süre aralığı (sn)', () => {
    const lib = EX_LIB.find((x) => x.id === 'smith-izometrik-curl')!;
    expect(freeEntry({ id: 'i', exId: lib.id, name: lib.name, muscle: lib.muscle, sets: [] } as never, []).hold).toBe(30);
    const it = itemFromEx({ ...lib, exId: lib.id });
    expect(it).toMatchObject({ sets: 3, repMin: 20, repMax: 30 });
    expect(targetTxt({ sets: 3, repMin: 20, repMax: 30, kg: 25, rpeMin: 8, rpeMax: 9 }, lib.id)).toBe('3 × 20–30 sn · 25 kg · RPE 8–9');
  });
});
