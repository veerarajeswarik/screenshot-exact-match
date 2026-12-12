import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/storefront/storefront-pages";
import { storefrontHead } from "@/lib/storefront-meta";

export const Route = createFileRoute("/contact")({
  head: () =>
    storefrontHead(
      "Contact Ravi Eversilver Mart",
      "Send a local demo inquiry; no message is sent to the store.",
    ),
  component: ContactPage,
});
