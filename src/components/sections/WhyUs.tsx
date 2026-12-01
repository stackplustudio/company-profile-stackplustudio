"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Compass, Layers, Pause, Play, ShieldCheck, Users } from "lucide-react";
import { whyUsData } from "@/data";

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
function useReducedMotion() {
  return useSyncExternalStore((onChange) => { const mq = window.matchMedia(REDUCED_QUERY); mq.addEventListener("change", onChange); return () => mq.removeEventListener("change", onChange); }, () => window.matchMedia(REDUCED_QUERY).matches, () => false);
}
const SLIDES = [
  { image: "two" as const, alt: "StackPlus team collaborating on product architecture", title: "Product-Driven Approach" },
  { image: "one" as const, alt: "StackPlus discussion and planning workspace", title: "Collaborative Workflow" },
];
const REASONS = [
  { icon: Compass, title: "Scope Before Build", desc: "We agree on requirements, architecture, and deliverables before design and coding begin." },
  { icon: Layers, title: "Integrated Stack", desc: "UI/UX design, frontend, backend, and AI workflows built by one coordinated team." },
  { icon: Users, title: "Direct Collaboration", desc: "Work directly with the designers and engineers shipping your product." },
  { icon: ShieldCheck, title: "Maintainable Delivery", desc: "Clean codebases, accessible interfaces, and clear handoff documentation." },
];

export default function WhyUs() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(true);
  const go = useCallback((dir: 1 | -1) => setIndex((i) => (i + dir + SLIDES.length) % SLIDES.length), []);
  useEffect(() => { if (reduced || paused) return; const id = setInterval(() => go(1), 5000); return () => clearInterval(id); }, [reduced, paused, go]);

  return <section id="why-us" className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
    <div className="mb-12 max-w-3xl"><p className="editorial-label mb-4">How we work</p><h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">Good work comes from clear thinking.</h2></div>
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-5">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface">
          {SLIDES.map((slide, i) => <Image key={slide.image} src={slide.image === "two" ? whyUsData.imageTwo : whyUsData.imageOne} alt={slide.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className={`object-cover transition-opacity duration-500 ${i === index ? "opacity-100" : "opacity-0"}`} />)}
        </div>
        <div className="mt-4 flex items-center justify-between gap-2"><p className="text-sm font-semibold text-white">{SLIDES[index].title}</p><div className="flex items-center gap-1">
          <button type="button" aria-pressed={!paused} aria-label={paused ? "Play slides" : "Pause slides"} onClick={() => setPaused(!paused)} className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-white hover:border-accent hover:text-accent">{paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}</button>
          <button type="button" aria-label="Previous slide" onClick={() => go(-1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-white hover:border-accent hover:text-accent"><ChevronLeft size={16} aria-hidden="true" /></button>
          <button type="button" aria-label="Next slide" onClick={() => go(1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-white hover:border-accent hover:text-accent"><ChevronRight size={16} aria-hidden="true" /></button>
        </div></div>
      </div>
      <div className="lg:col-span-7">
        {REASONS.map(({ icon: Icon, title, desc }, i) => <article key={title} className="grid gap-3 border-t border-line py-5 sm:grid-cols-[44px_1fr_1.2fr] sm:items-start sm:gap-5">
          <span className="text-xs font-bold text-accent">0{i + 1}</span><h3 className="flex items-center gap-3 text-lg font-semibold text-white"><Icon size={18} aria-hidden="true" className="text-accent" />{title}</h3><p className="text-sm leading-6 text-ink">{desc}</p>
        </article>)}
      </div>
    </div>
  </section>;
}
