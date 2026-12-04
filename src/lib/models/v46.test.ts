import { describe, expect, it } from 'vitest';
import { romF, setTon } from './training';
import { periodMetrics, proxW, setProx, setRpe, weekDoneStats } from './fatigue';
import { sessionStats } from '../../features/antrenman/core';

const at = Date.now() - 3600e3;
const sess = (sets: Array<Record<string, unknown>>) =>
  ({ id: 's1', status: 'done', startedAt: at, endedAt: at + 1800e3, items: [{ id: 'e1', exId: 'egimli-bench', name: 'Eğimli bench press', muscle: 'Göğüs', sets }] }) as never;

describe('V46 · ROM hacim ve tonaja girer', () => {
  it('ROM payı: %100 → 1, %50 → 0,5, boş → 1, en az 0,1', () => {
    expect(romF({ rom: 100 })).toBe(1);
    expect(romF({ rom: 50 })).toBe(0.5);
    expect(romF({})).toBe(1);
    expect(romF({ rom: 0 })).toBe(0.1);
  });
  it('aynı kiloyla yarım açıklık yarım tonaj ve yarım zor set', () => {
    const full = sessionStats(sess([{ kg: 60, reps: 10, rir: 2, lvl: 2, rom: 100, at }, { kg: 60, reps: 10, rir: 2, lvl: 2, rom: 100, at }]));
    const half = sessionStats(sess([{ kg: 60, reps: 10, rir: 2, lvl: 2, rom: 50, at }, { kg: 60, reps: 10, rir: 2, lvl: 2, rom: 50, at }]));
    expect(full.tonnage).toBe(1200);
    expect(half.tonnage).toBe(600);
    expect(full.hardN).toBe(2);
    expect(half.hardN).toBe(1);
    expect(setTon({ kg: 60, reps: 10, rom: 50, iso: true })).toBe(0);
    const wk = weekDoneStats([sess([{ kg: 60, reps: 10, rir: 2, lvl: 2, rom: 50, at }])], Date.now());
    expect(wk.hard).toBe(0.5);
    expect((wk.muscles as Record<string, number>)['Göğüs']).toBe(0.5);
  });
});

describe('V46 · tükeniş ötesi ve ortalama RIR', () => {
  it('tükeniş ötesi seti tükenişe giden setten ağır', () => {
    expect(setProx({ rir: 0, tags: ['Tükeniş ötesi', 'Kısmi tekrar'] })).toBeGreaterThan(proxW(0));
    expect(setProx({ rir: 0 })).toBe(proxW(0));
  });
  it('RPE kayıtta boşsa hızdan türetilir; ay özeti ortalama RIR verir (0 değil)', () => {
    expect(setRpe({ rpe: null, lvl: 3, rir: 1 })).toBe(9);
    expect(setRpe({ rpe: null, rir: 2 })).toBe(8);
    const pm = periodMetrics([sess([{ kg: 60, reps: 8, rpe: null, lvl: 3, rir: 1, at }, { kg: 60, reps: 8, rpe: null, lvl: 1, rir: 3, at }, { kg: 20, reps: 10, warm: true, lvl: null, rpe: null, rir: 9, at }])], 30);
    expect(pm.avgRpe).toBe(8);
    expect(pm.avgRir).toBe(2);
  });
});

describe('V46 · hareket özellikleri', () => {
  it('kütüphane: Smith plakalı bar, makine pim, vücut ağırlığı + kg; pogo temasla', async () => {
    const { exAttrsOf, loadOfEq } = await import('../data/exattrs');
    const { loadConfig } = await import('../../features/antrenman/pixelHelpers');
    expect(exAttrsOf('smith-shrug', undefined)).toEqual({ load: 'bar', type: 'kuvvet', measure: 'tekrar' });
    expect(loadConfig('bar', 'sm')).toMatchObject({ vis: 'bar', min: 0 });
    expect(loadConfig('bar', 'bb')).toMatchObject({ vis: 'bar', min: 20 });
    expect(loadConfig('bw')).toMatchObject({ vis: 'bw', min: 0 });
    expect(loadOfEq('cb')).toBe('stack');
    expect(exAttrsOf('boyun', undefined).load).toBe('bw');
    // V47: pliometrik varsayılanı süre
    expect(exAttrsOf('pogo', undefined)).toEqual({ load: 'bw', type: 'plyo', measure: 'sure' });
  });
  it('ayar: kütüphane hareketinde ölçüm ve yük değişir, tür değişmez; izometrik hep süre', async () => {
    const { exAttrsOf, patchExAttrs } = await import('../data/exattrs');
    const r = patchExAttrs('pogo', { measure: 'tekrar', type: 'kuvvet' }, [], []);
    expect(r.kind).toBe('settings');
    const settings = [r.value as { key: string; value: unknown }];
    expect(exAttrsOf('pogo', undefined, [], (settings[0].value as never))).toEqual({ load: 'bw', type: 'plyo', measure: 'tekrar' });
    const custom = [{ id: 'x1', name: 'Neck curl', muscle: 'Boyun', createdAt: 1, pending: true as const, load: 'bw' as const, type: 'izometrik' as const, measure: 'tekrar' as const }];
    expect(exAttrsOf('x1', 'Neck curl', custom)).toEqual({ load: 'bw', type: 'izometrik', measure: 'sure' });
    const c = patchExAttrs('x1', { type: 'kuvvet', measure: 'tekrar' }, custom, []);
    expect(c.kind).toBe('custom');
    expect(c.value).toMatchObject({ id: 'x1', type: 'kuvvet', measure: 'tekrar', load: 'bw' });
    expect(exAttrsOf('yok', 'Yeni hareket', [])).toEqual({ load: 'none', type: 'kuvvet', measure: 'tekrar' });
  });

  it('V47 · süreli pliometrikte temas hareketin ritminden tahmin edilir', async () => {
    const { contactsPerSec, timedContacts, exAttrsOf } = await import('../data/exattrs');
    expect(contactsPerSec('pogo')).toBe(2.5);
    expect(contactsPerSec('derinlik-sicrama')).toBe(0.3);
    expect(contactsPerSec('mb-slam')).toBe(0.3);
    expect(contactsPerSec('engel-sicrama')).toBe(1);
    expect(contactsPerSec(null)).toBe(1);
    expect(timedContacts('pogo', 30)).toBe(75);
    expect(timedContacts('box-jump', 30)).toBe(9);
    expect(timedContacts('box-jump', 1)).toBe(1);
    // özel pliometrik: ölçüm yazılmamışsa süre
    const custom = [{ id: 'x2', name: 'Ip atlama', muscle: 'Baldır', createdAt: 1, pending: true as const, type: 'plyo' as const }];
    expect(exAttrsOf('x2', 'Ip atlama', custom).measure).toBe('sure');
  });
});
