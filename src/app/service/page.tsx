import { pageMetadata } from "@/lib/metadata";
import Client from "./Client";

export const metadata = pageMetadata("Digital product and design services", "Explore StackPlus Studio services: website and mobile development, AI chatbots, UI/UX design, logo and branding.", "/service");

export default function Page() {
  return <Client />;
}
