import WhoWeAre from "@/components/sections/WhoWeAre";
import VisionMission from "@/components/sections/VisionMission";
import ValueSection from "@/components/sections/ValueSection";
import Team from "@/components/sections/Team";
import CTA from "@/components/sections/CTA";

import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("About our team, vision and values", "Meet the StackPlus Studio team and learn how we approach websites, mobile apps, AI chatbots, UI/UX and branding.", "/about");

export default function AboutPage() {
  return (
    <>
      <WhoWeAre />
      <VisionMission />
      <ValueSection />
      <Team />
      <CTA />
    </>
  );
}
