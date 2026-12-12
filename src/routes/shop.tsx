import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { ShopPage } from "@/components/storefront/storefront-pages";
import { storefrontHead } from "@/lib/storefront-meta";

const shopSearch = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
});

export const Route = createFileRoute("/shop")({
  validateSearch: shopSearch,
  head: () =>
    storefrontHead(
      "Shop kitchenware",
      "Search and filter the illustrative Ravi Eversilver Mart cookware, vessel and home essentials catalogue.",
    ),
  component: ShopRoute,
});

function ShopRoute() {
  const search = Route.useSearch();
  return <ShopPage query={search.q} category={search.category} />;
}
