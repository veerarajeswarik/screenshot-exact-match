import { createFileRoute } from "@tanstack/react-router";

import { PrivacyPage } from "@/components/storefront/storefront-pages";
import { storefrontHead } from "@/lib/storefront-meta";

export const Route = createFileRoute("/privacy")({
  head: () =>
    storefrontHead(
      "Privacy information",
      "Demo data handling information for the Ravi Eversilver Mart storefront.",
    ),
  component: PrivacyPage,
});
