import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProjectImage from "@/components/portfolio/ProjectImage";
import { portfolioCategoryLabel } from "@/lib/categories";
import { getLatestPortfolios } from "@/lib/queries";

export default async function Portfolio() {
  const projects = await getLatestPortfolios(4);
  return <section id="portfolio" className="border-y border-line bg-surface py-20 text-white sm:py-28">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div className="mb-12 grid gap-6 md:grid-cols-12 md:items-end"><div className="md:col-span-8"><p className="editorial-label mb-4">Selected work</p><h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.05em] sm:text-5xl lg:text-6xl">Products we have shipped.</h2><p className="mt-4 max-w-xl text-sm leading-6 text-ink sm:text-base">Explore websites, mobile applications, and AI systems built by the StackPlus Studio team.</p></div><Link href="/portfolio" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-white underline decoration-accent underline-offset-4 hover:text-accent md:col-span-4 md:justify-self-end">All projects <ArrowUpRight size={15} aria-hidden="true" /></Link></div>
      {projects.length === 0 ? <div className="border-y border-line py-16 text-center text-ink">New projects are coming soon.</div> : <div className="grid gap-x-5 gap-y-10 md:grid-cols-2">
        {projects.map((project, index) => {
          const cover = project.images[0];
          return <Link key={project.id} href={`/portfolio/${project.slug}`} className={`group block ${index === 0 ? "md:col-span-2" : ""}`}>
            <div className={`relative w-full overflow-hidden rounded-xl border border-line bg-background ${index === 0 ? "aspect-[16/8]" : "aspect-[4/3]"}`}>
              {cover ? <ProjectImage src={cover} alt={`${project.title} preview`} sizes={index === 0 ? "(min-width: 768px) 90vw, 100vw" : "(min-width: 768px) 45vw, 100vw"} /> : <div className="flex h-full items-center justify-center text-sm text-ink">No preview image</div>}
              <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-accent text-background transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"><ArrowUpRight size={18} aria-hidden="true" /></span>
            </div>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between"><div><h3 className="text-xl font-semibold text-white sm:text-2xl">{project.title}</h3><p className="mt-1 max-w-2xl text-sm leading-6 text-ink">{project.summary}</p></div><p className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-ink">{portfolioCategoryLabel(project.category)} <span className="px-1 text-accent">/</span> {project.year}</p></div>
          </Link>;
        })}
      </div>}
    </div>
  </section>;
}
