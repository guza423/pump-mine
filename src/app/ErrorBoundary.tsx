// V48 · Ekran ya da pencere çizilirken hata olursa React bütün ağacı kaldırıyordu: kullanıcı siyah ekranda kalıyordu
// ("Antrenman düzenle diyince siyah ekran veriyor, öyle kalıyor"). Artık yalnız o ekran yerine hata kartı çıkar:
// hata metni (ekran görüntüsüyle bildirilsin diye), Geri dön ve Yeniden yükle. Son hata localStorage'a yazılır.
import React from 'react';
import { t } from '../i18n';

export const LAST_ERROR_KEY = 'outmove.lastError';

type Props = { children?: React.ReactNode; where: string; onReset?: () => void; full?: boolean };
type State = { err: Error | null; comp: string };

/** Bileşen yığınından ilk birkaç ad (hangi ekranda olduğu anlaşılsın). */
function compNames(stack: string | null | undefined, n = 4): string {
  const names = String(stack || '')
    .split('\n')
    .map((l) => l.trim().replace(/^at\s+/, '').split(/[\s(@]/)[0])
    .filter((x) => x && /^[A-Z]/.test(x));
  return Array.from(new Set(names)).slice(0, n).join(' › ');
}

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { err: null, comp: '' };

  static getDerivedStateFromError(err: Error): Partial<State> {
    return { err };
  }

  componentDidCatch(err: Error, info: React.ErrorInfo) {
    const comp = compNames(info && info.componentStack);
    this.setState({ comp });
    try {
      localStorage.setItem(
        LAST_ERROR_KEY,
        JSON.stringify({
          at: Date.now(),
          where: this.props.where,
          msg: String((err && err.message) || err),
          stack: String((err && err.stack) || '').slice(0, 2000),
          comp: String((info && info.componentStack) || '').slice(0, 1500),
        }),
      );
    } catch {
      /* depolama yok */
    }
    try {
      console.error('[OUTMOVE]', this.props.where, err);
    } catch {
      /* yok */
    }
  }

  reset = () => {
    this.setState({ err: null, comp: '' });
    this.props.onReset?.();
  };

  render() {
    const { err, comp } = this.state;
    if (!err) return this.props.children ?? null;
    const msg = String((err && err.message) || err).slice(0, 240);
    return (
      <div className={'pxt err-card' + (this.props.full ? ' full' : '')} role="alert">
        <h2>{t('Bir şeyler ters gitti')}</h2>
        <p>{t('Bu ekran açılırken bir hata oldu. Kayıtların duruyor. Bu ekranın görüntüsünü gönderirsen hatayı bulup düzeltiriz.')}</p>
        <pre className="err-msg">{[this.props.where, msg, comp].filter(Boolean).join('\n')}</pre>
        <div className="err-act">
          <button type="button" id="err-back" className="btn primary" onClick={this.reset}>{t('Geri dön')}</button>
          <button type="button" id="err-reload" className="btn ghost" onClick={() => { try { location.reload(); } catch { /* yok */ } }}>{t('Yeniden yükle')}</button>
        </div>
      </div>
    );
  }
}
