import Image from "next/image";
import InquiryForm from "@/components/ui/InquiryForm";
import { getLatestPortfolios } from "@/lib/queries";
import { portfolioCategoryLabel } from "@/lib/categories";
import HeroShowcase from "./HeroShowcase";

export default async function Hero() {
  const latest = await getLatestPortfolios(12);
  const projects = latest.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    category: portfolioCategoryLabel(p.category),
    year: p.year,
    image: p.images[0] ?? null,
  }));

  return (
    <section className="relative pt-4 pb-10 lg:pt-8 lg:pb-12 overflow-hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        {/* Kiri: Teks & Input */}
        <div className="max-w-xl z-10">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
            <p className="text-sm font-medium text-gray-600">
              Design and development studio
            </p>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-900 leading-[1.1] mb-6 tracking-tight">
            Build Digital <br />
            Products That <br />
            <span className="text-primary">Actually Work</span>
          </h1>

          <p className="text-gray-600 mb-10 max-w-md text-base leading-relaxed">
            Websites, mobile apps, AI chatbots and design for your next product. Work with one team to define the scope and build it.
          </p>

          {/* Input Form Email */}
          <InquiryForm id="hero-enquiry" subject="[Project enquiry] Website hero" />
        </div>

        {/* Kanan: Portfolio Showcase */}
        <div className="relative w-full h-[360px] sm:h-[400px] lg:h-[460px] flex items-center justify-center mt-4 lg:mt-0">
          {/* Latar belakang grid & gradient glow */}
          <div className="absolute right-0 top-0 w-3/4 h-3/4 bg-surface-alt rounded-full opacity-40 blur-3xl"></div>
          <div className="absolute w-40 h-40 sm:w-64 sm:h-64 bg-primary opacity-[0.05] sm:opacity-10 rounded-full blur-2xl sm:blur-3xl animate-pulse"></div>

          {projects.length > 0 ? (
            <HeroShowcase projects={projects} />
          ) : (
            <Image
              src="/icons/Primary Logo 2 PNG.png"
              alt="StackPlus Studio logo"
              width={250}
              height={250}
              className="relative z-10 h-[140px] w-[140px] object-contain drop-shadow-xl sm:h-[250px] sm:w-[250px]"
              priority
            />
          )}
        </div>
      </div>
    </section>
  );
}
