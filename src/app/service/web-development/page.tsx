import { pageMetadata } from "@/lib/metadata";
import Client from "./Client";

export const metadata = pageMetadata("Website development", "Compare website packages for company profiles, e-commerce, landing pages and web applications. Request a quote from StackPlus Studio.", "/service/web-development");

export default function Page() {
  return <Client />;
}
