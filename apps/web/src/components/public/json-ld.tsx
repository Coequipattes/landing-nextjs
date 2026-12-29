import { COVERAGE } from "@/content/coverage";
import { servicePages } from "@/content/service-pages";
import { env } from "@/lib/env";
import {
  areaServed,
  BUSINESS_ID,
  serializeJsonLd,
  serviceNode,
  WEBSITE_ID,
} from "@/lib/structured-data";

// Coordonnées de la fiche Google Business Profile (lien Maps ci-dessous).
const GEO = {
  "@type": "GeoCoordinates",
  latitude: 47.6511909,
  longitude: -2.7881625,
};

// Profils externes de la même entité (signal d'entité fort pour le SEO/AEO).
// Ajouter ici la fiche Google Business Profile, l'Instagram, le Facebook dès
// qu'ils existent — les moteurs de réponse (ChatGPT, Perplexity, Gemini)
// s'appuient sur ces liens pour reconnaître et citer l'entreprise.
const SAME_AS = [
  "https://blooming-pets.com/pet-sitter-vannes-56000-25030-manon/",
  "https://www.instagram.com/coequipattes/",
  "https://www.facebook.com/share/16y4rKuQPP/",
  "https://www.google.com/maps/place/Co'équi'pattes+-+Manon+Millot/@47.6511945,-2.7907428,17z/data=!3m1!4b1!4m6!3m5!1s0x8d379f2d05cd371b:0x9fff2b61ca363c6e!8m2!3d47.6511909!4d-2.7881625!16s%2Fg%2F11ml9ymg3j",
  "https://www.rover.com/members/manon-m-pet-sitter-pro-amoureuse-des-animaux/",
];

// Pas de Review/AggregateRating ici : Google exclut des étoiles les avis qu'une
// entreprise publie sur elle-même et interdit de baliser des avis agrégés
// depuis un autre site (ici, Google). Ils restent affichés en HTML.
// https://developers.google.com/search/docs/appearance/structured-data/review-snippet
export function JsonLd() {
  const siteUrl = env.siteUrl;

  const graph = [
    {
      "@type": "LocalBusiness",
      "@id": BUSINESS_ID,
      name: "Co'équi'pattes",
      legalName: "Co'équi'pattes — Manon Millot",
      description:
        "Monitrice d'équitation diplômée et pet-sitter professionnelle à Vannes. Cours d'équitation personnalisés, visites et garde de chien et de chat à domicile, promenades et pension privative pour chat.",
      url: siteUrl,
      telephone: "+33766744337",
      email: env.contactEmail,
      image: [
        `${siteUrl}/opengraph-image`,
        `${siteUrl}/assets/garde_chien_domicile_2.webp`,
      ],
      logo: `${siteUrl}/logo/logo_rose.png`,
      priceRange: "€",
      currenciesAccepted: "EUR",
      paymentAccepted: "Espèces, Virement, Chèque",
      identifier: {
        "@type": "PropertyValue",
        propertyID: "SIRET",
        value: "90417432300025",
      },
      sameAs: SAME_AS,
      knowsAbout: [
        "Garde de chien",
        "Garde de chat",
        "Pet-sitting à domicile",
        "Promenade de chien",
        "Pension privative pour chat",
        "Cours d'équitation",
        "Travail de cheval",
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "4 rue Tamara de Lempicka",
        addressLocality: "Vannes",
        postalCode: "56000",
        addressRegion: "Bretagne",
        addressCountry: "FR",
      },
      geo: GEO,
      areaServed: [
        ...areaServed(),
        { "@type": "AdministrativeArea", name: "Morbihan" },
      ],
      serviceArea: {
        "@type": "GeoCircle",
        geoMidpoint: GEO,
        geoRadius: COVERAGE.radiusKm * 1000,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "08:00",
          closes: "20:00",
        },
      ],
      founder: {
        "@type": "Person",
        name: "Manon Millot",
        jobTitle: "Monitrice d'équitation diplômée & pet-sitter",
        description:
          "Monitrice d'équitation diplômée d'État et pet-sitter professionnelle à Vannes, assurée et membre de France Petsitters.",
        knowsAbout: [
          "Équitation",
          "Comportement équin",
          "Garde d'animaux",
          "Bien-être animal",
        ],
      },
      memberOf: { "@type": "Organization", name: "France Petsitters" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services Co'équi'pattes",
        itemListElement: servicePages.map((page) => {
          const { offers, ...service } = serviceNode(page);
          return { ...offers, itemOffered: service };
        }),
      },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: siteUrl,
      name: "Co'équi'pattes",
      inLanguage: "fr-FR",
      publisher: { "@id": BUSINESS_ID },
    },
  ];

  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD payload escaped with < — matches src/components/public/service-page/service-json-ld.tsx pattern.
      dangerouslySetInnerHTML={{
        __html: serializeJsonLd(graph),
      }}
    />
  );
}
