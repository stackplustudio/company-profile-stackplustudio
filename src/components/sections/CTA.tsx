import { Calendar, Mail } from "lucide-react";
import InquiryForm from "@/components/ui/InquiryForm";
import { SITE } from "@/lib/site";

export default function CTA() {
  return <section id="contact" className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
    <div className="grid gap-10 border-y border-line py-10 sm:py-14 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5"><p className="editorial-label mb-4">Contact StackPlus</p><h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">Tell us what you want to build.</h2><p className="mt-5 max-w-lg text-sm leading-6 text-ink sm:text-base">Share what you are building and where you need support. We will review the scope and reply with clear next steps.</p>
        <div className="mt-8 space-y-3"><a href={`mailto:${SITE.email}`} className="flex min-h-11 items-center gap-3 text-sm text-white hover:text-accent"><Mail size={16} aria-hidden="true" className="text-accent" />{SITE.email}</a><a href={SITE.calendly} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 text-sm text-white hover:text-accent"><Calendar size={16} aria-hidden="true" className="text-accent" />Book a 30-minute call</a></div>
      </div>
      <div className="lg:col-span-7"><InquiryForm id="cta-enquiry" subject="[Project enquiry] Website CTA" full /></div>
    </div>
  </section>;
}
