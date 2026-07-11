import { permanentRedirect } from "next/navigation";
import { routes } from "@/lib/routes";

// The collections hub is superseded by the entity root commercial hub.
export default function CollectionsHubRedirect() {
  permanentRedirect(routes.entityRoot());
}
