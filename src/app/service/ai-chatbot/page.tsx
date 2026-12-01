import { pageMetadata } from "@/lib/metadata";
import Client from "./Client";

export const metadata = pageMetadata("AI chatbot development", "Explore AI chatbot packages for customer service, sales, knowledge assistants and workflow automation from StackPlus Studio.", "/service/ai-chatbot");

export default function Page() {
  return <Client />;
}
