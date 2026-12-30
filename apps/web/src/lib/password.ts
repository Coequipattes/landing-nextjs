import {
  createHash,
  scrypt as scryptCallback,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(scryptCallback) as (
  password: string,
  salt: Buffer,
  length: number,
) => Promise<Buffer>;

// Formats acceptés pour ADMIN_PASSWORD_HASH :
// - `scrypt:<sel hex>:<hash hex>` (généré par scripts/hash-password.mjs)
// - SHA-256 hex, ancien format, le temps de régénérer le hash en production.
export async function matchesPasswordHash(
  password: string,
  storedHash: string,
): Promise<boolean> {
  const [scheme, salt, hash] = storedHash.split(":");

  if (scheme === "scrypt") {
    if (!salt || !hash) return false;
    const expected = Buffer.from(hash, "hex");
    if (expected.length !== 64) return false;
    const actual = await scrypt(password, Buffer.from(salt, "hex"), 64);
    return timingSafeEqual(actual, expected);
  }

  const expected = Buffer.from(storedHash, "hex");
  const actual = createHash("sha256").update(password).digest();
  return expected.length === actual.length && timingSafeEqual(actual, expected);
}
