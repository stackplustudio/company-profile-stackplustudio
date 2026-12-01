ALTER TABLE "admin_users" ADD COLUMN "sessionVersion" INTEGER NOT NULL DEFAULT 0;

CREATE TABLE "login_rate_buckets" (
  "key" TEXT NOT NULL,
  "count" INTEGER NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "login_rate_buckets_pkey" PRIMARY KEY ("key")
);
CREATE INDEX "login_rate_buckets_expiresAt_idx" ON "login_rate_buckets"("expiresAt");
