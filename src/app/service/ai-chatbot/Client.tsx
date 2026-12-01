import ServicePricingPage from "@/components/sections/ServicePricingPage";
import { aiChatbotPricingTabs, aiChatbotLifecycleData } from "@/data";

export default function AiChatbotPricingPage() {
  return <ServicePricingPage type="AI_CHATBOT" title="AI ChatBot" tabs={aiChatbotPricingTabs} lifecycle={aiChatbotLifecycleData} />;
}
