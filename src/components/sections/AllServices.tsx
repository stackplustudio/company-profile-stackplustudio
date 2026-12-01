import { ArrowRight } from "lucide-react";
import { expertiseData } from "@/data";
import ServiceCard from "@/components/ui/ServiceCard";

export default function AllServices() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
      <header className="mb-10 grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="editorial-label mb-4">What we do</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[.98] tracking-[-.06em] text-white sm:text-6xl lg:text-7xl">
            Bring the right disciplines <span className="text-accent">into your next build.</span>
          </h1>
        </div>
        <p className="max-w-md text-sm leading-6 text-ink md:col-span-4 md:justify-self-end">
          Choose the discipline you need. We can shape a focused engagement or bring the right capabilities together around a larger product.
        </p>
      </header>

      <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.15em] text-ink">
        <ArrowRight size={14} className="text-accent" aria-hidden="true" /> Explore services
      </div>
      <ul role="region" aria-label="StackPlus services" tabIndex={0} className="card-swipe hide-scrollbar grid grid-flow-col auto-cols-[minmax(280px,84vw)] gap-4 overflow-x-auto pb-5 md:grid-flow-row md:auto-cols-auto md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-3">
        {expertiseData.map((item) => (
          <li key={item.title} className="min-w-0">
            <ServiceCard title={item.title} desc={item.desc} active={item.isActive} />
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-ink sm:hidden">Swipe to explore all five services</p>
    </section>
  );
}
