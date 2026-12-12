import { createFileRoute } from "@tanstack/react-router";

import { ProductPage } from "@/components/storefront/storefront-pages";
import { storefrontHead } from "@/lib/storefront-meta";

export const Route = createFileRoute("/product/$slug")({
  head: () =>
    storefrontHead(
      "Kitchenware product details",
      "View product details, specifications and demo availability for Ravi Eversilver Mart kitchenware.",
    ),
  component: ProductRoute,
});

function ProductRoute() {
  const { slug } = Route.useParams();
  return <ProductPage slug={slug} />;
}
