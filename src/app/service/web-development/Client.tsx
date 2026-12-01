import ServicePricingPage from "@/components/sections/ServicePricingPage";
import { webDevPricingTabs, lifecycleData } from "@/data";

export default function WebDevPricingPage() {
  return <ServicePricingPage type="WEB_DEVELOPMENT" title="Web Development" tabs={webDevPricingTabs} lifecycle={lifecycleData} />;
}
