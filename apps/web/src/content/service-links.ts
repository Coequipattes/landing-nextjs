// Liste unique des pages de service, partagée par le menu, le pied de page, le
// formulaire de contact et la ligne de réassurance des pages de service.
export type ServiceLink = {
  slug: string;
  label: string;
  animal: "Chien et chat" | "Chien" | "Chat" | "Cheval";
  // Un fait déjà énoncé sur le site, repris en tête de page.
  reassurance: string;
};

export const serviceLinks: ServiceLink[] = [
  {
    slug: "garde-a-domicile-vannes",
    label: "Garde à domicile",
    animal: "Chien et chat",
    reassurance: "Pré-visite gratuite",
  },
  {
    slug: "visites-chien-vannes",
    label: "Visites à domicile (chien)",
    animal: "Chien",
    reassurance: "Pré-visite gratuite",
  },
  {
    slug: "promenade-chien-vannes",
    label: "Promenades de chien",
    animal: "Chien",
    reassurance: "Pré-visite gratuite",
  },
  {
    slug: "visites-chat-vannes",
    label: "Visites à domicile (chat)",
    animal: "Chat",
    reassurance: "Pré-visite gratuite",
  },
  {
    slug: "pension-chat-vannes",
    label: "Pension privative (chat)",
    animal: "Chat",
    reassurance: "Un seul chat à la fois",
  },
  {
    slug: "equitation-vannes",
    label: "Cours d'équitation",
    animal: "Cheval",
    reassurance: "Monitrice diplômée",
  },
];

export const HORSE_CARE_TOPIC = "Visites, soins ou concours (cheval)";
export const OTHER_TOPIC = "Autre question";

export const contactTopics = [
  ...serviceLinks.map((s) => s.label),
  HORSE_CARE_TOPIC,
  OTHER_TOPIC,
];

export function getServiceLink(slug?: string): ServiceLink | undefined {
  return serviceLinks.find((s) => s.slug === slug);
}
