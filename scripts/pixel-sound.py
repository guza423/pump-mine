"""V42 · OUTMOVE bildirim sesleri: kısa 8-bit kare dalga, her olay için ayrı ses, yüksek (-0,5 dBFS).
V37'deki tek ses (0,5 sn arpej) uzun bulundu; her ses artık 0,15 sn civarında biter ve birbirinden ayrılır:
  outmove_rest.wav    dinlenme bitti      "ti-ding": yukarı iki nota (eski sesin ilk duyumu)
  outmove_alert.wav   uyarı (unutulan)    aşağı inen iki nota
  outmove_back.wav    telefona dön        aynı tiz notada çift bip
  outmove_remind.wav  plan hatırlatması   tek yumuşak ding
Çıktı: android/app/src/main/res/raw/ (22050 Hz, 16 bit, mono). Çalıştır: python3 scripts/pixel-sound.py
Uygulama içi karşılıkları src/lib/native/fx.ts (restDone, idleAlert) aynı notaları çalar."""
import math, struct, wave, os

RATE = 22050
NOTE = lambda n: 440.0 * 2 ** ((n - 69) / 12)  # MIDI → Hz
PEAK = 0.94
# (nota, süre ms, görev oranı, sönüm); nota 0 = sessizlik
SOUNDS = {
    'outmove_rest': [(84, 35, .5, 0), (91, 95, .25, 1)],
    'outmove_alert': [(81, 60, .5, 0), (0, 20, 0, 0), (76, 90, .5, 1)],
    'outmove_back': [(100, 40, .25, 0), (0, 35, 0, 0), (100, 45, .25, 1)],
    'outmove_remind': [(91, 110, .125, 1)],
}

def square(freq, ms, duty, decay):
    n = int(RATE * ms / 1000)
    out = []
    for i in range(n):
        if freq == 0:
            out.append(0.0); continue
        ph = (i * freq / RATE) % 1.0
        v = 1.0 if ph < duty else -1.0
        # 8-bit his: 16 basamaklı genlik zarfı (2 ms atak; son notada hızlı sönüm)
        env = min(1.0, i / (RATE * 0.002)) * ((1.0 - (i / n)) ** 1.5 if decay else 1.0)
        env = math.floor(env * 15) / 15
        out.append(v * env)
    return out

out_dir = os.path.join(os.path.dirname(__file__), '..', 'android/app/src/main/res/raw')
os.makedirs(out_dir, exist_ok=True)
for name, seq in SOUNDS.items():
    samples = []
    for note, ms, duty, decay in seq:
        samples += square(NOTE(note) if note else 0, ms, duty, decay)
    fade = int(RATE * 0.003)
    for k in range(fade):
        samples[-1 - k] *= k / fade
    path = os.path.join(out_dir, name + '.wav')
    with wave.open(path, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE)
        w.writeframes(b''.join(struct.pack('<h', int(max(-1, min(1, s)) * PEAK * 32767)) for s in samples))
    print(os.path.normpath(path), round(len(samples) / RATE, 3), 's')
