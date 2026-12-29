import type { ServicePageData } from "@/content/service-pages/types";

export function ServiceBreadcrumb({ data }: { data: ServicePageData }) {
  return (
    <nav aria-label="Fil d'Ariane" className="mb-5">
      <ol className="flex flex-wrap gap-x-2 text-sm text-muted-foreground">
        <li>
          <a href="/" className="transition-colors hover:text-primary">
            Accueil
          </a>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-foreground">
          {data.serviceSchema.name}
        </li>
      </ol>
    </nav>
  );
}
