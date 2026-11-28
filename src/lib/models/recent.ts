/* V42 · Son yapılan hareketler listelerin başında (kullanıcı: "son kullanmış olduğum egzersizler hep en öne çıksın").
   Daha önce yapılan hareketler son yapılandan eskiye en üstte, ardından listenin kendi sırası. Yalnız bitmiş
   antrenmanlar sayılır (hazır bekleyen ya da süren oturum değil). */
type SetLike = { at?: number };
type ItemLike = { exId?: string | null; name: string; sets?: SetLike[] };
type SessionLike = { status: string; ready?: boolean; startedAt: number; items?: ItemLike[] };
type Entry = { exId?: string | null; id?: string; name: string };

/** Hareketin son yapıldığı an: kimlik (yoksa ad) → o hareketteki en son setin zamanı. */
export function lastDoneMap(sessions: SessionLike[] | undefined): Map<string, number> {
  const m = new Map<string, number>();
  for (const s of sessions || []) {
    if (s.status !== 'done' || s.ready) continue;
    for (const it of s.items || []) {
      if (!it.sets || !it.sets.length) continue;
      const at = it.sets.reduce((a, x) => Math.max(a, Number(x.at) || 0), 0) || s.startedAt;
      for (const k of [it.exId, it.name]) {
        if (k && at > (m.get(k) || 0)) m.set(k, at);
      }
    }
  }
  return m;
}

/** Listeyi yeniden sıralar: yapılanlar en son yapılandan eskiye, kalanlar verilen sırada. */
export function recentFirst<T extends Entry>(list: T[], last: Map<string, number>): T[] {
  if (!last.size) return list;
  const at = (e: T) => last.get(e.exId || e.id || '') || last.get(e.name) || 0;
  const done = list.filter((e) => at(e) > 0).sort((a, b) => at(b) - at(a));
  if (!done.length) return list;
  return [...done, ...list.filter((e) => !(at(e) > 0))];
}
