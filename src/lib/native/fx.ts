import type { FxSettings, Setting } from '../store/types';

export function readFxSettings(settings: Setting[] = []): FxSettings {
  const raw = settings.find((x) => x.key === 'fx')?.value as Partial<FxSettings> | undefined;
  return {
    sound: raw?.sound ?? true,
    haptic: raw?.haptic ?? true,
    // Kullanıcı isteği: set inişi ve diğer animasyonlar varsayılan olarak tam oynar (Hesap'tan kapatılabilir).
    motion: raw?.motion ?? true,
  };
}
/** V33 · sürükleme hız çarpanı: normal 1, yavaş 0,4. */

/** V47 · sekme sesleri (Hz): Dashboard C majör, Gözlem D açık beşli, Lab E majör. Antrenman'ın sesi modeWarm / modeInto. */
export const TAB_NOTES: Record<string, number[]> = {
  bugun: [262, 330, 392],
  gozlem: [294, 440, 587],
  lab: [330, 415, 494],
};

class PixelFxEngine {
  private ac: AudioContext | null = null;

  unlock(fx: FxSettings) {
    if (!fx.sound) return;
    try {
      if (!this.ac) {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (AC) this.ac = new AC();
      }
      if (this.ac && this.ac.state === 'suspended') {
        void this.ac.resume().catch(() => {});
      }
    } catch {
      /* ses açılamazsa sessizce geç */
    }
  }

  blip(fx: FxSettings, freq: number, dur: number, type: OscillatorType = 'square', vol = 0.04, delay = 0) {
    if (!fx.sound || !this.ac) return;
    try {
      const ac = this.ac;
      const t = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t);
      osc.stop(t + dur + 0.03);
    } catch {
      /* ses çalınamazsa sessizce geç */
    }
  }

  /** V54 · frekans kayması: sayaç seslerini öteki (kare dalga) seslerden ayırır. */
  glide(fx: FxSettings, f0: number, f1: number, dur: number, type: OscillatorType = 'sine', vol = 0.03, delay = 0) {
    if (!fx.sound || !this.ac) return;
    try {
      const ac = this.ac;
      const t = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(f0, t);
      osc.frequency.exponentialRampToValueAtTime(f1, t + dur);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(vol, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    } catch {
      /* ses desteklenmiyorsa geç */
    }
  }

  buzz(fx: FxSettings, pattern: number | number[]) {
    if (!fx.haptic) return;
    try {
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(pattern);
      }
    } catch {
      /* titreşim desteklenmiyorsa geç */
    }
  }

  enterEx(fx: FxSettings) {
    this.unlock(fx);
    this.blip(fx, 523, 0.05, 'square', 0.04);
    this.blip(fx, 784, 0.06, 'square', 0.04, 0.06);
    this.buzz(fx, 8);
  }

  goList(fx: FxSettings) {
    this.blip(fx, 440, 0.04, 'square', 0.035);
  }

  goPick(fx: FxSettings) {
    this.unlock(fx);
    this.blip(fx, 587, 0.04, 'square', 0.035);
  }

  pickBack(fx: FxSettings) {
    this.blip(fx, 440, 0.04, 'square', 0.035);
  }

  startSes(fx: FxSettings) {
    this.unlock(fx);
    [392, 523, 659, 784].forEach((f, k) => this.blip(fx, f, 0.08, 'square', 0.05, k * 0.08));
    this.buzz(fx, [20, 40, 20]);
  }

  autoStart(fx: FxSettings) {
    this.unlock(fx);
    [392, 523, 659].forEach((f, k) => this.blip(fx, f, 0.07, 'square', 0.045, 0.25 + k * 0.07));
  }

  endSes(fx: FxSettings) {
    this.unlock(fx);
    [784, 659, 523, 784, 1047].forEach((f, k) => this.blip(fx, f, 0.1, 'square', 0.05, k * 0.09));
    this.buzz(fx, [30, 50, 30, 50, 60]);
  }

  togglePick(fx: FxSettings, wasOn: boolean) {
    this.unlock(fx);
    this.blip(fx, wasOn ? 392 : 659, 0.04, 'square', 0.035);
    this.buzz(fx, 6);
  }

  addPicked(fx: FxSettings) {
    [523, 659, 784].forEach((f, k) => this.blip(fx, f, 0.07, 'square', 0.045, k * 0.07));
    this.buzz(fx, [10, 30, 10]);
  }

  openSel(fx: FxSettings) {
    this.unlock(fx);
    this.blip(fx, 587, 0.04, 'square', 0.035);
    this.buzz(fx, 6);
  }

  closeSel(fx: FxSettings) {
    this.blip(fx, 392, 0.04, 'square', 0.03);
  }

  /** V48 · plan listesinde satır basılı tutulup kalktı / yer değiştirdi / bırakıldı */
  dragLift(fx: FxSettings) {
    this.unlock(fx);
    this.blip(fx, 330, 0.05, 'square', 0.035);
    this.blip(fx, 494, 0.05, 'square', 0.035, 0.05);
    this.buzz(fx, 18);
  }

  dragStep(fx: FxSettings) {
    this.blip(fx, 440, 0.025, 'square', 0.025);
    this.buzz(fx, 5);
  }

  dragDrop(fx: FxSettings) {
    this.blip(fx, 494, 0.05, 'square', 0.035);
    this.blip(fx, 330, 0.06, 'square', 0.035, 0.05);
    this.buzz(fx, [8, 30, 8]);
  }

  /** V49 · set tarzı çekmecesi açıldı / raf seçildi (drop daha derin) */
  drawerOpen(fx: FxSettings) {
    this.unlock(fx);
    [262, 330, 392, 523].forEach((f, i) => this.blip(fx, f, 0.035, 'square', 0.03, i * 0.035));
    this.buzz(fx, 14);
  }

  styleSet(fx: FxSettings, deep: boolean) {
    if (deep) {
      [392, 294, 220, 165].forEach((f, i) => this.blip(fx, f, 0.05, 'square', 0.04, i * 0.05));
      this.buzz(fx, [16, 30, 22]);
    } else {
      this.blip(fx, 523, 0.05, 'square', 0.035);
      this.blip(fx, 784, 0.06, 'square', 0.035, 0.05);
      this.buzz(fx, 12);
    }
  }

  /** V48 · Zar zor basılı tutulurken yükselen tık (adım 0–3); dolunca beyond kendi sesini çalar */
  /* V52/V54 · süreli set sayacı. Her olayın kendi tınısı var, öteki (kare dalga) seslerle ve birbirleriyle karışmaz:
     hazırlık = aşağı kayan yumuşak üçgen · son 3 sn = kısa tahta tıkırtısı · BAŞLA = yukarı kayan ıslık + uzun titreşim ·
     her 10 sn = çok kısık sinüs çan · hedef doldu = üç notalı çan arpeji. */
  timerStart(fx: FxSettings) {
    this.unlock(fx);
    this.glide(fx, 520, 260, 0.14, 'triangle', 0.022);
    this.buzz(fx, 12);
  }

  timerCount(fx: FxSettings) {
    this.blip(fx, 740, 0.045, 'triangle', 0.024);
    this.buzz(fx, 8);
  }

  timerGo(fx: FxSettings) {
    this.glide(fx, 620, 1560, 0.24, 'sine', 0.04);
    this.glide(fx, 930, 2340, 0.24, 'sine', 0.012);
    this.buzz(fx, 180);
  }

  timerTick(fx: FxSettings) {
    this.blip(fx, 1319, 0.09, 'sine', 0.008);
    this.buzz(fx, 40);
  }

  timerDone(fx: FxSettings) {
    this.blip(fx, 784, 0.12, 'sine', 0.016);
    this.blip(fx, 988, 0.12, 'sine', 0.016, 0.12);
    this.blip(fx, 1319, 0.2, 'sine', 0.016, 0.24);
    this.buzz(fx, [60, 80, 60, 80, 60]);
  }

  holdTick(fx: FxSettings, k: number) {
    this.blip(fx, 196 * Math.pow(1.26, k), 0.035, 'square', 0.03);
    this.buzz(fx, 4 + k * 3);
  }

  setRom(fx: FxSettings, n: number) {
    this.blip(fx, 220 + n * 4.4, 0.04, 'square', 0.035);
    this.buzz(fx, n === 100 ? 12 : 5);
  }

  setKg(fx: FxSettings, nk: number, step: number) {
    const maj = nk % 10 === 0;
    const n = Math.round(nk / step);
    const semis = [0, 2, 4, 7, 9][n % 5] + 12 * (Math.floor(n / 5) % 3);
    this.blip(fx, 262 * Math.pow(2, semis / 12), maj ? 0.08 : 0.04, 'square', maj ? 0.06 : 0.035);
    if (maj) this.blip(fx, 262 * Math.pow(2, (semis + 12) / 12), 0.06, 'square', 0.035, 0.05);
    this.buzz(fx, maj ? 14 : 5);
  }

  setReps(fx: FxSettings, n: number) {
    const five = n % 5 === 0;
    const semis = [0, 2, 4, 7, 9][(n - 1) % 5] + 12 * (Math.floor((n - 1) / 5) % 3);
    this.blip(fx, 330 * Math.pow(2, semis / 12), five ? 0.07 : 0.04, 'square', five ? 0.055 : 0.035);
    this.buzz(fx, five ? 12 : 5);
  }

  setLvl(fx: FxSettings, l: number) {
    const grind = l === 4;
    this.blip(fx, [660, 523, 440, 330, 150][l], grind ? 0.18 : 0.06, grind ? 'sawtooth' : 'square', 0.05);
    this.buzz(fx, grind ? [18, 30, 18] : 7);
  }

  logSet(fx: FxSettings) {
    this.unlock(fx);
    [523, 659, 784, 1047].forEach((f, i) => this.blip(fx, f, 0.09, 'square', 0.05, i * 0.075));
    this.buzz(fx, [12, 40, 24]);
  }

  /** Set kutucuğu yerine indiğinde (kayıttan ~0,45 sn sonra). */
  land(fx: FxSettings) {
    this.blip(fx, 196, 0.08, 'square', 0.055, 0.42);
    this.blip(fx, 392, 0.06, 'square', 0.04, 0.48);
    this.buzz(fx, [12, 40, 24, 300, 30]);
  }

  skipRest(fx: FxSettings) {
    this.blip(fx, 392, 0.05, 'square', 0.04);
  }

  hideRest(fx: FxSettings) {
    this.blip(fx, 440, 0.04, 'square', 0.035);
  }

  openRest(fx: FxSettings) {
    this.unlock(fx);
    this.blip(fx, 523, 0.04, 'square', 0.035);
  }

  addRest(fx: FxSettings, delta: number) {
    this.blip(fx, delta > 0 ? 659 : 392, 0.05, 'square', 0.045);
    this.buzz(fx, 8);
  }

  /** V36 · mod geçişleri: süren idmana giriş, idmandan çıkış, ısınmaya giriş. */
  modeInto(fx: FxSettings) {
    this.unlock(fx);
    this.blip(fx, 196, 0.05, 'square', 0.04);
    this.blip(fx, 392, 0.07, 'square', 0.04, 0.05);
    this.buzz(fx, 8);
  }

  modeOut(fx: FxSettings) {
    this.unlock(fx);
    this.blip(fx, 392, 0.05, 'square', 0.035);
    this.blip(fx, 262, 0.07, 'square', 0.035, 0.05);
  }

  modeWarm(fx: FxSettings) {
    this.unlock(fx);
    [110, 165, 220].forEach((f, i) => this.blip(fx, f, 0.08, 'square', 0.04, i * 0.06));
    this.buzz(fx, 10);
  }

  /** V47 · Dashboard, Gözlem ve Lab'a geçişte de Antrenman'daki gibi kısa üç nota; her sekmenin kendi akoru. */
  tabTap(fx: FxSettings, tab: string) {
    const notes = TAB_NOTES[tab];
    if (!notes) return;
    this.unlock(fx);
    notes.forEach((f, i) => this.blip(fx, f, 0.08, 'square', 0.04, i * 0.06));
    this.buzz(fx, 8);
  }

  // V42 · bildirim seslerinin uygulama içi karşılıkları (scripts/pixel-sound.py ile aynı notalar): kısa ve birbirinden ayrı.
  /** Dinlenme bitti: "ti-ding" (C6 → G6), 0,13 sn. */
  restDone(fx: FxSettings) {
    this.blip(fx, 1047, 0.035, 'square', 0.05);
    this.blip(fx, 1568, 0.09, 'square', 0.05, 0.035);
    this.buzz(fx, [30, 60, 30]);
  }

  /** Uyarı (unutulan idman): aşağı inen iki nota (A5 → E5), 0,17 sn. */
  idleAlert(fx: FxSettings) {
    this.blip(fx, 880, 0.06, 'square', 0.05);
    this.blip(fx, 659, 0.09, 'square', 0.05, 0.08);
  }
}

export const pixelFx = new PixelFxEngine();
