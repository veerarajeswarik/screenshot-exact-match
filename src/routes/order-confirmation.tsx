import { createFileRoute } from "@tanstack/react-router";

import { OrderConfirmationPage } from "@/components/storefront/storefront-pages";
import { storefrontHead } from "@/lib/storefront-meta";

export const Route = createFileRoute("/order-confirmation")({
  head: () =>
    storefrontHead(
      "Demo order confirmation",
      "Your local demo order confirmation from Ravi Eversilver Mart.",
    ),
  component: OrderConfirmationPage,
});
