import { createFileRoute } from "@tanstack/react-router";
import { COVERAGE } from "@/content/coverage";
import { servicePages } from "@/content/service-pages";
import { env } from "@/lib/env";

// /llms.txt — résumé structuré destiné aux crawlers IA (ChatGPT, Perplexity,
// Gemini…). Format Markdown conventionnel (llmstxt.org) : décrit l'entité, les
// services et les liens canoniques pour faciliter une citation exacte.
export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async () => {
        const baseUrl = env.siteUrl.replace(/\/$/, "");

        const serviceLinks = servicePages
          .map(
            (p) =>
              `- [${p.serviceSchema.name}](${baseUrl}/${p.slug}): ${p.metaDescription}`,
          )
          .join("\n");

        const otherCommunes = COVERAGE.communes.filter(
          (c) => c !== COVERAGE.city,
        );

        const text = `# Co'équi'pattes

> Garde d'animaux et cours d'équitation à Vannes (Morbihan, Bretagne). Manon Millot, monitrice d'équitation diplômée d'État et pet-sitter professionnelle assurée, membre de France Petsitters.

## À propos
- **Nom** : Co'équi'pattes (Manon Millot)
- **Activité** : visites à domicile (Manon passe de 15 min à 1 h), garde à domicile (Manon dort sur place), promenades, pension privative pour chat, cours d'équitation
- **Zone d'intervention** : ${COVERAGE.city} et ~${COVERAGE.radiusKm} km alentour — ${otherCommunes.join(", ")}
- **Adresse** : 4 rue Tamara de Lempicka, 56000 Vannes, France
- **Téléphone** : +33 7 66 74 43 37
- **E-mail** : ${env.contactEmail}
- **Avis** : 5/5 sur Google (avis vérifiés)
- **Engagements** : pré-visite gratuite, compte-rendu photo à chaque prestation, animaux jamais en cage, professionnelle diplômée et assurée

## Services
${serviceLinks}

## Liens
- [Accueil](${baseUrl})
- [Plan du site](${baseUrl}/sitemap.xml)
`;

        return new Response(text, {
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
      },
    },
  },
});
