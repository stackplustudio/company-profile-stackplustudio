import { Check } from "lucide-react";
import LoadingImage from "@/components/ui/LoadingImage";

const coreValues = ["Innovation", "Collaboration", "Integrity", "Passion", "Excellence"];

export default function ValueSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
      <div className="mb-10 grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="editorial-label mb-4">What guides us</p>
          <h2 className="max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-.05em] text-white sm:text-5xl lg:text-6xl">
            How we decide when <span className="text-accent">the brief gets complex.</span>
          </h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-ink md:col-span-4 md:justify-self-end">
          These values shape the way we work with one another and with every team that trusts us with a project.
        </p>
      </div>

      <div className="relative min-h-[500px] overflow-hidden rounded-2xl border border-line bg-surface-alt sm:min-h-[560px]">
        <LoadingImage src="/images/areakerja_landscape1.jpeg" alt="StackPlus team working together in the studio" sizes="(min-width: 1440px) 1392px, 100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-background/5 sm:bg-gradient-to-r sm:from-background/90 sm:via-background/35 sm:to-transparent" aria-hidden="true" />
        <div className="relative flex min-h-[500px] items-end p-5 sm:min-h-[560px] sm:p-8 lg:p-12">
          <div className="w-full max-w-xl rounded-2xl border border-white/15 bg-background/85 p-6 backdrop-blur-sm sm:p-8">
            <p className="editorial-label mb-3">Core values</p>
            <h3 className="mb-6 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Principles in practice</h3>
            <ul className="grid gap-3 sm:grid-cols-2">
              {coreValues.map((value) => (
                <li key={value} className="flex min-h-12 items-center gap-3 border-t border-line py-3 text-sm font-medium text-white">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-background"><Check size={14} strokeWidth={3} aria-hidden="true" /></span>
                  {value}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line pt-4 text-xs text-ink">StackPlus Studio</p>
          </div>
        </div>
      </div>
    </section>
  );
}
