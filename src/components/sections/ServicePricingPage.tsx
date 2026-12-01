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
  return <div className="min-h-screen pt-6 sm:pt-10">
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="service-title">
      <div className="mb-12 text-center">
        <p className="mb-4 text-sm font-semibold text-gray-600">Service packages</p>
        <h1 id="service-title" className="break-words text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl">{title}</h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-gray-600">Compare the scope of each package. Contact us for a quote based on your requirements.</p>
      </div>
      <PricingPlans type={type} title={title} tabs={tabs} initialPlans={initialPlans} />
    </section>
    <section className="mx-auto max-w-7xl border-t border-line px-4 py-12 sm:px-6 lg:px-8">
      <h2 className="mb-10 text-3xl font-bold text-ink-dark">Other services</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">{expertiseData.filter((s) => s.title !== title).map((s) => <ServiceCard key={s.title} title={s.title} desc={s.desc} />)}</div>
    </section>
    <section className="mx-auto max-w-7xl border-t border-line px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <h2 className="mb-12 text-4xl font-semibold tracking-tight text-primary sm:text-5xl">How we work</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">{lifecycle.map((item) => <div key={item.title} className="rounded-2xl border border-line bg-surface p-6 sm:p-8"><h3 className="mb-5 text-lg font-bold text-ink-dark">{item.title}</h3><p className="text-sm leading-relaxed text-gray-600">{item.desc}</p></div>)}</div>
    </section>
    <CTA />
  </div>;
}
