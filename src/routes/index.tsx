import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/storefront/storefront-pages";
import { storefrontHead } from "@/lib/storefront-meta";

export const Route = createFileRoute("/")({
  head: () =>
    storefrontHead(
      "Kitchenware and home essentials in Karur",
      "Browse an illustrative collection of cookware, stainless-steel vessels and home essentials from Ravi Eversilver Mart.",
    ),
  component: HomePage,
});
