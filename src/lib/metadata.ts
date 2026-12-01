import type { Metadata } from "next";
import { SITE } from "./site";

export const SOCIAL_IMAGE = "/icons/social-logo.png";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${SITE.name}`, description, url: path, siteName: SITE.name, type: "website", locale: "en_US", images: [{ url: SOCIAL_IMAGE, alt: SITE.name }] },
    twitter: { card: "summary", title: `${title} | ${SITE.name}`, description, images: [SOCIAL_IMAGE] },
  };
}
