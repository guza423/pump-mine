"""V45 · Kaslar sekmesi figürü: kullanıcının (başka bir yapay zekâyla) ürettiği düz önden / arkadan kas haritası
(reference/kas-haritasi.png) hafif piksele çevrilir ve her kas ayrıntılı kas koduna (exdetail.ts) bağlanır.

Yol: koyu kırmızı pikseller kas, açık çizgiler ve deri "skin", beyaz boş. Her figürün sol yarısında kaslar bağlı
bileşenlere ayrılır; her bileşen, aşağıdaki tohum listesinde ağırlık merkezine en yakın tohumun kodunu alır
(deltoid, göğüs ve trapez bileşenleri bölünür). 2 × 2 piksel bir hücre olur (122 × 267); bileşen sınırları ve
kaynaktaki çizgiler hücre çizgisi olarak korunur, sonra aynalanır (figür simetrik).
Çıktı: src/features/kaslar/bodyGrid.ts. Çalıştır: python3 scripts/body-map.py [/tmp/onizleme]"""
import json, os, sys
from collections import Counter, deque
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC = os.path.join(ROOT, 'reference/kas-haritasi.png')
CELL = 2

# Tohumlar: (sol yarı bbox'a göre x, y, kod). Özel kodlar: DELT_F / DELT_B (x'te bölünür: dış yan deltoid),
# CHEST (y'de üçe: üst / orta / alt göğüs), TRAP (y'de üçe: üst / orta / alt trapez).
SEEDS = {
  'front': [
    (108.1, 76.9, 'SCM'), (106.9, 87.3, 'SCM'), (100.9, 88.2, 'SCM'), (92.7, 87.4, 'TU'),
    (65.7, 105.8, 'DELT_F'), (96.2, 121.2, 'CHEST'), (51.0, 127.0, 'ODY'),
    (60.7, 151.9, 'BIK'), (49.3, 154.9, 'BIU'), (61.0, 178.0, 'BRA'), (78.6, 150.2, 'LAT'),
    (89.1, 160.6, 'SA'), (87.0, 170.7, 'SA'), (86.8, 182.9, 'SA'), (86.4, 195.6, 'SA'),
    (106.5, 158.1, 'RA'), (108.8, 178.1, 'RA'), (108.2, 198.5, 'RA'), (110.0, 232.5, 'RA'), (85.6, 218.2, 'OBL'),
    (36.1, 204.2, 'BRR'), (44.4, 210.8, 'OKF'), (48.9, 220.9, 'OKF'),
    (73.5, 253.3, 'TFL'), (88.4, 246.0, 'HF'), (93.8, 256.1, 'HF'), (98.5, 265.8, 'ADL'), (96.0, 290.4, 'HF'),
    (83.1, 306.3, 'RF'), (72.7, 327.3, 'VL'), (113.0, 302.8, 'ADL'), (98.9, 346.3, 'VM'), (102.4, 375.8, 'VM'),
    (81.2, 428.9, 'TIA'), (74.4, 424.0, 'PER'), (97.9, 423.9, 'GAS'), (96.1, 452.3, 'SOL'),
  ],
  'back': [
    (105.1, 107.3, 'TRAP'), (107.8, 65.0, 'BOE'), (56.8, 109.1, 'DELT_B'), (82.5, 113.1, 'RC'), (68.2, 112.8, 'RC'),
    (76.0, 128.5, 'TM'), (58.9, 153.6, 'TRU'), (48.0, 150.4, 'TRY'), (90.3, 166.4, 'LAT'), (109.2, 204.4, 'ES'),
    (41.5, 191.6, 'BRR'), (58.0, 190.6, 'OKE'), (36.4, 218.4, 'OKE'), (46.9, 222.1, 'OKE'), (29.2, 235.5, 'BRR'),
    (78.9, 207.3, 'OBL'), (83.4, 215.2, 'OBL'), (86.4, 231.7, 'GMD'), (97.5, 261.8, 'GMX'),
    (71.1, 308.4, 'VL'), (109.1, 306.5, 'ADM'), (82.7, 334.9, 'BFU'), (95.7, 336.1, 'SM'), (102.2, 363.0, 'SM'),
    (78.7, 415.6, 'GAS'), (94.4, 423.2, 'GAS'), (79.8, 474.4, 'SOL'),
  ],
}

def classify(c):
    r, g, b = c[:3]
    if r > 100 and g < 40 and b < 40: return 'm'
    if r > 245 and g > 245 and b > 245: return 'bg'
    return 'skin'

def figure(im, C, x0, x1, name):
    W, H = im.size
    xs = [x for y in range(H) for x in range(x0, x1) if C[y][x] != 'bg']
    ys = [y for y in range(H) for x in range(x0, x1) if C[y][x] != 'bg']
    bx0, by0, by1 = min(xs), min(ys), max(ys)
    cx = (min(xs) + max(xs)) / 2
    # sol yarıda kas bileşenleri
    lab, comps = {}, []
    for y in range(by0, by1 + 1):
        for x in range(bx0, int(cx) + 1):
            if C[y][x] != 'm' or (x, y) in lab: continue
            q = deque([(x, y)]); lab[(x, y)] = len(comps); pts = []
            while q:
                a, b = q.popleft(); pts.append((a, b))
                for da, db in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    na, nb = a + da, b + db
                    if bx0 <= na <= cx and by0 <= nb <= by1 and C[nb][na] == 'm' and (na, nb) not in lab:
                        lab[(na, nb)] = len(comps); q.append((na, nb))
            comps.append(pts)
    cen = [(sum(a for a, b in p) / len(p) - bx0, sum(b for a, b in p) / len(p) - by0) for p in comps]
    big = [i for i, p in enumerate(comps) if len(p) >= 8]
    # küçük bileşenler en yakın büyüğe katılır
    owner = {}
    for i in range(len(comps)):
        owner[i] = i if i in big else min(big, key=lambda j: (cen[i][0] - cen[j][0]) ** 2 + (cen[i][1] - cen[j][1]) ** 2)
    seeds = SEEDS[name]
    code_of = {}
    for i in big:
        s = min(seeds, key=lambda t: (cen[i][0] - t[0]) ** 2 + (cen[i][1] - t[1]) ** 2)
        code_of[i] = s[2]
    # bölünen bileşenler: piksel başına kod
    def pixel_code(i, x, y):
        k = code_of[i]
        if k in ('DELT_F', 'DELT_B'):
            mx = sum(a for a, b in comps[i]) / len(comps[i])
            return 'ODY' if x < mx else ('ODO' if k == 'DELT_F' else 'ODA')
        if k in ('CHEST', 'TRAP'):
            yy = [b for a, b in comps[i]]; y0, y1 = min(yy), max(yy); f = (y - y0) / max(1, y1 - y0)
            if k == 'CHEST': return 'GU' if f < 0.36 else 'GO' if f < 0.7 else 'GA'
            return 'TU' if f < 0.33 else 'TO' if f < 0.62 else 'TAL'
        return k
    half_cols = int((cx - bx0) // CELL) + 1
    rows = (by1 - by0) // CELL + 1
    cells = [[None] * half_cols for _ in range(rows)]   # (kod, bileşen, çizgi mi)
    for r in range(rows):
        for c in range(half_cols):
            cnt = Counter(); comp = Counter(); codes = Counter()
            for dy in range(CELL):
                for dx in range(CELL):
                    x = int(cx - c * CELL - dx); y = by0 + r * CELL + dy
                    if x < bx0 or y > by1: cnt['bg'] += 1; continue
                    k = C[y][x]; cnt[k] += 1
                    if k == 'm':
                        i = owner[lab[(x, y)]]; comp[i] += 1; codes[pixel_code(i, x, y)] += 1
            if cnt['bg'] >= 3: continue
            if not comp: cells[r][c] = ('skin', None, False); continue
            i = comp.most_common(1)[0][0]; k = codes.most_common(1)[0][0]
            cells[r][c] = (k, i, cnt['skin'] >= 2)   # çizgi yalnız bileşen sınırında (bölünen kodlar arasında çizgi yok)
    # çizgiler: farklı bileşen (ya da bölünmüş kod) komşusu orta çizgiye doğru ya da aşağıda olan kas hücresi
    out = []
    for r in range(rows):
        row = []
        for c in range(half_cols):
            v = cells[r][c]
            if v is None: row.append(None); continue
            k, ident, line = v
            if k != 'skin':
                for rr, cc in ((r + 1, c), (r, c - 1)):
                    if 0 <= rr < rows and 0 <= cc < half_cols:
                        w = cells[rr][cc]
                        if w and w[0] != 'skin' and w[1] != ident: line = True
                row.append(k + '.' if line else k)
            else:
                row.append('skin')
        out.append(row)
    return out, half_cols, rows

def gen(out_ts, preview=None):
    im = Image.open(SRC).convert('RGB'); W, H = im.size; px = im.load()
    C = [[classify(px[x, y]) for x in range(W)] for y in range(H)]
    f, hf, rf = figure(im, C, 0, W // 2, 'front')
    b, hb, rb = figure(im, C, W // 2, W, 'back')
    half, rows = max(hf, hb), max(rf, rb)
    def full(g):
        g = [row + [None] * (half - len(row)) for row in g] + [[None] * half for _ in range(rows - len(g))]
        g = [row[::-1] + row for row in g]
        # kenardaki tek tük deri pikselleri (kaynaktaki yumuşatma) temizlenir
        for _ in range(2):   # anlık görüntüyle: simetri bozulmaz
            drop = [(r, c) for r in range(rows) for c in range(2 * half) if g[r][c] == 'skin' and sum(
                1 for rr, cc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1))
                if 0 <= rr < rows and 0 <= cc < 2 * half and g[rr][cc]) <= 1]
            for r, c in drop: g[r][c] = None
        return g
    F, B = full(f), full(b)
    COLS = 2 * half
    codes = []
    for g in (F, B):
        for row in g:
            for x in row:
                if x and x not in codes: codes.append(x)
    base = sorted({x.rstrip('.') for x in codes} - {'skin'})
    chars = [ch for ch in 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'] + [chr(c) for c in range(0xC0, 0x180) if chr(c).isalpha()]
    key = {'skin': '#'}
    it = iter(chars)
    for k in base:
        key[k] = next(it)
        key[k + '.'] = next(it)
    enc = lambda g: [''.join(key[x] if x else '.' for x in row) for row in g]
    legend = {v: k.rstrip('.') for k, v in key.items()}
    line_set = ''.join(key[k + '.'] for k in base)
    with open(out_ts, 'w', encoding='utf-8') as o:
        o.write('/* V45 · Kaslar haritası: kullanıcının düz önden / arkadan kas haritası (reference/kas-haritasi.png), hafif piksel.\n')
        o.write('   OTOMATİK ÜRETİLİR: python3 scripts/body-map.py. Her karakter bir hücre: "." boş, "#" deri, harf = ayrıntılı kas\n')
        o.write('   kodu (exdetail.ts); BODY_LINE içindeki karakterler aynı kasın kas arası çizgi hücresi. Elle düzenleme. */\n')
        o.write('export const BODY_COLS = %d;\nexport const BODY_ROWS = %d;\n' % (COLS, rows))
        o.write('export const BODY_KEY: Record<string, string> = %s;\n' % json.dumps(legend, ensure_ascii=False))
        o.write('export const BODY_LINE = %s;\n' % json.dumps(line_set, ensure_ascii=False))
        o.write('export const BODY_FRONT = [\n' + ''.join('  %s,\n' % json.dumps(r, ensure_ascii=False) for r in enc(F)) + '];\n')
        o.write('export const BODY_BACK = [\n' + ''.join('  %s,\n' % json.dumps(r, ensure_ascii=False) for r in enc(B)) + '];\n')
    print(out_ts, COLS, 'x', rows, len(base), 'kas')
    if preview:
        for g, nm in ((F, 'front'), (B, 'back')):
            s = 3; img = Image.new('RGB', (COLS * s, rows * s), (11, 16, 32)); p = img.load()
            for r in range(rows):
                for c in range(COLS):
                    k = g[r][c]
                    if not k: continue
                    col = (246, 211, 191) if k == 'skin' or k.endswith('.') else (163, 34, 30)
                    for yy in range(s):
                        for xx in range(s): p[c * s + xx, r * s + yy] = col
            img.save(preview + '-' + nm + '.png')

if __name__ == '__main__':
    gen(os.path.join(ROOT, 'src/features/kaslar/bodyGrid.ts'), sys.argv[1] if len(sys.argv) > 1 else None)
