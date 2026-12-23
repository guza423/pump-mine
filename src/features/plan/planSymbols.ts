import type { Program, Session } from '../../lib/store/types';

// V38 · Takvimde her antrenman çeşidinin kendi sembolü: plan başına şekil + renk, plansız antrenman kare.
// Yapılan antrenman dolu, planlanan (gelecek) içi boş çizilir; kaçırılan yine kırmızı çizgi (anlamlı renk değişmez).
// Renkler anlamlı renklerden (kırmızı kaçırıldı, altın bugün/seçili, yeşil yapıldı, mavi beceri) uzak tutulur.
// V47 · Kullanıcı: "çok yüksek kontrastlı, gözüm çok hızlı ayırt edebildiği renkler tercih olsun her zaman."
// Yalnız birbirinden çok uzak tonlar: plansız limon, planlar macenta → turkuaz → turuncu; aralarındaki en küçük fark
// CIEDE2000 ≈ 33 (eski yeşil-limon çifti ≈ 20). Daha fazla renk eklemek farkı küçültür; çeşit şekille artar (6 × 3 = 18).

export type SymShape = 'square' | 'circle' | 'triangle' | 'diamond' | 'star' | 'plus' | 'heart';

export interface PlanSymbol {
  shape: SymShape;
  color: string;
}

/** Planlara sırayla verilen şekiller (kare plansıza ayrıldı). */
export const PLAN_SHAPES: SymShape[] = ['circle', 'triangle', 'diamond', 'star', 'plus', 'heart'];
/** Planlara sırayla verilen renkler (V47): macenta, turkuaz, turuncu. İlk plan plansızın (limon) tam karşıt tonu. */
export const PLAN_COLORS = ['#ff2ed6', '#1afff0', '#ff7a1a'];
/** Plansız antrenman: limon kare (V46: beyaz hiç kullanılmaz); beceri ağırlıklıysa beceri mavisi. */
export const FREE_SYMBOL: PlanSymbol = { shape: 'square', color: '#c6ff1a' };
export const FREE_SKILL_SYMBOL: PlanSymbol = { shape: 'square', color: '#5ab0ff' };

/** i. plana sembol: şekil × renk kadar farklı çift (18), sonra döner. Ardışık iki planın şekli de rengi de farklı. */
export function symbolAt(i: number): PlanSymbol {
  const n = PLAN_SHAPES.length;
  const c = PLAN_COLORS.length;
  const total = n * c;
  const k = ((i % total) + total) % total;
  return { shape: PLAN_SHAPES[k % n], color: PLAN_COLORS[(k + Math.floor(k / n)) % c] };
}

/** Plan günlerinin sırası: planın oluşturulma zamanı, sonra gün sırası (yeni plan eklenince eskilerin sembolü değişmez). */
export function planOrder(programs: Program[] = []): string[] {
  return [...programs]
    .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0) || String(a.id).localeCompare(String(b.id)))
    .flatMap((p) => (p.days || []).map((d) => d.id));
}

const hash = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
};

/** Plan gününün sembolü. Silinmiş plan (kayıtta kalan dayId) kimliğinden türetilir. */
export function daySymbol(dayId: string | null | undefined, order: string[]): PlanSymbol {
  if (!dayId) return FREE_SYMBOL;
  const i = order.indexOf(dayId);
  return symbolAt(i >= 0 ? i : hash(dayId));
}

/** Biten antrenmanın sembolü: plandan geldiyse planın; plansızsa kullanıcının seçtiği (V54) ya da plansız kare. */
export function sessionSymbol(s: Pick<Session, 'dayId'> & { sym?: PlanSymbol | null }, order: string[], skillHeavy = false): PlanSymbol {
  if (s.dayId) return daySymbol(s.dayId, order);
  if (s.sym && s.sym.shape && s.sym.color) return s.sym;
  return skillHeavy ? FREE_SKILL_SYMBOL : FREE_SYMBOL;
}

/* V54 · Plansız antrenmanın sembolü elle değiştirilebilir (özet ya da süren idman, gizli düğme): her basışta rastgele
   başka bir şekil + renk, kurallar içinde: şekiller kare + plan şekilleri, renkler plansız limon + plan renkleri + beceri
   mavisi (anlamlı renkler — kırmızı kaçırıldı, altın bugün, yeşil yapıldı — hiç gelmez). Aynısı arka arkaya gelmez. */
export const FREE_SHAPES: SymShape[] = ['square', ...PLAN_SHAPES];
export const FREE_COLORS = [FREE_SYMBOL.color, ...PLAN_COLORS, FREE_SKILL_SYMBOL.color];
export function randomFreeSymbol(prev?: PlanSymbol | null, rnd: () => number = Math.random): PlanSymbol {
  const all = FREE_SHAPES.flatMap((shape) => FREE_COLORS.map((color) => ({ shape, color })));
  const pool = all.filter((x) => !prev || x.shape !== prev.shape || x.color !== prev.color);
  return pool[Math.min(pool.length - 1, Math.floor(rnd() * pool.length))];
}

/** 8×8 pixel şekiller ('#' dolu). */
const GRID: Record<SymShape, string[]> = {
  square: ['########', '########', '########', '########', '########', '########', '########', '########'],
  circle: ['..####..', '.######.', '########', '########', '########', '########', '.######.', '..####..'],
  triangle: ['...##...', '...##...', '..####..', '..####..', '.######.', '.######.', '########', '########'],
  diamond: ['...##...', '..####..', '.######.', '########', '########', '.######.', '..####..', '...##...'],
  star: ['...##...', '...##...', '########', '.######.', '..####..', '.######.', '.##..##.', '##....##'],
  plus: ['..####..', '..####..', '########', '########', '########', '########', '..####..', '..####..'],
  heart: ['.##..##.', '########', '########', '########', '.######.', '..####..', '...##...', '........'],
};

/** Şeklin SVG yolu. İçi boşta yalnız kenar pikselleri (komşularından biri boş olan). */
export function symbolPath(shape: SymShape, hollow = false): string {
  const g = GRID[shape];
  const on = (x: number, y: number) => y >= 0 && y < 8 && x >= 0 && x < 8 && g[y][x] === '#';
  let d = '';
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      if (!on(x, y)) continue;
      if (hollow && on(x - 1, y) && on(x + 1, y) && on(x, y - 1) && on(x, y + 1)) continue;
      d += `M${x} ${y}h1v1h-1z`;
    }
  }
  return d;
}
