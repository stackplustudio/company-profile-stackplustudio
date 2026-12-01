import { ArrowUpRight, CalendarDays, Mail } from "lucide-react";
import { SITE } from "@/lib/site";
import InquiryForm from "@/components/ui/InquiryForm";
import { InstagramIcon, LinkedInIcon, TikTokIcon } from "@/components/ui/SocialIcons";

export default function ReachUs() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
      <div className="mb-12 grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="editorial-label mb-4">Contact StackPlus</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[.98] tracking-[-.06em] text-white sm:text-6xl lg:text-7xl">
            What are you trying <span className="text-accent">to make work?</span>
          </h1>
        </div>
        <p className="max-w-md text-sm leading-6 text-ink md:col-span-4 md:justify-self-end">
          Tell us what you are planning, what is getting in the way, and where you would like the project to go.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <a href={`mailto:${SITE.email}`} className="group rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/60 sm:p-7">
            <div className="mb-8 flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent"><Mail size={19} aria-hidden="true" /></span>
              <ArrowUpRight size={17} aria-hidden="true" className="text-ink transition-colors group-hover:text-accent" />
            </div>
            <p className="editorial-label mb-2">Email us</p>
            <h2 className="break-all text-lg font-semibold text-white sm:text-xl">{SITE.email}</h2>
            <p className="mt-2 text-sm leading-6 text-ink">For technical questions, product concerns, or a project introduction.</p>
          </a>

          <a href={SITE.calendly} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-primary/60 sm:p-7">
            <div className="mb-8 flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/15 text-primary"><CalendarDays size={19} aria-hidden="true" /></span>
              <ArrowUpRight size={17} aria-hidden="true" className="text-ink transition-colors group-hover:text-white" />
            </div>
            <p className="editorial-label mb-2">Talk with the team</p>
            <h2 className="text-lg font-semibold text-white sm:text-xl">Book a 30-minute call</h2>
            <p className="mt-2 text-sm leading-6 text-ink">A direct conversation about your goals, options, and project scope.</p>
          </a>

          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
            <p className="editorial-label mb-4">Follow our work</p>
            <div className="flex gap-2">
              <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="StackPlus on Instagram" className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-accent hover:text-accent"><InstagramIcon size={18} /></a>
              <a href={SITE.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="StackPlus on LinkedIn" className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-accent hover:text-accent"><LinkedInIcon size={18} /></a>
              <a href={SITE.social.tiktok} target="_blank" rel="noopener noreferrer" aria-label="StackPlus on TikTok" className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-accent hover:text-accent"><TikTokIcon size={18} /></a>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7 lg:p-10">
          <p className="editorial-label mb-3">Project enquiry</p>
          <h2 className="mb-8 max-w-xl text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
            Give us a little context. We&apos;ll take it from there.
          </h2>
          <InquiryForm id="contact-enquiry" subject="[Project enquiry] Contact page" full />
        </div>
      </div>
    </section>
  );
}
