import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import AboutPreview from "@/components/sections/AboutPreview";
import Stats from "@/components/sections/Stats";
import Expertise from "@/components/sections/Expertise";
import WhyUs from "@/components/sections/WhyUs";
import WorkProcess from "@/components/sections/WorkProcess";
import Portfolio from "@/components/sections/Portfolio";
import CTA from "@/components/sections/CTA";

export const revalidate = 60;

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <AboutPreview>
        <Stats />
      </AboutPreview>
      <Expertise />
      <WhyUs />
      <WorkProcess />
      <Portfolio />
      <CTA />
    </>
  );
}
