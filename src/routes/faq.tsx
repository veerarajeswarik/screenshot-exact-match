import { createFileRoute } from "@tanstack/react-router";

import { FaqPage } from "@/components/storefront/storefront-pages";
import { storefrontHead } from "@/lib/storefront-meta";

export const Route = createFileRoute("/faq")({
  head: () =>
    storefrontHead(
      "Frequently asked questions",
      "Answers about illustrative products, prices, payment and fulfilment in the demo storefront.",
    ),
  component: FaqPage,
});
