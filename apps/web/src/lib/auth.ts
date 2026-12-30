import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { SignJWT, jwtVerify } from "jose";
import {
  getCookie,
  setCookie,
  deleteCookie,
} from "@tanstack/react-start/server";
import { serverEnv } from "./env.server";
import { matchesPasswordHash } from "./password";

const getSecret = () => new TextEncoder().encode(serverEnv.authSecret);
const COOKIE_NAME = "admin-session";

// Date de la dernière déconnexion : toute session ouverte avant est refusée,
// même si son cookie a été copié. Sur le volume, pour survivre aux redémarrages.
const REVOCATION_PATH = path.join(process.cwd(), "src/data/session.json");

async function getRevokedBefore(): Promise<number> {
  try {
    return JSON.parse(await readFile(REVOCATION_PATH, "utf-8")).revokedBefore;
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return 0;
    throw err;
  }
}

async function isValidToken(token: string): Promise<boolean> {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    const openedAt =
      typeof payload.openedAt === "number"
        ? payload.openedAt
        : (payload.iat ?? 0) * 1000;
    return openedAt > (await getRevokedBefore());
  } catch {
    return false;
  }
}

export async function createSession() {
  const token = await new SignJWT({ role: "admin", openedAt: Date.now() })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .setIssuedAt()
    .sign(getSecret());

  setCookie(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  });
}

export async function verifySession(): Promise<boolean> {
  const token = getCookie(COOKIE_NAME);
  return token ? isValidToken(token) : false;
}

export async function destroySession() {
  // Seule une session valide peut déconnecter les autres.
  if (await verifySession()) {
    await writeFile(
      REVOCATION_PATH,
      JSON.stringify({ revokedBefore: Date.now() }),
    );
  }
  deleteCookie(COOKIE_NAME);
}

export async function verifyPassword(password: string): Promise<boolean> {
  return matchesPasswordHash(password, serverEnv.adminPasswordHash);
}
