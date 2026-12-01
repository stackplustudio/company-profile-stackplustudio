import { pageMetadata } from "@/lib/metadata";
import Client from "./Client";

export const metadata = pageMetadata("UI/UX design services", "Explore research, wireframing and prototype design packages from StackPlus Studio.", "/service/ui-ux-design");

export default function Page() {
  return <Client />;
}
