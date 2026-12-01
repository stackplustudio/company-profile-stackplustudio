"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, Menu, X } from "lucide-react";
import { navLinks } from "@/data";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";
import { InstagramIcon, LinkedInIcon, TikTokIcon } from "@/components/ui/SocialIcons";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);

  if (pathname.startsWith("/admin")) return null;
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 border-b transition-colors", isScrolled ? "border-line bg-background/95 backdrop-blur-md" : "border-transparent bg-background/70 backdrop-blur-sm")}>
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-12">
        <Link href="/" aria-label="StackPlus Studio home" className="relative block h-9 w-32 shrink-0 sm:h-10 sm:w-36" onClick={() => setIsOpen(false)}>
          <Image src="/icons/navbarnobackground_putih.png" alt="StackPlus Studio" fill sizes="144px" className="object-contain object-left" />
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => <Link key={link.href} href={link.href} aria-current={active(link.href) ? "page" : undefined} className={cn("min-h-10 px-4 py-2 text-[11px] font-bold tracking-[0.14em] transition-colors", active(link.href) ? "text-accent" : "text-ink hover:text-white")}>{link.name}</Link>)}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <span className="hidden items-center gap-2 text-[11px] font-medium text-ink xl:inline-flex"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />Available for new projects</span>
          <a href={`mailto:${SITE.email}`} aria-label={`Email ${SITE.name}`} className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-accent hover:text-accent"><Mail size={15} aria-hidden="true" /></a>
          <a href={SITE.calendly} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-bold text-background transition-colors hover:bg-white">Start a project <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
        <button ref={trigger} type="button" aria-expanded={isOpen} aria-controls="mobile-navigation" aria-label={isOpen ? "Close menu" : "Open menu"} onClick={() => setIsOpen(!isOpen)} className="flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-xs font-bold tracking-[0.12em] text-white lg:hidden">
          {isOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />} <span>{isOpen ? "CLOSE" : "MENU"}</span>
        </button>
      </div>
      {isOpen && <div id="mobile-navigation" className="border-t border-line bg-background px-5 py-5 sm:px-8 lg:hidden">
        <nav aria-label="Mobile navigation" className="space-y-1">{navLinks.map((link) => <Link key={link.href} href={link.href} aria-current={active(link.href) ? "page" : undefined} onClick={() => setIsOpen(false)} className={cn("block border-b border-line py-3 text-sm font-bold tracking-[0.12em]", active(link.href) ? "text-accent" : "text-white")}>{link.name}</Link>)}</nav>
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex gap-2 text-ink">
            <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="StackPlus on Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-line hover:border-accent hover:text-accent"><InstagramIcon size={16} /></a>
            <a href={SITE.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="StackPlus on LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-full border border-line hover:border-accent hover:text-accent"><LinkedInIcon size={16} /></a>
            <a href={SITE.social.tiktok} target="_blank" rel="noopener noreferrer" aria-label="StackPlus on TikTok" className="flex h-10 w-10 items-center justify-center rounded-full border border-line hover:border-accent hover:text-accent"><TikTokIcon size={16} /></a>
          </div>
          <a href={SITE.calendly} target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 py-3 text-xs font-bold text-background">Start a project <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </div>}
    </header>
  );
}
