import { Facebook, Instagram } from "lucide-react";
import { COVERAGE } from "@/content/coverage";

const serviceLinks = [
  { slug: "visites-chien-vannes", label: "Visites à domicile (chien)" },
  { slug: "visites-chat-vannes", label: "Visites à domicile (chat)" },
  { slug: "promenade-chien-vannes", label: "Promenades de chien" },
  { slug: "garde-a-domicile-vannes", label: "Garde à domicile" },
  { slug: "pension-chat-vannes", label: "Pension pour chat" },
  { slug: "equitation-vannes", label: "Cours d'équitation" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/coequipattes/",
    Icon: Instagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/16y4rKuQPP/",
    Icon: Facebook,
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary py-16 text-center">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="font-display text-2xl font-bold text-primary mb-3">
          Co'équi'pattes
        </div>
        <p className="text-muted-foreground text-sm mb-6">
          Monitrice d'équitation & Pet-sitter · Vannes (56)
        </p>

        <div className="mb-10 flex justify-center gap-4">
          {socialLinks.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer me"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 text-primary transition-colors hover:bg-primary/10"
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </a>
          ))}
        </div>

        <div className="mb-10">
          <div className="text-[0.75rem] uppercase tracking-[3px] text-primary font-semibold mb-4">
            Mes services
          </div>
          <ul className="flex justify-center gap-x-6 gap-y-2 flex-wrap">
            {serviceLinks.map((s) => (
              <li key={s.slug}>
                <a
                  href={`/${s.slug}`}
                  className="text-muted-foreground text-sm hover:text-primary transition-colors"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-10">
          <div className="text-[0.75rem] uppercase tracking-[3px] text-primary font-semibold mb-4">
            Zones d&apos;intervention
          </div>
          <p className="text-muted-foreground text-sm max-w-[640px] mx-auto leading-relaxed">
            {COVERAGE.city} et alentours :{" "}
            {COVERAGE.communes.filter((c) => c !== COVERAGE.city).join(", ")} et
            communes voisines dans un rayon de {COVERAGE.radiusKm} km.
          </p>
        </div>

        <div className="text-muted-foreground text-xs space-y-2">
          <p>
            &copy; {new Date().getFullYear()} Co'équi'pattes — Manon Millot —
            Tous droits réservés
          </p>
          <p className="text-muted-foreground/70">
            Entreprise individuelle — SIRET 90417432300025 — 4 rue Tamara de
            Lempicka, 56000 Vannes
            <br />
            TVA non applicable — article 293 B du CGI · Assurance : Abeille
            Assurances · Membre de France Petsitters
          </p>
        </div>
      </div>
    </footer>
  );
}
