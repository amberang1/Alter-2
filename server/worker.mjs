import { tasks, systemFor, validWriting } from "../writing.mjs";
const routes = {
  openrouter: [
    "https://openrouter.ai/api/v1/chat/completions",
    "google/gemini-3.8-flash",
    "OpenRouter",
  ],
  nano: [
    "https://api.nano-gpt.com/api/v1/chat/completions",
    "deepseek/deepseek-v4-pro-0813",
    "NanoGPT",
  ],
  gemini: [
    "https://generativelanguage.googleapis.com/v1beta/models/",
    "gemini-3.8-flash",
    "Gemini",
  ],
};
const reply = (data, status = 200) =>
  Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
function pick(data, limits) {
  if (!data || Array.isArray(data) || typeof data !== "object") throw Error();
  const result = {};
  for (const [key, max] of Object.entries(limits)) {
    const text = data[key] ?? "";
    if (typeof text !== "string" || text.length > max) throw Error();
    result[key] = text.trim();
  }
  return result;
}
function validate({ kind, data }) {
  if (typeof kind !== "string" || !Object.hasOwn(tasks, kind)) throw Error();
  const p = kind === "build" ? data : data.profile;
  if (
    !Array.isArray(p.goals) ||
    !p.goals.length ||
    p.goals.length > 25 ||
    p.goals.some((g) => typeof g !== "string" || !g.trim() || g.length > 120)
  )
    throw Error();
  function traits(value = []) {
    if (
      !Array.isArray(value) ||
      value.length > 3 ||
      value.some((v) => typeof v !== "string" || v.length > 60)
    )
      throw Error();
    return value;
  }
  const pronouns = p.pronouns ?? "they";
  if (!["she", "he", "they"].includes(pronouns)) throw Error();
  const pleasures = p.pleasures ?? [];
  if (
    !Array.isArray(pleasures) ||
    pleasures.length > 24 ||
    pleasures.some((v) => typeof v !== "string" || !v.trim() || v.length > 80)
  )
    throw Error();
  const profile = {
    pronouns,
    pleasures,
    nature: traits(p.nature),
    growth: traits(p.growth),
    ...pick(p, { details: 2000 }),
    goals: p.goals,
    ...pick(
      p,
      kind === "build"
        ? {
            vibe: 30,
            ordinaryAnswer: 2000,
            frictionAnswer: 2000,
            previous: 2000,
          }
        : {
            vibe: 30,
            bio: 6000,
            outlook: 2000,
            social: 2000,
            focus: 2000,
            focusTitle: 60,
            second: 2000,
            secondTitle: 60,
            ordinary: 2000,
            friction: 2000,
            release: 2000,
          },
    ),
  };
  if (kind === "build") return { kind, input: profile };
  const extra = pick(
    data,
    kind === "embody"
      ? { lastTitle: 160, inspiration: 700 }
      : kind === "ask"
        ? { question: 800 }
        : { topic: 100, text: 600 },
  );
  if (kind === "reset" && !extra.topic && !extra.text) throw Error();
  if (kind === "ask") {
    const turns = data.turns ?? [];
    if (!extra.question || !Array.isArray(turns) || turns.length > 3)
      throw Error();
    extra.turns = turns.map((turn) => {
      const pair = pick(turn, { question: 800, answer: 1600 });
      if (!pair.answer || !pair.question) throw Error();
      return pair;
    });
  }
  if (kind === "embody") {
    const history = data.storySoFar ?? [];
    if (
      !Array.isArray(history) ||
      history.length > 4 ||
      history.some((v) => typeof v !== "string" || !v.trim() || v.length > 400)
    )
      throw Error();
    extra.storySoFar = history;
  }
  return { kind, input: { profile, ...extra } };
}
function generationError(reason, diagnostic = {}) {
  const error = new Error("AI generation failed");
  error.reason = reason;
  error.diagnostic = diagnostic;
  return error;
}
async function generate(env, kind, input) {
  const [base, defaultModel] = routes[env.PROVIDER];
  const model = env.MODEL || defaultModel;
  const { keys } = tasks[kind];
  const system = systemFor(kind);
  const native = env.PROVIDER === "gemini";
  const flash38 =
    model === "google/gemini-3.8-flash" || model === "gemini-3.8-flash";
  const deepseek =
    env.PROVIDER === "nano" && model === "deepseek/deepseek-v4-pro-0813";
  const endpoint = native
    ? base + encodeURIComponent(model) + ":generateContent"
    : base;
  const headers = { "Content-Type": "application/json" };
  if (native) headers["x-goog-api-key"] = env.ALTER_AI_KEY;
  else headers.Authorization = "Bearer " + env.ALTER_AI_KEY;
  const text = JSON.stringify(input);
  const payload = native
    ? {
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ parts: [{ text }] }],
        generationConfig: {
          responseMimeType: "application/json",
          maxOutputTokens: flash38 ? 2048 : 1500,
          ...(flash38 ? { thinkingConfig: { thinkingLevel: "low" } } : {}),
        },
      }
    : {
        model,
        messages: [
          { role: "system", content: system },
          { role: "user", content: text },
        ],
        max_tokens: deepseek || flash38 ? 2048 : 1500,
        ...(deepseek ? { reasoning_effort: "none" } : {}),
        ...(flash38 ? { reasoning: { effort: "low" } } : {}),
        response_format: { type: "json_object" },
        stream: false,
      };
  let res;
  try {
    res = await fetch(endpoint, {
      method: "POST",
      headers,
      redirect: "manual",
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(deepseek ? 28000 : 24000),
    });
  } catch (error) {
    throw generationError(
      error?.name === "TimeoutError" || error?.name === "AbortError"
        ? "timeout"
        : "provider",
      { stage: "fetch" },
    );
  }
  if (!res.ok) {
    throw generationError(
      [401, 402, 403].includes(res.status)
        ? "account"
        : res.status === 429
          ? "busy"
          : "provider",
      { stage: "http", status: res.status },
    );
  }
  let obj;
  let finish = "";
  try {
    const result = await res.json();
    const raw = native
      ? result.candidates[0].content.parts
          .filter((p) => !p.thought)
          .map((p) => p.text)
          .join("")
      : result.choices[0].message.content;
    const value = native
      ? result.candidates?.[0]?.finishReason
      : result.choices?.[0]?.finish_reason;
    finish = [
      "stop",
      "length",
      "STOP",
      "MAX_TOKENS",
      "content_filter",
      "SAFETY",
    ].includes(value)
      ? value
      : "other";
    obj = JSON.parse(
      raw
        .trim()
        .replace(/^```(?:json)?\s*/i, "")
        .replace(/\s*```$/, ""),
    );
  } catch {
    throw generationError("format", { stage: "json", finish });
  }
  let out;
  try {
    out = pick(
      obj,
      Object.fromEntries(keys.map((k) => [k, k === "title" ? 160 : 2000])),
    );
  } catch {
    throw generationError("format", { stage: "keys", finish });
  }
  if (!validWriting(kind, out))
    throw generationError("format", {
      stage: "validation",
      finish,
      lengths: Object.fromEntries(keys.map((k) => [k, out[k].length])),
      hasName: /\[name\]/i.test(out.bio || out.morning || ""),
    });
  return out;
}
// A single durable object reserves each call before it leaves the app, including failed attempts.
export class Allowance {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
  }
  async fetch(request) {
    const { client, kind } = await request.json();
    const today = new Date().toISOString().slice(0, 10);
    const allowed = await this.ctx.storage.transaction(async (txn) => {
      const value = await txn.get("usage");
      const usage =
        value?.day === today
          ? value
          : {
              day: today,
              total: 0,
              byKind: { build: 0, embody: 0, reset: 0 },
              byNetwork: {},
            };
      const count = usage.byNetwork[client] || 0;
      if (!(
        usage.total < Number(this.env.DAILY_LIMIT) &&
        count < Number(this.env.NETWORK_LIMIT)
      ))
        return false;
      usage.total++;
      usage.byKind[kind] = (usage.byKind[kind] || 0) + 1;
      usage.byNetwork[client] = count + 1;
      await txn.put("usage", usage);
      return true;
    });
    return reply({ allowed });
  }
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    const enabled =
      !!env.ALTER_AI_KEY &&
      Object.hasOwn(routes, env.PROVIDER) &&
      (!!env.ALLOWANCE || typeof env.reserve === "function");
    if (url.pathname === "/api/status" && request.method === "GET")
      return reply({
        enabled,
        provider: enabled ? routes[env.PROVIDER][2] : "",
        model: enabled ? env.MODEL || routes[env.PROVIDER][1] : "",
      });
    if (url.pathname !== "/api/write" || request.method !== "POST")
      return reply({}, 404);
    if (!enabled) return reply({}, 503);
    if (
      request.headers.get("origin") !== url.origin ||
      request.headers.get("content-type")?.split(";")[0] !== "application/json"
    )
      return reply({}, 403);
    const size = Number(request.headers.get("content-length"));
    if (size > 32000) return reply({}, 413);
    let task;
    try {
      const reader = request.body.getReader();
      const bytes = new Uint8Array(32000);
      let length = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (length + value.length > bytes.length) {
          await reader.cancel();
          return reply({}, 413);
        }
        bytes.set(value, length);
        length += value.length;
      }
      task = validate(
        JSON.parse(new TextDecoder().decode(bytes.subarray(0, length))),
      );
    } catch {
      return reply({}, 400);
    }
    try {
      const ip =
        env.clientAddress || request.headers.get("CF-Connecting-IP") || "local";
      const client = Array.from(
        new Uint8Array(
          await crypto.subtle.digest(
            "SHA-256",
            new TextEncoder().encode(
              new Date().toISOString().slice(0, 10) + " " + ip,
            ),
          ),
        ),
      )
        .slice(0, 12)
        .join("-");
      if (env.reserve) {
        if (!(await env.reserve(client))) return reply({}, 429);
      } else {
        const obj = env.ALLOWANCE.get(env.ALLOWANCE.idFromName("daily"));
        const check = await obj.fetch("https://internal/allowance", {
          method: "POST",
          body: JSON.stringify({ client, kind: task.kind }),
        });
        if (!(await check.json()).allowed) return reply({}, 429);
      }
      return reply(await generate(env, task.kind, task.input));
    } catch (e) {
      const reason = [
        "account",
        "busy",
        "provider",
        "timeout",
        "format",
      ].includes(e.reason)
        ? e.reason
        : "internal";
      // Keep diagnostics free of input, output, user identifiers and credentials.
      console.warn(
        "Alter generation failed",
        JSON.stringify({
          kind: task.kind,
          provider: env.PROVIDER,
          reason,
          ...e.diagnostic,
        }),
      );
      return reply({ reason }, 502);
    }
  },
};
