import dotenv from "dotenv";
dotenv.config({ path: ".env.local", quiet: true });

async function main() {
  const email = process.argv[2]?.trim().toLowerCase();
  if (!email || !email.includes("@")) throw new Error("Usage: npm run admin:revoke -- admin@example.com");
  const { db } = await import("../src/lib/db");
  await db.adminUser.update({ where: { email }, data: { sessionVersion: { increment: 1 } } });
  console.log("Active sessions revoked for the specified account.");
  await db.$disconnect();
}
main().catch((error) => { console.error(error instanceof Error ? error.message : "Session revocation failed"); process.exitCode = 1; });
