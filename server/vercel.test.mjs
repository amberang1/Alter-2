import { test } from "node:test";
import assert from "node:assert/strict";
import { handle, limiter } from "./vercel.mjs";
import { GET } from "../api/status.mjs";
import { POST } from "../api/write.mjs";
const portrait = {
  bio: "[Name] is a thoughtful person. ".repeat(6).trim(),
  outlook: "She likes to try new things. ".repeat(6).trim(),
  social: "She asks people about their plans. ".repeat(6).trim(),
  focusTitle: "Work",
  focus: "She has a creative job. ".repeat(6).trim(),
  secondTitle: "Friends",
  second: "She enjoys hosting dinner parties. ".repeat(6).trim(),
  friction: "She asks for help with difficult things. ".repeat(6).trim(),
};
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
    model: "",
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
      {
        enabled: true,
        provider,
        model: {
          OpenRouter: "google/gemini-3.8-flash",
          Gemini: "gemini-3.8-flash",
          NanoGPT: "deepseek/deepseek-v4-pro-0813",
        }[provider],
      },
    );
  }
  const take = limiter();
  const result = portrait;
  let calls = 0;
  t.mock.method(globalThis, "fetch", async (url, options) => {
    calls++;
    assert.equal(url, "https://openrouter.ai/api/v1/chat/completions");
    assert.equal(options.headers.Authorization, "Bearer server-secret");
    const payload = JSON.parse(options.body);
    assert.equal(payload.model, "google/gemini-3.8-flash");
    assert.equal(payload.reasoning.effort, "low");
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

test("direct Gemini uses 3.8 Flash with structured output and low thinking", async (t) => {
  const result = portrait;
  t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(
      url,
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent",
    );
    assert.equal(options.headers["x-goog-api-key"], "server-secret");
    const config = JSON.parse(options.body).generationConfig;
    assert.equal(config.responseMimeType, "application/json");
    assert.equal(config.thinkingConfig.thinkingLevel, "low");
    return Response.json({
      candidates: [
        {
          content: {
            parts: [
              { thought: true, text: "private" },
              { text: JSON.stringify(result) },
            ],
          },
        },
      ],
    });
  });
  const r = await handle(
    write(),
    { GEMINI_API_KEY: "server-secret" },
    limiter(),
  );
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), result);
});

test("an explicit server model override is still respected", async () => {
  const r = await handle(status(), {
    OPENROUTER_API_KEY: "server-secret",
    ALTER_MODEL: "override/model",
  });
  assert.equal((await r.json()).model, "override/model");
});

test("NanoGPT key selects DeepSeek even with previous Gemini settings", async (t) => {
  const env = {
    NANOGPT_API_KEY: "nano-test",
    OPENROUTER_API_KEY: "old",
    ALTER_PROVIDER: "openrouter",
    ALTER_MODEL: "google/gemini-3.8-flash",
    ALTER_AI_KEY: "old",
  };
  const info = await (await handle(status(), env)).json();
  assert.equal(info.model, "deepseek/deepseek-v4-pro-0813");
  assert.equal(
    (
      await (
        await handle(status(), { ...env, NANOGPT_MODEL: "z-ai/glm-5.3" })
      ).json()
    ).model,
    "z-ai/glm-5.3",
  );

  t.mock.method(globalThis, "fetch", async (url, opts) => {
    assert.equal(url, "https://api.nano-gpt.com/api/v1/chat/completions");
    assert.equal(opts.headers.Authorization, "Bearer nano-test");
    const payload = JSON.parse(opts.body);
    assert.equal(payload.model, info.model);
    assert.equal(payload.reasoning, undefined);
    assert.equal(payload.reasoning_effort, "none");
    assert.equal(payload.max_tokens, 2048);
    assert.equal(payload.response_format.type, "json_object");
    return Response.json({
      choices: [{ message: { content: JSON.stringify(portrait) } }],
    });
  });
  assert.equal((await handle(write(), env, limiter())).status, 200);
});
