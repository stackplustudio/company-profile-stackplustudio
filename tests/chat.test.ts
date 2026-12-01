import assert from "node:assert/strict";
import { afterEach, mock, test } from "node:test";
import { sendChat } from "../src/services/chatService";

const original = process.env.NEXT_PUBLIC_AI_API_URL;
afterEach(() => { mock.restoreAll(); if (original === undefined) delete process.env.NEXT_PUBLIC_AI_API_URL; else process.env.NEXT_PUBLIC_AI_API_URL = original; });

test("Chat sends the documented request and returns the backend answer", async () => {
  process.env.NEXT_PUBLIC_AI_API_URL = "https://assistant.example.test/";
  mock.method(globalThis, "fetch", async (url: string, options: RequestInit) => {
    assert.equal(url, "https://assistant.example.test/chat");
    assert.equal(options.method, "POST");
    assert.deepEqual(JSON.parse(options.body as string), { message: "Which services are available?" });
    assert.ok(options.signal);
    return Response.json({ answer: "Website and app development." });
  });
  assert.equal(await sendChat("Which services are available?"), "Website and app development.");
});
test("Chat rejects service errors and malformed answers", async () => {
  process.env.NEXT_PUBLIC_AI_API_URL = "https://assistant.example.test";
  mock.method(globalThis, "fetch", async () => new Response("Unavailable", { status: 503 }));
  await assert.rejects(sendChat("Hello"), /unavailable/);
  mock.restoreAll();
  mock.method(globalThis, "fetch", async () => Response.json({ response: "Wrong contract" }));
  await assert.rejects(sendChat("Hello"), /Invalid chat response/);
});
test("Unconfigured chat fails without calling a localhost fallback", async () => {
  delete process.env.NEXT_PUBLIC_AI_API_URL;
  const fetch = mock.method(globalThis, "fetch", async () => { throw new Error("Unexpected request"); });
  await assert.rejects(sendChat("Hello"), /not configured/);
  assert.equal(fetch.mock.callCount(), 0);
});
