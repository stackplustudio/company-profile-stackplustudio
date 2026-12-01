"use client";

import { useState } from "react";
import type { PortfolioSummary } from "@/lib/types";
import { cn } from "@/lib/utils";
import ProjectTile from "./ProjectTile";

const MIN_PER_SET = 8; // jumlah kartu minimal dalam satu putaran supaya tidak ada ruang kosong
const SECONDS_PER_CARD = 6; // makin besar makin pelan

/** Membagi proyek ke dua baris. Proyek sedikit: baris kedua memakai urutan terbalik. */
function splitRows(projects: PortfolioSummary[]): [PortfolioSummary[], PortfolioSummary[]] {
  if (projects.length >= 6) {
    return [projects.filter((_, i) => i % 2 === 0), projects.filter((_, i) => i % 2 === 1)];
  }
  return [projects, [...projects].reverse()];
}

function Track({ items, reverse, paused }: { items: PortfolioSummary[]; reverse?: boolean; paused: boolean }) {
  const repeats = Math.max(1, Math.ceil(MIN_PER_SET / items.length));
  const oneSet = Array.from({ length: repeats }).flatMap(() => items);
  const duration = oneSet.length * SECONDS_PER_CARD;

  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <ul
        style={{ animationDuration: `${duration}s`, animationPlayState: paused ? "paused" : "running" }}
        className={cn(
          "flex w-max py-3 hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]",
          reverse ? "animate-marquee-x-reverse" : "animate-marquee-x"
        )}
      >
        {[0, 1].flatMap((copy) =>
          oneSet.map((project, i) => (
            <li
              key={`${copy}-${i}`}
              aria-hidden={copy === 1 || i >= items.length ? true : undefined}
              className={cn("w-[min(324px,calc(100vw-2rem))] flex-shrink-0 pr-6 sm:w-[364px]")}
            >
              <ProjectTile project={project} focusable={copy === 0 && i < items.length} />
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

/** Dua baris proyek yang bergeser horizontal ke arah berlawanan. Berhenti saat di-hover. */
export default function ProjectMarquee({ projects }: { projects: PortfolioSummary[] }) {
  const [top, bottom] = splitRows(projects);
  const [paused, setPaused] = useState(true);
  return (
    <div className="space-y-2" role="region" aria-label="Featured projects">
      <div className="mx-auto max-w-7xl px-4"><button type="button" aria-pressed={!paused} onClick={() => setPaused(!paused)} className="mb-3 min-h-11 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-ink">{paused ? "Play project previews" : "Pause project previews"}</button><p className="mb-4 text-sm text-gray-600">Open the portfolio to browse every project at your own pace.</p></div>
      <Track items={top} paused={paused} />
      <Track items={bottom} paused={paused} reverse />
    </div>
  );
}
