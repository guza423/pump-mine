import { describe, expect, it } from 'vitest';
import { BODY_BACK, BODY_COLS, BODY_FRONT, BODY_KEY, BODY_ROWS } from './bodyGrid';
import { cellsOf, codeAt, DEEP_UNDER, exercisesFor, pathsOf } from './muscles';
import { DET } from '../../lib/data/exdetail';
import { EX_LIB } from '../../lib/data/exlib';

describe('V43 · Kaslar haritası', () => {
  it('ızgara 122 × 267 (V45, kullanıcının görselinden), ayna simetrik; harfler bilinen kas ya da deri', () => {
    expect([BODY_COLS, BODY_ROWS]).toEqual([122, 267]);
    for (const rows of [BODY_FRONT, BODY_BACK]) {
      expect(rows).toHaveLength(BODY_ROWS);
      rows.forEach((row) => {
        expect(row).toHaveLength(BODY_COLS);
        expect(row).toBe([...row].reverse().join(''));
        [...row].forEach((ch) => expect(ch === '.' || ch in BODY_KEY).toBe(true));
      });
    }
    Object.values(BODY_KEY).forEach((code) => expect(code === 'skin' || code in DET).toBe(true));
  });

  it('52 ayrıntılı kasın hepsi seçilebilir: figürde ya da üstteki kasın altında (derin)', () => {
    const drawn = new Set(Object.values(BODY_KEY));
    const deep = new Set(Object.values(DEEP_UNDER).flat());
    Object.keys(DEEP_UNDER).forEach((c) => expect(drawn.has(c)).toBe(true));
    deep.forEach((c) => { expect(c in DET).toBe(true); expect(drawn.has(c)).toBe(false); });
    Object.keys(DET).forEach((c) => expect(drawn.has(c) || deep.has(c)).toBe(true));
  });

  it('hücreler katmanlara bölünür; dokunuş boşa düşerse en yakın kas seçilir', () => {
    const cells = cellsOf(BODY_FRONT);
    expect(cells.length).toBeGreaterThan(2000);
    const paths = pathsOf(cells);
    expect([...paths.keys()].some((k) => k.startsWith('GU|'))).toBe(true);
    const gu = cells.find((x) => x.code === 'GU' && x.tone === 0)!;
    expect(codeAt(BODY_FRONT, gu.r, gu.c)).toBe('GU');
    expect(codeAt(BODY_FRONT, 0, 0)).toBeNull();
  });

  it('hareketler önce daha çok seçili kasa vuranlar, sonra toplam pay', () => {
    expect(exercisesFor([], EX_LIB)).toEqual([]);
    const list = exercisesFor(['GU', 'ODO'], EX_LIB);
    expect(list.length).toBeGreaterThan(20);
    for (let i = 1; i < list.length; i++) {
      const a = list[i - 1], b = list[i];
      expect(a.hits.length > b.hits.length || (a.hits.length === b.hits.length && a.score >= b.score)).toBe(true);
    }
    expect(list.slice(0, 10).map((x) => x.ex.id)).toContain('egimli-bench');
    const egimli = list.find((x) => x.ex.id === 'egimli-bench')!;
    expect(egimli.hits.map(([c]) => c).sort()).toEqual(['GU', 'ODO']);
  });
});
