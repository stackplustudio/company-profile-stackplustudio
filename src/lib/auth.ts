import "server-only";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { cache } from "react";
import { timingSafeEqual } from "node:crypto";
import { passwordTag } from "@/lib/security";

export const SESSION_COOKIE = "sp_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 jam

function getSecret() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) throw new Error("AUTH_SECRET belum diset atau kurang dari 32 karakter.");
  return new TextEncoder().encode(secret);
}

export type AdminSession = { adminId: string; email: string };

export async function createSessionToken(session: AdminSession) {
  const user = await db.adminUser.findUnique({ where: { id: session.adminId } });
  if (!user || user.email !== session.email) throw new Error("UNAUTHORIZED");
  return new SignJWT({ email: user.email, version: user.sessionVersion, passwordTag: passwordTag(user.passwordHash, process.env.AUTH_SECRET!) })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(session.adminId)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(getSecret());
}

export async function verifySessionToken(token: string | undefined): Promise<AdminSession | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecret(), { algorithms: ["HS256"] });
    if (!payload.sub || typeof payload.email !== "string" || !Number.isInteger(payload.version) || typeof payload.passwordTag !== "string") return null;
    const user = await db.adminUser.findUnique({ where: { id: payload.sub } });
    if (!user || user.email !== payload.email || user.sessionVersion !== payload.version) return null;
    const expected = Buffer.from(passwordTag(user.passwordHash, process.env.AUTH_SECRET!));
    const actual = Buffer.from(payload.passwordTag);
    if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null;
    return { adminId: user.id, email: user.email };
  } catch {
    return null;
  }
}

export async function setSessionCookie(session: AdminSession) {
  (await cookies()).set(SESSION_COOKIE, await createSessionToken(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function clearSessionCookie() {
  (await cookies()).delete(SESSION_COOKIE);
}

export const getSession = cache(async () => {
  return verifySessionToken((await cookies()).get(SESSION_COOKIE)?.value);
});

export async function revokeAdminSessions(adminId: string) {
  await db.adminUser.update({ where: { id: adminId }, data: { sessionVersion: { increment: 1 } } });
}

/** Panggil di awal SETIAP Server Action / Route Handler admin. */
export async function requireAdmin(): Promise<AdminSession> {
  const session = await getSession();
  if (!session) throw new Error("UNAUTHORIZED");
  return session;
}

// Hash dummy supaya waktu respons sama baik email ada maupun tidak.
let dummyHash: string | undefined;
const getDummyHash = () => (dummyHash ??= bcrypt.hashSync("stackplus-dummy-password", 12));

export async function verifyAdminCredentials(email: string, password: string) {
  const user = await db.adminUser.findUnique({ where: { email: email.toLowerCase() } });
  const ok = await bcrypt.compare(password, user?.passwordHash ?? getDummyHash());
  if (!user || !ok) return null;
  return { adminId: user.id, email: user.email } satisfies AdminSession;
}
