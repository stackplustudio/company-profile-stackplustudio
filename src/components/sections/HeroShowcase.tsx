"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import ProjectImage from "@/components/portfolio/ProjectImage";

export type ShowcaseProject = {
  id: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  image: string | null;
};

const ROTATE_MS = 5000;

export default function HeroShowcase({ projects }: { projects: ShowcaseProject[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    if (projects.length < 2 || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = setInterval(() => setIndex((i) => (i + 1) % projects.length), ROTATE_MS);
    return () => clearInterval(interval);
  }, [projects.length, paused]);

  if (projects.length === 0) return null;
  const project = projects[index % projects.length];

  return (
    <div className="relative h-full w-full overflow-hidden">
      <button
        type="button"
        aria-pressed={!paused}
        aria-label={paused ? "Play project showcase" : "Pause project showcase"}
        onClick={() => setPaused(!paused)}
        className="absolute right-3 top-3 z-20 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/25 bg-background/85 px-3.5 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-surface"
      >
        {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
        <span>{paused ? "Play" : "Pause"}</span>
      </button>

      <Link
        href={`/portfolio/${project.slug}`}
        aria-label={`View ${project.title} case study`}
        className="group relative block h-full w-full"
      >
        {project.image ? (
          <ProjectImage
            src={project.image}
            alt={`${project.title} preview`}
            priority={index === 0}
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        ) : (
          <Image src="/images/Mockup 19.png" alt="Website work by StackPlus Studio" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        )}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-ink-dark via-ink-dark/90 to-transparent px-4 pb-4 pt-10 text-white sm:px-5">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-200">
              <span className="truncate">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </p>
            <p className="truncate text-base font-bold sm:text-lg">{project.title}</p>
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-ink-dark transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
            <ArrowUpRight size={18} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </div>
  );
}
