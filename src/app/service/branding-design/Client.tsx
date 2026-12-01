import ServicePricingPage from "@/components/sections/ServicePricingPage";
import { brandingPricingTabs, brandingLifecycleData } from "@/data";

export default function BrandingPricingPage() {
  return <ServicePricingPage type="BRANDING" title="Branding Design" tabs={brandingPricingTabs} lifecycle={brandingLifecycleData} />;
}
