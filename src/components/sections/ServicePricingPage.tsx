import { ArrowRight } from "lucide-react";
import type { ServiceType } from "@/generated/prisma/enums";
import { getServicePlans } from "@/lib/queries";
import { expertiseData } from "@/data";
import ServiceCard from "@/components/ui/ServiceCard";
import PricingPlans from "@/components/ui/PricingPlans";
import CTA from "./CTA";

export default async function ServicePricingPage({ type, title, tabs, lifecycle }: {
  type: ServiceType; title: string; tabs: string[]; lifecycle: { title: string; desc: string }[];
}) {
  const plans = await getServicePlans(type, tabs[0]);
  const initialPlans = plans.map((p) => ({ id: p.id, name: p.name, description: p.description, is_pro: p.isPro, benefits: p.benefits, code_types: p.codeTypes, tech_tools: p.techTools }));

  return (
    <div className="min-h-screen pt-6 sm:pt-10">
      <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-20 lg:px-12" aria-labelledby="service-title">
        <header className="mb-10 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="editorial-label mb-4">Service / {title}</p>
            <h1 id="service-title" className="break-words text-5xl font-semibold leading-[.98] tracking-[-.06em] text-white sm:text-6xl lg:text-7xl">{title}</h1>
          </div>
          <p className="max-w-md text-sm leading-6 text-ink md:col-span-4 md:justify-self-end">
            Compare the scope of each package. Share your requirements with us for a quote shaped around the work.
          </p>
        </header>
        <div className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.15em] text-ink">
          <ArrowRight size={14} className="text-accent" aria-hidden="true" /> Choose a package
        </div>
        <PricingPlans type={type} title={title} tabs={tabs} initialPlans={initialPlans} />
      </section>

      <section className="border-y border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 grid gap-4 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8"><p className="editorial-label mb-3">More ways to work together</p><h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Other services</h2></div>
            <p className="max-w-md text-sm leading-6 text-ink md:col-span-4 md:justify-self-end">Explore another part of the StackPlus studio.</p>
          </div>
          <ul role="region" aria-label="Other StackPlus services" tabIndex={0} className="card-swipe hide-scrollbar grid grid-flow-col auto-cols-[minmax(280px,84vw)] gap-4 overflow-x-auto pb-5 md:grid-flow-row md:auto-cols-auto md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-3">
            {expertiseData.filter((s) => s.title !== title).map((s) => (
              <li key={s.title} className="min-w-0"><ServiceCard title={s.title} desc={s.desc} /></li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-ink sm:hidden">Swipe to explore other services</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mb-8 grid gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8"><p className="editorial-label mb-3">How we work</p><h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">A clear path from brief to handoff.</h2></div>
          <p className="max-w-md text-sm leading-6 text-ink md:col-span-4 md:justify-self-end">The stages adapt to the service, while scope and next steps stay visible throughout.</p>
        </div>
        <ul role="region" aria-label={`${title} project stages`} tabIndex={0} className="card-swipe hide-scrollbar grid grid-flow-col auto-cols-[minmax(260px,80vw)] gap-4 overflow-x-auto pb-5 md:grid-flow-row md:auto-cols-auto md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-4">
          {lifecycle.map((item, index) => (
            <li key={item.title} className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
              <p className="mb-8 text-xs font-bold text-accent">0{index + 1}</p>
              <h3 className="mb-3 text-base font-semibold leading-snug text-white">{item.title}</h3>
              <p className="text-sm leading-6 text-ink">{item.desc}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-ink sm:hidden">Swipe through the project stages</p>
      </section>
      <CTA />
    </div>
  );
}
