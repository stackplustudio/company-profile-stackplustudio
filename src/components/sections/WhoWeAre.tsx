import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import LoadingImage from "@/components/ui/LoadingImage";

export default function WhoWeAre() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-7">
          <p className="editorial-label mb-5">About StackPlus</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[.98] tracking-[-.06em] text-white sm:text-6xl lg:text-7xl">
            Digital products, <span className="text-accent">shaped layer by layer.</span>
          </h1>
          <div className="mt-8 max-w-2xl border-l border-primary pl-5 sm:pl-7">
            <h2 className="mb-3 text-lg font-semibold text-white sm:text-xl">A Digital Product Solution Studio</h2>
            <p className="text-sm leading-7 text-ink sm:text-base">
              We apply stack-based thinking to organize each project in clear layers, connecting design, engineering, and business goals to build useful digital products.
            </p>
          </div>
          <Link href="#contact" className="mt-8 inline-flex min-h-11 items-center gap-3 text-sm font-bold text-white underline decoration-accent underline-offset-8 transition-colors hover:text-accent">
            Start a project <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <div className="relative lg:col-span-5">
          <div className="absolute -left-4 -top-4 h-24 w-24 border-l border-t border-accent/70 sm:-left-6 sm:-top-6" aria-hidden="true" />
          <div className="relative flex min-h-[330px] items-center justify-center overflow-hidden rounded-2xl border border-line bg-surface-alt p-10 sm:min-h-[410px]">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(49,94,255,.18),transparent_65%)]" aria-hidden="true" />
            <div className="absolute bottom-5 left-5 text-xs font-semibold uppercase tracking-[.2em] text-ink">Strategy / Design / Engineering</div>
            <div className="relative h-36 w-full max-w-sm sm:h-44">
              <LoadingImage src="/icons/Logo Text 1.png" alt="StackPlus Studio" sizes="(min-width: 1024px) 400px, 80vw" className="object-contain p-3" />
            </div>
          </div>
          <span className="absolute -bottom-3 right-5 h-6 w-6 rounded-full border-4 border-background bg-accent" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
