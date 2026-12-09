// V49 · Set tarzı çekmecesi (set ekranında 1RM kutusunun yerinde).
// Dokunmak bir şey seçmez; basılı tutunca kutunun üstünde yukarı doğru 4 raflı çekmece açılır. Parmak hangi rafın
// üstündeyse o yanar ve açıklaması çıkar; parmak çekilince o raf seçilir. Seçili rafa bırakmak seçimi kaldırır,
// rafların dışına bırakmak hiçbir şeyi değiştirmez. Her set boş başlar. Kazanım ve yorgunluk etkisi `training.ts`.
import React, { useEffect, useRef, useState } from 'react';
import { t } from '../../i18n';
import type { SetStyle } from '../../lib/models/training';
import { pixelFx } from '../../lib/native/fx';
import type { FxSettings } from '../../lib/store/types';

/** Çekmecede alttan üste: ODAK en yakın, DROP en uzak (en çok şeyi değiştiren yanlışlıkla seçilmesin). */
export const STYLE_ORDER: SetStyle[] = ['focus', 'pump', 'load', 'drop'];

/** Ad, kısa açıklama, etkisi ve rengi. Renkler birbirinden çok uzak; DROP tükeniş ötesi moru. "pump" Türkçede de pump. */
export const STYLE_META: Record<SetStyle, { k: string; d: string; fx: string; c: string }> = {
  focus: { k: 'ODAK', d: 'Kası hissettim, her tekrar temiz ve sayılı', fx: 'Kas kazanımı ×1,1', c: '#1afff0' },
  pump: { k: 'PUMP', d: 'Biraz hile, pump için', fx: '0,9 set payı · tükenişe kadar · kilo ve tekrar sayılmaz', c: '#c6ff1a' },
  load: { k: 'YÜK', d: 'Tek derdim ağırlığı kaldırmaktı', fx: '1RM için en temiz veri', c: '#ff7a1a' },
  drop: { k: 'DROP', d: 'Ağırlığı düşüre düşüre tamamen tükendim', fx: '2 set payı · tükeniş ötesi · kilo ve tekrar sayılmaz', c: '#c04dff' },
};

export const styleColor = (s?: SetStyle | null) => (s && STYLE_META[s] ? STYLE_META[s].c : null);
export const styleName = (s?: SetStyle | null) => (s && STYLE_META[s] ? t(STYLE_META[s].k) : '');

/** 9 × 9 piksel simgeler */
const ICON: Record<SetStyle, string> = {
  // hedef: halka + merkez
  focus: 'M3 0h3v1H3zM1 1h2v1H1zM6 1h2v1H6zM0 3h1v3H0zM8 3h1v3H8zM1 7h2v1H1zM6 7h2v1H6zM3 8h3v1H3zM1 2h1v1H1zM7 2h1v1H7zM1 6h1v1H1zM7 6h1v1H7zM4 3h1v3H4zM3 4h3v1H3z',
  // damla
  pump: 'M4 0h1v1H4zM3 1h3v2H3zM2 3h5v2H2zM1 5h7v2H1zM2 7h5v1H2zM3 8h3v1H3z',
  // halter + yukarı ok
  load: 'M4 0h1v1H4zM3 1h3v1H3zM2 2h5v1H2zM4 3h1v2H4zM0 5h2v4H0zM7 5h2v4H7zM2 6h5v2H2z',
  // inen basamaklar
  drop: 'M0 0h3v2H0zM0 2h1v7H0zM3 3h3v2H3zM3 5h1v4H3zM6 6h3v2H6zM6 8h1v1H6z',
};

export function StyleIcon({ s, size = 14, color }: { s: SetStyle; size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 9 9" shapeRendering="crispEdges" aria-hidden="true" style={{ flex: '0 0 auto' }}>
      <path d={ICON[s]} fill={color || STYLE_META[s].c} />
    </svg>
  );
}

const HOLD_MS = 230;

export function SetStylePicker({ value, onChange, fx, disabled }: { value: SetStyle | null; onChange: (v: SetStyle | null) => void; fx: FxSettings; disabled?: boolean }) {
  const [open, setOpen] = useState(false);
  const [hot, setHot] = useState<SetStyle | null>(null);
  const [nudge, setNudge] = useState(0);
  const shelves = useRef<Partial<Record<SetStyle, HTMLElement | null>>>({});
  const press = useRef<{ id: number; timer: number; open: boolean } | null>(null);
  const hotRef = useRef<SetStyle | null>(null);
  const nudgeT = useRef(0);

  useEffect(() => () => { if (press.current) clearTimeout(press.current.timer); clearTimeout(nudgeT.current); }, []);
  // seçim değişince "basılı tut" ipucu kalkar
  useEffect(() => { setNudge(0); }, [value]);

  const hitAt = (x: number, y: number): SetStyle | null => {
    for (const s of STYLE_ORDER) {
      const el = shelves.current[s];
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (y >= r.top - 2 && y <= r.bottom + 2 && x >= r.left - 56 && x <= r.right + 56) return s;
    }
    return null;
  };
  const close = () => { setOpen(false); setHot(null); hotRef.current = null; };

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || e.button !== 0) return;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* yok */ }
    if (press.current) clearTimeout(press.current.timer);
    const p = { id: e.pointerId, timer: 0, open: false };
    p.timer = window.setTimeout(() => {
      if (press.current !== p) return;
      p.open = true;
      setOpen(true);
      setHot(null);
      hotRef.current = null;
      pixelFx.drawerOpen(fx);
    }, HOLD_MS);
    press.current = p;
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = press.current;
    if (!p || !p.open) return;
    const h = hitAt(e.clientX, e.clientY);
    if (h !== hotRef.current) {
      hotRef.current = h;
      setHot(h);
      if (h) pixelFx.dragStep(fx);
    }
  };
  const onUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = press.current;
    press.current = null;
    if (!p) return;
    clearTimeout(p.timer);
    if (!p.open) {
      // dokunma: seçmez, basılı tutulacağını hatırlatır
      setNudge((n) => n + 1);
      clearTimeout(nudgeT.current);
      nudgeT.current = window.setTimeout(() => setNudge(0), 1400);
      pixelFx.closeSel(fx);
      return;
    }
    const h = hitAt(e.clientX, e.clientY);
    close();
    if (!h) { pixelFx.closeSel(fx); return; }
    if (h === value) { onChange(null); pixelFx.closeSel(fx); return; }
    onChange(h);
    pixelFx.styleSet(fx, h === 'drop');
  };
  const onCancel = () => {
    const p = press.current;
    press.current = null;
    if (p) clearTimeout(p.timer);
    close();
  };
  // klavye: yukarı/aşağı ok sırayla değiştirir, Delete/Backspace temizler
  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    const i = value ? STYLE_ORDER.indexOf(value) : -1;
    if (e.key === 'ArrowUp') { e.preventDefault(); onChange(STYLE_ORDER[Math.min(STYLE_ORDER.length - 1, i + 1)]); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); onChange(i <= 0 ? null : STYLE_ORDER[i - 1]); }
    else if (e.key === 'Delete' || e.key === 'Backspace' || e.key === 'Escape') { e.preventDefault(); onChange(null); }
  };

  const c = styleColor(value);
  const info = hot ? STYLE_META[hot] : null;
  return (
    <div
      id="set-style"
      className={'ro ctl px-style' + (value ? ' has' : '') + (open ? ' open' : '') + (disabled ? ' off' : '') + (nudge ? ' nudge' : '')}
      style={c ? ({ '--sc': c } as React.CSSProperties) : undefined}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-haspopup="listbox"
      aria-expanded={open}
      aria-disabled={disabled || undefined}
      aria-label={t('Set tarzı') + ': ' + (value ? styleName(value) : t('seçilmedi')) + '. ' + t('Basılı tut, parmağını bir rafta çek.')}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onCancel}
      onLostPointerCapture={() => { if (press.current) onCancel(); }}
      onKeyDown={onKey}
      onContextMenu={(e) => e.preventDefault()}
    >
      <span className="ro-k">
        {t('TARZ')}
        <i className="px-style-cue" aria-hidden="true"><b /><b /><b /></i>
      </span>
      <span className="nm ro-v px-style-v" style={{ color: c || 'var(--mt)' }}>
        {nudge ? <small className="px-style-hint">{t('BASILI TUT')}</small> : value ? (
          <React.Fragment><StyleIcon s={value} size={13} />{styleName(value)}</React.Fragment>
        ) : '—'}
      </span>

      {open ? (
        <div className="px-drawer" role="listbox" aria-label={t('Set tarzı')}>
          <div className="px-drawer-info" aria-live="polite">
            {info ? (
              <React.Fragment>
                <b style={{ color: info.c }}>{t(info.k)}</b>
                <span>{t(info.d)}</span>
                <small>{t(info.fx)}</small>
              </React.Fragment>
            ) : (
              <span className="px-drawer-idle">{value ? t('Parmağını bir rafta çek · seçiliye bırakırsan kalkar') : t('Parmağını bir rafta çek')}</span>
            )}
          </div>
          {[...STYLE_ORDER].reverse().map((s, k) => {
            const m = STYLE_META[s];
            return (
              <div
                key={s}
                ref={(el) => { shelves.current[s] = el; }}
                role="option"
                aria-selected={value === s}
                className={'px-shelf' + (hot === s ? ' hot' : '') + (value === s ? ' cur' : '')}
                style={{ '--sc': m.c, animationDelay: (STYLE_ORDER.length - 1 - k) * 35 + 'ms' } as React.CSSProperties}
              >
                <StyleIcon s={s} size={16} />
                <span className="px-shelf-k">{t(m.k)}</span>
                {value === s ? <span className="px-shelf-cur">{t('seçili')}</span> : null}
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
