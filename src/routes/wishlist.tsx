import { createFileRoute } from "@tanstack/react-router";

import { WishlistPage } from "@/components/storefront/storefront-pages";
import { storefrontHead } from "@/lib/storefront-meta";

export const Route = createFileRoute("/wishlist")({
  head: () =>
    storefrontHead(
      "Saved kitchenware",
      "Review products saved in your Ravi Eversilver Mart demo wishlist.",
    ),
  component: WishlistPage,
});
