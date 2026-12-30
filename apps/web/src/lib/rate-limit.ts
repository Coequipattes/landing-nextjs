// Compteur en mémoire : suffisant tant que le site tourne dans un seul conteneur.
const MAX_TRACKED_KEYS = 10_000;

export function createRateLimiter({
  limit,
  windowMs,
}: {
  limit: number;
  windowMs: number;
}) {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return {
    // Compte un essai. Renvoie le nombre de secondes à attendre si la limite est
    // dépassée, sinon 0.
    consume(key: string): number {
      const now = Date.now();
      const entry = hits.get(key);

      if (!entry || entry.resetAt <= now) {
        if (hits.size >= MAX_TRACKED_KEYS) {
          for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
          const oldest = hits.keys().next().value;
          if (hits.size >= MAX_TRACKED_KEYS && oldest) hits.delete(oldest);
        }
        hits.delete(key);
        hits.set(key, { count: 1, resetAt: now + windowMs });
        return 0;
      }

      entry.count += 1;
      return entry.count > limit ? Math.ceil((entry.resetAt - now) / 1000) : 0;
    },
    reset(key: string) {
      hits.delete(key);
    },
  };
}

// Caddy ajoute l'IP réelle en dernier : les valeurs précédentes viennent du
// client et sont falsifiables.
export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for") ?? "";
  return forwarded.split(",").pop()?.trim() || "unknown";
}

export function tooManyRequests(retryAfter: number): Response {
  return Response.json(
    { error: "Trop de tentatives, réessayez plus tard" },
    { status: 429, headers: { "Retry-After": String(retryAfter) } },
  );
}
