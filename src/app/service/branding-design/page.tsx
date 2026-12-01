import { pageMetadata } from "@/lib/metadata";
import Client from "./Client";

export const metadata = pageMetadata("Logo and branding design", "Compare logo and social media design packages for your business from StackPlus Studio.", "/service/branding-design");

export default function Page() {
  return <Client />;
}
