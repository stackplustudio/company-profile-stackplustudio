import { NextResponse } from "next/server";
import { put, del } from "@vercel/blob";
import { requireAdmin } from "@/lib/auth";
import { isBlobUrl } from "@/lib/blob";
import { db } from "@/lib/db";
import { inspectUpload, MAX_UPLOAD_BYTES } from "@/lib/upload";

export async function POST(request: Request) {
  try { await requireAdmin(); } catch { return NextResponse.json({ error: "Unauthorized" }, { status: 401 }); }
  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
  if (file.size > MAX_UPLOAD_BYTES) return NextResponse.json({ error: "Image is larger than 4 MB." }, { status: 400 });
  let image;
  try { image = inspectUpload(new Uint8Array(await file.arrayBuffer()), file.type); }
  catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Invalid image." }, { status: 400 }); }
  try {
    const blob = await put(`portfolio/uploads/project.${image.extension}`, file, { access: "public", addRandomSuffix: true, contentType: file.type });
    return NextResponse.json({ url: blob.url, width: image.width, height: image.height });
  } catch {
    return NextResponse.json({ error: "Image storage is temporarily unavailable. Please retry." }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  try { await requireAdmin(); } catch { return NextResponse.json({ error: "Unauthorized" }, { status: 401 }); }
  const body = await request.json().catch(() => null);
  if (!body || !Array.isArray(body.urls) || body.urls.length > 4 || !body.urls.every((url: unknown) => typeof url === "string" && isBlobUrl(url) && new URL(url).pathname.startsWith("/portfolio/uploads/"))) return NextResponse.json({ error: "Invalid upload URLs." }, { status: 400 });
  try {
    const references = await db.portfolio.findMany({ where: { images: { hasSome: body.urls } }, select: { images: true } });
    const linked = new Set(references.flatMap((p) => p.images));
    const unused = (body.urls as string[]).filter((url) => !linked.has(url));
    if (unused.length) await del(unused);
    return NextResponse.json({ deleted: unused.length });
  } catch {
    return NextResponse.json({ error: "Could not clean up uploads." }, { status: 503 });
  }
}
