import dotenv from "dotenv";
import { list, del } from "@vercel/blob";
dotenv.config({ path: ".env.local", quiet: true });

async function main() {
  const { db } = await import("../src/lib/db");
  const projects = await db.portfolio.findMany({ select: { images: true } });
  const referenced = new Set(projects.flatMap((project) => project.images));
  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
  const targets: string[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: "portfolio/uploads/", cursor });
    targets.push(...page.blobs.filter((blob) => blob.uploadedAt.getTime() < cutoff && !referenced.has(blob.url)).map((blob) => blob.url));
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  const apply = process.argv.includes("--apply");
  console.log(`${targets.length} unreferenced uploads older than 24 hours. Mode: ${apply ? "delete" : "dry run"}.`);
  if (apply && targets.length) await del(targets);
  await db.$disconnect();
}
main().catch((error) => { console.error("Upload cleanup failed:", error instanceof Error ? error.message : "Unknown error"); process.exitCode = 1; });
