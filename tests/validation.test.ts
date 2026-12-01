import assert from "node:assert/strict";
import { test } from "node:test";
import { serviceSchema, statSchema } from "../src/lib/validation";

const service = { serviceType: "WEB_DEVELOPMENT", category: "GENERAL", name: "Starter", description: "A focused website package.", isPro: false, benefits: ["Responsive layout", ""], codeTypes: [], techTools: [], sortOrder: 0 };

test("service validation preserves legitimate content and removes empty benefits", () => {
  assert.deepEqual(serviceSchema.parse(service).benefits, ["Responsive layout"]);
});

test("service category must belong to its service type", () => {
  assert.equal(serviceSchema.safeParse({ ...service, category: "Logo" }).success, false);
});

test("service validation bounds user controlled strings and arrays", () => {
  assert.equal(serviceSchema.safeParse({ ...service, name: "x".repeat(61) }).success, false);
  assert.equal(serviceSchema.safeParse({ ...service, benefits: Array(31).fill("Benefit") }).success, false);
});

test("statistics reject negative and non-integer values", () => {
  const stat = { label: "Products", unit: "Delivered", icon: "rocket", source: "MANUAL", value: 1, suffix: "", sortOrder: 0, published: true };
  assert.equal(statSchema.safeParse(stat).success, true);
  assert.equal(statSchema.safeParse({ ...stat, value: -1 }).success, false);
  assert.equal(statSchema.safeParse({ ...stat, value: 1.5 }).success, false);
});
