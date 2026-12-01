import { Compass, Eye, Layers, Target } from "lucide-react";
import LoadingImage from "@/components/ui/LoadingImage";

const missions = [
  "Develop visual identities that are ready to be applied across modern digital ecosystems.",
  "Deliver websites and digital products that are functional, scalable, and performance-driven.",
  "Integrate design and development into a single, efficient workflow.",
  "Become a strategic partner for businesses in their digital transformation and growth.",
];

export default function VisionMission() {
  return (
    <section className="border-y border-line bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="editorial-label mb-4">Vision & mission</p>
            <h2 className="max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-.05em] text-white sm:text-5xl lg:text-6xl">
              Clear direction. <span className="text-accent">Useful outcomes.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-ink md:col-span-4 md:justify-self-end">
            We bring design and technology together around a shared goal: digital work that serves people and supports the business behind it.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="relative min-h-[360px] overflow-hidden rounded-2xl border border-line bg-surface-alt sm:min-h-[460px] lg:col-span-5">
            <LoadingImage src="/images/area_diskusi3.jpeg" alt="StackPlus team discussing a digital product" sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent" aria-hidden="true" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="editorial-label mb-2">One connected practice</p>
              <p className="max-w-sm text-lg font-semibold leading-snug text-white">From the first question to the details users rely on.</p>
            </div>
          </div>

          <div className="grid gap-5 lg:col-span-7 lg:grid-rows-2">
            <article className="rounded-2xl border border-line bg-background p-6 sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent"><Eye size={19} aria-hidden="true" /></span>
                <div><p className="editorial-label mb-1">01 / Direction</p><h3 className="text-xl font-semibold text-white">Our vision</h3></div>
              </div>
              <p className="max-w-2xl text-sm leading-7 text-ink sm:text-base">
                To become a digital product studio that helps businesses build products that are relevant, well-structured, and sustainable in the modern era.
              </p>
            </article>

            <article className="rounded-2xl border border-line bg-background p-6 sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/15 text-primary"><Compass size={19} aria-hidden="true" /></span>
                <div><p className="editorial-label mb-1">02 / Practice</p><h3 className="text-xl font-semibold text-white">Our mission</h3></div>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2">
                {missions.map((item, index) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-ink">
                    <span className="mt-0.5 shrink-0 text-accent" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-xs text-ink">
                <span className="flex items-center gap-2"><Layers size={15} className="text-accent" aria-hidden="true" /> Connected design and development</span>
                <span className="flex items-center gap-2"><Target size={15} className="text-accent" aria-hidden="true" /> Work shaped around clear goals</span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
