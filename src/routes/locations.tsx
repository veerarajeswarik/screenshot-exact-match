import { createFileRoute } from "@tanstack/react-router";

import { LocationsPage } from "@/components/storefront/storefront-pages";
import { storefrontHead } from "@/lib/storefront-meta";

export const Route = createFileRoute("/locations")({
  head: () =>
    storefrontHead(
      "Store location",
      "Ravi Eversilver Mart location information in Karur, Tamil Nadu.",
    ),
  component: LocationsPage,
});
