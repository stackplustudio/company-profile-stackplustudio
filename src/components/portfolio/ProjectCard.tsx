import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { PortfolioSummary } from "@/lib/types";
import { portfolioCategoryLabel } from "@/lib/categories";
import { cn } from "@/lib/utils";
import ProjectImage from "./ProjectImage";

type Props = { project: PortfolioSummary; featured?: boolean; priority?: boolean };
const MAX_TAGS = 4;

function Thumb({ project, priority, sizes }: { project: PortfolioSummary; priority?: boolean; sizes: string }) {
  const src = project.images[0];
  return src ? (
    <ProjectImage src={src} alt={`${project.title} preview`} sizes={sizes} priority={priority} />
  ) : (
    <div className="flex h-full w-full items-center justify-center text-sm text-ink">No image available</div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  const shown = tags.slice(0, MAX_TAGS);
  const extra = tags.length - shown.length;
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
      {shown.map((tag) => <li key={tag} className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-ink">{tag}</li>)}
      {extra > 0 && <li className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-ink">+{extra}</li>}
    </ul>
  );
}

export default function ProjectCard({ project, featured = false, priority = false }: Props) {
  const href = `/portfolio/${project.slug}`;
  const buttonBase = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

  return (
    <article className={cn(
      "group flex h-full overflow-hidden rounded-2xl border",
      featured ? "flex-col border-line bg-surface text-white md:flex-row" : "flex-col border-line bg-surface text-white transition-colors hover:border-primary/60"
    )}>
      <Link href={href} aria-label={`View case study: ${project.title}`} className={cn("relative block aspect-[16/10] overflow-hidden bg-surface-alt", featured && "md:aspect-auto md:min-h-[340px] md:w-1/2")}>
        <Thumb project={project} priority={priority} sizes={featured ? "(min-width: 768px) 50vw, 88vw" : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 88vw"} />
      </Link>

      <div className={cn("flex min-w-0 flex-1 flex-col gap-4 p-5 sm:p-6", featured && "md:w-1/2 md:justify-center md:p-9 lg:p-12")}>
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span className="rounded-full bg-primary/15 px-3 py-1 text-primary">{portfolioCategoryLabel(project.category)}</span>
          <span className="text-ink">{project.year}</span>
          {project.role && <span className="text-ink">/ {project.role}</span>}
        </div>
        <h2 className={cn("font-semibold tracking-tight text-white", featured ? "text-2xl sm:text-3xl lg:text-4xl" : "text-xl")}>
          <Link href={href} className="hover:text-accent">{project.title}</Link>
        </h2>
        <p className={cn("text-sm leading-6 text-ink", featured && "max-w-xl sm:text-base sm:leading-7")}>{project.summary}</p>
        {project.metric && <p className="text-sm font-semibold text-accent">{project.metric}</p>}
        <Tags tags={project.techStack} />
        <div className="mt-auto flex flex-wrap gap-3 pt-2">
          <Link href={href} className={cn(buttonBase, "bg-primary text-white hover:bg-primary-dark")}>
            Case study <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={cn(buttonBase, "border border-line text-white hover:border-accent hover:text-accent")}>
              Live demo <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
