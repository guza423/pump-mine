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
