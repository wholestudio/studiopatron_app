import type { Metadata } from "next";

import { CatalogPage } from "@/shared/components/layout/catalog-page";
import { routes } from "@/shared/constants/routes";
import { createPageMetadata } from "@/infra/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Refer a Friend",
  path: routes.refer,
});

export default function ReferPage() {
  return (
    <CatalogPage
      title="Refer a Friend"
      description="Referral details will load from the CMS."
      breadcrumbs={[
        { name: "Home", path: routes.home },
        { name: "Refer a Friend", path: routes.refer },
      ]}
      emptyTitle="Refer a friend"
      emptyDescription="This page is ready to receive CMS content. No referral copy has been published yet."
      showFilters={false}
    />
  );
}
