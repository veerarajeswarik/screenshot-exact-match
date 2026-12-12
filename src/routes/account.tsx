import { createFileRoute } from "@tanstack/react-router";

import { AccountPage } from "@/components/storefront/storefront-pages";
import { storefrontHead } from "@/lib/storefront-meta";

export const Route = createFileRoute("/account")({
  head: () =>
    storefrontHead(
      "Customer account",
      "Use the local demo account to review sample orders, reservations and saved addresses.",
    ),
  component: AccountPage,
});
