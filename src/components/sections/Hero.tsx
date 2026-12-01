import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { getLatestPortfolios } from "@/lib/queries";
import { portfolioCategoryLabel } from "@/lib/categories";
import { expertiseData } from "@/data";
import { SITE } from "@/lib/site";
import HeroShowcase from "./HeroShowcase";

export default async function Hero() {
  const latest = await getLatestPortfolios(12);
  const projects = latest.map((p) => ({ id: p.id, slug: p.slug, title: p.title, category: portfolioCategoryLabel(p.category), year: p.year, image: p.images[0] ?? null }));

  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-12 sm:px-8 sm:pb-20 lg:px-12 lg:pt-16">
      <div className="mx-auto max-w-5xl text-center">
        <p className="editorial-label mb-6">StackPlus Studio · Design &amp; Development</p>
        <h1 className="text-balance text-5xl font-semibold leading-[0.98] tracking-[-0.065em] text-white sm:text-6xl md:text-7xl lg:text-[6.5rem]">
          Build digital products<br className="hidden sm:block" /> that <span className="text-accent">actually work.</span>
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-pretty text-base leading-7 text-ink sm:text-lg sm:leading-8">
          Websites, mobile apps, AI chatbots, and product design built by one focused team from initial scope to launch.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="#contact" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-background transition-colors hover:bg-white">Start a project <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link href="/service" className="inline-flex min-h-12 items-center rounded-full border border-line px-6 py-3 text-sm font-bold text-white transition-colors hover:border-white">Explore our services</Link>
        </div>
        <p className="mt-5 text-sm text-ink">Prefer a live call? <a href={SITE.calendly} target="_blank" rel="noopener noreferrer" className="text-white underline decoration-accent underline-offset-4">Book a session</a></p>
      </div>

      <div className="mt-12 grid gap-3 sm:mt-16 lg:grid-cols-12 lg:gap-4">
        <div className="relative min-h-[240px] overflow-hidden rounded-2xl border border-line bg-surface sm:min-h-[300px] lg:col-span-3 lg:min-h-[390px]">
          <Image src="/images/area_diskusi1.jpeg" alt="StackPlus team collaborating in the studio" fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 25vw, 100vw" className="object-cover" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-5 pb-5 pt-14"><p className="text-xs font-semibold uppercase tracking-[0.13em] text-white">Made together</p><p className="mt-1 text-sm text-white/75">Design and engineering, one team.</p></div>
        </div>
        <div className="relative min-h-[290px] overflow-hidden rounded-2xl border border-line bg-surface sm:min-h-[400px] lg:col-span-6 lg:min-h-[470px]">
          {projects.length ? <HeroShowcase projects={projects} /> : <Image src="/images/Mockup 19.png" alt="A digital project designed by StackPlus Studio" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />}
        </div>
        <div className="grid grid-cols-2 gap-3 lg:col-span-3 lg:grid-cols-1 lg:grid-rows-2 lg:gap-4">
          <div className="relative min-h-[160px] overflow-hidden rounded-2xl border border-line bg-surface sm:min-h-[210px]">
            <Image src="/images/iPhone 16 Pro.png" alt="Mobile product design work by StackPlus Studio" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover object-top" />
          </div>
          <div className="relative min-h-[160px] overflow-hidden rounded-2xl border border-line bg-surface sm:min-h-[210px]">
            <Image src="/images/Mockup 2.png" alt="Website interface created by StackPlus Studio" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover object-top" />
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-y border-line py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs font-semibold uppercase tracking-[0.13em] text-ink">A connected stack, from first sketch to launch</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">{expertiseData.map((item, i) => <span key={item.title} className="flex items-center gap-2 text-xs font-bold text-white"><span className="text-accent">0{i + 1}</span>{item.title}</span>)}</div>
        <Link href="#about" aria-label="Continue to the StackPlus approach" className="hidden h-10 w-10 items-center justify-center rounded-full border border-line text-white hover:border-accent hover:text-accent sm:flex"><ArrowDown size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
