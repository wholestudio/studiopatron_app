import type { Metadata } from "next";

import { CatalogPage } from "@/shared/components/layout/catalog-page";
import { routes } from "@/shared/constants/routes";
import { createPageMetadata } from "@/infra/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Career",
  path: routes.career,
});

export default function CareerPage() {
  return (
    <CatalogPage
      title="Career"
      description="Open roles will load from the CMS."
      breadcrumbs={[
        { name: "Home", path: routes.home },
        { name: "Career", path: routes.career },
      ]}
      emptyTitle="Careers"
      emptyDescription="This page is ready to receive CMS content. No roles have been published yet."
      showFilters={false}
    />
  );
}
