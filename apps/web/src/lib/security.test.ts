import { createHash, scryptSync } from "node:crypto";
import { afterEach, describe, expect, it, vi } from "vitest";
import { matchesPasswordHash } from "./password";
import { clientIp, createRateLimiter } from "./rate-limit";

afterEach(() => vi.useRealTimers());

describe("matchesPasswordHash", () => {
  const salt = Buffer.from("00112233445566778899aabbccddeeff", "hex");
  const scryptHash = `scrypt:${salt.toString("hex")}:${scryptSync("secret", salt, 64).toString("hex")}`;
  const legacyHash = createHash("sha256").update("secret").digest("hex");

  it.each([scryptHash, legacyHash])("vérifie %s", async (hash) => {
    expect(await matchesPasswordHash("secret", hash)).toBe(true);
    expect(await matchesPasswordHash("autre", hash)).toBe(false);
  });

  it.each(["", "scrypt:", "scrypt:00:", "scrypt:00:ab", "nimporte"])(
    "refuse le hash mal formé %j",
    async (hash) => {
      expect(await matchesPasswordHash("secret", hash)).toBe(false);
    },
  );
});

describe("createRateLimiter", () => {
  it("bloque au-delà de la limite, par clé, puis rouvre", () => {
    vi.useFakeTimers();
    const limiter = createRateLimiter({ limit: 2, windowMs: 10_000 });
    expect(limiter.consume("a")).toBe(0);
    expect(limiter.consume("a")).toBe(0);
    expect(limiter.consume("a")).toBe(10);
    expect(limiter.consume("b")).toBe(0);
    vi.advanceTimersByTime(10_000);
    expect(limiter.consume("a")).toBe(0);
  });
});

describe("clientIp", () => {
  it("ignore les valeurs envoyées par le client", () => {
    const request = new Request("http://localhost", {
      headers: { "x-forwarded-for": "1.1.1.1, 2.2.2.2" },
    });
    expect(clientIp(request)).toBe("2.2.2.2");
  });
});
