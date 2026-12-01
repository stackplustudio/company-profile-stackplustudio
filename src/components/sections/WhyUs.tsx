"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { whyUsData } from "@/data";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";

/* ---------- helpers ---------- */

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(REDUCED_QUERY);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false
  );
}

function QualityCard() {
  return (
    <div className="lg:col-span-4 bg-surface rounded-[16px] border border-gray-100 p-8 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow h-full min-h-[320px]">
      <h3 className="mb-4 text-xl font-bold text-gray-900">Scope before build</h3>
      <p className="max-w-xs text-sm leading-relaxed text-gray-600">We agree on requirements and deliverables before design and development begin.</p>
    </div>
  );
}

/* ---------- Box 2: working slider ---------- */

const SLIDES = [
  {
    image: "two" as const,
    alt: "Team Working Together",
    title: "Product-Driven Approach",
    text: "Design decisions guided by user insights and business strategy.",
  },
  {
    image: "one" as const,
    alt: "Discussion Area",
    title: "Collaborative Workflow",
    text: "We work side by side with your team, from kickoff to launch.",
  },
];

function ApproachCard() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(true);
  const go = useCallback((dir: 1 | -1) => setIndex((i) => (i + dir + SLIDES.length) % SLIDES.length), []);

  useEffect(() => {
    if (reduced || paused) return;
    const id = setInterval(() => go(1), 5000);
    return () => clearInterval(id);
  }, [reduced, paused, go]);

  const slide = SLIDES[index];
  const btn =
    "w-11 h-11 rounded-md bg-[#F4F1EB] flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-colors";

  return (
    <div
      className="lg:col-span-8 bg-surface rounded-[16px] border border-gray-100 p-2 flex flex-col md:flex-row shadow-sm hover:shadow-md transition-shadow h-full min-h-[320px]"
    >
      <div className="w-full md:w-1/2 bg-gray-200 rounded-[1.5rem] relative overflow-hidden min-h-[200px]">
        {SLIDES.map((s, i) => (
          <Image
            key={s.image}
            src={s.image === "two" ? whyUsData.imageTwo : whyUsData.imageOne}
            alt={s.alt}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className={cn("object-cover transition-opacity duration-700", i === index ? "opacity-100" : "opacity-0")}
          />
        ))}
      </div>
      <div className="w-full md:w-1/2 p-8 flex flex-col justify-center relative">
        <div className="mb-5 flex flex-wrap justify-end gap-2">
          <button type="button" aria-pressed={!paused} onClick={() => setPaused(!paused)} className="min-h-11 rounded-md border border-line px-3 text-xs font-semibold text-ink">{paused ? "Play slides" : "Pause slides"}</button>
          <button type="button" aria-label="Previous slide" onClick={() => go(-1)} className={btn}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
          </button>
          <button type="button" aria-label="Next slide" onClick={() => go(1)} className={btn}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
          </button>
        </div>
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>
        </div>
        <div key={index} className="animate-in fade-in slide-in-from-right-4 duration-500">
          <h3 className="text-xl font-bold text-gray-900 mb-3">{slide.title}</h3>
          <p className="text-sm text-gray-600 leading-relaxed max-w-sm">{slide.text}</p>
        </div>
        <div className="mt-8 flex gap-2" role="group" aria-label="Slides">
          {SLIDES.map((s, i) => (
            <button
              key={s.title}
              type="button"
              aria-pressed={i === index}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn("h-11 w-11 rounded-full border-2 transition-colors", i === index ? "border-primary bg-primary" : "border-gray-500 bg-white hover:border-primary")}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Box 4: animated rings ---------- */

const PARTNERS = ["MEDIA PUBLISHING", "E-COMMERCE & D2C", "ARCHITECTURE & INTERIORS", "EDUCATION & LEARNING"];
function PartnershipCard() {
  return <div className="lg:col-span-5 flex min-h-[320px] flex-col justify-center rounded-2xl border border-line bg-surface p-6 sm:p-8">
    <h3 className="mb-6 text-xl font-bold text-ink-dark">Project contexts</h3>
    <ul className="space-y-4 text-sm font-semibold text-gray-600">{PARTNERS.map((item) => <li key={item} className="border-b border-line pb-3">{item}</li>)}</ul>
  </div>;
}

export default function WhyUs({ children }: { children?: React.ReactNode }) {
  return (
    <section id="why-us" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
        <div className="max-w-xl">
          <p className="text-xs font-bold text-gray-600 tracking-widest uppercase mb-4">› WHY US ‹</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Why StackPlus Studio <br />
            <span className="text-primary">Product Solution</span>
          </h2>
        </div>
        <div className="max-w-sm">
          <p className="text-gray-600 text-sm mb-6 leading-relaxed">
            Work with the same team on product planning, design and development, with a scope agreed before implementation.
          </p>
          <Link href={SITE.calendly} target="_blank" rel="noopener noreferrer" className="inline-flex items-center bg-ink text-white px-6 py-2.5 rounded-full text-xs font-bold hover:bg-ink-dark transition-all gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
            Book a Call
          </Link>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <QualityCard />
        <ApproachCard />

        {/* Business-Focused UX */}
        <div className="lg:col-span-7 bg-surface rounded-[16px] border border-gray-100 p-6 sm:p-8 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow h-full min-h-[320px]">
          <h3 className="text-xl font-bold text-gray-900 mb-2">Business-Focused UX</h3>
          <p className="text-sm text-gray-600 mb-12">We review user journeys around the actions your product needs to support.</p>
          <div className="flex flex-col sm:flex-row justify-center items-stretch gap-4 w-full">
            {["Find information", "Complete a task", "Contact your team"].map((goal) => <div key={goal} className="flex min-h-24 flex-1 items-center justify-center rounded-2xl border border-line bg-primary/5 p-3 text-sm font-semibold text-primary">{goal}</div>)}
          </div>
        </div>

        <PartnershipCard />
      </div>

      {/* Kartu statistik (Experience, Products, Clients, Team) */}
      {children && <div className="mt-6">{children}</div>}
    </section>
  );
}
