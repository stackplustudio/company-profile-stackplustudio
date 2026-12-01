import ServicePricingPage from "@/components/sections/ServicePricingPage";
import { uiUxLifecycleData } from "@/data";

export default function UiUxPricingPage() {
  return <ServicePricingPage type="UI_UX_DESIGN" title="UI/UX Design" tabs={[]} lifecycle={uiUxLifecycleData} />;
}
