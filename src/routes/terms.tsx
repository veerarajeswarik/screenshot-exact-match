import { createFileRoute } from "@tanstack/react-router";

import { TermsPage } from "@/components/storefront/storefront-pages";
import { storefrontHead } from "@/lib/storefront-meta";

export const Route = createFileRoute("/terms")({
  head: () =>
    storefrontHead(
      "Terms and conditions",
      "Demo-only product, stock, price and order terms for the Ravi Eversilver Mart storefront.",
    ),
  component: TermsPage,
});
