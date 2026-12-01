"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setIsOpen(false); trigger.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);
  if (pathname.startsWith("/admin")) return null;

  const active = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);
  return <header className={cn("fixed inset-x-0 top-0 z-50 flex flex-col items-center transition-colors", isScrolled ? "rounded-b-3xl border-b border-line bg-background/95 pb-3 shadow-sm" : "bg-background/95")}>
    <div className="rounded-b-2xl bg-ink px-6 py-1.5 text-xs font-medium text-white">Available for new projects</div>
    <nav aria-label="Main navigation" className="mx-auto mt-3 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="relative block h-[45px] w-[150px] shrink-0" onClick={() => setIsOpen(false)}>
          <Image src="/icons/logonavbarbackgorund_biru.png" alt="StackPlus Studio home" fill sizes="150px" loading="eager" className="object-contain object-left" />
        </Link>
        <div className="hidden items-center rounded-full border border-line bg-white p-1.5 lg:flex">
          {navLinks.map((link) => <Link key={link.href} href={link.href} aria-current={active(link.href) ? "page" : undefined} className={cn("flex min-h-11 items-center rounded-full px-5 text-xs font-bold transition-colors", active(link.href) ? "bg-primary text-white" : "text-gray-600 hover:bg-surface-alt hover:text-ink-dark")}>{link.name}</Link>)}
        </div>
        <a href={SITE.calendly} target="_blank" rel="noopener noreferrer" className="hidden min-h-11 items-center rounded-full bg-ink px-6 py-3 text-xs font-bold text-white hover:bg-ink-dark lg:flex">Book a session</a>
        <button ref={trigger} type="button" aria-expanded={isOpen} aria-controls="mobile-navigation" aria-label={isOpen ? "Close menu" : "Open menu"} onClick={() => setIsOpen(!isOpen)} className="flex min-h-11 items-center gap-2 rounded-xl border border-line bg-white px-3 text-sm font-semibold text-ink lg:hidden">
          {isOpen ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />} Menu
        </button>
      </div>
      {isOpen && <div id="mobile-navigation" className="max-h-[calc(100dvh-120px)] space-y-2 overflow-y-auto border-t border-line bg-background py-4 lg:hidden">
        {navLinks.map((link) => <Link key={link.href} href={link.href} aria-current={active(link.href) ? "page" : undefined} onClick={() => setIsOpen(false)} className={cn("block min-h-11 rounded-xl px-4 py-3 font-semibold", active(link.href) ? "bg-primary text-white" : "text-ink hover:bg-surface-alt")}>{link.name}</Link>)}
        <a href={SITE.calendly} target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)} className="block min-h-11 rounded-xl bg-ink px-4 py-3 text-center font-semibold text-white">Book a session</a>
      </div>}
    </nav>
  </header>;
}
