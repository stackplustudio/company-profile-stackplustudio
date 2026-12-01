import { Plus } from "lucide-react";
import { expertiseData } from "@/data";

export default function Marquee() {
  return <div className="border-y border-line bg-background py-4" aria-label="StackPlus service areas"><div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-5 gap-y-2 px-5 sm:justify-between sm:px-8 lg:px-12">{expertiseData.map((item, index) => <div key={item.title} className="flex items-center gap-5"><span className="text-[11px] font-bold uppercase tracking-[0.11em] text-white sm:text-xs">{item.title}</span>{index < expertiseData.length - 1 && <Plus size={13} aria-hidden="true" className="hidden text-accent sm:inline-block" />}</div>)}</div></div>;
}
