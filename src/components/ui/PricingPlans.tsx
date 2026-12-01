"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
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
        if (active) setState("error");
      }
    }
    void load();
    return () => { active = false; controller.abort(); };
  }, [category, retry, type]);

  return <>
    {tabs.length > 1 && <div role="group" aria-label={`${title} package categories`} className="mx-auto mb-12 flex max-w-full flex-wrap justify-center gap-2 rounded-2xl border border-line bg-surface p-2">
      {tabs.map((tab) => <button key={tab} type="button" aria-pressed={category === tab} onClick={() => { if (category !== tab) { setState("loading"); setCategory(tab); } }} className={cn("min-h-11 rounded-full px-5 py-3 text-xs font-bold transition-colors", category === tab ? "bg-ink text-white" : "text-gray-600 hover:bg-surface-alt hover:text-ink-dark")}>{tab}</button>)}
    </div>}
    <div aria-live="polite" aria-atomic="true" className="sr-only">{state === "loading" ? "Loading packages" : state === "error" ? "Packages could not be loaded" : `${plans.length} packages available for ${category || title}`}</div>
    {state === "loading" ? <p role="status" className="py-20 text-center text-gray-600">Loading packages…</p> : state === "error" ? <div role="alert" className="rounded-2xl border border-line bg-surface p-8 text-center"><p className="mb-4 text-gray-700">We could not load these packages. Check your connection and try again.</p><button type="button" className="min-h-11 rounded-full bg-primary px-6 py-3 font-semibold text-white" onClick={() => setRetry((n) => n + 1)}>Retry loading packages</button></div> : plans.length === 0 ? <p className="py-16 text-center text-gray-600">No packages are listed for this category yet. Contact us to discuss your requirements.</p> : <div aria-label={`${category} packages`} className={cn("grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8", plans.length === 3 ? "xl:grid-cols-3" : "xl:grid-cols-4")}>
      {plans.map((plan) => <article key={plan.id} className={cn("flex min-w-0 flex-col rounded-2xl border p-6 sm:p-8", plan.is_pro ? "border-primary bg-primary text-white" : "border-line bg-surface text-ink-dark")}>
        <h2 className="mb-4 break-words text-2xl font-bold">{plan.name}</h2>
        {plan.description && <p className={cn("mb-8 text-sm leading-relaxed", plan.is_pro ? "text-white" : "text-gray-600")}>{plan.description}</p>}
        <div className="mb-8 flex-1"><h3 className="mb-5 text-sm font-bold">Included in this package</h3><ul className="space-y-4">{plan.benefits.map((benefit, i) => <li key={i} className="flex items-start gap-3 text-sm leading-relaxed"><Check size={18} aria-hidden className="mt-0.5 shrink-0" /><span className="min-w-0 break-words">{benefit}</span></li>)}</ul></div>
        {plan.code_types.length > 0 && <div className="mb-8"><h3 className="mb-4 text-sm font-bold">Implementation options</h3><ul className="space-y-3 text-sm">{plan.code_types.map((code, i) => <li key={i} className="break-words">{code}</li>)}</ul></div>}
        {plan.tech_tools.length > 0 && <div className="mb-8"><h3 className="mb-4 text-sm font-bold">Tools and technologies</h3><ul className="flex flex-wrap gap-2">{plan.tech_tools.map((tool, i) => <li key={i} className="rounded-full border border-current px-3 py-2 text-xs">{tool}</li>)}</ul></div>}
        <a href={getWhatsAppLink(plan.name, title)} target="_blank" rel="noopener noreferrer" className="mt-auto flex min-h-11 items-center justify-center rounded-full bg-ink px-4 py-4 text-center text-sm font-bold text-white hover:bg-ink-dark">Discuss {plan.name}</a>
      </article>)}
    </div>}
  </>;
}
