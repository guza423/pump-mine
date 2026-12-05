import { db, parseBackup, restoreBackup } from './database';
import { collectionFor, emptyData, kinds, LocalBackend, type Backend, type Kind, type StoredValue } from './backend';
import { migrateGuest, type MigrationBackend } from '../cloud/migration';
import { accountError } from '../cloud/errors';
import type { BackupData, PerformanceBackup } from './types';
import { stopRest } from '../native/restTimer';

export interface AccountUser { uid: string; email: string | null; provider: string }
export interface AccountRuntime {
  watch(next: (user: AccountUser | null) => void, error: (error: unknown) => void): () => void;
  consent(user: AccountUser): Promise<boolean>;
  accept(user: AccountUser): Promise<void>;
  backend(user: AccountUser): MigrationBackend;
  google(): Promise<void>;
  email(email: string, password: string, create: boolean): Promise<void>;
  reset(email: string): Promise<void>;
  reject(): Promise<void>;
  logout(): Promise<void>;
  deleteAccount(password?: string): Promise<void>;
  withdraw(keep: BackupData): Promise<void>;
}
// V46: hesapla açılan cihazda son uid. Açılışta önce boş misafir verisi gösterilmez; bulut önbelleği gelene kadar yükleme ekranı.
const ACCT_KEY = 'outmove.acct';
const lastUid = () => { try { return localStorage.getItem(ACCT_KEY); } catch { return null; } };
const rememberUid = (uid: string | null) => { try { if (uid) localStorage.setItem(ACCT_KEY, uid); else localStorage.removeItem(ACCT_KEY); } catch { /* yok */ } };
/* V49 · çöp kutusu: silinen idman (session) hemen gitmez, `trashedAt` ile 30 gün durur; Ayarlar › Çöp kutusu'ndan geri
   getirilir. Uygulama durumunda `sessions` çöptekileri içermez (hiçbir hesaba girmez), `trash` onları tutar. 30 günü dolan
   kalıcı silinir. Planlar çöpe gitmez (kullanıcı: "silinen planlar bitsin gitsin"). */
export const TRASH_DAYS = 30;
const TRASH_MS = TRASH_DAYS * 864e5;
const guest = () => ({ mode: 'guest' as 'guest' | 'user', uid: null as string | null, email: null as string | null, provider: '', pending: 0, lastSync: null as number | null, online: navigator.onLine, needsConsent: false, migrating: false, waiting: false, busy: false });
export class LogController {
  private listeners = new Set<() => void>();
  private backend: Backend = new LocalBackend();
  private unsubscribe?: () => void;
  private stopAuth?: () => void;
  private user: AccountUser | null = null;
  private runtime?: AccountRuntime;
  private generation = 0;
  private running = false;
  private closing = false;
  private attached = false;
  private stopped = false;
  private fallback?: ReturnType<typeof setTimeout>;
  private purged = new Set<string>();
  state = { status: 'loading', ...emptyData(), trash: [] as ReturnType<typeof emptyData>['sessions'], custom: [] as ReturnType<typeof emptyData>['exercises'], loaded: {} as Record<Kind, boolean>, error: null as string | null, account: guest() };
  subscribe = (fn: () => void) => { this.listeners.add(fn); return () => { this.listeners.delete(fn); }; };
  getSnapshot = () => this.state;
  private patch(value: Partial<typeof this.state>) { this.state = { ...this.state, ...value }; this.listeners.forEach(fn => fn()); }
  private account(value: Partial<typeof this.state.account>) { this.patch({ account: { ...this.state.account, ...value } }); }
  private failure = (error: unknown) => { this.patch({ error: accountError(error) }); };
  initializationFailed = (error: unknown) => { this.failure(error); };
  private attach(backend: Backend) {
    this.unsubscribe?.(); this.backend = backend; this.attached = true;
    if (this.fallback) { clearTimeout(this.fallback); this.fallback = undefined; }
    this.patch({ status: 'loading', ...emptyData(), trash: [], custom: [], loaded: {} as Record<Kind, boolean> });
    this.unsubscribe = backend.listen(update => {
      const data = update.data;
      const now = Date.now();
      const live = data.sessions.filter(s => !s.trashedAt);
      const trash = data.sessions.filter(s => s.trashedAt && now - s.trashedAt < TRASH_MS).sort((a, b) => (b.trashedAt || 0) - (a.trashedAt || 0));
      if (update.ready) {
        // 30 günü dolan çöp kalıcı silinir (her kimlik bir kez)
        data.sessions.filter(s => s.trashedAt && now - s.trashedAt >= TRASH_MS && !this.purged.has(s.id)).forEach(s => {
          this.purged.add(s.id);
          void Promise.resolve(backend.del('sessions', s.id)).catch(() => undefined);
        });
      }
      this.patch({ ...data, programs: [...data.programs].sort((a, b) => b.updatedAt - a.updatedAt), sessions: live.sort((a, b) => b.startedAt - a.startedAt), trash, custom: [...data.exercises].sort((a, b) => a.name.localeCompare(b.name, 'tr')), status: update.ready ? 'db' : 'loading', loaded: Object.fromEntries(kinds.map(k => [k, update.ready])) as Record<Kind, boolean>, account: { ...this.state.account, pending: update.pending, online: update.online, lastSync: update.lastSync } });
    }, this.failure);
  }
  /** V46: Firebase paketi yüklenmeden çağrılır. Misafir cihazda yerel veri hemen gelir; hesaplı cihazda yerel (boş) veri
   *  gösterilmez, bulut bağlanana kadar durum 'loading' kalır (en çok 6 sn, sonra yerele düşer). */
  prime() {
    if (this.attached) return;
    if (!lastUid()) { this.attach(new LocalBackend()); return; }
    if (!this.fallback) this.fallback = setTimeout(() => { this.fallback = undefined; this.ensureLocal(); }, 6000);
  }
  private ensureLocal() { if (!this.attached && !this.stopped) this.attach(new LocalBackend()); }
  async start(runtime: AccountRuntime) {
    this.runtime = runtime; this.running = true; this.closing = false; this.stopped = false;
    this.prime();
    void db.snapshots.where('at').below(Date.now() - 30 * 864e5).delete().catch(() => undefined);
    if (!this.running) return;
    this.stopAuth = runtime.watch(user => { if (!this.closing) void this.onUser(user).catch(this.failure); }, this.failure);
    window.addEventListener('online', this.retry);
    window.addEventListener('offline', this.offline);
  }
  stop = () => {
    this.running = false; this.stopped = true; this.generation++;
    if (this.fallback) { clearTimeout(this.fallback); this.fallback = undefined; }
    this.unsubscribe?.(); this.stopAuth?.();
    window.removeEventListener('online', this.retry); window.removeEventListener('offline', this.offline);
  };
  private offline = () => this.account({ online: false });
  private retry = () => { if (this.user && this.state.account.waiting) void this.onUser(this.user).catch(this.failure); };
  retryMigration = () => this.user ? this.onUser(this.user) : Promise.resolve();
  private async onUser(user: AccountUser | null) {
    if (this.user?.uid !== user?.uid && this.state.account.mode === 'user') {
      this.account(guest()); this.attach(new LocalBackend());
    }
    this.user = user;
    const generation = ++this.generation;
    if (!user) {
      rememberUid(null);
      this.account(guest()); this.attach(new LocalBackend());
      return;
    }
    this.account({ uid: user.uid, email: user.email, provider: user.provider });
    try {
      const consent = await this.runtime!.consent(user);
      if (!this.running || generation !== this.generation) return;
      if (!consent) { this.ensureLocal(); this.account({ needsConsent: true }); return; }
      await this.connect(user, generation);
    } catch (e) {
      if (generation !== this.generation) return;
      this.ensureLocal(); this.account({ waiting: true, migrating: false }); this.failure(e);
    }
  }
  private async connect(user: AccountUser, generation: number) {
    const cloud = this.runtime!.backend(user);
    const local = await this.backend.readAll();
    const hasLocal = this.state.account.mode === 'guest' && kinds.some(k => local[collectionFor(k)].length);
    if (hasLocal && !navigator.onLine) { this.ensureLocal(); this.account({ waiting: true, needsConsent: false }); this.patch({ error: 'İnternete bağlanınca taşınacak.' }); return; }
    this.account({ migrating: true, waiting: false, needsConsent: false });
    try {
      await migrateGuest(user.uid, cloud, () => this.running && generation === this.generation);
      if (!this.running || generation !== this.generation) return;
      this.account({ mode: 'user', migrating: false, waiting: false }); this.patch({ error: null }); this.attach(cloud); rememberUid(user.uid);
    } catch (e) {
      this.account({ migrating: false, waiting: true }); throw e;
    }
  }
  private writable() {
    if (this.state.account.migrating || this.closing) throw new Error('Veriler taşınıyor. Biraz bekle.');
  }
  put = async (kind: Kind, value: StoredValue) => { try { this.writable(); await this.backend.put(kind, value); } catch (e) { this.failure(e); } };
  del = async (kind: Kind, id: string) => { try { this.writable(); await this.backend.del(kind, id); } catch (e) { this.failure(e); } };
  google = () => this.runtime!.google();
  email = (email: string, password: string, create = false) => this.runtime!.email(email, password, create);
  reset = (email: string) => this.runtime!.reset(email);
  acceptConsent = async () => {
    if (!this.user) return;
    this.account({ busy: true });
    try { await this.runtime!.accept(this.user); await this.connect(this.user, this.generation); }
    finally { this.account({ busy: false }); }
  };
  rejectConsent = async () => { if (this.state.account.busy) return; try { await this.runtime!.reject(); } catch (e) { this.failure(e); } };
  private canLeave() {
    if (this.state.account.pending > 0 || this.state.account.migrating || this.state.account.waiting || this.state.status === 'loading') throw new Error('Kayıtlar henüz buluta gitmedi. İnternete bağlanıp bekle.');
  }
  logout = async () => {
    this.canLeave(); this.closing = true; this.account({ busy: true }); this.unsubscribe?.();
    try { await stopRest(); await this.runtime!.logout(); } catch (e) { this.closing = false; this.account({ busy: false }); this.attach(this.backend); throw e; }
  };
  deleteAccount = async (password?: string) => {
    this.canLeave();
    if (!navigator.onLine) throw new Error('Hesabı silmek için internete bağlan.');
    this.closing = true; this.account({ busy: true }); this.unsubscribe?.();
    try { await stopRest(); await this.runtime!.deleteAccount(password); } catch (e) { this.closing = false; this.account({ busy: false }); this.attach(this.backend); throw e; }
  };
  // Açık rızayı geri al: kayıtların kopyası alınır, bulut temizlenir, cihazda misafir olarak devam edilir.
  withdrawConsent = async () => {
    this.canLeave();
    if (!navigator.onLine) throw new Error('Rızanı geri almak için internete bağlan.');
    const keep = await this.backend.readAll();
    this.closing = true; this.account({ busy: true }); this.unsubscribe?.();
    try { await stopRest(); await this.runtime!.withdraw(keep); } catch (e) { this.closing = false; this.account({ busy: false }); this.attach(this.backend); throw e; }
  };
  // Misafir: bu cihazdaki tüm kayıtları siler (hesaplı kullanıcı için Hesabı sil kullanılır).
  wipeDevice = async () => {
    if (this.state.account.mode !== 'guest') throw new Error('Hesaplıyken Hesabı sil’i kullan.');
    this.writable();
    await stopRest();
    await db.transaction('rw', [db.programs, db.sessions, db.exercises, db.checkins, db.settings, db.snapshots], async () => {
      await Promise.all([db.programs.clear(), db.sessions.clear(), db.exercises.clear(), db.checkins.clear(), db.settings.clear(), db.snapshots.clear()]);
    });
  };
  readBackup = async (): Promise<PerformanceBackup> => ({ format: 'performance-backup', version: 2, exportedAt: new Date().toISOString(), data: await this.backend.readAll() });
  restoreBackup = async (value: PerformanceBackup) => {
    this.writable();
    const parsed = parseBackup(value);
    if (this.state.account.mode === 'guest') { await restoreBackup(parsed); return; }
    const previous = await this.backend.readAll();
    for (const kind of kinds) {
      const col = collectionFor(kind);
      const restored = new Set(parsed.data[col].map(row => 'key' in row ? row.key : row.id));
      for (const row of previous[col]) {
        const id = 'key' in row ? row.key : row.id;
        if (!restored.has(id)) this.backend.del(kind, id);
      }
      for (const row of parsed.data[col]) this.backend.put(kind, row);
    }
  };
}
