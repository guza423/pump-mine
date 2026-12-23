import { describe, expect, it } from 'vitest';
import { mmss, PREP_S, timerMarks, timerView } from './setTimer';

// sayaç her saniye çalışsa hangi saniyelerde tık / hedef işareti olur
const run = (target: number, until: number) => {
  const ticks: number[] = [];
  let done = -1;
  let last = timerMarks(0, target);
  for (let el = 1; el <= until; el++) {
    const m = timerMarks(el, target);
    if (m.over && !last.over) done = el;
    else if (m.mark > last.mark) ticks.push(el);
    last = m;
  }
  return { ticks, done };
};

describe('V52 · süreli set sayacı', () => {
  it('plansız: ileri sayar, her 10 sn tık', () => {
    expect(run(0, 35)).toEqual({ ticks: [10, 20, 30], done: -1 });
    expect(timerMarks(65, 0).shown).toBe('1:05');
  });
  it('planlı 45 sn: kalan 40, 30, 20, 10’da tık, 45’te hedef işareti, sonra + ile her 10 sn', () => {
    expect(run(45, 70)).toEqual({ ticks: [5, 15, 25, 35, 55, 65], done: 45 });
    expect(timerMarks(12, 45).shown).toBe('0:33');
    expect(timerMarks(48, 45).shown).toBe('+0:03');
  });
  it('biçim', () => {
    expect(mmss(0)).toBe('0:00');
    expect(mmss(599.9)).toBe('9:59');
  });
  it('V54 · 5 sn hazırlık: −5 … −1, sonra 0:00’dan sayar; hazırlık sayılmaz', () => {
    expect(PREP_S).toBe(5);
    expect(timerView(-5000, 0)).toMatchObject({ prep: true, shown: '−5' });
    expect(timerView(-4001, 0).shown).toBe('−5');
    expect(timerView(-1, 0).shown).toBe('−1');
    expect(timerView(0, 0)).toMatchObject({ prep: false, shown: '0:00' });
    expect(timerView(12_300, 45)).toMatchObject({ prep: false, shown: '0:33' });
  });
});
