import "server-only";
import { del } from "@vercel/blob";
import { allowedBlobUrl, blobHostname } from "@/lib/security";

export function isBlobUrl(url: string) {
  return allowedBlobUrl(url, blobHostname());
}

export async function deleteBlobs(urls: string[]) {
  const targets = urls.filter(isBlobUrl);
  if (targets.length === 0) return;
  try {
    const { db } = await import("@/lib/db");
    const projects = await db.portfolio.findMany({ where: { images: { hasSome: targets } }, select: { images: true } });
    const referenced = new Set(projects.flatMap((project) => project.images));
    const unused = targets.filter((url) => !referenced.has(url));
    if (unused.length) await del(unused);
  } catch (error) { console.error("Failed to delete blobs:", error); }
}
