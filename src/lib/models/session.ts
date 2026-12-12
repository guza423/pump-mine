import { EX_LIB } from '../data/exlib';
import type { Session, SessionItem } from '../store/types';
import { dayLabel } from '../../i18n/names';
import { noLoad } from './training';

export const isFree = (session: Pick<Session, 'dayId'>) => session.dayId == null;
// Gösterim adı: plansız oturum ve varsayılan gün adları etkin dilde (V21); veri Türkçe kalır.
export const sessionName = (session: Pick<Session, 'dayName'>) => dayLabel(session.dayName);

export function dbMultiplier(exId?: string | null, name?: string): number {
  const lib = (exId ? EX_LIB.find(ex => ex.id === exId) : undefined)
    || (name ? EX_LIB.find(ex => ex.name === name) : undefined);
  if (!lib || lib.eq !== 'db') return 1;
  const exName = name || lib.name || '';
  return exName.startsWith('Tek ') || lib.name.startsWith('Tek ') ? 1 : 2;
}

export function freeEntry(item: SessionItem | undefined, sessions: Session[]) {
  const lib = item ? EX_LIB.find(ex => ex.id === item.exId) : null;
  // V52 · DROP / PUMP setleri kilo ve tekrar taşımaz (0): sonraki set onlardan değil son kilolu setten başlar
  const current = item?.sets.filter(set => !noLoad(set as never)).at(-1);
  // V33 · önceki antrenmandan başlarken ısınma setleri atlanır (iş setinden başlanır)
  const previous = item?.exId ? sessions.filter(s => s.status === 'done')
    .flatMap(s => s.items.filter(it => it.exId === item.exId).flatMap(it => it.sets.filter(set => !(set as { warm?: boolean }).warm && !noLoad(set as never))))
    .reduce<SessionItem['sets'][number] | undefined>((last, set) => !last || set.at > last.at ? set : last, undefined) : undefined;
  const last = current || previous;
  return {
    kg: lib?.kind === 'beceri' ? 0 : last ? Number(last.kg) || 0 : lib?.kind !== 'plyo' && lib?.eq === 'bb' ? 20 : 0,   // V52: Smith barı 0 kg sayılır (boş bar = 0)
    reps: last ? last.reps : lib?.kind === 'beceri' ? 3 : lib?.kind === 'plyo' ? 5 : lib?.kind === 'olimpik' ? 3 : 10,
    // V42 · izometrikte süre (sn); geçmiş yoksa 30 sn
    hold: last && last.hold != null ? Number(last.hold) : lib?.kind === 'mobilite' && lib?.h ? 30 : lib?.h ? 5 : lib?.kind === 'izometrik' ? 30 : 0,   // V53: süreli mobilite 30 sn
    lvl: last?.lvl ?? 1, q: 0, rpe: null,
  };
}
