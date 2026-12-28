"use strict";
// The public app has no provider credentials. GitHub Pages only serves the guided experience.
let serviceName = "";
const ready =
  location.hostname.endsWith(".github.io") || location.protocol === "file:"
    ? Promise.resolve()
    : fetch("./api/status", {
        cache: "no-store",
        signal: AbortSignal.timeout?.(4500),
      })
        .then(async (res) => {
          if (
            res.ok &&
            res.headers.get("content-type")?.includes("application/json")
          ) {
            const data = await res.json();
            if (data.enabled) serviceName = data.provider;
          }
        })
        .catch(() => {});
function online() {
  return !!serviceName && !state.localOnly && navigator.onLine;
}
function cleanProfile(p) {
  return Object.fromEntries(
    ["goals", "vibe", "bio", "ordinary", "friction"].map((k) => [k, p[k]]),
  );
}
function disclosure(kind) {
  if (!online())
    return small(
      kind === "reset"
        ? "Guided mode uses your identity and a few common triggers. What you write stays on this page."
        : "Guided mode · Saved in this browser.",
    );
  return small(
    (kind === "build"
      ? "Your choices and answers"
      : kind === "reset"
        ? "Your identity and anything you enter here"
        : "Your identity") +
      " will go to " +
      serviceName +
      " for personalisation. You can use guided mode in Settings.",
  );
}
async function write(kind, data, local, finish, cancel) {
  if (!online()) return finish({ ...local(), ai: false });
  const controller = new AbortController();
  request = { controller, cancel };
  show(
    '<div class="spinner"></div><h2 role="status">' +
      {
        build: "Creating your identity…",
        morning: "Getting your morning ready…",
        reset: "Taking a moment…",
      }[kind] +
      "</h2>" +
      btn("Cancel", "cancel", "text"),
  );
  const timer = setTimeout(() => controller.abort(), 30000);
  let result, warning;
  try {
    const res = await fetch("./api/write", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, data }),
      signal: controller.signal,
    });
    if (res.status === 429)
      warning =
        "Today’s AI allowance has been reached. This is a guided version.";
    if (!res.ok) throw Error();
    const out = await res.json();
    const fields = {
      build: ["bio", "ordinary", "friction"],
      morning: ["title", "body"],
      reset: ["ease", "thought", "step"],
    }[kind];
    if (!fields.every((k) => typeof out[k] === "string" && out[k].trim()))
      throw Error();
    result = {
      ...Object.fromEntries(fields.map((k) => [k, out[k]])),
      ai: true,
    };
  } catch {
    result = { ...local(), ai: false };
    warning = warning || "AI is unavailable. This is a guided version.";
  } finally {
    clearTimeout(timer);
  }
  if (request?.controller !== controller) return;
  request = null;
  finish(result);
  if (warning) notify(warning);
}
