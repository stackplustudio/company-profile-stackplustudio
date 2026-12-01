"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { footerLinks } from "@/data";
import { SITE } from "@/lib/site";
import { getServiceHref } from "@/components/ui/ServiceCard";
import { InstagramIcon, LinkedInIcon, TikTokIcon } from "@/components/ui/SocialIcons";

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="border-t border-line bg-[#07080A] text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="relative mb-6 block h-10 w-36"><Image src="/icons/navbarnobackground_putih.png" alt="StackPlus Studio" fill sizes="144px" className="object-contain object-left" /></Link>
            <p className="max-w-xs text-sm leading-7 text-ink">Websites, mobile apps, AI chatbots, and product design from the StackPlus Studio team.</p>
            <a href={`mailto:${SITE.email}`} className="mt-7 inline-flex items-center gap-2 text-sm text-white hover:text-accent">{SITE.email} <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <div><h2 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-accent">Explore</h2><ul className="space-y-3">{footerLinks.quickLinks.map((link) => <li key={link.name}><Link href={link.href} className="text-sm text-ink transition-colors hover:text-white">{link.name}</Link></li>)}</ul></div>
          <div><h2 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-accent">Services</h2><ul className="space-y-3">{footerLinks.services.map((link) => <li key={link.name}><Link href={getServiceHref(link.name, link.href)} className="text-sm text-ink transition-colors hover:text-white">{link.name}</Link></li>)}</ul></div>
          <div>
            <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-accent">Keep in touch</h2>
            <p className="max-w-xs text-sm leading-7 text-ink">Have a product in mind? Tell us what needs to work better.</p>
            <a href={SITE.calendly} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 py-3 text-xs font-bold text-background hover:bg-white">Book a session <ArrowUpRight size={14} aria-hidden="true" /></a>
            <div className="mt-7 flex gap-2">
              <a aria-label="StackPlus on Instagram" href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink hover:border-accent hover:text-accent"><InstagramIcon size={16} /></a>
              <a aria-label="StackPlus on LinkedIn" href={SITE.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink hover:border-accent hover:text-accent"><LinkedInIcon size={16} /></a>
              <a aria-label="StackPlus on TikTok" href={SITE.social.tiktok} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink hover:border-accent hover:text-accent"><TikTokIcon size={16} /></a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-line"><div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-5 text-xs text-ink sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12"><p>© 2026 StackPlus Studio. All rights reserved.</p><div className="flex gap-5"><Link href="/privacy" className="hover:text-white">Privacy Policy</Link><Link href="/terms" className="hover:text-white">Terms of Service</Link></div></div></div>
    </footer>
  );
}
