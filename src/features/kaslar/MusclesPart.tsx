/* V43 · Lab › Kaslar: 2D figür (ön / arka). V45: kullanıcının düz kas haritası görseli, hafif piksel. Kaslara dokunarak seçilir (birden çok), altında o kaslara vuran
   hareketler pay sırasıyla listelenir (1 = tam set, ½, ¼). Derin kaslar figürde yok; üstteki kas seçilince çip olur.
   Figür verisi bodyGrid.ts (scripts/body-map.py üretir). */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { t, muscleName } from '../../i18n';
import { exName } from '../../i18n/names';
import { DET_BY_GROUP, detName } from '../../lib/data/exdetail';
import { EX_LIB } from '../../lib/data/exlib';
import { lastDoneMap, recentFirst } from '../../lib/models/recent';
import { BODY_BACK, BODY_COLS, BODY_FRONT, BODY_ROWS } from './bodyGrid';
import { cellsOf, codeAt, DEEP_UNDER, exercisesFor, pathsOf } from './muscles';
import { pan, pinch, wheelZoom, type View } from './zoom';

// V44 · düz stil: [gövde, üst ışık, kas arası çizgi (deri), siluet kenarı]
const SKIN_LINE = '#f3cdb6';
const EDGE = '#b9785e';
const PALETTE = {
  muscle: ['#a3221e', '#b9362b', SKIN_LINE, EDGE],
  sel: ['#f2b33d', '#ffd166', SKIN_LINE, EDGE],
  skin: ['#f6d3bf', '#f6d3bf', SKIN_LINE, EDGE],
};
const FRONT = { rows: BODY_FRONT, paths: pathsOf(cellsOf(BODY_FRONT)) };
const BACK = { rows: BODY_BACK, paths: pathsOf(cellsOf(BODY_BACK)) };
const LIB = EX_LIB.filter((e) => e.kind !== 'isinma');
const fracTxt = (f: number) => (f >= 1 ? '1' : f >= 0.75 ? '¾' : f >= 0.5 ? '½' : '¼');

/* V52 · İki parmakla yakınlaştır, yakınken tek parmakla (ya da fareyle) gezdir; ctrl + tekerlek ve dokunmatik yüzey de yakınlaştırır.
   Tek parmak, yakın değilken sayfayı kaydırır. Hareket sonrası gelen tıklama kas seçmez. Sıfırla düğmesi ya da çift dokunuş 1×'e döner. */
function ZoomBox({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [v, setV] = useState<View>({ s: 1, x: 0, y: 0 });
  const vr = useRef(v);
  vr.current = v;
  const moved = useRef(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let g: null | { k: 'pinch' | 'pan'; v0: View; d0: number; m0: [number, number]; p0: [number, number] } = null;
    let lastTap = 0;
    const rel = (t: Touch): [number, number] => { const r = el.getBoundingClientRect(); return [t.clientX - r.left, t.clientY - r.top]; };
    const two = (e: TouchEvent) => { const a = rel(e.touches[0]); const b = rel(e.touches[1]); return { d: Math.hypot(a[0] - b[0], a[1] - b[1]), m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] as [number, number] }; };
    const start = (e: TouchEvent) => {
      if (e.touches.length >= 2) {
        e.preventDefault();
        const { d, m } = two(e);
        g = { k: 'pinch', v0: vr.current, d0: d, m0: m, p0: m };
        moved.current = true;
      } else if (e.touches.length === 1) {
        moved.current = false;
        g = { k: 'pan', v0: vr.current, d0: 0, m0: [0, 0], p0: rel(e.touches[0]) };
      }
    };
    const move = (e: TouchEvent) => {
      if (!g) return;
      const W = el.clientWidth, H = el.clientHeight;
      if (g.k === 'pinch' && e.touches.length >= 2) {
        e.preventDefault();
        const { d, m } = two(e);
        setV(pinch(g.v0, g.d0, g.m0, d, m, W, H));
      } else if (g.k === 'pan' && e.touches.length === 1 && g.v0.s > 1) {
        const p = rel(e.touches[0]);
        const dx = p[0] - g.p0[0], dy = p[1] - g.p0[1];
        if (Math.abs(dx) + Math.abs(dy) > 6) moved.current = true;
        if (moved.current) { e.preventDefault(); setV(pan(g.v0, dx, dy, W, H)); }
      }
    };
    const end = (e: TouchEvent) => {
      if (e.touches.length === 1 && g?.k === 'pinch') { g = { k: 'pan', v0: vr.current, d0: 0, m0: [0, 0], p0: rel(e.touches[0]) }; return; }
      if (e.touches.length) return;
      if (g?.k === 'pan' && !moved.current) {
        const now = Date.now();
        if (now - lastTap < 280 && vr.current.s > 1) { moved.current = true; setV({ s: 1, x: 0, y: 0 }); }
        lastTap = now;
      }
      g = null;
    };
    const wheel = (e: WheelEvent) => {
      if (!e.ctrlKey && vr.current.s <= 1) return;   // düz tekerlek sayfayı kaydırır; yakınken ya da ctrl ile yakınlaştırır
      e.preventDefault();
      const r = el.getBoundingClientRect();
      setV(wheelZoom(vr.current, e.deltaY, [e.clientX - r.left, e.clientY - r.top], el.clientWidth, el.clientHeight));
    };
    el.addEventListener('touchstart', start, { passive: false });
    el.addEventListener('touchmove', move, { passive: false });
    el.addEventListener('touchend', end);
    el.addEventListener('touchcancel', end);
    el.addEventListener('wheel', wheel, { passive: false });
    return () => {
      el.removeEventListener('touchstart', start);
      el.removeEventListener('touchmove', move);
      el.removeEventListener('touchend', end);
      el.removeEventListener('touchcancel', end);
      el.removeEventListener('wheel', wheel);
    };
  }, []);
  // fareyle sürükleyerek gezdir (yakınken)
  const drag = useRef<null | { v0: View; x: number; y: number }>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || vr.current.s <= 1) return;
    drag.current = { v0: vr.current, x: e.clientX, y: e.clientY };
    moved.current = false;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const el = box.current;
    if (!d || !el) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) moved.current = true;
    if (moved.current) setV(pan(d.v0, dx, dy, el.clientWidth, el.clientHeight));
  };
  const onPointerUp = () => { drag.current = null; };
  // gezdirme ya da yakınlaştırma sonrası gelen tıklama kas seçmesin
  const onClickCapture = (e: React.MouseEvent) => { if (moved.current) { e.stopPropagation(); moved.current = false; } };
  const zoomed = v.s > 1;
  return (
    <div
      ref={box}
      className={'ks-zoom' + (zoomed ? ' on' : '')}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      onClickCapture={onClickCapture}
    >
      <div className="ks-zoom-in" style={zoomed ? { transform: `translate(${v.x}px, ${v.y}px) scale(${v.s})` } : undefined}>{children}</div>
      {zoomed ? (
        <button type="button" id="ks-zoom-reset" className="ks-zoom-reset mono" aria-label={t('Yakınlaştırmayı sıfırla')} onClick={(e) => { e.stopPropagation(); setV({ s: 1, x: 0, y: 0 }); }}>
          {v.s.toFixed(1).replace('.0', '')}× ↺
        </button>
      ) : null}
    </div>
  );
}

function Body({ view, sel, onTap }: { view: 'front' | 'back'; sel: string[]; onTap: (code: string) => void }) {
  const fig = view === 'front' ? FRONT : BACK;
  const on = new Set(sel);
  const tap = (e: React.MouseEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const c = Math.floor(((e.clientX - r.left) / r.width) * BODY_COLS);
    const row = Math.floor(((e.clientY - r.top) / r.height) * BODY_ROWS);
    const code = codeAt(fig.rows, row, c);
    if (code) onTap(code);
  };
  const layers: React.ReactNode[] = [];
  fig.paths.forEach((d, key) => {
    const [code, tone] = key.split('|');
    const pal = code === 'skin' ? PALETTE.skin : on.has(code) ? PALETTE.sel : PALETTE.muscle;
    layers.push(<path key={key} d={d} fill={pal[Number(tone)]} data-code={code} data-tone={tone} />);
  });
  return (
    <svg
      className="ks-svg"
      viewBox={`0 0 ${BODY_COLS} ${BODY_ROWS}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={view === 'front' ? t('Vücut önden') : t('Vücut arkadan')}
      onClick={tap}
    >
      {layers}
    </svg>
  );
}

export function MusclesPart({ openSheet, sessions }: { openSheet: (k: string, p?: unknown) => void; sessions: unknown[] }) {
  const [view, setView] = useState<'front' | 'back'>('front');
  const [sel, setSel] = useState<string[]>([]);
  const [lim, setLim] = useState(30);
  const toggle = (code: string) => { setLim(30); setSel((s) => (s.includes(code) ? s.filter((x) => x !== code) : [...s, code])); };
  const last = useMemo(() => lastDoneMap(sessions as never), [sessions]);
  const lib = useMemo(() => recentFirst(LIB, last), [last]);
  const list = useMemo(() => exercisesFor(sel, lib, last), [sel, lib, last]);
  const deep = [...new Set(sel.flatMap((c) => DEEP_UNDER[c] || []))].filter((c) => !sel.includes(c));
  return (
    <section className="labsec ks">
      <div className="ks-bar">
        <div className="segmented sm ks-view" role="tablist" aria-label={t('Görünüm')}>
          <button type="button" role="tab" id="ks-front" aria-selected={view === 'front'} className={view === 'front' ? 'on' : ''} onClick={() => setView('front')}>{t('ÖN')}</button>
          <button type="button" role="tab" id="ks-back" aria-selected={view === 'back'} className={view === 'back' ? 'on' : ''} onClick={() => setView('back')}>{t('ARKA')}</button>
        </div>
        {sel.length ? <button type="button" id="ks-clear" className="btn ghost sm" onClick={() => setSel([])}>{t('Temizle')}</button> : null}
      </div>
      <div className="ks-fig" key={view}>
        <ZoomBox>
          <Body view={view} sel={sel} onTap={toggle} />
        </ZoomBox>
      </div>
      <details className="ks-all">
        <summary id="ks-all">{t('Listeden seç')}</summary>
        {Object.entries(DET_BY_GROUP).map(([g, codes]) => (
          <div key={g} className="ks-grp">
            <b>{muscleName(g)}</b>
            <div className="ks-grp-c">
              {codes.map((c) => (
                <button key={c} type="button" id={'ks-m-' + c} className={'fchip sm ks-chip' + (sel.includes(c) ? ' on' : '')} aria-pressed={sel.includes(c)} onClick={() => toggle(c)}>{detName(c)}</button>
              ))}
            </div>
          </div>
        ))}
      </details>
      {sel.length ? (
        <div className="ks-sel" aria-label={t('Seçilen kaslar')}>
          {sel.map((c) => (
            <button key={c} type="button" className="fchip sm on ks-chip" aria-pressed="true" onClick={() => toggle(c)}>{detName(c)} ✕</button>
          ))}
          {deep.length ? <span className="ks-deep-k">{t('Altında:')}</span> : null}
          {deep.map((c) => (
            <button key={c} type="button" id={'ks-deep-' + c} className="fchip sm ks-chip deep" aria-pressed="false" onClick={() => toggle(c)}>+ {detName(c)}</button>
          ))}
        </div>
      ) : (
        <p className="ks-hint">{t('Kasa dokun, birden çok seçebilirsin. Altında o kaslara vuran hareketler çıkar.')} {t('İki parmakla yakınlaştırıp gezdirebilirsin.')}</p>
      )}
      {sel.length ? (
        <>
          <span className="exf-count mono">{t('{n} hareket', { n: list.length })}</span>
          <ul className="lablist ex ks-list">
            {list.slice(0, lim).map(({ ex, hits }) => (
              <li key={ex.id}>
                <button type="button" id={'ksex-' + ex.id} className="labrow" onClick={() => openSheet('exercise', { exId: ex.id })}>
                  <span className="labrow-t">
                    <strong>{exName(ex)}</strong>
                    <small className="ks-hits">{hits.map(([c, f]) => detName(c) + ' ' + fracTxt(f)).join(' · ')}</small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {list.length > lim ? <button type="button" id="ks-more" className="btn ghost full" onClick={() => setLim((n) => n + 30)}>{t('Daha fazla göster')} ({list.length - lim})</button> : null}
        </>
      ) : null}
    </section>
  );
}
