/* V52 · Süreli set sayacı (saf hesap). Planlıda süre hedefinden geri sayar (hedef bitince + ile devam eder), plansızda ileri sayar.
   Her 10 saniyede kısık bir ton + titreşim: ileri sayarken 10, 20, 30…; geri sayarken kalan 20, 10…; hedef dolunca ayrı bir işaret. */
export const mmss = (sec: number) => {
  const s = Math.max(0, Math.floor(sec));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
};

/** el: geçen tam saniye, target: 0 = ileri sayım. mark artınca tık; over ilk kez true olunca hedef doldu. */
export function timerMarks(el: number, target: number): { mark: number; over: boolean; shown: string; left: number | null } {
  if (!target) return { mark: Math.floor(el / 10), over: false, shown: mmss(el), left: null };
  const rem = target - el;
  if (rem > 0) return { mark: -Math.ceil(rem / 10), over: false, shown: mmss(rem), left: rem };
  return { mark: 1000 + Math.floor(-rem / 10), over: true, shown: '+' + mmss(-rem), left: rem };
}

/** V54 · Sayaca basınca 5 sn hazırlık: −5'ten geri sayar (sayılmaz), 0'da ses + titreşim ve asıl sayım başlar. */
export const PREP_S = 5;

/** ms: asıl sayımın başlangıcına göre geçen milisaniye (hazırlıkta negatif). */
export function timerView(ms: number, target: number): { prep: boolean; shown: string; over: boolean; mark: number; left: number | null } {
  if (ms < 0) {
    const left = Math.ceil(-ms / 1000);
    return { prep: true, shown: '−' + left, over: false, mark: -1e6 - left, left };
  }
  return { prep: false, ...timerMarks(Math.floor(ms / 1000), target) };
}
