import Link from "next/link";
import { ArrowUpRight, Bot, Code, Layout, Palette, Smartphone } from "lucide-react";
import { expertiseData } from "@/data";
import { getServiceHref } from "@/components/ui/ServiceCard";

const ICONS: Record<string, typeof Layout> = { "UI/UX Design": Layout, "Web Development": Code, "Mobile Development": Smartphone, "AI ChatBot": Bot, "Branding Design": Palette };

export default function Expertise() {
  return <section id="service" className="border-y border-line bg-surface py-20 text-white sm:py-28">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div className="mb-12 grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8"><p className="editorial-label mb-4">Our services</p><h2 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.05em] sm:text-5xl lg:text-6xl">One connected team for the work ahead.</h2></div>
        <Link href="/service" className="inline-flex min-h-11 items-center gap-2 self-end text-sm font-bold text-white underline decoration-accent underline-offset-4 hover:text-accent md:col-span-4 md:justify-self-end">View all services <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </div>
      <div className="border-t border-line">{expertiseData.map((item, index) => {
        const Icon = ICONS[item.title] ?? Layout;
        return <article key={item.title} className="group grid gap-4 border-b border-line py-6 sm:grid-cols-[72px_1fr_1fr_48px] sm:items-center sm:gap-6 sm:py-7">
          <div className="flex items-center gap-3 text-accent"><span className="text-xs font-bold">0{index + 1}</span><Icon size={19} aria-hidden="true" /></div>
          <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{item.title}</h3>
          <p className="max-w-lg text-sm leading-6 text-ink">{item.desc}</p>
          <Link href={getServiceHref(item.title, item.href)} aria-label={`Explore ${item.title}`} className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-white transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-background"><ArrowUpRight size={17} aria-hidden="true" /></Link>
        </article>;
      })}</div>
    </div>
  </section>;
}
