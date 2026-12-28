"use strict";
const $ = (s) => document.querySelector(s);
const main = $("main"),
  nav = $("nav"),
  dialog = $("dialog");
const KEY = "alter-future-1";
const empty = () => ({
  profile: null,
  days: [],
  saved: [],
  evidence: [],
  morning: null,
  localOnly: false,
});
let state = empty();
try {
  const data = JSON.parse(localStorage.getItem(KEY));
  if (data && Array.isArray(data.days)) state = { ...empty(), ...data };
} catch {
  $("#warning").hidden = false;
}
function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    $("#warning").hidden = true;
  } catch {
    $("#warning").hidden = false;
  }
}
let draft, preview, noticeTimer, voice, request, tab;
const esc = (v) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const day = () => new Date().toLocaleDateString("sv-SE");
const nice = (d) =>
  new Date(d + "T12:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
const paths = {
  home: "M3 11 12 3 21 11V21H15V14H9V21H3Z",
  explore: "M12 2a10 10 0 1 0 .01 0 M16 8l-2 6-6 2 2-6Z",
  identity: "M12 3a4 4 0 1 0 .01 0 M4 21v-2a8 6 0 0 1 16 0v2",
  journal: "M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21",
  settings:
    "M3 7h5m4 0h9M3 17h10m4 0h4M10 5a2 2 0 1 0 .01 0M15 15a2 2 0 1 0 .01 0",
  heart: "M12 21 4 13C-2 6 7 0 12 7C17 0 26 6 20 13Z",
  talk: "M4 4H20V16H10L4 21Z M8 9h8m-8 3h5",
  arrow: "M5 12H19M14 7L19 12 14 17",
  next: "M9 5l7 7-7 7",
  sun: "M12 7a5 5 0 1 0 .01 0 M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
};
const icon = (n) =>
  '<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.55" fill="none"><path d="' +
  paths[n] +
  '"/></svg>';
$("#settings").innerHTML = icon("settings");
$("#settings").setAttribute("aria-label", "Settings");
const btn = (label, act, cls = "outline", extra = "") =>
  '<button type="button" data-do="' +
  act +
  '" class="' +
  cls +
  '" ' +
  extra +
  ">" +
  label +
  "</button>";
const chip = (label, act, on) =>
  btn(esc(label), act, "chip", 'aria-pressed="' + on + '"');
const item = (i, label, sub, act) =>
  btn(
    icon(i) +
      "<span>" +
      esc(label) +
      "<small>" +
      esc(sub) +
      "</small></span>" +
      icon("next"),
    act,
    "item",
  );
const stack = (html, cls = "") =>
  '<div class="stack ' + cls + '">' + html + "</div>";
const panel = (html) => '<section class="panel">' + html + "</section>";
const kicker = (s) => '<p class="kicker">' + esc(s) + "</p>";
const prose = (s) => '<p class="prose">' + esc(s) + "</p>";
const small = (s) => '<p class="small">' + esc(s) + "</p>";
const title = (a, b, c = "") =>
  stack(
    kicker(a) + "<h1>" + esc(b) + "</h1>" + (c ? "<p>" + esc(c) + "</p>" : ""),
    "intro tight",
  );
const back = (act = "home", label = "Home") =>
  "<div>" + btn("← " + label, act, "text") + "</div>";
const area = (id, label, value = "", hint = "", max = 1500) =>
  "<label>" +
  label +
  '<textarea id="' +
  id +
  '" maxlength="' +
  max +
  '" placeholder="' +
  esc(hint) +
  '">' +
  esc(value) +
  "</textarea></label>";
function notify(s) {
  const n = $("#notice");
  clearTimeout(noticeTimer);
  n.textContent = s;
  n.hidden = false;
  noticeTimer = setTimeout(() => (n.hidden = true), 3200);
}
function stop() {
  if (voice) {
    voice = null;
    speechSynthesis.cancel();
  }
}
function show(html, t = "setup", cls = "") {
  stop();
  tab = t;
  $("#notice").hidden = true;
  nav.hidden = !state.profile || t === "setup";
  nav.innerHTML = [
    ["home", "sun", "Step In"],
    ["reset", "heart", "Pull Me Back"],
    ["receipts", "journal", "Receipts"],
    ["identity", "identity", "Identity"],
  ]
    .map(([id, i, label]) =>
      btn(icon(i) + label, id, "", id === t ? 'aria-current="page"' : ""),
    )
    .join("");
  main.innerHTML = stack(html, cls);
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
function listen() {
  return "speechSynthesis" in window
    ? btn("▷ Listen", "listen", "text", 'id="listen"')
    : "";
}
function speak() {
  const b = $("#listen");
  if (voice) {
    stop();
    b.textContent = "▷ Listen";
    return;
  }
  const u = new SpeechSynthesisUtterance(
    [...main.querySelectorAll(".prose,.quote")]
      .map((p) => p.textContent)
      .join(". "),
  );
  u.lang = "en-GB";
  u.rate = 0.9;
  voice = u;
  u.onend = u.onerror = (e) => {
    if (voice === u) {
      voice = null;
      b.textContent = "▷ Listen";
      if (e.type === "error") notify("Voice unavailable on this device.");
    }
  };
  b.textContent = "■ Stop";
  speechSynthesis.speak(u);
}

function upgrade() {
  const p = state.profile;
  if (!p || p.version === 3) return;
  p.vibe = p.vibe || "Calm";
  p.ordinaryAnswer = p.details || "";
  p.frictionAnswer = "";
  const local = blueprint(p);
  p.ordinary = p.ordinaryAnswer || local.ordinary;
  p.friction =
    [p.belief, p.release].filter(Boolean).join(" ") || local.friction;
  p.version = 3;
  persist();
}
function startEdit() {
  const p = state.profile;
  draft = p
    ? {
        goals: [...p.goals],
        vibe: p.vibe,
        name: p.name,
        ordinaryAnswer: p.ordinaryAnswer,
        frictionAnswer: p.frictionAnswer,
      }
    : {
        goals: [],
        vibe: "Calm",
        name: "",
        ordinaryAnswer: "",
        frictionAnswer: "",
      };
  choose();
}
function choose() {
  const options = [...new Set([...motifs.map((m) => m.goal), ...draft.goals])];
  show(
    '<section class="cover welcome">' +
      kicker("Identity builder · 1 of 2") +
      "<h1>What do you want<br>in <em>your life?</em></h1></section>" +
      stack(
        '<div><h2>Choose your goals</h2><p class="dim">Pick any that matter to you.</p></div>' +
          '<div class="row wrap" id="options">' +
          options
            .map((s, i) => chip(s, "goal:" + i, draft.goals.includes(s)))
            .join("") +
          "</div>" +
          '<form class="row" id="add"><input aria-label="Custom goal" maxlength="100" placeholder="Add your own goal"><button class="chip">+ Add</button></form>' +
          btn("Continue " + icon("arrow"), "details", "primary") +
          (state.profile ? btn("Cancel", "identity", "text") : ""),
      ),
    "setup",
    "duo",
  );
  $("#add").onsubmit = (e) => {
    e.preventDefault();
    addGoal();
  };
}
function addGoal() {
  const el = $("#add input"),
    value = el.value.trim();
  if (!value) return;
  const duplicate = [...$("#options").children].find(
    (b) => b.textContent.toLowerCase() === value.toLowerCase(),
  );
  if (duplicate) {
    if (duplicate.getAttribute("aria-pressed") === "false") duplicate.click();
  } else {
    draft.goals.push(value);
    $("#options").insertAdjacentHTML(
      "beforeend",
      chip(value, "goal:" + $("#options").children.length, true),
    );
  }
  el.value = "";
}
function details() {
  if ($("#add")) addGoal();
  if (!draft.goals.length) return notify("Pick at least one goal.");
  show(
    back("choose", "Goals") +
      title("Identity builder · 2 of 2", "How do you want to feel?") +
      '<div id="tones" class="row wrap">' +
      Object.keys(tones)
        .map((v, i) => chip(v, "vibe:" + i, v === draft.vibe))
        .join("") +
      "</div>" +
      area(
        "ordinaryAnswer",
        "What does a good, ordinary day look like?",
        draft.ordinaryAnswer,
        "I finish work by five and have time to see my friends.",
        500,
      ) +
      area(
        "frictionAnswer",
        "How do you want to handle a difficult moment?",
        draft.frictionAnswer,
        "I ask for what I need without apologising for it.",
        500,
      ) +
      small("A sentence is enough. You can skip either question.") +
      btn("Create my identity", "build", "primary") +
      disclosure("build"),
  );
  for (const k of ["ordinaryAnswer", "frictionAnswer"])
    $("#" + k).oninput = (e) => (draft[k] = e.target.value);
}
function build() {
  const { goals, vibe, ordinaryAnswer, frictionAnswer } = draft;
  write(
    "build",
    { goals, vibe, ordinaryAnswer, frictionAnswer },
    () => blueprint(draft),
    (r) => {
      preview = { ...draft, ...r, version: 3 };
      identity(true);
    },
    details,
  );
}
const fieldLabels = {
  bio: "Who I am",
  ordinary: "An ordinary day",
  friction: "When things get difficult",
};
function identity(review = false) {
  const p = review ? preview : state.profile;
  show(
    title(
      review ? "Your first draft" : "Identity",
      review ? "Does this sound like you?" : "My blueprint",
    ) +
      small([p.vibe, ...p.goals].join(" · ")) +
      Object.entries(fieldLabels)
        .map(([k, label]) =>
          stack(
            '<div class="row"><h3>' +
              label +
              "</h3>" +
              btn(
                "Edit",
                "line:" + k,
                "text",
                'aria-label="Edit ' + label + '"',
              ) +
              '</div><p class="copy">' +
              esc(p[k]) +
              "</p>",
            "split tight",
          ),
        )
        .join("") +
      (review
        ? btn("Save my identity", "accept", "primary") +
          btn("Change answers", "details", "text")
        : btn("Change goals or answers", "edit")) +
      small(
        review
          ? p.ai
            ? "AI draft · Edit any part before saving."
            : "Guided draft · Edit any part before saving."
          : "Saved on this device. Editing a line won’t use AI.",
      ),
    review ? "setup" : "identity",
  );
}
function editLine(k) {
  const review = tab === "setup",
    p = review ? preview : state.profile;
  dialog.innerHTML = stack(
    '<h2 id="settingLabel">' +
      fieldLabels[k] +
      "</h2>" +
      area("line", "Your words", p[k], "", Math.max(2000, p[k].length)) +
      '<div class="row actions">' +
      btn("Cancel", "close") +
      btn("Save", "saveLine", "primary") +
      "</div>",
  );
  dialog.showModal();
  $("[data-do=saveLine]").onclick = () => {
    const val = $("#line").value.trim();
    if (!val) {
      $("#line").focus();
      return;
    }
    if (p[k] !== val) {
      p[k] = val;
      if (!review) {
        state.morning = null;
        persist();
      }
    }
    dialog.close();
    identity(review);
  };
}
function home() {
  if (!state.profile) return startEdit();
  const p = state.profile,
    done = state.morning?.date === day();
  const hr = new Date().getHours(),
    greet = hr < 12 ? "morning" : hr < 18 ? "afternoon" : "evening";
  const date = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const left =
    '<section class="cover today">' +
    kicker(date) +
    "<h1>Good " +
    greet +
    (p.name ? ",<br><em>" + esc(p.name) + "</em>" : "") +
    ".</h1>" +
    "<p>" +
    (done
      ? "Your morning is saved for today."
      : "A minute to imagine your everyday life.") +
    "</p>" +
    btn(
      icon("sun") +
        (done ? "Replay Step In" : "Morning Step In") +
        icon("arrow"),
      "step",
      "primary",
    ) +
    "</section>";
  show(
    left +
      stack(
        panel(
          kicker("My identity · " + p.vibe) +
            '<p class="quote">' +
            esc(p.ordinary) +
            "</p>",
        ) +
          '<div class="list">' +
          item(
            "heart",
            "Pull Me Back",
            "Get a little perspective on a hard moment.",
            "reset",
          ) +
          item(
            "journal",
            "Keep a receipt",
            "Save one thing you did differently.",
            "receipts",
          ) +
          item(
            "identity",
            "My blueprint",
            "Read or edit your identity.",
            "identity",
          ) +
          "</div>" +
          (done ? "" : disclosure("morning")),
      ),
    "home",
    "duo",
  );
}
function step() {
  const p = state.profile,
    date = day();
  if (state.morning?.date === date) return reading();
  write(
    "morning",
    {
      profile: cleanProfile(p),
      focus: p.goals[dayNumber() % p.goals.length],
      lastTitle: state.morning?.title || "",
    },
    () => morningFor(p),
    (r) => {
      state.morning = { ...r, date };
      persist();
      reading();
    },
    home,
  );
}
function reading() {
  const m = state.morning;
  show(
    '<div class="row">' +
      btn("← Back", "home", "text") +
      listen() +
      "</div>" +
      '<div class="banner"></div>' +
      kicker(
        "Step In · " + (m.ai ? "Personalised" : "Guided") + " · About a minute",
      ) +
      "<h1>" +
      esc(m.title) +
      "</h1>" +
      prose(m.body) +
      btn("Start my day", "home", "primary"),
    "home",
    "read",
  );
}
let resetDraft;
function reset(restore = false) {
  if (!restore) resetDraft = { topic: "", text: "" };
  show(
    title(
      "Pull Me Back",
      "What’s going on?",
      "Pick a feeling or tell me what happened.",
    ) +
      '<div id="topics" class="row wrap">' +
      resets
        .map(([t], i) => chip(t, "topic:" + i, resetDraft.topic === t))
        .join("") +
      "</div>" +
      area(
        "situation",
        "In your own words",
        resetDraft.text,
        "I said something awkward and I keep replaying it.",
        600,
      ) +
      btn("Pull me back", "pull", "primary") +
      disclosure("reset") +
      small("This exercise isn’t saved."),
    "reset",
  );
  $("#situation").oninput = (e) => (resetDraft.text = e.target.value);
}
function pull() {
  const p = state.profile,
    { topic, text } = resetDraft;
  if (!topic && !text.trim())
    return notify("Pick a feeling or add a sentence.");
  write(
    "reset",
    { profile: cleanProfile(p), topic, text: text.trim() },
    () => localReset(p, topic, text),
    (r) => {
      show(
        back("revise", "Change my answer") +
          title(
            r.ai ? "Personalised reset" : "Guided reset",
            "Take a moment.",
          ) +
          (text ? small(text) : "") +
          prose(r.ease) +
          panel(kicker("How I’d see it") + prose(r.thought)) +
          kicker("One thing to try") +
          prose(r.step) +
          listen() +
          btn("Done", "home", "primary"),
        "reset",
        "read",
      );
    },
    () => reset(true),
  );
}
function receipts() {
  const items = state.evidence;
  show(
    title(
      "Receipts",
      "I did that.",
      "Keep a line about a moment you felt like your future self.",
    ) +
      '<form id="log" class="stack tight"><label>One thing I noticed<input id="receipt" required maxlength="240" placeholder="I spoke up even though I was nervous."></label><button class="primary">Save this moment</button></form>' +
      items
        .map((s, i) =>
          stack(
            '<div class="row">' +
              kicker(nice(s.date)) +
              btn("Remove", "remove:" + i, "text") +
              '</div><p class="copy">' +
              esc(s.text) +
              "</p>",
            "split tight",
          ),
        )
        .join("") +
      small(
        "Optional and private to this browser. Receipts are never sent to AI.",
      ),
    "receipts",
  );
  $("#log").onsubmit = (e) => {
    e.preventDefault();
    const text = $("#receipt").value.trim();
    if (!text) return;
    state.evidence.unshift({ text, date: day() });
    persist();
    receipts();
  };
}
function settings() {
  dialog.innerHTML = stack(
    '<div class="row"><h2 id="settingLabel">Settings</h2>' +
      btn("Close", "close", "text") +
      "</div>" +
      (serviceName
        ? '<label class="row"><span>Use AI for personalisation</span><input type="checkbox" id="aiSwitch" ' +
          (!state.localOnly ? "checked" : "") +
          "></label>" +
          small(
            "AI uses " +
              serviceName +
              ". Relevant answers, your blueprint or a reset message go to the model service. You can choose guided writing instead.",
          )
        : small(
            "Guided mode is available without an account. Your entries stay in this browser.",
          )) +
      (state.profile
        ? '<label>First name (optional)<input id="name" maxlength="40" value="' +
          esc(state.profile.name) +
          '"></label>'
        : "") +
      small(
        "Your identity, today’s Step In and receipts are saved on this device. Clearing browser data removes them. Audio uses your browser’s available voices.",
      ) +
      (state.saved.length
        ? "<details><summary>Previous saved scenes (" +
          state.saved.length +
          ")</summary>" +
          state.saved
            .map((s) =>
              stack(
                "<h3>" +
                  esc(s.title) +
                  "</h3>" +
                  prose(s.scene) +
                  prose(s.choices?.[s.pick]?.end),
                "split",
              ),
            )
            .join("") +
          "</details>"
        : "") +
      '<a href="./classic.html">Earlier version and saves ↗</a>' +
      (state.profile
        ? "<details><summary>Manage data</summary>" +
          btn("Clear this edition’s data", "erase", "text") +
          "</details>"
        : "") +
      btn("Done", "close", "primary"),
  );
  dialog.showModal();
}
function closeSettings() {
  if ($("#name") && state.profile) state.profile.name = $("#name").value.trim();
  if ($("#aiSwitch")) state.localOnly = !$("#aiSwitch").checked;
  persist();
  dialog.close();
  if ($("#ordinaryAnswer")) details();
  else if ($("#situation")) reset(true);
  else if ($(".today")) home();
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-do]");
  if (!b) return;
  const [act, n] = b.dataset.do.split(":");
  if (request) {
    if (act !== "cancel" && act !== "home") return;
    const old = request;
    request = null;
    old.controller.abort();
    return act === "cancel" ? old.cancel() : home();
  }
  if (["home", "receipts", "identity", "edit"].includes(act)) resetDraft = null;
  switch (act) {
    case "home":
      home();
      break;
    case "identity":
      identity();
      break;
    case "edit":
      startEdit();
      break;
    case "choose":
      choose();
      break;
    case "goal": {
      const s = b.textContent,
        on = draft.goals.includes(s);
      draft.goals = on
        ? draft.goals.filter((g) => g !== s)
        : [...draft.goals, s];
      b.setAttribute("aria-pressed", String(!on));
      break;
    }
    case "details":
      details();
      break;
    case "vibe":
      draft.vibe = b.textContent;
      for (const c of $("#tones").children)
        c.setAttribute("aria-pressed", String(c === b));
      break;
    case "build":
      build();
      break;
    case "line":
      editLine(n);
      break;
    case "accept":
      state.profile = preview;
      state.morning = null;
      persist();
      home();
      break;
    case "step":
      step();
      break;
    case "listen":
      speak();
      break;
    case "reset":
      reset();
      break;
    case "topic":
      resetDraft.topic =
        resetDraft.topic === b.textContent ? "" : b.textContent;
      for (const c of $("#topics").children)
        c.setAttribute(
          "aria-pressed",
          String(c.textContent === resetDraft.topic),
        );
      break;
    case "pull":
      pull();
      break;
    case "revise":
      reset(true);
      break;
    case "receipts":
      receipts();
      break;
    case "remove":
      if (confirm("Remove this moment?")) {
        state.evidence.splice(Number(n), 1);
        persist();
        receipts();
      }
      break;
    case "settings":
      settings();
      break;
    case "close":
      closeSettings();
      break;
    case "erase":
      if (
        confirm(
          "Delete your identity, scenes and receipts from this browser? Classic saves will remain.",
        )
      ) {
        state = empty();
        preview = draft = resetDraft = null;
        persist();
        dialog.close();
        home();
      }
      break;
  }
});
dialog.onclose = () => dialog.replaceChildren();
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && $(".today") && !dialog.open) home();
});
upgrade();
home();
ready.then(() => {
  if ($(".today") && !dialog.open) home();
  else if ($("#ordinaryAnswer")) details();
  else if ($("#situation")) reset(true);
});
if ("serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js").catch(() => {});
