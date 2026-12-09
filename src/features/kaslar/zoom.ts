/* V52 · Kas şeması: iki parmakla yakınlaştırma, yakınken tek parmakla gezdirme (saf hesap, test edilir). */
export type View = { s: number; x: number; y: number };
export const ZOOM_MIN = 1;
export const ZOOM_MAX = 5;
const clampN = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Görünümü kutunun içinde tutar: ölçek 1–5, figür kenarı kutunun içine kaçmaz. */
export function clampView(v: View, w: number, h: number): View {
  const s = clampN(v.s, ZOOM_MIN, ZOOM_MAX);
  if (s <= 1.001) return { s: 1, x: 0, y: 0 };
  return { s, x: clampN(v.x, w - w * s, 0), y: clampN(v.y, h - h * s, 0) };
}

/** İki parmak: başlangıçtaki orta noktanın altındaki figür noktası parmakların ortasında kalır. */
export function pinch(v0: View, d0: number, mid0: [number, number], d: number, mid: [number, number], w: number, h: number): View {
  const s = clampN(v0.s * (d / Math.max(d0, 1)), ZOOM_MIN, ZOOM_MAX);
  const fx = (mid0[0] - v0.x) / v0.s;
  const fy = (mid0[1] - v0.y) / v0.s;
  return clampView({ s, x: mid[0] - fx * s, y: mid[1] - fy * s }, w, h);
}

/** Yakınken tek parmak ya da fare: gezdir. */
export function pan(v0: View, dx: number, dy: number, w: number, h: number): View {
  return clampView({ s: v0.s, x: v0.x + dx, y: v0.y + dy }, w, h);
}

/** Fare tekerleği / dokunmatik yüzeyde iki parmak (ctrl + tekerlek): imlecin altındaki nokta yerinde kalır. */
export function wheelZoom(v0: View, deltaY: number, at: [number, number], w: number, h: number): View {
  const s = clampN(v0.s * Math.exp(-deltaY * 0.004), ZOOM_MIN, ZOOM_MAX);
  const fx = (at[0] - v0.x) / v0.s;
  const fy = (at[1] - v0.y) / v0.s;
  return clampView({ s, x: at[0] - fx * s, y: at[1] - fy * s }, w, h);
}
