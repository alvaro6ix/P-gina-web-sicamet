/**
 * Límite de uso en memoria para endpoints que cuestan dinero (el chatbot).
 *
 * ALCANCE: los contadores viven en el proceso. En Vercel cada instancia lleva
 * los suyos y se reinician al reciclarse, así que esto frena el abuso común,
 * no un ataque distribuido. El tope duro de gasto se pone en la cuota de la
 * propia clave de Gemini (Google Cloud) o en el firewall del hosting.
 */
type Window = { limit: number; ms: number };

const hits = new Map<string, { count: number; resetAt: number }>();
const MAX_KEYS = 5000;

function sweep(now: number) {
  for (const [key, h] of hits) if (h.resetAt <= now) hits.delete(key);
}

/**
 * Cuenta un uso de `key` en todas sus ventanas. Si alguna está agotada no
 * cuenta nada y devuelve los segundos que faltan para reintentar; si hay
 * cupo, devuelve 0.
 */
export function consume(key: string, windows: Window[]): number {
  const now = Date.now();
  if (hits.size > MAX_KEYS) sweep(now);

  const slots = windows.map((w) => {
    const id = `${key}:${w.ms}`;
    const prev = hits.get(id);
    const slot =
      prev && prev.resetAt > now ? prev : { count: 0, resetAt: now + w.ms };
    return { id, slot, limit: w.limit };
  });

  const full = slots.filter((s) => s.slot.count >= s.limit);
  if (full.length) {
    return Math.ceil(Math.max(...full.map((s) => s.slot.resetAt - now)) / 1000);
  }
  for (const s of slots) {
    s.slot.count++;
    hits.set(s.id, s.slot);
  }
  return 0;
}

/** IP del visitante según el proxy del hosting (Vercel reescribe ambas). */
export function clientIp(headers: Headers): string {
  return (
    headers.get("x-real-ip")?.trim() ||
    headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "desconocida"
  );
}
