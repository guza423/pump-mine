import { describe, expect, it } from 'vitest';
import { isHard, noLoad, setCredit, setE1, setTon, styleTag } from './training';
import { proxW, setProx, weekDoneStats } from './fatigue';
import { barKgOf, computeBarPlates } from '../../features/antrenman/pixelHelpers';
import { freeEntry } from './session';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const set = (o: Record<string, unknown> = {}): any => ({ kg: 60, reps: 8, rir: 2, lvl: 2, vl: 0.2, rpe: null, rom: 100, at: Date.now(), ...o });

describe('V52', () => {
  it('PUMP artık kilo ve tekrarsız: zor set, 0,9 pay, tükenişe giden set yorgunluğu, tonaj ve 1RM yok', () => {
    const p = set({ style: 'pump', kg: 0, reps: 0, rir: 0, rpe: 10, lvl: 4 });
    expect(noLoad(p)).toBe(true);
    expect(styleTag(p)).toBe('PUMP');
    expect(isHard(p)).toBe(true);
    expect(setCredit(p)).toBeCloseTo(0.9);
    expect(setProx(p)).toBe(proxW(0));
    expect(setTon(p)).toBe(0);
    expect(setE1(p)).toBeNull();
  });
  it('eski PUMP setleri (kilo × tekrar yazılı) eskisi gibi sayılır', () => {
    const old = set({ style: 'pump' });
    expect(noLoad(old)).toBe(false);
    expect(setTon(old)).toBe(480);
    expect(styleTag(set({ style: 'drop' }))).toBe('DROP');
  });
  it('Smith barı 0 kg: girilen kilonun tamamı plaka; olimpik bar 20 kg', () => {
    expect(barKgOf('sm')).toBe(0);
    expect(barKgOf('bb')).toBe(20);
    expect(computeBarPlates(60, barKgOf('sm'))).toEqual([25, 5]);
    expect(computeBarPlates(60, barKgOf('bb'))).toEqual([20]);
    // geçmişi olmayan Smith hareketi boş bardan, yani 0 kg'dan başlar
    expect(freeEntry({ id: 'i', exId: 'smith-bench', name: 'Smith makinede bench press', sets: [] } as never, []).kg).toBe(0);
    expect(freeEntry({ id: 'i', exId: 'duz-bench', name: 'Düz bench press', sets: [] } as never, []).kg).toBe(20);
  });
  it('DROP / PUMP setinden sonra sonraki set son kilolu setten başlar', () => {
    const e = freeEntry({ id: 'i', exId: 'duz-bench', name: 'Düz bench press', sets: [set({ kg: 70, reps: 6 }), set({ style: 'pump', kg: 0, reps: 0, rir: 0 })] } as never, []);
    expect(e.kg).toBe(70);
    expect(e.reps).toBe(6);
  });
  it('haftalık zor set toplamı ondalık kuyruğu taşımaz (25.199999… yazıyordu)', () => {
    const now = Date.now();
    const sets = Array.from({ length: 28 }, (_, i) => set({ style: 'pump', at: now - 1000 - i }));
    const s = { id: 's', status: 'done', startedAt: now - 3600e3, endedAt: now, items: [{ id: 'a', exId: 'cable-curl', name: 'x', muscle: 'Biceps', sets }] };
    const w = weekDoneStats([s], now);
    expect(String(w.hard)).toBe('25.2');
  });
});
