// Génère ADMIN_PASSWORD_HASH : node scripts/hash-password.mjs
// Le mot de passe est lu sur l'entrée standard pour ne pas finir dans l'historique du shell.
import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin, output: process.stderr });
const password = await rl.question("Mot de passe : ");
rl.close();

if (!password) {
  console.error("Mot de passe vide");
  process.exit(1);
}

const salt = randomBytes(16);
const hash = scryptSync(password, salt, 64);
console.log(`scrypt:${salt.toString("hex")}:${hash.toString("hex")}`);
