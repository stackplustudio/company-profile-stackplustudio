import "server-only";
import { cache } from "react";
import { db } from "@/lib/db";
import type { PortfolioCategory, ServiceType } from "@/generated/prisma/enums";

const publicWhere = { published: true } as const;
const ordering = [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }] as const;
const summary = { id: true, slug: true, title: true, category: true, year: true, summary: true, role: true, metric: true, techStack: true, images: true, demoUrl: true, featured: true, published: true, sortOrder: true, createdAt: true, updatedAt: true } as const;

export const getPublishedPortfolios = cache((category?: PortfolioCategory, take = 100) =>
  db.portfolio.findMany({ where: { ...publicWhere, ...(category ? { category } : {}) }, orderBy: [...ordering], take, select: summary }));

export const getLatestPortfolios = cache((take = 4) =>
  db.portfolio.findMany({ where: publicWhere, orderBy: [...ordering], take, select: summary }));

export const getRelatedPortfolios = cache((category: PortfolioCategory, excludeId: string) =>
  db.portfolio.findMany({ where: { ...publicWhere, category, id: { not: excludeId } }, orderBy: [...ordering], take: 3, select: summary }));

export const getPortfolioBySlug = cache((slug: string) =>
  db.portfolio.findFirst({ where: { slug, ...publicWhere } }));

export const getServicePlans = cache((serviceType: ServiceType, category?: string) =>
  db.servicePricing.findMany({ where: { serviceType, ...(category ? { category } : {}) }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }));

export const getSiteStats = cache(() =>
  db.siteStat.findMany({ where: publicWhere, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }));
