import assert from "node:assert/strict";
import { test } from "node:test";
import { allowedBlobUrl, blobHostname, passwordTag, serializeJsonLd, trustedClientIp } from "../src/lib/security";
import { inspectUpload, MAX_UPLOAD_BYTES } from "../src/lib/upload";
import { png } from "./image-fixture";

test("JSON-LD escapes HTML delimiters without changing CMS data", () => {
  const original = { title: "</script><img src=x onerror=alert(1)>", description: "a & b\u2028line\u2029end" };
  const serialized = serializeJsonLd(original);
  assert.equal(/[<>&\u2028\u2029]/u.test(serialized), false);
  assert.deepEqual(JSON.parse(serialized), original);
});
test("Blob allowlist rejects other public stores and URL confusion", () => {
  const host = "ourstore.public.blob.vercel-storage.com";
  assert.equal(allowedBlobUrl(`https://${host}/portfolio/project.png`, host), true);
  for (const url of [`http://${host}/portfolio/a.png`, "https://another.public.blob.vercel-storage.com/portfolio/a.png", `https://${host}.evil.test/portfolio/a.png`, `https://user:password@${host}/portfolio/a.png`, `https://${host}:8443/portfolio/a.png`, `https://${host}/other/a.png`]) assert.equal(allowedBlobUrl(url, host), false);
  assert.equal(allowedBlobUrl(`https://${host}/portfolio/a.png`, null), false);
  assert.equal(blobHostname({ BLOB_STORE_ID: "store_ourstore" }), host);
  assert.throws(() => blobHostname({ BLOB_PUBLIC_HOSTNAME: "evil.test" }));
});
test("Forwarded-For is ignored without an explicit trusted ingress", () => {
  const headers = new Headers({ "x-forwarded-for": "198.51.100.1", "x-real-ip": "192.0.2.5", "x-vercel-forwarded-for": "203.0.113.9" });
  assert.equal(trustedClientIp(headers, {}), null);
  assert.equal(trustedClientIp(headers, { AUTH_TRUSTED_PROXY_HEADER: "x-real-ip" }), "192.0.2.5");
  assert.equal(trustedClientIp(headers, { VERCEL: "1" }), "203.0.113.9");
  assert.equal(trustedClientIp(new Headers({ "x-real-ip": "192.0.2.5, 1.2.3.4" }), { AUTH_TRUSTED_PROXY_HEADER: "x-real-ip" }), null);
});
test("Password session tags change with password hashes and keys", () => {
  const tag = passwordTag("hash-a", "test-secret");
  assert.equal(tag, passwordTag("hash-a", "test-secret"));
  assert.notEqual(tag, passwordTag("hash-b", "test-secret"));
  assert.notEqual(tag, passwordTag("hash-a", "other-secret"));
  assert.equal(tag.includes("hash-a"), false);
});
test("Upload inspection accepts a real landscape PNG", () => {
  assert.deepEqual(inspectUpload(png(), "image/png"), { width: 20, height: 10, extension: "png" });
});
test("Upload inspection rejects MIME mismatch, non-images, portrait and excessive dimensions", () => {
  assert.throws(() => inspectUpload(png(), "image/jpeg"), /contents/);
  assert.throws(() => inspectUpload(Buffer.from("<svg/>"), "image/svg+xml"), /Only JPG/);
  assert.throws(() => inspectUpload(Buffer.from("not an image"), "image/png"), /valid image/);
  assert.throws(() => inspectUpload(png(10, 20), "image/png"), /landscape/);
  assert.throws(() => inspectUpload(png(9000, 1), "image/png"), /dimensions/);
  assert.throws(() => inspectUpload(Buffer.alloc(MAX_UPLOAD_BYTES + 1), "image/png"), /4 MB/);
});
