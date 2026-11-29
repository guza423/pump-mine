"""V44 · Kaslar sekmesi: düz (flat) önden / arkadan kas haritası, hafif piksel.
Yarım figür (x orta çizgiden dışa, y 0 baş üstü → 1000 ayak tabanı) her kas için nokta listesi; Catmull-Rom ile
yumuşatılıp 4 birimlik kare hücrelere taranır (76 × 252) ve aynalanır. Kaslar arasındaki boşluklar deri olur,
siluet deri; böylece kaslar ince deri çizgileriyle ayrılır. Kod = exdetail.ts ayrıntılı kas kodu; "skin" deri
(baş, boyun, el, ayak, eklem); "tendon" de deri sayılır. Derin kaslar (küçük göğüs, subskapularis …) çizilmez,
uygulamada üstteki kas seçilince çip olarak çıkar.
Çıktı: src/features/kaslar/bodyGrid.ts. Çalıştır: python3 scripts/body-map.py [/tmp/onizleme]  (önizleme PNG ister)"""
import json, math, os, sys

U = 4                      # hücre (birim)
X0, Y0, Y1 = 188, -6, 1002  # yarım genişlik ve dikey aralık
COLS = 2 * X0 // U         # 94
ROWS = (Y1 - Y0) // U      # 252
XS = 0.86                  # beden inceltme

FRONT = [
  ('skin', 'knee', [(18,712),(100,708),(98,756),(86,780),(50,788),(12,772)]),
  ('skin', 'ankle', [(18,918),(84,912),(84,946),(16,948)]),
  ('skin', 'neck', [(0,108),(30,106),(34,140),(46,172),(0,180)]),
  ('TU', 'Trapez (üst)', [(30,118),(38,132),(62,160),(112,180),(98,188),(60,182),(40,174),(32,150)]),
  ('SCM', 'Boyun (ön)', [(38,94),(46,102),(40,124),(24,160),(12,178),(4,176),(10,160),(30,120)]),
  ('ODY', 'Yan deltoid', [(100,182),(128,186),(148,206),(156,238),(152,276),(140,302),(124,314),(118,300),(110,262),(98,220),(86,196)]),
  ('ODO', 'Ön deltoid', [(74,186),(100,184),(118,198),(126,226),(128,264),(124,300),(118,306),(108,270),(98,232),(86,204)]),
  ('GU', 'Üst göğüs', [(5,188),(40,186),(76,189),(96,202),(110,224),(116,240),(98,236),(60,230),(26,228),(5,226)]),
  ('GO', 'Orta göğüs', [(5,228),(26,230),(60,232),(98,238),(118,246),(112,262),(94,276),(66,290),(36,296),(5,294)]),
  ('GA', 'Alt göğüs', [(5,296),(36,298),(66,292),(94,278),(114,264),(106,284),(86,302),(56,314),(28,316),(5,312)]),
  ('SA', 'Serratus', [(100,292),(112,278),(122,292),(115,300),(124,312),(115,318),(122,330),(112,336),(116,348),(104,352),(98,330)]),
  ('OBL', 'Oblik', [(98,332),(104,354),(116,350),(122,364),(124,400),(120,440),(108,468),(92,476),(74,462),(64,420),(62,372),(74,338)]),
  ('RA', 'Düz karın', [(5,320),(30,322),(56,328),(62,362),(62,410),(56,460),(40,492),(22,510),(5,512)]),
  ('TFL', 'TFL', [(96,472),(108,464),(118,482),(120,520),(114,556),(104,562),(100,520)]),
  ('HF', 'İliopsoas', [(40,502),(66,492),(84,520),(70,548),(50,540),(36,520)]),
  ('ADL', 'Adduktor', [(10,514),(36,506),(50,540),(52,580),(40,620),(26,640),(14,600),(8,550)]),
  ('ADL', 'Gracilis', [(8,556),(14,602),(26,642),(30,690),(22,724),(14,700),(8,640)]),
  ('RF', 'Rectus femoris', [(70,532),(86,526),(96,560),(98,610),(90,660),(76,700),(62,704),(54,680),(52,630),(58,575)]),
  ('VL', 'Vastus lateralis', [(98,542),(110,562),(116,612),(112,662),(100,704),(88,720),(80,708),(90,670),(100,620),(100,572)]),
  ('VM', 'Vastus medialis', [(40,642),(54,622),(58,668),(62,704),(56,722),(40,722),(26,710),(26,680)]),
  ('HF', 'Sartorius', [(94,476),(102,478),(96,520),(80,580),(58,650),(40,700),(30,728),(22,728),(26,710),(46,660),(70,592),(86,532)]),
  ('GAS', 'Baldır (iç)', [(16,768),(40,772),(44,812),(40,850),(28,866),(14,850),(8,806)]),
  ('SOL', 'Soleus', [(16,856),(28,868),(40,856),(42,890),(38,924),(26,928),(16,896)]),
  ('TIA', 'Tibialis', [(52,784),(72,778),(80,820),(74,880),(60,928),(50,930),(50,880),(52,820)]),
  ('PER', 'Peroneus', [(74,780),(90,790),(92,836),(82,898),(66,934),(62,928),(74,880),(80,820)]),
  ('skin', 'foot', [(18,936),(70,930),(80,958),(88,986),(80,1000),(26,1000),(14,976)]),
  # kol
  ('TRU', 'Triceps', [(108,302),(118,298),(118,340),(128,388),(136,418),(126,418),(112,370)]),
  ('BIU', 'Biceps (uzun)', [(132,292),(146,298),(158,340),(160,380),(152,408),(144,402),(138,360)]),
  ('BIK', 'Biceps (kısa)', [(118,288),(132,292),(138,360),(144,402),(138,414),(126,380),(116,330)]),
  ('BRA', 'Brachialis', [(156,332),(164,338),(168,380),(162,410),(154,408),(160,378)]),
  ('BRR', 'Brachioradialis', [(154,406),(166,398),(176,430),(180,476),(176,512),(168,518),(164,470),(158,430)]),
  ('OKF', 'Ön kol', [(124,422),(152,424),(162,460),(168,500),(170,538),(162,552),(150,538),(134,480)]),
  ('skin', 'hand', [(148,556),(174,552),(182,576),(186,602),(184,630),(180,652),(172,666),(164,662),(160,644),(154,626),(149,604),(146,582)]),
  ('skin', 'thumb', [(147,574),(154,580),(153,604),(146,616),(140,598)]),
]
BACK = [
  ('skin', 'knee back', [(12,724),(104,722),(100,770),(14,770)]),
  ('skin', 'ankle', [(20,904),(82,900),(80,944),(22,946)]),
  ('skin', 'neck', [(0,108),(30,106),(34,140),(46,172),(0,180)]),
  ('BOE', 'Boyun (arka)', [(0,110),(26,108),(30,140),(10,152),(0,152)]),
  ('TU', 'Trapez (üst)', [(0,124),(24,116),(34,140),(70,166),(118,186),(108,196),(70,192),(30,190),(0,196)]),
  ('TO', 'Trapez (orta)', [(0,198),(30,192),(70,194),(108,198),(96,214),(62,238),(30,252),(0,258)]),
  ('TAL', 'Trapez (alt)', [(0,260),(30,254),(62,240),(54,272),(36,312),(16,350),(0,372)]),
  ('ODY', 'Yan deltoid', [(104,188),(128,190),(148,210),(156,240),(152,278),(140,302),(124,314),(116,306),(124,298),(132,266),(134,228),(124,200)]),
  ('ODA', 'Arka deltoid', [(74,192),(104,190),(124,202),(134,228),(132,266),(124,298),(116,306),(106,268),(94,226),(82,206)]),
  ('RC', 'Dış rotatorlar', [(48,240),(62,238),(96,216),(106,236),(110,262),(98,284),(70,296),(48,284),(40,260)]),
  ('TM', 'Teres major', [(70,298),(98,286),(112,294),(116,306),(104,322),(80,320)]),
  ('LAT', 'Lat', [(18,354),(38,312),(50,288),(70,300),(80,322),(104,324),(116,330),(118,360),(112,400),(98,440),(74,466),(40,476),(12,476),(8,420)]),
  ('ES', 'Bel', [(4,334),(18,336),(24,382),(26,440),(20,472),(4,474)]),
  ('OBL', 'Oblik', [(100,442),(112,404),(120,432),(118,470),(100,490),(86,472)]),
  ('GMD', 'Gluteus medius', [(44,486),(98,476),(118,492),(116,520),(96,530),(66,520),(46,506)]),
  ('GMX', 'Gluteus maximus', [(5,502),(46,508),(66,522),(96,532),(114,542),(110,582),(96,610),(64,628),(30,626),(5,612)]),
  ('ADM', 'Adduktor magnus', [(8,618),(22,628),(24,680),(32,724),(22,734),(12,690),(8,640)]),
  ('SM', 'Hamstring (iç)', [(24,630),(64,632),(68,662),(72,700),(70,734),(52,742),(36,722),(26,680)]),
  ('BFU', 'Hamstring (dış)', [(66,630),(98,612),(104,652),(102,700),(90,730),(76,736),(72,700),(68,662)]),
  ('GAS', 'Baldır (iç baş)', [(16,762),(50,764),(54,802),(50,850),(38,872),(26,860),(12,820)]),
  ('GAS', 'Baldır (dış baş)', [(52,764),(86,764),(90,802),(82,846),(66,866),(56,858),(56,802)]),
  ('SOL', 'Soleus', [(22,852),(38,874),(54,878),(66,868),(80,852),(76,890),(62,910),(40,912),(28,890)]),
  ('skin', 'heel', [(28,938),(68,936),(74,968),(76,1000),(26,1000),(24,968)]),
  ('TRU', 'Triceps (uzun)', [(112,302),(132,298),(140,350),(146,394),(140,408),(124,394),(114,350)]),
  ('TRY', 'Triceps (yan)', [(134,298),(150,302),(160,342),(162,382),(154,404),(146,394),(140,350)]),
  ('BRR', 'Brachioradialis', [(158,410),(168,404),(178,440),(180,490),(172,514),(166,470)]),
  ('OKE', 'Ön kol (arka)', [(128,424),(156,420),(166,460),(170,510),(166,546),(152,546),(142,500),(132,460)]),
  ('skin', 'hand', [(148,556),(174,552),(182,576),(186,602),(184,630),(180,652),(172,666),(164,662),(160,644),(154,626),(149,604),(146,582)]),
  ('skin', 'thumb', [(170,574),(178,580),(180,604),(174,616),(168,598)]),
]
HEAD = [(0,-2),(22,0),(38,12),(46,34),(48,60),(46,80),(40,98),(32,112),(18,124),(0,130)]
ARM = {'TRU','TRY','BIU','BIK','BRA','BRR','OKF','OKE','hand','thumb'}

def smooth_poly(pts, n=8, t=0.5):
    out = []; m = len(pts)
    for i in range(m):
        p0, p1, p2, p3 = pts[(i - 1) % m], pts[i], pts[(i + 1) % m], pts[(i + 2) % m]
        c1 = (p1[0] + (p2[0] - p0[0]) * t / 3, p1[1] + (p2[1] - p0[1]) * t / 3)
        c2 = (p2[0] - (p3[0] - p1[0]) * t / 3, p2[1] - (p3[1] - p1[1]) * t / 3)
        for k in range(n):
            s = k / n; a = (1 - s) ** 3; b = 3 * (1 - s) ** 2 * s; c = 3 * (1 - s) * s * s; d = s ** 3
            out.append((a*p1[0] + b*c1[0] + c*c2[0] + d*p2[0], a*p1[1] + b*c1[1] + c*c2[1] + d*p2[1]))
    return out

LOWER = {'GAS','SOL','TIA','PER'}
def shape(code, label, pts):
    out = []
    for x, y in pts:
        if code in LOWER and y < 800: y -= 14 * (800 - y) / 40 if y > 760 else 14
        if code in ARM or label in ARM: x += 0.06 * max(0, y - 260)   # kollar gövdeden ayrık (hafif A duruşu)
        out.append((x * XS, y))
    return out

def inside(x, y, poly):
    c = False; n = len(poly)
    for i in range(n):
        x1, y1 = poly[i]; x2, y2 = poly[(i + 1) % n]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1: c = not c
    return c

def raster(parts, back):
    H = COLS // 2
    half = [[None] * H for _ in range(ROWS)]
    head = smooth_poly(HEAD + [(-x, y) for x, y in HEAD[::-1][1:-1]])
    polys = [('skin', 'head', head)] + [(c, l, smooth_poly(shape(c, l, p))) for c, l, p in parts]
    for code, label, poly in polys:
        xs = [p[0] for p in poly]; ys = [p[1] for p in poly]
        for r in range(max(0, int((min(ys) - Y0) // U)), min(ROWS, int((max(ys) - Y0) // U) + 1)):
            for c in range(min(H - 1, max(0, int(min(xs) // U))), min(H, int(max(xs) // U) + 1)):
                if inside(c * U + U / 2, Y0 + r * U + U / 2, poly): half[r][c] = code
    # deri altlığı: kapama (2 hücre genişlet, 1 daralt) kas arası boşlukları doldurur; bacak arası boş kalır
    occ = [[half[r][c] is not None for c in range(H)] for r in range(ROWS)]
    def grow(m, k):
        out = [[False] * H for _ in range(ROWS)]
        for r in range(ROWS):
            for c in range(H):
                if m[r][c]:
                    for dr in range(-k, k + 1):
                        for dc in range(-k, k + 1):
                            rr, cc = r + dr, c + dc
                            if 0 <= rr < ROWS and 0 <= cc < H and dr * dr + dc * dc <= k * k + 1: out[rr][cc] = True
                    # aynada orta çizgi komşusu
        return out
    def shrink(m, k):
        inv = [[not v for v in row] for row in m]
        g = grow(inv, k)
        return [[m[r][c] and not g[r][c] for c in range(H)] for r in range(ROWS)]
    body = shrink(grow(occ, 2), 1)
    for r in range(ROWS):
        y = Y0 + r * U + U / 2
        for c in range(H):
            x = c * U + U / 2
            if (y > 540 and x < 6 or y > 620 and x < 9) and half[r][c] is None: body[r][c] = False    # bacak arası
            if half[r][c] is None and body[r][c]: half[r][c] = 'skin'
    # süs çizgileri (deri rengi): karın kareleri, orta çizgi; arkada omurga ve kalça yarığı
    for r in range(ROWS):
        y = Y0 + r * U + U / 2
        for c in range(H):
            k = half[r][c]
            if not back and k == 'RA' and (c == 0 or any(abs(y - yy) <= 2 for yy in (352, 394, 436))): half[r][c] = 'RA.'
            if back and c == 0 and k in ('TO', 'TAL', 'ES', 'LAT', 'GMX'): half[r][c] = k + '.'
    full = [row[::-1] + row for row in half]   # dış → orta çizgi | orta çizgi → dış
    # kapalı boşluklar (dışarıya bağlı olmayan boş hücreler) deri olur
    seen = [[False] * COLS for _ in range(ROWS)]
    stack = [(r, c) for r in range(ROWS) for c in (0, COLS - 1)] + [(r, c) for c in range(COLS) for r in (0, ROWS - 1)]
    while stack:
        r, c = stack.pop()
        if r < 0 or r >= ROWS or c < 0 or c >= COLS or seen[r][c] or full[r][c] is not None: continue
        seen[r][c] = True
        stack += [(r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)]
    for r in range(ROWS):
        for c in range(COLS):
            if full[r][c] is None and not seen[r][c]: full[r][c] = 'skin'
    # bacak arası: kasıktan aşağı orta 4 sütunda deri kalmaz (bacaklar ayrı görünsün)
    for r in range(ROWS):
        if Y0 + r * U + U / 2 > 560:
            for c in range(COLS // 2 - 2, COLS // 2 + 2):
                if full[r][c] == 'skin': full[r][c] = None
    return full

def gen(out_ts, preview=None):
    f = raster(FRONT, False); b = raster(BACK, True)
    codes = []
    for g in (f, b):
        for row in g:
            for x in row:
                if x and x not in codes: codes.append(x)
    chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
    key = {}
    muscles = [c for c in codes if c != 'skin' and not c.endswith('.')]
    for i, c in enumerate(muscles): key[c] = chars[i]
    key['skin'] = '#'
    lines = [c for c in codes if c.endswith('.')]
    for i, c in enumerate(lines): key[c] = '0123456789'[i]
    enc = lambda g: [''.join(key[x] if x else '.' for x in row) for row in g]
    legend = {v: k.rstrip('.') for k, v in key.items()}
    line_set = ''.join(key[c] for c in lines)
    with open(out_ts, 'w', encoding='utf-8') as o:
        o.write('/* V44 · Kaslar haritası: düz önden / arkadan figür, hafif piksel. OTOMATİK ÜRETİLİR: python3 scripts/body-map.py\n')
        o.write('   Her karakter bir hücre: "." boş, "#" deri, harf = ayrıntılı kas kodu (exdetail.ts), rakam = o kasın üstündeki\n')
        o.write('   deri çizgisi (karın kareleri, omurga, kalça yarığı). Elle düzenleme; şekli scripts/body-map.py içinde değiştir. */\n')
        o.write('export const BODY_COLS = %d;\nexport const BODY_ROWS = %d;\n' % (COLS, ROWS))
        o.write('export const BODY_KEY: Record<string, string> = %s;\n' % json.dumps(legend, ensure_ascii=False))
        o.write('export const BODY_LINE = %s;\n' % json.dumps(line_set))
        o.write('export const BODY_FRONT = [\n' + ''.join('  %s,\n' % json.dumps(r) for r in enc(f)) + '];\n')
        o.write('export const BODY_BACK = [\n' + ''.join('  %s,\n' % json.dumps(r) for r in enc(b)) + '];\n')
    print(out_ts, COLS, 'x', ROWS, len(muscles), 'kas')
    if preview:
        from PIL import Image
        for g, nm in ((f, 'front'), (b, 'back')):
            px = 4; im = Image.new('RGB', (COLS * px, ROWS * px), (11, 16, 32))
            for r in range(ROWS):
                for c in range(COLS):
                    k = g[r][c]
                    if not k: continue
                    m = c < COLS // 2
                    side = g[r][c + 1] if m and c + 1 < COLS else g[r][c - 1] if not m and c > 0 else None
                    below = g[r + 1][c] if r + 1 < ROWS else None
                    base = lambda v: (v or '').rstrip('.')
                    line = k.endswith('.') or (k != 'skin' and ((side and base(side) not in ('skin', base(k))) or (below and base(below) not in ('skin', base(k)))))
                    col = (246, 211, 191) if k == 'skin' or line else (163, 34, 30)
                    for yy in range(px):
                        for xx in range(px): im.putpixel((c * px + xx, r * px + yy), col)
            im.save(preview + '-' + nm + '.png')

if __name__ == '__main__':
    root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
    gen(os.path.join(root, 'src/features/kaslar/bodyGrid.ts'), sys.argv[1] if len(sys.argv) > 1 else None)
