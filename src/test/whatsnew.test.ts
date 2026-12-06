// V50 · Play sürüm notu: mağazada herkese görünür, uygulamayı kullanana yazılır (geliştiriciye değil).
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const dir = resolve(import.meta.dirname, '../../docs/play-store/whatsnew');
const read = (f: string) => readFileSync(resolve(dir, f), 'utf8');

describe('Play sürüm notu', () => {
  for (const f of ['whatsnew-en-US', 'whatsnew-tr-TR']) {
    it(f + ': dolu, en fazla 500 karakter, iç kod yok', () => {
      const s = read(f);
      expect(s.trim().length).toBeGreaterThan(20);
      expect([...s].length).toBeLessThanOrEqual(500);
      // sürüm kodu, dosya yolu, commit, yapay zekâ, "kullanıcı istedi" gibi iç dil mağazaya gitmez
      expect(s).not.toMatch(/\bV\d{2}\b|`|\.tsx?\b|\bcommit\b|claude|codex|kullanıcı|\buser asked\b/i);
    });
  }
  it('İngilizce not Türkçe harf taşımaz, Türkçe not İngilizcenin kopyası değil', () => {
    expect(read('whatsnew-en-US')).not.toMatch(/[çğıöşüÇĞİÖŞÜ]/);
    expect(read('whatsnew-tr-TR')).not.toBe(read('whatsnew-en-US'));
  });
});
