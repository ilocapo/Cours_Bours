// Limiteur d'essais en mémoire : freine les robots qui devinent un mot de passe ou inondent les réservations.
// Sur un hébergement sans état, chaque instance a sa propre mémoire : c'est un frein, pas un verrou parfait.
type Hit = { n: number; first: number; until: number };
const g = globalThis as unknown as { __zstRL?: Map<string, Hit> };
const store = (g.__zstRL ??= new Map<string, Hit>());

function prune(now: number) {
  if (store.size < 2000) return;
  for (const [k, h] of store) if (h.until < now && now - h.first > 3_600_000) store.delete(k);
}

/** Vrai si la clé est bloquée en ce moment. */
export function isBlocked(key: string, now = Date.now()): boolean {
  const h = store.get(key);
  return !!h && h.until > now;
}

/** Compte un échec (ou un appel). Au-delà de `max` dans `windowMs`, bloque pendant `blockMs`. Renvoie vrai si bloqué. */
export function hit(key: string, max: number, windowMs: number, blockMs: number, now = Date.now()): boolean {
  prune(now);
  let h = store.get(key);
  if (!h || now - h.first > windowMs) h = { n: 0, first: now, until: 0 };
  h.n += 1;
  if (h.n > max) h.until = now + blockMs;
  store.set(key, h);
  return h.until > now;
}

export function reset(key: string) { store.delete(key); }

/** Adresse de l'appelant, telle que la voit l'hébergeur. */
export function clientIp(h: Headers): string {
  return h.get("x-real-ip") || h.get("x-forwarded-for")?.split(",")[0].trim() || "inconnue";
}
