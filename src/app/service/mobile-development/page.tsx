import { pageMetadata } from "@/lib/metadata";
import Client from "./Client";

export const metadata = pageMetadata("Mobile app development", "Explore mobile app packages for e-commerce, learning and HR workflows. Discuss your iOS and Android requirements with StackPlus Studio.", "/service/mobile-development");

export default function Page() {
  return <Client />;
}
