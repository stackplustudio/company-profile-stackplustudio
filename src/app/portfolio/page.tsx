import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { ArrowUpRight, Layers3 } from "lucide-react";
import CTA from "@/components/sections/CTA";
import CategoryFilter from "@/components/portfolio/CategoryFilter";
import ProjectGrid from "@/components/portfolio/ProjectGrid";
import { getPublishedPortfolios } from "@/lib/queries";
import { isPortfolioCategory, portfolioCategoryLabel } from "@/lib/categories";

export const revalidate = 60;

type Props = { searchParams: Promise<{ cat?: string | string[] }> };

export const metadata = pageMetadata("Portfolio: websites, apps and design", "View StackPlus Studio projects, product previews and case studies. Filter by website, app, AI chatbot, UI/UX or branding work.", "/portfolio");

export default async function PortfolioPage({ searchParams }: Props) {
  const raw = (await searchParams).cat;
  const cat = Array.isArray(raw) ? raw[0] : raw;
  const category = isPortfolioCategory(cat) ? cat : undefined;
  const projects = await getPublishedPortfolios(category);

  return (
    <>
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <header className="mb-10 grid gap-7 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="editorial-label mb-4">Selected work / {category ? portfolioCategoryLabel(category) : "Portfolio"}</p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[.98] tracking-[-.06em] text-white sm:text-6xl lg:text-7xl">
              The brief shapes <span className="text-accent">the build.</span>
            </h1>
          </div>
          <div className="max-w-md md:col-span-4 md:justify-self-end">
            <p className="text-sm leading-6 text-ink">Websites, apps, AI chatbots and design work built around real project needs. Open a case study to see the brief, approach and outcome.</p>
            <p className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.14em] text-white"><Layers3 size={15} className="text-accent" aria-hidden="true" /> {projects.length} {projects.length === 1 ? "project" : "projects"}{category ? ` / ${portfolioCategoryLabel(category)}` : ""}</p>
          </div>
        </header>

        <div className="mb-10 border-y border-line py-4"><CategoryFilter active={category} /></div>

        {projects.length === 0 ? (
          <div className="rounded-2xl border border-line bg-surface py-16 text-center">
            <p className="text-sm text-ink">{category ? `No ${portfolioCategoryLabel(category)} projects yet.` : "No projects yet."}</p>
            {category && <Link href="/portfolio" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-white underline decoration-accent underline-offset-4 hover:text-accent">View all projects <ArrowUpRight size={15} aria-hidden="true" /></Link>}
          </div>
        ) : <ProjectGrid projects={projects} />}
      </section>
      <CTA />
    </>
  );
}
