import type { NextConfig } from "next";
import { blobHostname } from "./src/lib/security";

const blobHost = blobHostname();
const aiOrigin = process.env.NEXT_PUBLIC_AI_API_URL ? new URL(process.env.NEXT_PUBLIC_AI_API_URL).origin : "";
const policy = ["default-src 'self'", "script-src 'self' 'unsafe-inline'", "style-src 'self' 'unsafe-inline'", `img-src 'self' data: blob: ${blobHost ? `https://${blobHost}` : ""}`, "font-src 'self'", `connect-src 'self' https://formsubmit.co ${aiOrigin}`, "form-action 'self' https://formsubmit.co https://calendly.com", "frame-src https://calendly.com", "object-src 'none'", "base-uri 'self'", "frame-ancestors 'none'"].join("; ");

const nextConfig: NextConfig = {
  // "ws" dipakai driver Neon di Node <= 21; jangan di-bundle oleh Next.
  serverExternalPackages: ["ws"],
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
      { key: "Strict-Transport-Security", value: "max-age=63072000" },
      { key: "Content-Security-Policy", value: "object-src 'none'; base-uri 'self'; frame-ancestors 'none'" },
      { key: "Content-Security-Policy-Report-Only", value: policy },
    ] }];
  },
  images: {
    // Hanya dev: sebagian jaringan (DNS64/NAT64) membuat host Blob terdeteksi sebagai IP privat.
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== "production",
    remotePatterns: [
      ...(blobHost ? [{ protocol: "https" as const, hostname: blobHost, pathname: "/portfolio/**" }] : []),
    ],
  },
};

export default nextConfig;
