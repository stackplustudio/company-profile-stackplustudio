import assert from "node:assert/strict";
import { test } from "node:test";
import { createHash, randomUUID } from "node:crypto";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";

test("Database-backed admin security", { skip: process.env.RUN_DB_SECURITY_TESTS !== "1" }, async (t) => {
  dotenv.config({ path: ".env.local", quiet: true });
  const { db } = await import("../src/lib/db");
  const auth = await import("../src/lib/auth");
  const { consumeLoginAttempt } = await import("../src/lib/login-rate-limit");
  const id = `remediation-${randomUUID()}`;
  const email = `${id}@example.invalid`;
  const password = randomUUID();
  const source = "192.0.2.235";
  const hash = (value: string) => createHash("sha256").update(value).digest("hex");
  const keys = [hash(`account:${email}`), hash(`ip:${source}`)];
  const previousHeader = process.env.AUTH_TRUSTED_PROXY_HEADER;
  const previousVercel = process.env.VERCEL;
  process.env.AUTH_TRUSTED_PROXY_HEADER = "x-remediation-test-ip";
  delete process.env.VERCEL;
  const headers = new Headers({ "x-remediation-test-ip": source });
  try {
    await db.adminUser.create({ data: { id, email, passwordHash: await bcrypt.hash(password, 4) } });
    await t.test("real credential verification accepts only the fixture password", async () => {
      assert.deepEqual(await auth.verifyAdminCredentials(email, password), { adminId: id, email });
      assert.equal(await auth.verifyAdminCredentials(email, "wrong-password"), null);
    });
    await t.test("JWT validates account state and session version", async () => {
      const token = await auth.createSessionToken({ adminId: id, email });
      assert.deepEqual(await auth.verifySessionToken(token), { adminId: id, email });
      assert.equal(await auth.verifySessionToken(`${token}tampered`), null);
      await auth.revokeAdminSessions(id);
      assert.equal(await auth.verifySessionToken(token), null);
    });
    await t.test("password changes invalidate a previously signed session", async () => {
      const token = await auth.createSessionToken({ adminId: id, email });
      await db.adminUser.update({ where: { id }, data: { passwordHash: await bcrypt.hash(randomUUID(), 4) } });
      assert.equal(await auth.verifySessionToken(token), null);
    });
    await t.test("concurrent login attempts share an atomic account limit", async () => {
      await db.loginRateBucket.deleteMany({ where: { key: { in: keys } } });
      const results = await Promise.all(Array.from({ length: 10 }, () => consumeLoginAttempt(email, headers)));
      assert.equal(results.filter(Boolean).length, 5);
      assert.equal(await consumeLoginAttempt(email, headers), false);
    });
    await t.test("expired buckets reset and stale keys are cleaned", async () => {
      await db.loginRateBucket.updateMany({ where: { key: { in: keys } }, data: { expiresAt: new Date(0) } });
      assert.equal(await consumeLoginAttempt(email, headers), true);
      const bucket = await db.loginRateBucket.findUniqueOrThrow({ where: { key: keys[0] } });
      assert.equal(bucket.count, 1);
      assert.ok(bucket.expiresAt.getTime() > Date.now());
    });
    await t.test("deleted admin accounts cannot use an old token", async () => {
      const token = await auth.createSessionToken({ adminId: id, email });
      await db.adminUser.delete({ where: { id } });
      assert.equal(await auth.verifySessionToken(token), null);
    });
  } finally {
    await db.adminUser.deleteMany({ where: { id } });
    await db.loginRateBucket.deleteMany({ where: { key: { in: keys } } });
    if (previousHeader === undefined) delete process.env.AUTH_TRUSTED_PROXY_HEADER; else process.env.AUTH_TRUSTED_PROXY_HEADER = previousHeader;
    if (previousVercel === undefined) delete process.env.VERCEL; else process.env.VERCEL = previousVercel;
    await db.$disconnect();
  }
});
