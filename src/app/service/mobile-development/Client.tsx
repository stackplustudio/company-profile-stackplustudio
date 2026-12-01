import ServicePricingPage from "@/components/sections/ServicePricingPage";
import { mobileDevPricingTabs, lifecycleData } from "@/data";

export default function MobileDevPricingPage() {
  return <ServicePricingPage type="MOBILE_DEVELOPMENT" title="Mobile Development" tabs={mobileDevPricingTabs} lifecycle={lifecycleData} />;
}
