import { describe, expect, it } from 'vitest';
import { FREE_SKILL_SYMBOL, FREE_SYMBOL, PLAN_COLORS, PLAN_SHAPES, daySymbol, planOrder, sessionSymbol, symbolAt, symbolPath } from './planSymbols';
import type { Program } from '../../lib/store/types';

const prog = (id: string, createdAt: number, days: string[]): Program => ({ id, name: id, createdAt, updatedAt: createdAt, days: days.map((d) => ({ id: d, name: d, items: [] })) });

describe('V38 · antrenman çeşidi sembolleri', () => {
  it('her plan farklı şekil ve renk alır; plansız kare', () => {
    const seen = new Set<string>();
    const total = PLAN_SHAPES.length * PLAN_COLORS.length;
    for (let i = 0; i < total; i++) {
      const s = symbolAt(i);
      expect(PLAN_SHAPES).toContain(s.shape);
      expect(PLAN_COLORS).toContain(s.color);
      seen.add(s.shape + s.color);
    }
    expect(seen.size).toBe(total);
    for (let i = 0; i < total; i++) {
      expect(symbolAt(i).shape).not.toBe(symbolAt(i + 1).shape);
      expect(symbolAt(i).color).not.toBe(symbolAt(i + 1).color);
    }
    expect(PLAN_SHAPES).not.toContain('square');
    expect(FREE_SYMBOL.shape).toBe('square');
  });

  it('sıra planın oluşturulmasına göre: yeni plan eskilerin sembolünü değiştirmez', () => {
    const a = prog('a', 1, ['a1']);
    const b = prog('b', 2, ['b1', 'b2']);
    const before = planOrder([b, a]);
    expect(before).toEqual(['a1', 'b1', 'b2']);
    const after = planOrder([prog('c', 3, ['c1']), b, a]);
    expect(daySymbol('b2', after)).toEqual(daySymbol('b2', before));
  });

  it('oturum: plandan geldiyse planın sembolü, değilse plansız (beceri ağırlıklı mavi)', () => {
    const order = ['a1', 'b1'];
    expect(sessionSymbol({ dayId: 'b1' }, order)).toEqual(symbolAt(1));
    expect(sessionSymbol({ dayId: null } as never, order)).toEqual(FREE_SYMBOL);
    expect(sessionSymbol({ dayId: null } as never, order, true)).toEqual(FREE_SKILL_SYMBOL);
    // silinmiş plan: kimlikten türetilir, hep aynı
    expect(daySymbol('silinmis', order)).toEqual(daySymbol('silinmis', order));
  });

  it('içi boş şekil yalnızca kenar piksellerini çizer', () => {
    const full = symbolPath('square').match(/M/g)!.length;
    const hollow = symbolPath('square', true).match(/M/g)!.length;
    expect(full).toBe(64);
    expect(hollow).toBe(28);
  });

  // V47 · "çok yüksek kontrastlı, gözüm çok hızlı ayırt edebildiği renkler": semboller birbirinden ve anlamlı renklerden uzak.
  it('sembol renkleri birbirinden ve anlamlı renklerden çok farklı (CIELAB ΔE)', () => {
    const lin = (c: number) => { const v = c / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const lab = (hex: string) => {
      const [r, g, b] = [1, 3, 5].map((i) => lin(parseInt(hex.slice(i, i + 2), 16)));
      const f = (v: number) => (v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116);
      const x = f((r * 0.4124 + g * 0.3576 + b * 0.1805) / 0.95047);
      const y = f(r * 0.2126 + g * 0.7152 + b * 0.0722);
      const z = f((r * 0.0193 + g * 0.1192 + b * 0.9505) / 1.08883);
      return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
    };
    const de = (a: string, b: string) => Math.hypot(...lab(a).map((v, i) => v - lab(b)[i]));
    const syms = [...PLAN_COLORS, FREE_SYMBOL.color, FREE_SKILL_SYMBOL.color];
    for (let i = 0; i < syms.length; i++) for (let j = i + 1; j < syms.length; j++) expect(de(syms[i], syms[j])).toBeGreaterThan(60);
    // altın (bugün/seçili), kırmızı (kaçırıldı), yazı beyazı
    for (const c of syms) for (const m of ['#ffc53d', '#ff3b4e', '#f5f1e8']) expect(de(c, m)).toBeGreaterThan(40);
    // eski yeşil–limon çifti bu sınırı geçemezdi
    expect(de('#46d27a', '#c3e33c')).toBeLessThan(60);
  });
});
