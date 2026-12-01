import type { PortfolioSummary } from "@/lib/types";
import ProjectCard from "./ProjectCard";

const MAX_FEATURED = 3;

export default function ProjectGrid({ projects }: { projects: PortfolioSummary[] }) {
  const featured = projects.filter((project) => project.featured).slice(0, MAX_FEATURED);
  const featuredIds = new Set(featured.map((project) => project.id));
  const rest = projects.filter((project) => !featuredIds.has(project.id));

  return (
    <>
      <p className="mb-3 text-xs text-ink sm:hidden">Swipe to browse the project cards</p>
      <ul role="region" aria-label="Portfolio projects" tabIndex={0} className="card-swipe hide-scrollbar grid grid-flow-col auto-cols-[minmax(280px,88vw)] gap-4 overflow-x-auto pb-5 md:grid-flow-row md:auto-cols-auto md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-3">
        {featured.map((project, index) => (
          <li key={project.id} className="min-w-0 md:col-span-2 lg:col-span-3">
            <ProjectCard project={project} featured priority={index === 0} />
          </li>
        ))}
        {rest.map((project) => (
          <li key={project.id} className="min-w-0"><ProjectCard project={project} /></li>
        ))}
      </ul>
    </>
  );
}
