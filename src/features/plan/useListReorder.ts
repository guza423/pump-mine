// V48 · Plan düzenleyicide hareketlerin sırası: satırı basılı tut (≈0,4 sn), parmağın altında yukarı / aşağı sürükle, bırak.
// Basılı tutma dolmadan parmak kayarsa sayfa normal kayar; dolduktan sonra sayfa kaymaz, satır parmağı izler,
// diğer satırlar yer açar. Bırakınca onMove(from, to). Sürükleme sonrası gelen tıklama satırı açmaz.
import { useEffect, useRef, useState } from 'react';

export type ListDrag = { from: number; to: number; dy: number };

const HOLD_MS = 380;
const SLOP = 9;
const EDGE = 56;

type Press = {
  i: number;
  x0: number;
  y0: number;
  y: number;
  timer: number;
  active: boolean;
  // sürükleme başında satırların liste içindeki konumları (dönüşümden etkilenmez)
  tops: number[];
  hs: number[];
  scroll0: number;
};

/** Satırın kaçıncı sıraya düşeceği: sürüklenen satırın ortası diğer satırların ortalarıyla karşılaştırılır. */
export function reorderTarget(tops: number[], hs: number[], from: number, dy: number): number {
  const center = tops[from] + hs[from] / 2 + dy;
  let to = 0;
  for (let i = 0; i < tops.length; i++) {
    if (i === from) continue;
    if (tops[i] + hs[i] / 2 < center) to += 1;
  }
  return to;
}

/** Diziyi taşır: from'daki öğe to'ya. */
export function moveItem<T>(a: T[], from: number, to: number): T[] {
  const out = a.slice();
  if (from === to || from < 0 || from >= out.length) return out;
  const [x] = out.splice(from, 1);
  out.splice(Math.max(0, Math.min(out.length, to)), 0, x);
  return out;
}

function scrollParent(el: HTMLElement | null): HTMLElement | null {
  let p = el ? el.parentElement : null;
  while (p) {
    const oy = getComputedStyle(p).overflowY;
    if ((oy === 'auto' || oy === 'scroll') && p.scrollHeight > p.clientHeight) return p;
    p = p.parentElement;
  }
  return null;
}

export function useListReorder(onMove: (from: number, to: number) => void, onStart?: () => void, onStep?: () => void) {
  const [drag, setDrag] = useState<ListDrag | null>(null);
  const listRef = useRef<HTMLOListElement | null>(null);
  const press = useRef<Press | null>(null);
  const suppress = useRef(false);
  const moveRef = useRef(onMove);
  moveRef.current = onMove;
  const startRef = useRef(onStart);
  startRef.current = onStart;
  const stepRef = useRef(onStep);
  stepRef.current = onStep;
  const lastTo = useRef(-1);

  const rows = () => (listRef.current ? (Array.from(listRef.current.querySelectorAll(':scope > [data-ri]')) as HTMLElement[]) : []);
  const scroller = useRef<HTMLElement | null>(null);

  const dyOf = (p: Press) => p.y - p.y0 + ((scroller.current ? scroller.current.scrollTop : 0) - p.scroll0);

  const end = (commit: boolean) => {
    const p = press.current;
    press.current = null;
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', up);
    window.removeEventListener('pointercancel', cancel);
    window.removeEventListener('touchmove', block);
    if (!p) return;
    clearTimeout(p.timer);
    if (p.active) {
      suppress.current = true;
      const to = reorderTarget(p.tops, p.hs, p.i, dyOf(p));
      setDrag(null);
      if (commit && to !== p.i) moveRef.current(p.i, to);
    }
  };
  function move(e: PointerEvent) {
    const p = press.current;
    if (!p) return;
    p.y = e.clientY;
    if (!p.active) {
      if (Math.abs(e.clientX - p.x0) > SLOP || Math.abs(e.clientY - p.y0) > SLOP) end(false);
      return;
    }
    // kenara yaklaşınca liste kayar
    const sc = scroller.current;
    if (sc) {
      const r = sc.getBoundingClientRect();
      if (e.clientY < r.top + EDGE) sc.scrollTop -= 8;
      else if (e.clientY > r.bottom - EDGE) sc.scrollTop += 8;
    }
    const dy = dyOf(p);
    const to = reorderTarget(p.tops, p.hs, p.i, dy);
    if (to !== lastTo.current) { lastTo.current = to; stepRef.current?.(); }
    setDrag({ from: p.i, to, dy });
  }
  function up() { end(true); }
  function cancel() { end(false); }
  // Basılı tutma dolduktan sonra sayfanın kaymasını engelle (pasif olmayan dinleyici)
  function block(e: TouchEvent) { if (press.current && press.current.active && e.cancelable) e.preventDefault(); }

  useEffect(() => () => { end(false); }, []);

  const bindRow = (i: number) => ({
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
      if (e.button !== 0) return;
      end(false);
      suppress.current = false;
      const p: Press = { i, x0: e.clientX, y0: e.clientY, y: e.clientY, timer: 0, active: false, tops: [], hs: [], scroll0: 0 };
      p.timer = window.setTimeout(() => {
        if (press.current !== p) return;
        const rs = rows();
        if (rs.length < 2) return;
        p.tops = rs.map((r) => r.offsetTop);
        p.hs = rs.map((r) => r.offsetHeight);
        scroller.current = scrollParent(listRef.current);
        p.scroll0 = scroller.current ? scroller.current.scrollTop : 0;
        p.active = true;
        lastTo.current = i;
        startRef.current?.();
        setDrag({ from: i, to: i, dy: dyOf(p) });
      }, HOLD_MS);
      press.current = p;
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', cancel);
      window.addEventListener('touchmove', block, { passive: false });
    },
    // Sürükleme sonrası gelen tıklama hareket penceresini açmaz
    onClickCapture: (e: React.MouseEvent<HTMLElement>) => {
      if (suppress.current) { suppress.current = false; e.preventDefault(); e.stopPropagation(); }
    },
  });

  /** Satırın sürükleme sırasındaki kayması: sürüklenen parmağı izler, aradakiler yer açar. */
  const rowShift = (i: number): number => {
    if (!drag) return 0;
    if (i === drag.from) return drag.dy;
    const p = press.current;
    const pitch = p && p.hs.length ? p.hs[drag.from] + (p.tops.length > 1 ? Math.max(0, p.tops[1] - p.tops[0] - p.hs[0]) : 0) : 0;
    if (drag.from < drag.to && i > drag.from && i <= drag.to) return -pitch;
    if (drag.to < drag.from && i >= drag.to && i < drag.from) return pitch;
    return 0;
  };

  return { drag, listRef, bindRow, rowShift };
}
