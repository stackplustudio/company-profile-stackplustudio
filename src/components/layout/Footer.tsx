"use client";

import Link from "next/link";
import { footerLinks } from "@/data";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";

export default function Footer() {
  const pathname = usePathname();

  // Sembunyikan Footer di halaman admin
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="pt-20 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-gray-200/60 mt-20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

        {/* Kolom 1: Logo & Deskripsi */}
        <div className="col-span-1">
          <Link href="/" className="inline-block mb-6">
            <Image
              src="/icons/logonavbarbackgorund_biru.png"
              alt="StackPlus Studio Logo"
              width={300}
              height={90}
              className="w-auto h-8 md:h-10 object-contain"
            />
          </Link>
          <p className="text-gray-600 text-sm leading-relaxed pr-4">
            Websites, apps, AI chatbots and design from the StackPlus Studio team.
          </p>
        </div>

        {/* Kolom 2: Quick Links */}
        <div>
          <h2 className="text-primary font-bold text-sm mb-6">Quick Links</h2>
          <ul className="space-y-4">
            {footerLinks.quickLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="text-gray-600 text-sm hover:text-primary transition-colors">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Kolom 3: Services */}
        <div>
          <h2 className="text-primary font-bold text-sm mb-6">Services</h2>
          <ul className="space-y-4">
            {footerLinks.services.map((link) => {
              // Membuat pengecekan lebih fleksibel (tidak peka huruf besar/kecil)
              const name = link.name.toLowerCase();
              let targetHref = link.href;

              if (name.includes("web dev")) targetHref = "/service/web-development";
              else if (name.includes("ui/ux")) targetHref = "/service/ui-ux-design";
              else if (name.includes("mobile")) targetHref = "/service/mobile-development";
              else if (name.includes("chatbot")) targetHref = "/service/ai-chatbot";
              else if (name.includes("branding")) targetHref = "/service/branding-design";

              return (
                <li key={link.name}>
                  <Link
                    href={targetHref}
                    className="text-gray-600 text-sm hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Kolom 4: Connect */}
        <div>
          <h2 className="text-primary font-bold text-sm mb-6">Connect</h2>
          <div className="flex gap-3">

            {/* Instagram */}
            <Link
              aria-label="StackPlus on Instagram" href={SITE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 bg-primary rounded-lg flex items-center justify-center text-white hover:opacity-90 transition-opacity"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </Link>

            {/* LinkedIn */}
            <Link
              aria-label="StackPlus on LinkedIn" href={SITE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 bg-primary rounded-lg flex items-center justify-center text-white hover:opacity-90 transition-opacity"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </Link>

            {/* TikTok */}
            <Link
              aria-label="StackPlus on TikTok" href={SITE.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 bg-primary rounded-lg flex items-center justify-center text-white hover:opacity-90 transition-opacity"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 15.68a6.34 6.34 0 0 0 6.27 6.28A6.35 6.35 0 0 0 17.5 15.63V8.81a8.3 8.3 0 0 0 4.19 1.25V6.62a4.8 4.8 0 0 1-2.1-.68z"/>
              </svg>
            </Link>

          </div>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-200/60">
        <p className="text-gray-600 text-sm mb-4 md:mb-0">
          © 2026 StackPlus. All rights reserved.
        </p>
        <div className="flex gap-6 text-sm text-gray-600">
          <Link href="/privacy" className="hover:text-primary">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-primary">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
