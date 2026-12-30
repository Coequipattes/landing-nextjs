import { createFileRoute } from "@tanstack/react-router";
import { createSession, destroySession, verifyPassword } from "@/lib/auth";
import { serverEnv } from "@/lib/env.server";
import { clientIp, createRateLimiter, tooManyRequests } from "@/lib/rate-limit";

const loginLimiter = createRateLimiter({ limit: 10, windowMs: 15 * 60_000 });

export const Route = createFileRoute("/api/admin/auth")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const ip = clientIp(request);
        const retryAfter = loginLimiter.consume(ip);
        if (retryAfter) return tooManyRequests(retryAfter);

        const body = await request.json().catch(() => null);
        const email = body?.email;
        const password = body?.password;

        if (typeof password !== "string" || email !== serverEnv.adminEmail) {
          return Response.json(
            { error: "Identifiants invalides" },
            { status: 401 },
          );
        }

        const valid = await verifyPassword(password);
        if (!valid) {
          return Response.json(
            { error: "Identifiants invalides" },
            { status: 401 },
          );
        }

        loginLimiter.reset(ip);
        await createSession();
        return Response.json({ success: true });
      },

      DELETE: async () => {
        await destroySession();
        return Response.json({ success: true });
      },
    },
  },
});
