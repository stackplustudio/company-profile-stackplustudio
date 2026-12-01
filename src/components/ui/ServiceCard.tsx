import Link from "next/link";
import { ArrowUpRight, Bot, Code, Layout, Palette, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";

const ICONS: Record<string, typeof Layout> = {
  "UI/UX Design": Layout,
  "Web Development": Code,
  "Mobile Development": Smartphone,
  "AI ChatBot": Bot,
  "Branding Design": Palette,
};

export const SERVICE_HREFS: Record<string, string> = {
  "UI/UX Design": "/service/ui-ux-design",
  "Web Development": "/service/web-development",
  "Mobile Development": "/service/mobile-development",
  "AI ChatBot": "/service/ai-chatbot",
  "Branding Design": "/service/branding-design",
};

export function getServiceHref(name: string, fallback = "/service"): string {
  const lower = name.toLowerCase();
  if (lower.includes("web dev")) return SERVICE_HREFS["Web Development"];
  if (lower.includes("ui/ux")) return SERVICE_HREFS["UI/UX Design"];
  if (lower.includes("mobile")) return SERVICE_HREFS["Mobile Development"];
  if (lower.includes("chatbot")) return SERVICE_HREFS["AI ChatBot"];
  if (lower.includes("branding")) return SERVICE_HREFS["Branding Design"];
  return SERVICE_HREFS[name] ?? fallback;
}

export default function ServiceCard({ title, desc, active }: { title: string; desc: string; active?: boolean }) {
  const Icon = ICONS[title] ?? Layout;
  return (
    <article className={cn(
      "group flex h-full min-h-[300px] flex-col justify-between rounded-2xl border p-6 transition-colors duration-300 sm:p-8",
      active ? "border-primary/50 bg-primary/10" : "border-line bg-surface hover:border-accent/60"
    )}>
      <div>
        <div className="mb-8 flex items-start justify-between">
          <span className={cn("flex h-12 w-12 items-center justify-center rounded-full", active ? "bg-primary text-white" : "bg-accent/10 text-accent")}>
            <Icon size={22} aria-hidden="true" />
          </span>
          <span className="text-xs font-bold uppercase tracking-[.16em] text-ink">{active ? "Featured" : "StackPlus service"}</span>
        </div>
        <h2 className="mb-3 text-2xl font-semibold tracking-tight text-white">{title}</h2>
        <p className="text-sm leading-6 text-ink">{desc}</p>
      </div>
      <Link href={SERVICE_HREFS[title] ?? "/service"} className="mt-8 flex min-h-11 items-center justify-between border-t border-line pt-4 text-sm font-semibold text-white transition-colors group-hover:text-accent">
        View packages <ArrowUpRight size={17} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </Link>
    </article>
  );
}
