import { describe, expect, it } from 'vitest';
import { clampView, pan, pinch, wheelZoom } from './zoom';

describe('V52 · kas şeması yakınlaştırma', () => {
  it('iki parmak açılınca orta noktadaki kas yerinde kalır', () => {
    const v = pinch({ s: 1, x: 0, y: 0 }, 100, [100, 200], 200, [100, 200], 200, 440);
    expect(v.s).toBe(2);
    // (100,200) figür noktası yine parmakların ortasında
    expect((100 - v.x) / v.s).toBeCloseTo(100);
    expect((200 - v.y) / v.s).toBeCloseTo(200);
  });
  it('ölçek 1–5, figür kutudan kaçmaz, 1×’de kayma sıfır', () => {
    expect(pinch({ s: 1, x: 0, y: 0 }, 100, [0, 0], 2000, [0, 0], 200, 440).s).toBe(5);
    expect(pinch({ s: 2, x: -50, y: -50 }, 100, [0, 0], 10, [0, 0], 200, 440)).toEqual({ s: 1, x: 0, y: 0 });
    expect(pan({ s: 2, x: -100, y: -100 }, 500, 500, 200, 440)).toEqual({ s: 2, x: 0, y: 0 });
    expect(pan({ s: 2, x: -100, y: -100 }, -500, -900, 200, 440)).toEqual({ s: 2, x: -200, y: -440 });
    expect(clampView({ s: 0.5, x: 9, y: 9 }, 200, 440)).toEqual({ s: 1, x: 0, y: 0 });
  });
  it('ctrl + tekerlek imlecin altına yakınlaştırır', () => {
    const v = wheelZoom({ s: 1, x: 0, y: 0 }, -173.3, [150, 300], 200, 440);
    expect(v.s).toBeGreaterThan(1.9);
    expect((150 - v.x) / v.s).toBeCloseTo(150);
  });
});
