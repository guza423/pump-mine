import { describe, expect, it } from 'vitest';
import { FREE_COLORS, FREE_SHAPES, FREE_SYMBOL, randomFreeSymbol, sessionSymbol } from '../../features/plan/planSymbols';
import { tierOf, WEEK_TIERS } from './fatigue';

describe('V54', () => {
  it('plansız sembol: rastgele, kurallar içinde, aynısı arka arkaya gelmez', () => {
    expect(FREE_SHAPES).toHaveLength(7);
    expect(FREE_COLORS).toHaveLength(5);
    // anlamlı renkler (kırmızı kaçırıldı, altın bugün, yeşil yapıldı) havuzda yok
    expect(FREE_COLORS.map((c) => c.toLowerCase())).not.toEqual(expect.arrayContaining(['#ff4d4d', '#f2b33d', '#52e07c']));
    let prev = FREE_SYMBOL;
    for (let i = 0; i < 200; i++) {
      const n = randomFreeSymbol(prev);
      expect(FREE_SHAPES).toContain(n.shape);
      expect(FREE_COLORS).toContain(n.color);
      expect(n.shape === prev.shape && n.color === prev.color).toBe(false);
      prev = n;
    }
    // seçilen sembol plansız antrenmanda kullanılır; planlıda planın sembolü kalır
    const sym = { shape: 'star', color: '#1afff0' } as const;
    expect(sessionSymbol({ dayId: null, sym }, [])).toEqual(sym);
    expect(sessionSymbol({ dayId: null }, [])).toEqual(FREE_SYMBOL);
    expect(sessionSymbol({ dayId: 'd1', sym }, ['d1']).shape).toBe('circle');
  });
  it('haftalık kademe: 1 set korur, 5 büyütür, 10–20 en iyi, 20+ yüksek', () => {
    expect(WEEK_TIERS).toEqual({ keep: 1, grow: 5, ok: 10, high: 20 });
    expect([0, 0.5, 1, 4.9, 5, 9.5, 10, 20, 20.5].map(tierOf)).toEqual(['none', 'keep', 'keep', 'keep', 'grow', 'grow', 'ok', 'ok', 'high']);
  });
});
