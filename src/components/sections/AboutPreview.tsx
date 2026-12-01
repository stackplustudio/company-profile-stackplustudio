import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Check } from "lucide-react";

const PILLARS = [
  "Stack-based product architecture from discovery to release",
  "Design and engineering integrated in one team",
  "Clear scope, milestones, and deliverables agreed upfront",
];

export default function AboutPreview({ children }: { children?: React.ReactNode }) {
  return (
    <section id="about" className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-6">
          <div className="relative mr-[12%] aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface">
            <Image src="/images/areakerja_landscape.jpeg" alt="StackPlus Studio team working together" fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
          </div>
          <div className="relative -mt-[16%] ml-[34%] aspect-[4/3] overflow-hidden rounded-2xl border-4 border-background bg-surface sm:ml-[38%]">
            <Image src="/images/area_diskusi2.jpeg" alt="StackPlus Studio discussing a product design" fill sizes="(min-width: 1024px) 30vw, 70vw" className="object-cover" />
          </div>
          <p className="absolute bottom-3 left-0 hidden max-w-[30%] text-xs leading-5 text-ink sm:block">A close working rhythm keeps decisions and delivery connected.</p>
        </div>
        <div className="lg:col-span-6">
          <p className="editorial-label mb-4">The StackPlus approach</p>
          <h2 className="max-w-2xl text-4xl font-semibold leading-[1.05] tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">Structured design. Thoughtful engineering.</h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-ink">We apply stack-based thinking to structure every project in clear layers, creating websites, mobile apps, and AI systems that are functional and maintainable.</p>
          <ul className="mt-7 space-y-3 border-t border-line pt-6">{PILLARS.map((item, i) => <li key={item} className="flex items-start gap-3 text-sm leading-6 text-white"><span className="mt-0.5 text-xs font-bold text-accent">0{i + 1}</span><Check size={16} aria-hidden="true" className="mt-1 shrink-0 text-accent" /><span>{item}</span></li>)}</ul>
          <Link href="/about" className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-white underline decoration-accent underline-offset-4 hover:text-accent">Meet the team <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
      </div>
      {children && <div className="mt-16 border-t border-line pt-8 sm:mt-20 sm:pt-10">{children}</div>}
    </section>
  );
}
