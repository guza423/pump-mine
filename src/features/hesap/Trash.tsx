// @ts-nocheck
// V49 · Çöp kutusu: silinen idmanlar 30 gün burada durur ("dalgınlık olup silebiliriz, nolur nolmaz").
// Geri getirilen idman tüm hesaplara yeniden girer. 30 gün dolunca kalıcı silinir (controller). Planlar çöpe gitmez.
import React from 'react';
import { HoldButton } from '../../app/HoldButton';
import { dateTxt } from '../antrenman/core';
import { sessionName } from '../../lib/models/session';
import { workSets } from '../../lib/models/training';
import { t } from '../../i18n';

export const TRASH_DAYS = 30;
const DAY = 864e5;

/** İdmanı çöpe atılmış hâline çevirir; süren idman bitmiş sayılır (geri gelince süren idman gibi açılmasın). */
export function toTrash(s, now = Date.now()) {
  const last = s.items.flatMap((it) => (it.sets || []).map((x) => x.at || 0)).reduce((a, b) => Math.max(a, b), 0);
  const out = { ...s, trashedAt: now };
  delete out.rest;
  delete out.ready;
  if (out.status !== 'done') { out.status = 'done'; out.endedAt = out.endedAt || last || now; }
  return out;
}
/** Çöpten çıkarır. */
export function fromTrash(s) {
  const out = { ...s };
  delete out.trashedAt;
  return out;
}
export const daysLeft = (s, now = Date.now()) => Math.max(0, Math.ceil((s.trashedAt + TRASH_DAYS * DAY - now) / DAY));

export function TrashBody({ st, put, hardDel }) {
  const list = st.trash || [];
  if (!list.length) return <p className="muted-p">{t('Çöp kutusu boş. Silinen idmanlar 30 gün burada durur.')}</p>;
  return (
    <div className="trash">
      <p className="muted-p">{t('Silinen idmanlar 30 gün burada durur, sonra kalıcı silinir. Geri getirirsen bütün hesaplara yeniden girer.')}</p>
      <ul className="trash-ul">
        {list.map((s) => {
          const n = s.items.reduce((a, it) => a + workSets(it.sets).length, 0);
          return (
            <li key={s.id} className="trash-row">
              <span className="trash-t">
                <strong>{sessionName(s)}</strong>
                <small className="mono">{dateTxt(s.startedAt)} · {t('{n} set', { n })} · {t('{n} gün kaldı', { n: daysLeft(s) })}</small>
              </span>
              <span className="trash-act">
                <button type="button" className="btn primary sm" id={'trash-back-' + s.id} onClick={() => put('sessions', fromTrash(s))}>{t('Geri getir')}</button>
                {hardDel ? <HoldButton className="btn ghost sm danger-t" id={'trash-del-' + s.id} onHold={() => hardDel(s.id)}>{t('Kalıcı sil')}</HoldButton> : null}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
