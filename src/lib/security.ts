import { createHmac } from "node:crypto";
import { isIP } from "node:net";

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}

export function passwordTag(hash: string, secret: string): string {
  return createHmac("sha256", secret).update(hash).digest("base64url");
}

export function trustedClientIp(headers: Pick<Headers, "get">, env: Readonly<Record<string, string | undefined>> = process.env): string | null {
  // Only trust a header when the ingress is configured to overwrite it.
  const name = env.VERCEL === "1" ? "x-vercel-forwarded-for" : env.AUTH_TRUSTED_PROXY_HEADER;
  if (!name) return null;
  const value = headers.get(name)?.trim();
  return value && isIP(value) ? value : null;
}

export function blobHostname(env: Readonly<Record<string, string | undefined>> = process.env): string | null {
  const explicit = env.BLOB_PUBLIC_HOSTNAME?.trim().toLowerCase();
  if (explicit) {
    if (!/^[a-z0-9-]+\.public\.blob\.vercel-storage\.com$/.test(explicit)) throw new Error("Invalid BLOB_PUBLIC_HOSTNAME.");
    return explicit;
  }
  const id = env.BLOB_STORE_ID?.replace(/^store_/, "").toLowerCase();
  return id && /^[a-z0-9]+$/.test(id) ? `${id}.public.blob.vercel-storage.com` : null;
}

export function allowedBlobUrl(url: string, hostname: string | null): boolean {
  if (!hostname) return false;
  try {
    const u = new URL(url);
    return u.protocol === "https:" && u.hostname === hostname && !u.port && !u.username && !u.password && u.pathname.startsWith("/portfolio/");
  } catch { return false; }
}
