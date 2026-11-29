/* V43 · Kaslar sekmesi: piksel figürün hücreleri ve seçilen kaslara göre hareket listesi.
   V44 · düz (flat) stil: kaslar koyu kırmızı, aralarındaki çizgiler ve siluet deri rengi, hafif piksel. */
import { BODY_COLS, BODY_KEY, BODY_LINE, BODY_ROWS } from './bodyGrid';
import { DET, exDetail } from '../../lib/data/exdetail';
import type { LibraryExercise } from '../../lib/data/exlib';

/** Görünür kas → altındaki derin kaslar (figürde çizilmez; üstteki seçilince çip olarak çıkar). */
export const DEEP_UNDER: Record<string, string[]> = {
  GU: ['PM'], GO: ['PM'], GA: ['PM'], SA: ['PM'],
  ODO: ['SSC'], ODY: ['SSP'], TU: ['SSP', 'LS'], RC: ['SSP'], BOE: ['LS'],
  TO: ['ROM'], TAL: ['ROM'], ES: ['QL'], OBL: ['TVA', 'QL'], RA: ['TVA'],
  GMX: ['DR'], GMD: ['DR'], BFU: ['BFK'], SCM: ['BDF'], HF: ['TVA'],
  OKF: ['PS'], OKE: ['PS'], BRR: ['PS'],
};

export type Tone = 0 | 1 | 2 | 3; // 0 gövde, 1 üst ışık (1 piksel), 2 kas arası deri çizgisi, 3 siluet kenarı
export type Cell = { r: number; c: number; code: string; tone: Tone };

/** Izgara satırlarından hücreler: iki farklı kas arasında tek piksel deri çizgisi, siluette koyu deri kenar,
 *  kasın üst kenarında 1 piksel ışık. Deriye komşu kas hücresi düz kalır (aradaki deri zaten çizgi). */
export function cellsOf(rows: string[]): Cell[] {
  const code = (r: number, c: number): string | null => {
    if (r < 0 || r >= BODY_ROWS || c < 0 || c >= BODY_COLS) return null;
    const ch = rows[r][c];
    return ch === '.' ? null : BODY_KEY[ch] || null;
  };
  const out: Cell[] = [];
  for (let r = 0; r < BODY_ROWS; r++) {
    for (let c = 0; c < BODY_COLS; c++) {
      const k = code(r, c);
      if (!k) continue;
      const sil = [code(r - 1, c), code(r + 1, c), code(r, c - 1), code(r, c + 1)].some((x) => x === null);
      if (k === 'skin') { out.push({ r, c, code: k, tone: sil ? 3 : 0 }); continue; }
      const side = c < BODY_COLS / 2 ? code(r, c + 1) : code(r, c - 1);
      const below = code(r + 1, c);
      const other = (x: string | null) => x !== null && x !== 'skin' && x !== k;
      const line = BODY_LINE.includes(rows[r][c]) || other(side) || other(below);
      const above = code(r - 1, c);
      const hi = !line && above !== k;
      out.push({ r, c, code: k, tone: sil ? 3 : line ? 2 : hi ? 1 : 0 });
    }
  }
  return out;
}

/** Hücreleri (kas, ton) katmanlarına göre SVG yoluna çevirir; yatay komşular tek dikdörtgende birleşir. */
export function pathsOf(cells: Cell[]): Map<string, string> {
  const m = new Map<string, string>();
  const byRow = new Map<string, Cell[]>();
  cells.forEach((x) => {
    const k = x.code + '|' + x.tone + '|' + x.r;
    const a = byRow.get(k);
    if (a) a.push(x); else byRow.set(k, [x]);
  });
  byRow.forEach((row, k) => {
    const [code, tone] = k.split('|');
    const key = code + '|' + tone;
    row.sort((a, b) => a.c - b.c);
    let d = m.get(key) || '';
    let start = row[0].c;
    let prev = start;
    // satırlar arası ince boşluk (kesirli ölçekte arka plan çizgisi) görünmesin diye hücreler hafif taşar
    const flush = (r: number) => { const w = prev - start + 1.2; d += `M${start - 0.1} ${r - 0.1}h${w}v1.2h${-w}z`; };
    for (let i = 1; i < row.length; i++) {
      if (row[i].c === prev + 1) { prev = row[i].c; continue; }
      flush(row[0].r);
      start = row[i].c;
      prev = start;
    }
    flush(row[0].r);
    m.set(key, d);
  });
  return m;
}

/** Dokunulan hücredeki kas; boşa ya da deriye denk gelirse 4 hücre yakındaki en yakın kas. */
export function codeAt(rows: string[], r: number, c: number): string | null {
  let best: string | null = null;
  let bd = Infinity;
  for (let dr = -4; dr <= 4; dr++) {
    for (let dc = -4; dc <= 4; dc++) {
      const rr = r + dr, cc = c + dc;
      if (rr < 0 || rr >= BODY_ROWS || cc < 0 || cc >= BODY_COLS) continue;
      const k = BODY_KEY[rows[rr][cc]];
      if (!k || k === 'skin') continue;
      const d = dr * dr + dc * dc;
      if (d < bd) { bd = d; best = k; }
    }
  }
  return best;
}

/** Seçilen kaslara göre hareketler: kaç seçili kasa vurduğu, sonra toplam pay (1, ½, ¼ set), sonra son yapılan. */
export function exercisesFor<T extends Pick<LibraryExercise, 'id' | 'muscle' | 'en'>>(
  sel: string[],
  lib: T[],
  last?: Map<string, number>,
): Array<{ ex: T; hits: [string, number][]; score: number }> {
  if (!sel.length) return [];
  const want = new Set(sel);
  const out: Array<{ ex: T; hits: [string, number][]; score: number; i: number }> = [];
  lib.forEach((ex, i) => {
    const hits = exDetail(ex).filter(([c]) => want.has(c));
    if (!hits.length) return;
    out.push({ ex, hits, score: hits.reduce((a, [, f]) => a + f, 0), i });
  });
  const at = (ex: T) => (last ? last.get(ex.id) || 0 : 0);
  out.sort((a, b) => b.hits.length - a.hits.length || b.score - a.score || at(b.ex) - at(a.ex) || a.i - b.i);
  return out.map(({ ex, hits, score }) => ({ ex, hits, score }));
}

/** Ayrıntılı kasın grubu (veri adı, Türkçe). */
export const groupOf = (code: string) => DET[code]?.group || '';
