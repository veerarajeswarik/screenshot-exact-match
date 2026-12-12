import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/storefront/storefront-pages";
import { storefrontHead } from "@/lib/storefront-meta";

export const Route = createFileRoute("/about")({
  head: () =>
    storefrontHead(
      "About Ravi Eversilver Mart",
      "Customer storefront information for Ravi Eversilver Mart in Karur.",
    ),
  component: AboutPage,
});
