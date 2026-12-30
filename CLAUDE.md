# Co'équi'pattes — landing (monorepo)

> Décisions structurantes du projet. **À tenir à jour à chaque décision durable.**

## Architecture
- Monorepo pnpm : `apps/web` (**TanStack Start**, React 19, Vite 8, Tailwind v4, file-router) + `packages/ui` (`@coequipattes/ui`, design system).
- **Design system = shadcn/ui.** Tokens = source unique dans `packages/ui/src/styles/globals.css` ; `apps/web/src/styles.css` importe `@coequipattes/ui/globals.css` (+ les polices via `@import`).
- Ajouter un composant : `cd apps/web && pnpm dlx shadcn@latest add <x>` (routé vers `packages/ui` via `components.json`).
- Composants DS existants : `Button`, `ToggleChip`, `Select`, `NativeSelect`. Importer via `@coequipattes/ui/components/<x>`.
- Routes : file-based dans `apps/web/src/routes/` (layout pathless `_public` pour Nav/Footer/JsonLd ; `admin/` séparé). Régénérer l'arbre : `pnpm --filter web generate-routes`.
- Avant un changement TanStack (Router/Start/Vite/server fn/route) : `pnpm dlx @tanstack/intent list` puis `... load <pkg>#<skill>` — suivre la guidance shippée plutôt que deviner.

## Migration Next.js → TanStack Start (2026-07-06, branche `migrate/tanstack-start`)
- Migré de **Next 16 App Router** vers TanStack Start. Scaffold via `npx @tanstack/cli@latest create` (flag `--tailwind` déprécié/ignoré, Tailwind activé d'office). Skills Intent chargées : `lifecycle/migrate-from-nextjs`, `execution-model`, `server-functions`, `server-routes`, `ssr`.
- Remplacements : App Router→file-router · API routes→server routes (`server.handlers`) · middleware `proxy.ts`→`src/start.ts` · `next/link`→`Link to`/`<a>` · `next/image`→`<img>` · `next/navigation`→`useNavigate`/`useLocation` · `next/font`→`@import` CSS · `metadata`→`head()` · `next/og`→`@vercel/og` · data loading→`loader` + `createServerFn`.
- **Env** : vars publiques `NEXT_PUBLIC_*`→`VITE_*` (lues via `import.meta.env`, `src/lib/env.ts`) ; secrets serveur inchangés (`process.env`, `src/lib/env.server.ts`). **Loaders isomorphes** → tout accès fs/env/secret DANS un `createServerFn`, jamais nu dans un loader.
- Redirections 301 de l'ex-`next.config.ts` → routes `beforeLoad` + `redirect({statusCode:301})` (`/garde-{chien,chat}-vannes` → `/visites-...`).
- Validé : `typecheck` + `build` + runtime (serveur Nitro + image Docker) verts.

## SEO technique
- **Indexation** : `__root.tsx` est en `noindex` par défaut (404, admin) ; le layout `_public` passe en `index`. Une page à indexer va donc sous `_public/`.
- **Head** : passer par `pageHead()` / `serviceHead()` (`src/lib/service-head.ts`), qui posent title, description, canonical, OG et Twitter ensemble.
- **JSON-LD** : prix dérivés de `content/pricing-data.ts` via `src/lib/structured-data.ts`, jamais en dur. Pas de `Review`/`AggregateRating` : Google exclut des étoiles les avis publiés par l'entreprise sur elle-même et interdit d'agréger ceux d'un autre site.
- **Sitemap** : pas de `lastmod` tant qu'aucune vraie date de modification n'est suivie.
- **Redirections 301** des anciens liens courts (`/qr`, `/google`...), du slash final et des ids de route `/_public/...` (présents dans le HTML SSR, donc explorés par Google) : `src/start.ts`.

## Vocabulaire des services
- **Visite** = Manon passe chez le client, puis repart. **Garde** = Manon s'installe et dort chez le client. Ne jamais appeler une visite « garde », même pour viser une requête : seule la page `garde-a-domicile-vannes` cible « garde de chien / chat ».

## Marque & design → voir `packages/ui/BRAND.md` (north-star)
- **Mood** : chaleureux, rassurant, doux, personnel/artisanal, soigné. But : **« rassurer, pas impressionner »**.
- **Direction visuelle : clair chaleureux** (DA de Manon : fond beige `#f8ecea`, rose `#e85b79`, texte brun). Virage depuis l'ancien dark-first néon. **Rose = accent signature unique** (pas de terracotta/caramel — c'est le cliché AI à éviter).
- **Budget motion sobre** : hover = couleur/opacité douce 150-200 ms. **Zéro** saut (`-translate-y`), scale, rotation, glow néon.
- Typo (DA de Manon) : **DM Serif Display** (titres, graisse 400 uniquement) / **Inter** (texte). Mots manuscrits = écriture de Manon tracée en SVG (`Handwriting` + `src/content/handwriting.ts`, voir `BRAND.md`), pas de police manuscrite.
- **Grille & rythme** : `px-6` sur la section, contenu `max-w-[1200px]` à l'intérieur (nav, hero et sections partagent le même bord gauche) ; sections `py-16 md:py-25`. Titres de cartes et d'étapes en `font-display`.
- **Cartes cliquables** (`ServiceCard`, `InfoCard`) : le lien couvre toute la carte (`after:absolute after:inset-0`), ne pas y imbriquer d'autre lien.
- Migrer les couleurs en dur (`bg-black-card`, `text-white`, `bg-black`) vers les tokens sémantiques (`bg-card`, `text-foreground`, `bg-background`) pour que les sections suivent le thème.

## Transitions entre pages
- **Cross-document view transitions** natives (`@view-transition` dans `styles.css`), sans librairie : les liens entre pages restent de vrais chargements (`<a>`, logo en `reloadDocument`). Ne pas activer `defaultViewTransition` du routeur : il s'appliquerait aussi aux ancres (`#contact`).
- `src/lib/page-transitions.js` (inliné dans le `<head>`) relie la carte cliquée (`data-transition-card`) à la photo du service (`data-transition-photo`). Un seul élément visible porte le nom `service-photo`, un doublon annule la transition.
- Le même script pose une clé d'historique après un clic sur une ancre : sans elle, le routeur ne retrouve pas la position au retour arrière et renvoie à l'ancre.
- 350 ms max, désactivé par `prefers-reduced-motion`. C'est la seule exception au « zéro déplacement » du budget motion.

## Parcours de contact
- `src/content/service-links.ts` = liste unique des pages de service (menu, footer, sujets du formulaire). Ajouter une page de service = l'ajouter ici aussi.
- Les cartes de tarif préremplissent le formulaire via `requestContact()` (`src/lib/contact-request.ts`).
- **Resend ne lève pas d'exception** : toujours lire `error` dans sa réponse, sinon un envoi refusé s'affiche comme réussi.

## Sécurité
- **Avis** : les pages publiques passent par `getVisibleReviews()`. Tout ce que renvoie un loader est lisible dans le HTML.
- **Server functions admin** : elles ont leur propre URL, hors de `/admin` : appeler `verifySession()` dans le handler, le middleware de `src/start.ts` ne suffit pas.
- **`ADMIN_PASSWORD_HASH`** : `scrypt:<sel>:<hash>`, généré par `apps/web/scripts/hash-password.mjs`. L'ancien SHA-256 est encore accepté, à retirer de `src/lib/password.ts` une fois le hash régénéré en production.
- **Déconnexion** = révocation de toutes les sessions admin (`src/data/session.json`, sur le volume).
- **Limites d'essais** (`src/lib/rate-limit.ts`) : en mémoire, par IP (dernière valeur de `X-Forwarded-For`, posée par Caddy). À revoir si le site passe à plusieurs conteneurs ou derrière un CDN.
- En-têtes de sécurité : `routeRules` dans `vite.config.ts`.

## Admin
- **Doit marcher au téléphone** : vérifier chaque page `/admin` à 360 px (aucun défilement horizontal, cibles de 44 px, champs en `text-base`). Menu en onglets en haut, colonne à gauche dès `md`.
- Appels API : `adminFetch()` (`src/lib/admin-api.ts`) dans `attempt()` (`useAdminAction`, `components/admin/notice.tsx`), jamais `fetch` nu : un échec doit s'afficher, et une session expirée renvoie à la connexion.
- Photos envoyées : garder `autoOrient()` avant le réencodage, sinon les photos prises à la verticale au téléphone s'affichent couchées.

## Performance & accessibilité
- **Contraste AA obligatoire, une exception** : le rose de Manon, `--rose` (#e85b79), sert au logo, aux icônes, aux boutons (texte blanc, 3.4:1) et aux grands titres (≥ 24px, 2.9:1 sur le beige). Choix assumé (2026-12-30), ne pas l'étendre au petit texte. Petits textes roses = `--rose-deep` (#be2467, via `primary`), 4.5:1 sur blanc, beige, surface-2 et blush : ne pas l'éclaircir sans revérifier ces fonds. Contour des champs = `--field` (3:1).
- **Polices auto-hébergées** via `@fontsource*` (plus de Google Fonts). DM Serif Display et Inter préchargées dans `__root.tsx`, polices de repli recalées dans `styles.css`.
- **Photos des pages** : passer par `ResponsiveImage` ; après ajout/remplacement d'une photo, `pnpm --filter web images` régénère `public/assets/responsive/` + `src/content/responsive-images.ts`.
- **Cache** (`vite.config.ts`) : build Vite dans `/_build/` (haché, `immutable`), `/assets/` et `/logo/` = 7 jours, donc **renommer** un fichier remplacé. JS/CSS précompressés en br/gzip ; le HTML SSR, lui, doit être compressé par Caddy (`encode zstd gzip`).
- Pages publiques : `NativeSelect` plutôt que `Select` (Radix, ~70 Ko de JS).
- Animations : `prefers-reduced-motion` géré globalement dans `styles.css` ; tout mouvement continu doit pouvoir être mis en pause.

## Déploiement
- **Build & serve** : `pnpm build` (Vite) → serveur Node autonome Nitro `apps/web/.output/server/index.mjs`. `pnpm --filter web start` = `node .output/server/index.mjs` (remplace l'ex `output: standalone` + `next start`). Preset Nitro dans `apps/web/vite.config.ts`.
- **Docker** : `Dockerfile` + `docker-compose.yml` migrés vers TanStack (build args `VITE_*`, runner sur `.output`, `CMD node .output/server/index.mjs`). Image build + run **testés OK** (docker build + smoke HTTP 200/301/307).
- **Reverse-proxy (Caddy `infra-caddy`)** : pendant le SSR, TanStack Start rappelle ses server functions via un `fetch` sur l'**origine de la requête** (`Host`), reconstruite en URL absolue. Caddy proxie `coequipattes.fr` → `site-coequipattes-web-1:3000` et **préserve `Host` + pose `X-Forwarded-Proto` par défaut** → correct sans réglage. Le conteneur (réseau `infra-net`) atteint `https://coequipattes.fr` en ~70 ms (hairpin vérifié) → self-fetch OK en prod. **Aucun changement Caddy/Docker requis.** (Le 500 `ECONNREFUSED` ne survient qu'en test local si port externe ≠ interne — artefact, pas un cas prod.) Option de robustesse : `extra_hosts` (compose) mappant `coequipattes.fr` sur Caddy interne pour éviter le hairpin — non nécessaire ici.
- Volumes (compose) : `src/data` (reviews/gallery JSON, lus/écrits via `process.cwd()`) et `public/uploads/gallery` (uploads runtime) → WORKDIR conteneur = `/app`.
- **Auto-seed des volumes** (`docker-entrypoint.sh`) : un bind mount vide (premier `docker compose up`, aucune action manuelle requise côté hôte) masque les données initiales copiées dans l'image. L'entrypoint tourne en root, copie `reviews.json`/`gallery.json`/les photos depuis `/app/.seed/` **uniquement si absents** (idempotent — ne touche jamais à des données déjà présentes/modifiées), `chown` les points de montage, puis passe la main à l'utilisateur `site` via `su-exec`. Testé : volume vide → seed + HTTP 200 ; redémarrage avec données déjà modifiées → aucun écrasement.
- Le service `cron` (compose) n'a **aucun volume monté** — il appelle uniquement `GET http://web:3000/api/admin/reviews` en HTTP ; c'est le conteneur `web` qui lit/écrit sur son propre volume. Pas de partage de volume à gérer entre les deux services.
- `DEPLOY_TODO.md` : notes historiques du passage en monorepo (chemins mis à jour ici).

## Versions & mises à jour
- **Runtime = Node 26 LTS**, version exacte dans `Dockerfile` (correctifs de sécurité = monter ce tag, puis reconstruire l'image). **Pas Bun** (testé le 2026-12-29, Bun 1.5.0) : le build démarre mais toutes les pages répondent 500, car les paquets copiés par Nitro (`react-dom/server`, `@vercel/og`) ne contiennent pas les fichiers que Bun charge.
- Plus de `latest` dans les `package.json` : versions `^`, montées avec `pnpm update -r --latest`, puis `pnpm audit`.
- `packages/ui` reste en **TypeScript 6** : `tsup` ne génère pas les `.d.ts` avec TypeScript 7 (utilisé par `apps/web`).
- `overrides` dans `pnpm-workspace.yaml` = correctifs de sécurité de dépendances indirectes, à retirer quand `pnpm audit` reste vide sans eux.
- **Images Satori** (`@vercel/og` ≥ 1) : le défaut est `content-box`, donc mettre `boxSizing: "border-box"` sur tout bloc de taille fixe avec `padding` ou `border`. Comparer les images avant/après chaque montée.
- lucide-react 1.x n'a plus de logos de marques : `components/public/brand-icons.tsx`.

## Ne pas toucher
- Gradients des routes OG/print (`opengraph-image.tsx`, `og-service/$slug/opengraph-image.tsx`, `post-parrainage-d.tsx`) : rendu Satori intentionnel, pas du slop.
