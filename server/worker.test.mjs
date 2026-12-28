import { test } from "node:test";
import assert from "node:assert/strict";
import worker, { Allowance } from "./worker.mjs";

function environment() {
  const entries = new Map();
  const ctx = {
    storage: {
      transaction: (fn) =>
        fn({ get: (k) => entries.get(k), put: (k, v) => entries.set(k, v) }),
    },
  };
  const env = {
    PROVIDER: "openrouter",
    ALTER_AI_KEY: "unit-test-only",
    DAILY_LIMIT: 4,
    NETWORK_LIMIT: 3,
  };
  const obj = new Allowance(ctx, env);
  env.ALLOWANCE = {
    idFromName: (x) => x,
    get: () => ({ fetch: (url, opts) => obj.fetch(new Request(url, opts)) }),
  };
  return { env, entries };
}
const profile = {
  goals: ["Self-trust"],
  vibe: "Calm",
  bio: "I can decide",
  ordinary: "I walk",
  friction: "I take a breath",
};
const origin = "https://test.example";
function post(env, kind, data, address = "test", site = origin) {
  const body = JSON.stringify({ kind, data });
  return worker.fetch(
    new Request(origin + "/api/write", {
      method: "POST",
      body,
      headers: {
        origin: site,
        "content-length": String(Buffer.byteLength(body)),
        "content-type": "application/json",
        "CF-Connecting-IP": address,
      },
    }),
    env,
  );
}
test("fail closed without key, disallow foreign origins and unsupported requests", async () => {
  const { env } = environment();
  assert.equal(
    (await post({ ...env, ALTER_AI_KEY: "" }, "build", profile)).status,
    503,
  );
  assert.equal(
    (await post(env, "build", profile, "test", "https://other.example")).status,
    403,
  );
  assert.equal((await post(env, "chat", profile)).status, 400);
  assert.equal(
    (await post(env, "reset", { profile, text: "x".repeat(601) })).status,
    400,
  );
});
test("model and prompt are server-controlled. Only counters persist. Network and shared limits both apply.", async (t) => {
  const { env, entries } = environment();
  const sample = [
    {
      bio: "Me",
      ordinary: "My afternoon",
      friction: "Stay calm",
      release: "I take my time.",
    },
    {
      title: "The day of the show",
      morning: "Morning plans. ".repeat(42),
      afternoon: "My afternoon. ".repeat(45),
      evening: "My evening. ".repeat(55),
    },
    { ease: "Okay", thought: "Breathe", step: "Pause" },
  ];
  let calls = 0;
  t.mock.method(globalThis, "fetch", async (url, opts) => {
    assert.equal(url, "https://openrouter.ai/api/v1/chat/completions");
    const payload = JSON.parse(opts.body);
    assert.equal(payload.model, "google/gemini-3.8-flash");
    assert.equal(payload.reasoning.effort, "low");
    assert.equal(payload.max_tokens, 2048);
    assert.ok(!opts.body.includes("private receipt"));
    if (calls === 0) {
      const d = JSON.parse(payload.messages[1].content);
      assert.deepEqual(d.nature, ["Introverted"]);
      assert.deepEqual(d.growth, ["Witty"]);
      assert.equal(d.details, "I like quiet dinners.");
      assert.ok(!Object.hasOwn(d, "name"));
    }
    if (calls === 1) {
      const d = JSON.parse(payload.messages[1].content);
      assert.equal(d.profile.ordinary, profile.ordinary);
      assert.equal(d.profile.bio, profile.bio);
      assert.ok(!("focus" in d));
      assert.match(payload.messages[0].content, /morning, afternoon, evening/);
    }
    const content = JSON.stringify(sample[calls++ % 3]);
    return Response.json({ choices: [{ message: { content } }] });
  });
  assert.equal(
    (
      await post(env, "build", {
        ...profile,
        model: "another model",
        nature: ["Introverted"],
        growth: ["Witty"],
        details: "I like quiet dinners.",
        name: "Private",
        evidence: "private receipt",
      })
    ).status,
    200,
  );
  assert.equal((await post(env, "embody", { profile })).status, 200);
  assert.equal(
    (await post(env, "reset", { profile, text: "my private situation" }))
      .status,
    200,
  );
  assert.equal((await post(env, "build", profile)).status, 429);
  assert.equal((await post(env, "build", profile, "two")).status, 200);
  assert.equal((await post(env, "build", profile, "three")).status, 429);
  assert.equal(calls, 4);
  assert.deepEqual(entries.get("usage").byKind, {
    build: 2,
    embody: 1,
    reset: 1,
  });
  assert.ok(!JSON.stringify(entries.get("usage")).includes("private"));
});
test("bad responses are never returned as raw upstream errors", async (t) => {
  const { env } = environment();
  t.mock.method(
    globalThis,
    "fetch",
    async () => new Response("bad secret", { status: 401 }),
  );
  const r = await post(env, "build", profile);
  assert.equal(r.status, 502);
  assert.deepEqual(await r.json(), { reason: "account" });
});

test("embody rejects partial, repeated and obsolete scenes", async (t) => {
  const { env } = environment();
  const sample = {
    title: "Tomorrow",
    morning: "First. ".repeat(80),
    afternoon: "Second. ".repeat(80),
  };
  const bad = [
    { title: "A scene", body: "Legacy. ".repeat(145) },
    { ...sample, evening: "Too short." },
    { ...sample, evening: sample.morning },
  ];
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      choices: [{ message: { content: JSON.stringify(bad.shift()) } }],
    }),
  );
  for (let i = 0; i < 3; i++)
    assert.equal((await post(env, "embody", { profile })).status, 502);
});
