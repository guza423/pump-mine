"""V43 · Kaslar sekmesi için 2D piksel insan figürü (ön ve arka) üretir.
Yarım figür çokgenlerle çizilir (x 0 dış → 120 orta çizgi, y 0 baş → 520 ayak), 4 birimlik hücrelere taranır
(60 × 130) ve aynalanır. Sonraki çokgen öncekinin üstüne boyanır. Her bölge exdetail.ts'teki ayrıntılı kas kodudur;
"skin" deri (baş, el, diz, ayak). Derin kaslar (küçük göğüs, subskapularis, romboidler …) figürde yoktur, uygulamada
üstteki kas seçilince çip olarak çıkar.
Çıktı: src/features/kaslar/bodyGrid.ts. Çalıştır: python3 scripts/body-map.py [/tmp/onizleme]  (önizleme PNG ister)"""
import json, sys
from PIL import Image, ImageDraw
U = 4; HW = 120; H = 520
COLS = HW * 2 // U; ROWS = H // U

def ellipse(cx, cy, rx, ry, n=28):
    import math
    return [(cx + rx * math.cos(2 * math.pi * i / n), cy + ry * math.sin(2 * math.pi * i / n)) for i in range(n)]

FRONT = [
  ('skin', ellipse(120, 32, 23, 30)),
  ('TU', [(102,60),(110,74),(100,88),(78,94),(68,100),(84,88),(98,78)]),
  ('SCM', [(100,50),(120,58),(120,90),(110,90),(98,66)]),
  ('ODY', [(58,104),(66,96),(78,94),(80,112),(76,148),(68,156),(60,142),(56,120)]),
  ('ODO', [(78,94),(92,96),(96,108),(90,132),(80,150),(76,148),(80,112)]),
  ('GU', [(92,96),(120,94),(120,116),(96,120),(94,108)]),
  ('GO', [(96,120),(120,116),(120,144),(100,150),(90,134)]),
  ('GA', [(100,150),(120,144),(120,164),(108,172),(96,166),(90,138)]),
  ('SA', [(88,146),(96,156),(100,178),(92,190),(86,170)]),
  ('OBL', [(86,170),(92,190),(100,178),(104,236),(98,262),(86,252),(82,214)]),
  ('RA', [(104,168),(120,164),(120,262),(106,262),(104,236)]),
  ('BIU', [(66,146),(76,148),(60,206),(50,202),(56,170)]),
  ('BIK', [(76,148),(86,150),(78,176),(68,212),(60,206)]),
  ('BRA', [(50,180),(58,182),(54,210),(46,206)]),
  ('BRR', [(46,206),(60,208),(50,250),(38,250),(40,226)]),
  ('OKF', [(60,208),(70,212),(62,240),(46,298),(34,296),(38,250),(50,250)]),
  ('skin', [(34,296),(48,298),(44,336),(36,342),(26,334),(28,310)]),
  ('TFL', [(78,252),(94,260),(94,286),(84,302),(76,280)]),
  ('VL', [(76,280),(84,302),(94,290),(96,376),(88,394),(80,364),(74,320)]),
  ('RF', [(94,268),(106,266),(108,300),(106,370),(98,386),(96,376),(94,286)]),
  ('HF', [(96,262),(108,264),(106,280),(98,282)]),
  ('ADL', [(106,266),(118,264),(116,296),(112,330),(108,334),(106,300),(108,284)]),
  ('VM', [(106,334),(112,330),(112,378),(104,396),(98,386),(106,370)]),
  ('skin', [(88,394),(98,386),(104,396),(110,392),(108,406),(88,406)]),
  ('PER', [(82,406),(90,406),(92,486),(86,470),(82,436)]),
  ('TIA', [(90,406),(100,406),(100,486),(92,486)]),
  ('GAS', [(100,406),(108,406),(108,446),(100,452)]),
  ('SOL', [(100,452),(108,446),(106,486),(100,486)]),
  ('skin', [(86,486),(106,486),(108,506),(102,514),(84,514),(82,500)]),
]
BACK = [
  ('skin', ellipse(120, 32, 23, 30)),
  ('BOE', [(102,52),(120,56),(120,90),(110,84),(100,66)]),
  ('TU', [(100,66),(110,84),(120,90),(120,106),(98,100),(68,98),(84,88)]),
  ('ODY', [(56,106),(64,98),(68,98),(66,130),(72,150),(66,156),(58,140)]),
  ('ODA', [(68,98),(86,102),(86,126),(76,148),(72,150),(66,130)]),
  ('TO', [(98,100),(120,106),(120,142),(106,140),(94,120)]),
  ('RC', [(86,104),(98,100),(94,120),(106,140),(98,152),(86,142),(84,124)]),
  ('TAL', [(106,140),(120,142),(120,192),(112,178),(104,152)]),
  ('TM', [(80,146),(86,142),(98,152),(96,164),(82,164)]),
  ('LAT', [(82,164),(96,164),(104,152),(112,178),(120,192),(120,232),(106,240),(90,226),(84,196)]),
  ('ES', [(110,196),(120,194),(120,264),(108,264),(106,232)]),
  ('OBL', [(84,214),(90,226),(106,240),(102,262),(86,256),(82,232)]),
  ('GMD', [(80,258),(104,254),(110,266),(90,278),(78,276)]),
  ('GMX', [(78,276),(90,278),(110,266),(120,266),(120,326),(112,334),(98,336),(80,316)]),
  ('TRY', [(64,146),(74,148),(58,206),(50,202),(54,176)]),
  ('TRU', [(74,148),(86,152),(76,180),(66,212),(58,206)]),
  ('BRR', [(48,204),(58,206),(48,248),(38,248),(40,226)]),
  ('OKE', [(58,206),(68,212),(60,240),(46,298),(34,296),(38,248),(48,248)]),
  ('skin', [(34,296),(48,298),(44,336),(36,342),(26,334),(28,310)]),
  ('BFU', [(78,318),(98,336),(98,390),(90,394),(82,362),(76,334)]),
  ('SM', [(98,336),(106,332),(108,368),(112,366),(110,392),(98,390)]),
  ('ADM', [(106,332),(114,330),(112,366),(108,368)]),
  ('skin', [(90,394),(98,390),(110,392),(108,406),(88,406)]),
  ('GAS', [(84,406),(108,406),(108,446),(100,456),(88,450),(84,426)]),
  ('SOL', [(88,450),(100,456),(108,446),(106,480),(92,482)]),
  ('skin', [(92,482),(106,480),(108,506),(102,514),(86,514),(88,496)]),
]

def inside(pt, poly):
    x, y = pt; c = False; n = len(poly)
    for i in range(n):
        x1, y1 = poly[i]; x2, y2 = poly[(i + 1) % n]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1: c = not c
    return c

def raster(view):
    half = [[None] * (COLS // 2) for _ in range(ROWS)]
    for code, poly in view:
        for r in range(ROWS):
            for c in range(COLS // 2):
                if inside((c * U + U / 2, r * U + U / 2), poly): half[r][c] = code
    # delik doldurma: 4 komşusundan en az 3'ü dolu boş hücre, komşuların çoğunluğunu alır (çizgi boşlukları)
    from collections import Counter
    for _ in range(2):
        for r in range(ROWS):
            for c in range(COLS // 2):
                if half[r][c] is not None: continue
                nb = [half[rr][cc] for rr, cc in ((r-1,c),(r+1,c),(r,c-1),(r,c+1)) if 0 <= rr < ROWS and 0 <= cc < COLS // 2]
                if c == COLS // 2 - 1: nb.append(half[r][c])  # orta çizgide ayna komşusu kendisi
                full = [x for x in nb if x]
                if len(full) >= 3: half[r][c] = Counter(full).most_common(1)[0][0]
    if view is BACK:
        # omurga ve kalça yarığı: orta sütun çizgi
        for r in range(ROWS):
            if half[r][COLS // 2 - 1] in ('TO', 'TAL', 'ES', 'GMX'): half[r][COLS // 2 - 1] += '.'
    if view is FRONT:
        # karın: üç yatay çizgi + orta çizgi (linea alba)
        for r in range(ROWS):
            for c in range(COLS // 2):
                if half[r][c] == 'RA' and (r * U in (188, 212, 236) or c == COLS // 2 - 1):
                    half[r][c] = 'RA.'
    return [row + row[::-1] for row in half]

def render(grid, path, px=6):
    im = Image.new('RGB', (COLS * px, ROWS * px), (29, 13, 10)); d = ImageDraw.Draw(im)
    for r in range(ROWS):
        for c in range(COLS):
            raw = grid[r][c]
            if not raw: continue
            code = raw.rstrip('.')
            g = lambda rr, cc: grid[rr][cc] if 0 <= rr < ROWS and 0 <= cc < COLS else None
            g0 = g
            g = lambda rr, cc: (g0(rr, cc) or '').rstrip('.') or None
            sil = any(g(rr, cc) is None for rr, cc in ((r-1,c),(r+1,c),(r,c-1),(r,c+1)))
            mid = c < COLS // 2
            side = g(r, c + 1) if mid else g(r, c - 1)
            edge = sil or g(r + 1, c) not in (code, None) or (side not in (code, None))
            hi = not edge and g(r - 1, c) != code
            if raw.endswith('.'): edge = True
            if code == 'skin': col = (120, 74, 56) if edge else (190, 128, 98) if hi else (168, 108, 82)
            else: col = (60, 20, 16) if edge else (196, 82, 60) if hi else (150, 52, 40)
            d.rectangle([c * px, r * px, c * px + px - 1, r * px + px - 1], fill=col)
    im.save(path)


import os
def gen(out_ts, preview=None):
    f = raster(FRONT); b = raster(BACK)
    codes = []
    for g in (f, b):
        for row in g:
            for x in row:
                if x and x not in codes: codes.append(x)
    chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
    key = {}
    order = [c for c in codes if c not in ('skin',) and not c.endswith('.')]
    for i, c in enumerate(order): key[c] = chars[i]
    key['skin'] = '#'
    # çizgi hücreleri: kendi kasının harfi + çizgi işareti; ayrı karakterler
    lines = [c for c in codes if c.endswith('.')]
    line_chars = '0123456789'
    for i, c in enumerate(lines): key[c] = line_chars[i]
    enc = lambda g: [''.join(key[x] if x else '.' for x in row) for row in g]
    legend = {v: k.rstrip('.') for k, v in key.items()}
    line_set = ''.join(key[c] for c in lines)
    with open(out_ts, 'w', encoding='utf-8') as o:
        o.write('/* V43 · Kaslar haritası: piksel figür (ön / arka). OTOMATİK ÜRETİLİR: python3 scripts/body-map.py\n')
        o.write('   Her karakter bir hücre: "." boş, "#" deri, harf = ayrıntılı kas kodu (exdetail.ts), rakam = o kasın üstündeki\n')
        o.write('   süs çizgisi (karın kareleri, omurga, kalça yarığı). Elle düzenleme; şekli scripts/body-map.py içinde değiştir. */\n')
        o.write('export const BODY_COLS = %d;\nexport const BODY_ROWS = %d;\n' % (COLS, ROWS))
        o.write('export const BODY_KEY: Record<string, string> = %s;\n' % json.dumps(legend, ensure_ascii=False))
        o.write('export const BODY_LINE = %s;\n' % json.dumps(line_set))
        o.write('export const BODY_FRONT = [\n' + ''.join('  %s,\n' % json.dumps(r) for r in enc(f)) + '];\n')
        o.write('export const BODY_BACK = [\n' + ''.join('  %s,\n' % json.dumps(r) for r in enc(b)) + '];\n')
    if preview:
        render(f, preview + '-front.png'); render(b, preview + '-back.png')
    print(out_ts, COLS, 'x', ROWS, len(order), 'kas')

if __name__ == '__main__':
    root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
    gen(os.path.join(root, 'src/features/kaslar/bodyGrid.ts'), sys.argv[1] if len(sys.argv) > 1 else None)
