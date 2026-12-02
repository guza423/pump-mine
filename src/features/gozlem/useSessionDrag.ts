// V46 · Gözlem gün kartı: yapılan antrenmanı basılı tutup (≈0,4 sn) yapılmamış planın üstüne sürükle-bırak.
// Basılı tutma dolmadan parmak kayarsa sayfa normal kayar; dolduktan sonra sayfa kaymaz, satır parmağı izler.
// Bırakılan yer `[data-plan-drop]` taşıyan plan satırıysa onDrop(sessionId, dayId) çağrılır.
import { useEffect, useRef, useState } from 'react';

export type SessionDrag = { sid: string; label: string; x: number; y: number; over: string | null };

const HOLD_MS = 380;
const SLOP = 9;

export function useSessionDrag(onDrop: (sid: string, dayId: string) => void, onStart?: () => void) {
  const [drag, setDrag] = useState<SessionDrag | null>(null);
  const press = useRef<{ sid: string; label: string; x0: number; y0: number; x: number; y: number; timer: number; active: boolean } | null>(null);
  const suppress = useRef(false);
  const dropRef = useRef(onDrop);
  dropRef.current = onDrop;
  const startRef = useRef(onStart);
  startRef.current = onStart;

  const targetAt = (x: number, y: number) => {
    const el = typeof document.elementFromPoint === 'function' ? document.elementFromPoint(x, y) : null;
    const hit = el && (el as HTMLElement).closest ? (el as HTMLElement).closest('[data-plan-drop]') : null;
    return hit ? hit.getAttribute('data-plan-drop') : null;
  };

  const end = (drop: boolean) => {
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
      const over = drop ? targetAt(p.x, p.y) : null;
      setDrag(null);
      if (over) dropRef.current(p.sid, over);
    }
  };
  function move(e: PointerEvent) {
    const p = press.current;
    if (!p) return;
    p.x = e.clientX; p.y = e.clientY;
    if (!p.active) {
      if (Math.abs(p.x - p.x0) > SLOP || Math.abs(p.y - p.y0) > SLOP) end(false);
      return;
    }
    setDrag({ sid: p.sid, label: p.label, x: p.x, y: p.y, over: targetAt(p.x, p.y) });
  }
  function up() { end(true); }
  function cancel() { end(false); }
  // Basılı tutma dolduktan sonra sayfanın kaymasını engelle (pasif olmayan dinleyici)
  function block(e: TouchEvent) { if (press.current && press.current.active && e.cancelable) e.preventDefault(); }

  useEffect(() => () => { end(false); }, []);

  const bind = (sid: string, label: string) => ({
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
      if (e.button !== 0) return;
      end(false);
      suppress.current = false;
      const p = { sid, label, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, timer: 0, active: false };
      p.timer = window.setTimeout(() => {
        if (press.current !== p) return;
        p.active = true;
        startRef.current?.();
        setDrag({ sid, label, x: p.x, y: p.y, over: targetAt(p.x, p.y) });
      }, HOLD_MS);
      press.current = p;
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', cancel);
      window.addEventListener('touchmove', block, { passive: false });
    },
    // Sürükleme sonrası gelen tıklama ayrıntıyı açmaz
    onClickCapture: (e: React.MouseEvent<HTMLElement>) => {
      if (suppress.current) { suppress.current = false; e.preventDefault(); e.stopPropagation(); }
    },
  });

  return { drag, bind };
}
