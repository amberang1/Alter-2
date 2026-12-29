// Reuse the same fixed providers, response validation, safety instructions and prompts as the Worker.
import worker from "./worker.mjs";

// Local burst control only. Each new function instance has its own counters.
// Use a separate provider key with a hard credit limit for a shared spending ceiling.
export function limiter() {
  let day,
    total = 0;
  const counts = new Map();
  return (client, globalLimit, networkLimit) => {
    const date = new Date().toISOString().slice(0, 10);
    if (day !== date) {
      day = date;
      total = 0;
      counts.clear();
    }
    const count = counts.get(client) || 0;
    if (!(total < globalLimit && count < networkLimit)) return false;
    total++;
    counts.set(client, count + 1);
    return true;
  };
}
const reserve = limiter();
export function handle(request, env, take = reserve) {
  const keys = {
    openrouter: env.OPENROUTER_API_KEY,
    gemini: env.GEMINI_API_KEY,
    nano: env.NANOGPT_API_KEY,
  };
  const useNano = !!keys.nano?.trim();
  const provider = useNano
    ? "nano"
    : (
        env.ALTER_PROVIDER ||
        env.PROVIDER ||
        (env.ALTER_AI_KEY
          ? "openrouter"
          : Object.keys(keys).find((k) => keys[k])) ||
        "openrouter"
      )
        .trim()
        .toLowerCase();
  const key = useNano ? keys.nano : env.ALTER_AI_KEY || keys[provider];
  return worker.fetch(request, {
    PROVIDER: provider,
    ALTER_AI_KEY: typeof key === "string" ? key.trim() : "",
    MODEL: useNano
      ? env.NANOGPT_MODEL || undefined
      : env.ALTER_MODEL || env.MODEL,
    clientAddress: (
      request.headers.get("x-vercel-forwarded-for") ||
      request.headers.get("x-real-ip") ||
      "unknown"
    )
      .split(",")[0]
      .trim(),
    reserve: (client) =>
      take(
        client,
        Number(env.DAILY_LIMIT ?? 100),
        Number(env.NETWORK_LIMIT ?? 8),
      ),
  });
}
