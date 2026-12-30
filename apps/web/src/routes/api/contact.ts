import { createFileRoute } from "@tanstack/react-router";
import { clientIp, createRateLimiter, tooManyRequests } from "@/lib/rate-limit";
import { sendContactEmail } from "@/lib/resend";

const contactLimiter = createRateLimiter({ limit: 5, windowMs: 10 * 60_000 });

const MAX_LENGTH = {
  name: 200,
  email: 320,
  phone: 50,
  subject: 300,
  message: 10_000,
};

function isValidField(value: unknown, maxLength: number) {
  return (
    value == null || (typeof value === "string" && value.length <= maxLength)
  );
}

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const retryAfter = contactLimiter.consume(clientIp(request));
        if (retryAfter) return tooManyRequests(retryAfter);

        const body = (await request.json().catch(() => null)) ?? {};
        const { name, email, phone, subject, message } = body;

        if (!name || !email || !message) {
          return Response.json(
            { error: "Champs requis manquants" },
            { status: 400 },
          );
        }

        const fields = { name, email, phone, subject, message };
        const valid = Object.entries(MAX_LENGTH).every(([key, max]) =>
          isValidField(fields[key as keyof typeof fields], max),
        );
        if (!valid) {
          return Response.json({ error: "Champs invalides" }, { status: 400 });
        }

        try {
          await sendContactEmail({
            name,
            email,
            phone,
            subject: subject || "Contact",
            message,
          });
          return Response.json({ success: true });
        } catch (error) {
          console.error("Envoi du formulaire de contact impossible", error);
          return Response.json(
            { error: "Erreur lors de l'envoi" },
            { status: 500 },
          );
        }
      },
    },
  },
});
