"use client";

import { useEffect, useRef, useState } from "react";
import { Check, MoveRight } from "lucide-react";
import { CometOutline } from "@/components/ui/LoadingState";
import { cn } from "@/lib/utils";
import { getWhatsAppLink } from "@/lib/whatsapp";
import type { PricingPlanDto } from "@/lib/types";

export default function PricingPlans({ type, title, tabs, initialPlans }: { type: string; title: string; tabs: string[]; initialPlans: PricingPlanDto[] }) {
  const [category, setCategory] = useState(tabs[0] ?? "");
  const [plans, setPlans] = useState(initialPlans);
  const [state, setState] = useState<"ready" | "loading" | "error">("ready");
  const [retry, setRetry] = useState(0);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const controller = new AbortController();
    let active = true;
    async function load() {
      setState("loading");
      try {
        const response = await fetch(`/api/services?type=${encodeURIComponent(type)}&category=${encodeURIComponent(category)}`, { signal: controller.signal });
        if (!response.ok) throw new Error("Packages unavailable");
        const data: unknown = await response.json();
        if (!Array.isArray(data)) throw new Error("Invalid packages response");
        if (active) { setPlans(data); setState("ready"); }
      } catch {
        if (active && !controller.signal.aborted) setState("error");
      }
    }
    void load();
    return () => { active = false; controller.abort(); };
  }, [category, retry, type]);

  return (
    <>
      {tabs.length > 1 && (
        <div role="group" aria-label={`${title} package categories`} className="hide-scrollbar mb-8 flex max-w-full flex-nowrap justify-start gap-2 overflow-x-auto py-1 sm:flex-wrap sm:justify-center sm:overflow-visible">
          {tabs.map((tab) => (
            <button key={tab} type="button" aria-pressed={category === tab} onClick={() => {
              if (category !== tab) { setState("loading"); setCategory(tab); }
            }} className={cn("min-h-11 shrink-0 rounded-full border px-4 py-2.5 text-xs font-bold transition-colors sm:px-5", category === tab ? "border-accent bg-accent text-background" : "border-line bg-surface text-ink hover:border-primary/60 hover:text-white")}>
              {tab}
            </button>
          ))}
        </div>
      )}

      {state === "loading" ? (
        <div role="status" aria-live="polite" aria-busy="true" className="flex min-h-64 items-center justify-center gap-3 rounded-2xl border border-line bg-surface px-5 text-sm text-ink">
          <CometOutline size={24} /> Loading {category.toLowerCase()} packages
        </div>
      ) : state === "error" ? (
        <div role="alert" className="rounded-2xl border border-line bg-surface p-8 text-center">
          <p className="mb-4 text-sm leading-6 text-ink">We could not load these packages. Check your connection and try again.</p>
          <button type="button" className="min-h-11 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-dark" onClick={() => setRetry((n) => n + 1)}>Retry loading packages</button>
        </div>
      ) : plans.length === 0 ? (
        <p className="py-16 text-center text-sm leading-6 text-ink">No packages are listed for this category yet. Contact us to discuss your requirements.</p>
      ) : (
        <>
          <p className="mb-3 flex items-center gap-2 text-xs text-ink sm:hidden"><MoveRight size={14} className="text-accent" aria-hidden="true" /> Swipe to compare packages</p>
          <ul role="region" aria-label={`${category} packages`} tabIndex={0} className={cn(
            "card-swipe hide-scrollbar grid grid-flow-col auto-cols-[minmax(280px,86vw)] gap-4 overflow-x-auto pb-5 md:grid-flow-row md:auto-cols-auto md:grid-cols-2 md:overflow-visible md:pb-0",
            plans.length === 3 ? "xl:grid-cols-3" : "xl:grid-cols-4"
          )}>
            {plans.map((plan) => (
              <li key={plan.id} className="min-w-0">
                <article className={cn("flex h-full min-w-0 flex-col rounded-2xl border p-6 sm:p-7", plan.is_pro ? "border-primary bg-primary/10 text-white" : "border-line bg-surface text-white")}>
                  <div className="mb-5 flex items-start justify-between gap-3">
                    <h2 className="break-words text-2xl font-semibold">{plan.name}</h2>
                    {plan.is_pro && <span className="shrink-0 rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-background">Popular</span>}
                  </div>
                  {plan.description && <p className="mb-7 text-sm leading-6 text-ink">{plan.description}</p>}
                  <div className="mb-7 flex-1">
                    <h3 className="mb-4 text-xs font-bold uppercase tracking-[.14em] text-ink">Included in this package</h3>
                    <ul className="space-y-3">
                      {plan.benefits.map((benefit, index) => <li key={index} className="flex min-w-0 items-start gap-3 text-sm leading-6 text-ink"><Check size={17} aria-hidden="true" className="mt-1 shrink-0 text-accent" /><span className="min-w-0 break-words">{benefit}</span></li>)}
                    </ul>
                  </div>
                  {plan.code_types.length > 0 && <div className="mb-6"><h3 className="mb-3 text-xs font-bold uppercase tracking-[.14em] text-ink">Implementation options</h3><ul className="flex flex-wrap gap-2">{plan.code_types.map((code, index) => <li key={index} className="rounded-full border border-line px-3 py-1.5 text-xs text-ink">{code}</li>)}</ul></div>}
                  {plan.tech_tools.length > 0 && <div className="mb-7"><h3 className="mb-3 text-xs font-bold uppercase tracking-[.14em] text-ink">Tools and technologies</h3><ul className="flex flex-wrap gap-2">{plan.tech_tools.map((tool, index) => <li key={index} className="rounded-full border border-line px-3 py-1.5 text-xs text-ink">{tool}</li>)}</ul></div>}
                  <a href={getWhatsAppLink(plan.name, title)} target="_blank" rel="noopener noreferrer" className="mt-auto flex min-h-11 items-center justify-center rounded-full bg-primary px-4 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-primary-dark">Discuss {plan.name}</a>
                </article>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
