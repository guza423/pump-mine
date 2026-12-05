import { describe, expect, it } from 'vitest';
import { isHard, setCredit, e1Ok, setTon, workSets, STYLE_GAIN, DROP_FAT } from './training';
import { setProx, BEYOND_W, proxW, weekDoneStats } from './fatigue';
import { sessionStats } from '../../features/antrenman/core';
import { toTrash, fromTrash, daysLeft } from '../../features/hesap/Trash';
import { best1rm } from '../../features/gozlem/ProgressSheets';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const set = (o: Record<string, unknown> = {}): any => ({ kg: 60, reps: 8, rir: 2, lvl: 2, vl: 0.2, rpe: null, rom: 100, at: Date.now(), ...o });

describe('V49 · set tarzı', () => {
  it('kazanım çarpanı: odak 1,1 · pump 0,9 · yük 1 · drop 2; seçilmezse eskisi gibi', () => {
    expect(setCredit(set())).toBe(1);
    expect(setCredit(set({ style: 'focus' }))).toBeCloseTo(1.1);
    expect(setCredit(set({ style: 'pump' }))).toBeCloseTo(0.9);
    expect(setCredit(set({ style: 'load' }))).toBe(1);
    expect(setCredit(set({ style: 'drop', kg: 0, reps: 0, rir: 0 }))).toBe(STYLE_GAIN.drop);
    // yarım ROM yarım set, tarzla çarpılır
    expect(setCredit(set({ style: 'focus', rom: 50 }))).toBeCloseTo(0.55);
  });
  it('drop: her zaman zor set, yorgunluk 2 × tükeniş ötesi, tonaja ve 1RM’e girmez', () => {
    const d = set({ style: 'drop', kg: 0, reps: 0, rir: 0, rpe: 10, lvl: 4, tags: ['Tükeniş ötesi'] });
    expect(isHard(d)).toBe(true);
    expect(setProx(d)).toBe(BEYOND_W * DROP_FAT);
    expect(setTon(d)).toBe(0);
    expect(e1Ok(d as never)).toBe(false);
    expect(setProx(set())).toBe(proxW(2));
  });
  it('pump 1RM serisine girmez; odak ve yük girer', () => {
    expect(e1Ok(set({ style: 'pump' }) as never)).toBe(false);
    expect(e1Ok(set({ style: 'focus' }) as never)).toBe(true);
    expect(e1Ok(set({ style: 'load' }) as never)).toBe(true);
  });
  it('haftalık kas payı tarzı sayar', () => {
    const now = Date.now();
    const s = { id: 's', status: 'done', startedAt: now - 3600e3, endedAt: now, items: [
      { id: 'a', exId: 'cable-curl', name: 'x', muscle: 'Biceps', sets: [set({ style: 'focus', at: now - 1000 }), set({ style: 'drop', kg: 0, reps: 0, rir: 0, at: now - 900 })] },
    ] };
    const w = weekDoneStats([s], now);
    expect(w.hard).toBeCloseTo(3.1);
  });
});

describe('V49 · ısınma setleri set sayılmaz', () => {
  it('sessionStats.n ve workSets ısınmayı saymaz', () => {
    const s = { id: 's', status: 'done', startedAt: 0, endedAt: 1, items: [{ id: 'a', exId: null, name: 'x', muscle: 'Göğüs', sets: [set({ warm: true, rir: 9 }), set({ warm: true, rir: 9 }), set(), set()] }] };
    expect(sessionStats(s).n).toBe(2);
    expect(sessionStats(s).sets.length).toBe(4);
    expect(workSets(s.items[0].sets)).toHaveLength(2);
  });
});

describe('V49 · çöp kutusu', () => {
  it('çöpe atılan idman bitmiş sayılır, geri getirilince işaret kalkar; 30 gün sayılır', () => {
    const now = Date.UTC(2026, 11, 6);
    const s = { id: 's', status: 'active', ready: true, startedAt: now - 3600e3, endedAt: null, rest: { start: 1, total: 1, exId: null, setNo: 1 }, items: [{ id: 'a', sets: [set({ at: now - 600e3 })] }] };
    const tr = toTrash(s, now);
    expect(tr.trashedAt).toBe(now);
    expect(tr.status).toBe('done');
    expect(tr.endedAt).toBe(now - 600e3);
    expect(tr.rest).toBeUndefined();
    expect(daysLeft(tr, now)).toBe(30);
    expect(daysLeft(tr, now + 29.5 * 864e5)).toBe(1);
    expect(fromTrash(tr).trashedAt).toBeUndefined();
  });
});

describe('V49 · elle 1RM', () => {
  it('hesaplanan daha yüksekse o, değilse elle yazılan (kalemli)', () => {
    const c = { v: 92, kg: 80, reps: 5, rir: 0, t: 1 };
    expect(best1rm(c, { kg: 100, at: 2 })).toMatchObject({ v: 100, manual: true });
    expect(best1rm(c, { kg: 90, at: 2 })).toMatchObject({ v: 92, manual: false, over: 90 });
    expect(best1rm(null, { kg: 100, at: 2 })).toMatchObject({ v: 100, manual: true });
    expect(best1rm(c, null)).toMatchObject({ v: 92, manual: false, over: 0 });
    expect(best1rm(null, null)).toBeNull();
  });
});
