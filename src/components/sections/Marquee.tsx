import { expertiseData } from "@/data";

export default function Marquee() {
  return <div className="relative flex h-[240px] flex-col items-center justify-center overflow-hidden py-12" aria-label="Our service areas">
    <div data-blue-section className="absolute z-10 w-[110%] rotate-3 border-y border-white/20 bg-primary py-4 text-white shadow-lg" aria-hidden="true">
      <div className="flex justify-center gap-8 whitespace-nowrap">{[...expertiseData, ...expertiseData].map((item, index) => <span key={index} className="text-lg font-semibold">{item.title}</span>)}</div>
    </div>
    <div className="absolute w-[110%] -rotate-2 border-y border-white/10 bg-ink py-4 text-white shadow-lg" aria-hidden="true">
      <div className="flex justify-center gap-8 whitespace-nowrap">{["Product planning", "Design", "Development", "Product planning", "Design", "Development"].map((item, index) => <span key={index} className="text-lg font-medium">{item}</span>)}</div>
    </div>
    <ul className="sr-only">{expertiseData.map((item) => <li key={item.title}>{item.title}</li>)}</ul>
  </div>;
}
