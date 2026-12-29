"use strict";
let activeModel = "";
let serviceName = "",
  onDevice = false;
const modalities = {
  expectedInputs: [{ type: "text", languages: ["en"] }],
  expectedOutputs: [{ type: "text", languages: ["en"] }],
};
const ready = (async () => {
  if (
    !location.hostname.endsWith(".github.io") &&
    location.protocol !== "file:"
  ) {
    try {
      const res = await fetch("./api/status", {
        cache: "no-store",
        signal: AbortSignal.timeout?.(4000),
      });
      if (
        res.ok &&
        res.headers.get("content-type")?.includes("application/json")
      ) {
        const status = await res.json();
        if (status.enabled) {
          serviceName = status.provider;
          activeModel = status.model || "";
        }
      }
    } catch {}
  }
  if (!serviceName && window.LanguageModel?.availability) {
    try {
      if ((await LanguageModel.availability(modalities)) === "available") {
        onDevice = true;
        serviceName = "On-device AI";
      }
    } catch {}
  }
})();
function online() {
  return !!serviceName && !state.localOnly && (onDevice || navigator.onLine);
}
function cleanProfile(p) {
  return Object.fromEntries(
    [
      "goals",
      "pronouns",
      "pleasures",
      "outlook",
      "social",
      "focus",
      "focusTitle",
      "second",
      "secondTitle",
      "nature",
      "growth",
      "details",
      "bio",
      "ordinary",
      "friction",
      "release",
    ].map((k) => [k, p[k]]),
  );
}
function disclosure(kind) {
  if (kind === "ask")
    return small(
      !online()
        ? "Guided mode offers saved prompts. Questions stay in this tab."
        : onDevice
          ? "Replies are written on this device. Close the tab to clear the chat."
          : "Your identity, question and up to three recent exchanges go to " +
            serviceName +
            ". The chat stays in memory until you clear it or reload.",
    );

  if (!online())
    return small(
      kind === "reset"
        ? "Guided mode uses your identity and common triggers. Your words stay in this browser."
        : "Guided mode · Written from your choices using saved examples.",
    );
  if (onDevice) return small("AI runs on this device. Your words stay here.");
  return small(
    (kind === "build"
      ? "Your answers and any draft you’re rewriting"
      : kind === "reset"
        ? "Your identity and situation"
        : "Your identity, story notes and moodboard descriptions") +
      " will go to " +
      serviceName +
      " for personalisation. You can switch to guided mode in Settings.",
  );
}
async function generate(kind, data, signal) {
  const { tasks, systemFor, validWriting } = await import("./writing.mjs");
  const { keys } = tasks[kind];
  let out;
  if (onDevice) {
    const session = await LanguageModel.create({
      ...modalities,
      signal,
      initialPrompts: [{ role: "system", content: systemFor(kind) }],
    });
    try {
      const responseConstraint = {
        type: "object",
        properties: Object.fromEntries(
          keys.map((k) => [k, { type: "string" }]),
        ),
        required: keys,
        additionalProperties: false,
      };
      out = JSON.parse(
        await session.prompt(JSON.stringify(data), {
          signal,
          responseConstraint,
        }),
      );
    } finally {
      session.destroy();
    }
  } else {
    const res = await fetch("./api/write", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, data }),
      signal,
    });
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw Error(error.reason || String(res.status));
    }
    out = await res.json();
  }
  if (!validWriting(kind, out)) throw Error("shape");
  return {
    ...Object.fromEntries(keys.map((k) => [k, out[k].trim()])),
    ai: true,
    source: onDevice ? "On-device AI" : "AI · " + serviceName,
  };
}
async function write(kind, data, local, finish, cancel, retryAction = "build") {
  if (!online()) return finish({ ...local(), ai: false });
  const controller = new AbortController();
  request = { controller, cancel };
  if (kind !== "embody")
    show(
      '<div class="spinner"></div><h2 role="status">' +
        (kind === "build" ? "Writing your identity…" : "Taking a moment…") +
        "</h2>" +
        btn("Cancel", "cancel", "text"),
    );
  const timer = setTimeout(() => controller.abort(), 33000);
  let result, warning;
  try {
    result = await generate(kind, data, controller.signal);
  } catch (e) {
    if (kind === "build" && request?.controller === controller) {
      request = null;
      return showBuildFailure(e.message, local, finish, cancel, retryAction);
    }
    if (kind === "ask" && request?.controller === controller) {
      request = null;
      cancel(
        e.message === "429"
          ? "The AI limit has been reached. Your question is still here."
          : "Couldn’t get a reply. Your question is still here. Try again.",
      );
      return;
    }
    result = { ...local(), ai: false, unavailable: true };
    warning =
      e.message === "429"
        ? "Today’s AI allowance is used up. Showing a guided version."
        : "AI is unavailable. Showing a guided version.";
  } finally {
    clearTimeout(timer);
  }
  if (request?.controller !== controller) return;
  request = null;
  finish(result);
  if (warning) notify(warning);
}

function showBuildFailure(reason, local, finish, cancel, retryAction) {
  const message =
    reason === "account"
      ? "The AI service couldn’t authorise this request."
      : reason === "429"
        ? "The app has reached its AI limit for now."
        : reason === "busy"
          ? "The AI service is busy right now."
          : reason === "timeout"
            ? "The AI took too long this time."
            : reason === "format"
              ? "The AI returned an incomplete draft."
              : reason === "provider"
                ? "The AI service couldn’t complete this request."
                : "Your AI draft couldn’t be finished.";
  show(
    title(
      "Identity builder",
      message,
      "Your answers are still here. You can try again or use a guided draft made from saved examples.",
    ) +
      btn("Try again", retryAction, "primary") +
      btn("Use a guided draft", "guided") +
      btn("Go back", "returnDraft", "text"),
  );
  $('[data-do="guided"]').onclick = () => finish({ ...local(), ai: false });
  $('[data-do="returnDraft"]').onclick = () => cancel();
}
