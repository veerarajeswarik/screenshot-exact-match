import { createFileRoute } from "@tanstack/react-router";

import { CartPage } from "@/components/storefront/storefront-pages";
import { storefrontHead } from "@/lib/storefront-meta";

export const Route = createFileRoute("/cart")({
  head: () =>
    storefrontHead(
      "Shopping cart",
      "Review quantities and illustrative totals in your Ravi Eversilver Mart demo cart.",
    ),
  component: CartPage,
});
