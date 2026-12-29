import { createStart, createMiddleware } from "@tanstack/react-start";
import { redirect } from "@tanstack/react-router";
import { jwtVerify } from "jose";
import { serverEnv } from "./lib/env.server";

const getSecret = () => new TextEncoder().encode(serverEnv.authSecret);

// Équivalent de l'ancien `proxy.ts` (middleware Next) : protège /admin/*
// (sauf /admin/login) en vérifiant le JWT du cookie `admin-session`.
const adminAuthMiddleware = createMiddleware().server(
  async ({ next, request }) => {
    const { pathname } = new URL(request.url);

    if (pathname.startsWith("/admin") && !pathname.startsWith("/admin/login")) {
      const cookie = request.headers.get("cookie") ?? "";
      const token = cookie
        .split(";")
        .map((c) => c.trim())
        .find((c) => c.startsWith("admin-session="))
        ?.slice("admin-session=".length);

      if (!token) {
        throw redirect({ to: "/admin/login" });
      }

      try {
        await jwtVerify(decodeURIComponent(token), getSecret());
      } catch {
        throw redirect({ to: "/admin/login" });
      }
    }

    return next();
  },
);

// Anciens liens courts remplacés par /s/<channel> : ils peuvent encore circuler
// (QR code imprimé, bio, signature), on les renvoie vers leur équivalent.
const LEGACY_SHORT_LINKS: Record<string, string> = {
  "/google": "/s/google-business",
  "/qr": "/s/qr/carte-visite",
  "/facebook": "/s/fb-bio",
  "/instagram": "/s/insta-bio",
  "/mail": "/s/mail-signature",
};

// Le HTML rendu contient les ids de route TanStack (`/_public/<page>`), que Google
// explore comme des URL : on les renvoie vers la vraie page.
const LAYOUT_PREFIX = /^\/_public(?=\/|$)/;

// Redirections 301 : anciens liens courts, ids de route `/_public/...`, et
// `/page/` vers `/page` (que le routeur ferait en 307, temporaire).
const permanentRedirectMiddleware = createMiddleware().server(
  async ({ next, request }) => {
    const { pathname, search } = new URL(request.url);
    // Un seul "/" en tête : `//hote/` deviendrait une redirection externe.
    const path = `/${pathname.replace(/^[/\\]+|\/+$/g, "")}`;
    const target =
      LEGACY_SHORT_LINKS[path] ??
      (LAYOUT_PREFIX.test(path)
        ? `/${path.replace(LAYOUT_PREFIX, "").replace(/^[/\\]+/, "")}`
        : pathname.endsWith("/")
          ? path
          : pathname);
    const isRead = request.method === "GET" || request.method === "HEAD";

    if (isRead && target !== pathname) {
      return new Response(null, {
        status: 301,
        headers: { Location: `${target}${search}` },
      });
    }

    return next();
  },
);

export const startInstance = createStart(() => ({
  requestMiddleware: [permanentRedirectMiddleware, adminAuthMiddleware],
}));
