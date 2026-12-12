import { createFileRoute } from "@tanstack/react-router";

import { CheckoutPage } from "@/components/storefront/storefront-pages";
import { storefrontHead } from "@/lib/storefront-meta";

export const Route = createFileRoute("/checkout")({
  head: () =>
    storefrontHead(
      "Demo checkout",
      "Review a local demo order; no payment or delivery request is sent.",
    ),
  component: CheckoutPage,
});
