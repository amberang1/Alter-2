import { test } from "node:test";
import assert from "node:assert/strict";
import { handle, limiter } from "./vercel.mjs";
import { GET } from "../api/status.mjs";
import { POST } from "../api/write.mjs";
const origin = "https://alter.example";
const status = () => new Request(origin + "/api/status");
function write(ip = "test", site = origin) {
  return new Request(origin + "/api/write", {
    method: "POST",
    headers: {
      "x-vercel-forwarded-for": ip,
      "content-type": "application/json",
      origin: site,
    },
    body: JSON.stringify({
      kind: "build",
      data: {
        goals: ["Charisma"],
        nature: ["Introverted"],
        growth: ["Witty"],
        details: "I volunteer.",
        previous: "My old draft",
        name: "private",
        evidence: ["private"],
      },
    }),
  });
}
test("Vercel handlers keep credentials server-side and work with a single key", async (t) => {
  const env = { OPENROUTER_API_KEY: "server-secret" };
  assert.equal(typeof POST, "function");
  assert.equal(typeof GET, "function");
  assert.deepEqual(await (await handle(status(), {})).json(), {
    enabled: false,
    provider: "",
  });
  assert.equal((await handle(write(), {})).status, 503);
  assert.equal(
    (await handle(write("any", "https://wrong.example"), env)).status,
    403,
  );
  for (const [key, provider] of Object.entries({
    OPENROUTER_API_KEY: "OpenRouter",
    ALTER_AI_KEY: "OpenRouter",
    NANOGPT_API_KEY: "NanoGPT",
    GEMINI_API_KEY: "Gemini",
  })) {
    assert.deepEqual(
      await (await handle(status(), { [key]: "server-secret" })).json(),
      { enabled: true, provider },
    );
  }
  const take = limiter();
  const result = {
    bio: "New identity",
    ordinary: "Every day",
    friction: "What I trust",
    release: "An old habit",
  };
  let calls = 0;
  t.mock.method(globalThis, "fetch", async (url, options) => {
    calls++;
    assert.equal(url, "https://openrouter.ai/api/v1/chat/completions");
    assert.equal(options.headers.Authorization, "Bearer server-secret");
    const payload = JSON.parse(options.body);
    const data = JSON.parse(payload.messages[1].content);
    assert.deepEqual(data.growth, ["Witty"]);
    assert.equal(data.details, "I volunteer.");
    assert.equal(data.previous, "My old draft");
    assert.ok(!JSON.stringify(data).includes("private"));
    return Response.json({
      choices: [{ message: { content: JSON.stringify(result) } }],
    });
  });
  const limits = { ...env, NETWORK_LIMIT: 1, DAILY_LIMIT: 2 };
  for (const [ip, status] of [
    ["a", 200],
    ["a", 429],
    ["b", 200],
    ["c", 429],
  ]) {
    const r = await handle(write(ip), limits, take);
    assert.equal(r.status, status);
    if (status === 200) assert.deepEqual(await r.json(), result);
  }
  assert.equal(calls, 2);
});
test("Vercel returns only a safe reason for a rejected provider key", async (t) => {
  t.mock.method(
    globalThis,
    "fetch",
    async () => new Response("secret provider details", { status: 402 }),
  );
  const r = await handle(write(), { ALTER_AI_KEY: "server-secret" }, limiter());
  assert.equal(r.status, 502);
  assert.deepEqual(await r.json(), { reason: "account" });
});
