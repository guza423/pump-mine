import { describe, expect, it } from 'vitest';
import { moveItem, reorderTarget } from './useListReorder';

// V48 · plan hareketlerini basılı tutup sürükleyerek sıralama
describe('plan sıralama (sürükle-bırak)', () => {
  const tops = [0, 60, 120, 180];
  const hs = [52, 52, 52, 52];
  it('sürüklenen satırın ortası hangi satırların ortasını geçtiyse oraya düşer', () => {
    expect(reorderTarget(tops, hs, 0, 0)).toBe(0);
    expect(reorderTarget(tops, hs, 0, 40)).toBe(0);
    expect(reorderTarget(tops, hs, 0, 70)).toBe(1);
    expect(reorderTarget(tops, hs, 0, 130)).toBe(2);
    expect(reorderTarget(tops, hs, 0, 400)).toBe(3);
    expect(reorderTarget(tops, hs, 3, -70)).toBe(2);
    expect(reorderTarget(tops, hs, 3, -400)).toBe(0);
    expect(reorderTarget(tops, hs, 1, 10)).toBe(1);
  });
  it('öğe yeni yerine taşınır, diğerlerinin sırası korunur', () => {
    expect(moveItem(['a', 'b', 'c', 'd'], 0, 2)).toEqual(['b', 'c', 'a', 'd']);
    expect(moveItem(['a', 'b', 'c', 'd'], 3, 0)).toEqual(['d', 'a', 'b', 'c']);
    expect(moveItem(['a', 'b', 'c'], 1, 1)).toEqual(['a', 'b', 'c']);
    const src = ['a', 'b'];
    moveItem(src, 0, 1);
    expect(src).toEqual(['a', 'b']);
  });
});
