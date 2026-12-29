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
  scene: null,
  favourites: [],
  localOnly: false,
  board: {},
  storyNotes: [],
  continuity: true,
});
let state = empty();
try {
  const data = JSON.parse(localStorage.getItem(KEY));
  if (data && Array.isArray(data.days)) state = { ...empty(), ...data };
} catch {
  $("#warning").hidden = false;
}
if (!Array.isArray(state.favourites)) state.favourites = [];
function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    $("#warning").hidden = true;
    return true;
  } catch {
    $("#warning").hidden = false;
  }
}
let draft, preview, alternate, noticeTimer, voice, request, tab;
let version = 0,
  otherVersion = 0,
  latestVersion = 0;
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
  grid: "M3 3h7v10H3z M14 3h7v6h-7z M3 17h7v4H3z M14 13h7v8h-7z",
  refresh:
    "M20 11a8 8 0 0 0-14-4L3 10m0-6v6h6m-5 3a8 8 0 0 0 14 4l3-3m0 6v-6h-6",
  morning:
    "M2 20h20M4 16h16m-13 0a5 5 0 0 1 10 0M12 2v6M9 5l3-3 3 3M3 9l2 2m14 0 2-2",
  evening: "M21 13A9 9 0 1 1 11 3 8 8 0 0 0 21 13Z",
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
const back = (act = "home", label = "My Day") =>
  '<div class="backLink">' + btn("← " + label, act, "text") + "</div>";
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
  endRitual();
  stop();
  tab = t;
  $("#notice").hidden = true;
  $("#settings").hidden = html.includes('class="ritual"');
  nav.hidden = !state.profile || t === "setup";
  nav.innerHTML = [
    ["home", "sun", "My Day"],
    ["ask", "talk", "Ask"],
    ["board", "grid", "Moodboard"],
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
  const parts = [...main.querySelectorAll(".chapter h2,.prose,.quote")]
    .flatMap((el) =>
      (el.textContent + (el.tagName === "H2" ? "." : "")).split(
        /\n+|(?<=[.!?])\s+/,
      ),
    )
    .filter(Boolean);
  function next() {
    if (!parts.length) {
      voice = null;
      b.textContent = "▷ Listen";
      return;
    }
    let chunk = parts.shift();
    while (parts.length && chunk.length + parts[0].length < 210)
      chunk += " " + parts.shift();
    const u = new SpeechSynthesisUtterance(chunk);
    u.lang = "en-GB";
    u.rate = 0.92;
    voice = u;
    u.onend = () => {
      if (voice === u) next();
    };
    u.onerror = () => {
      if (voice === u) {
        voice = null;
        b.textContent = "▷ Listen";
        notify("Voice unavailable on this device.");
      }
    };
    speechSynthesis.speak(u);
  }
  b.textContent = "■ Stop";
  next();
}

function upgrade() {
  const p = state.profile;
  if (!p || p.version >= 4) return;
  p.nature = p.nature || (p.vibe === "Warm" ? ["Warm"] : []);
  p.growth = p.growth || (Object.hasOwn(qualities, p.vibe) ? [p.vibe] : []);
  if (!p.ordinary) p.ordinary = p.details || profileWords(p).ordinary;
  if (!p.friction) p.friction = p.belief || profileWords(p).friction;
  if (!p.release) p.release = profileWords(p).release;
  p.details = p.details || "";
  p.version = 4;
  delete state.morning;
  persist();
}
function startEdit(openBuilder = true) {
  preview = alternate = null;
  const p = state.profile;
  draft = {
    name: p?.name || "",
    pronouns: p?.pronouns || "they",
    pleasures: [...(p?.pleasures || [])],
    goals: [...(p?.goals || [])],
    nature: [...(p?.nature || [])],
    growth: [...(p?.growth || [])],
    details: p?.details || "",
    ordinaryAnswer: p?.ordinaryAnswer || "",
    frictionAnswer: p?.frictionAnswer || "",
  };
  if (openBuilder) choose();
}
function choose() {
  const options = [...new Set([...motifs.map((m) => m.goal), ...draft.goals])];
  const other = Object.keys(extraDreams).filter((k) => !options.includes(k));
  const draw = (s) => chip(s, "goal", draft.goals.includes(s));
  show(
    (state.profile ? back("identity", "Identity") : "") +
      '<section class="cover welcome">' +
      kicker("Live as if") +
      "<h1>Who do you<br>want to <em>be?</em></h1></section>" +
      stack(
        '<div><h2>Choose your dreams</h2><p class="dim">Bring them together in one identity.</p></div>' +
          '<div class="row wrap" id="options">' +
          options.map(draw).join("") +
          "</div>" +
          (other.length
            ? '<details><summary>More dreams</summary><div class="row wrap">' +
              other.map(draw).join("") +
              "</div></details>"
            : "") +
          '<form class="row" id="add"><input aria-label="Custom dream" maxlength="100" placeholder="Add a dream of your own"><button class="chip">+ Add</button></form>' +
          btn("Continue " + icon("arrow"), "details", "primary"),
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
  const duplicate = [...main.querySelectorAll("[data-do=goal]")].find(
    (b) => b.textContent.toLowerCase() === value.toLowerCase(),
  );
  if (duplicate) {
    if (duplicate.closest("details")) duplicate.closest("details").open = true;
    if (duplicate.getAttribute("aria-pressed") === "false") duplicate.click();
  } else {
    if (draft.goals.length >= 25) return notify("Choose up to 25 dreams.");
    draft.goals.push(value);
    $("#options").insertAdjacentHTML("beforeend", chip(value, "goal", true));
  }
  el.value = "";
}
function traitGroup(id, label, collection) {
  const list = [...new Set([...draft[id], ...Object.keys(collection)])];
  const render = (trait) => chip(trait, id, draft[id].includes(trait));
  return stack(
    "<h3>" +
      label +
      '</h3><div class="row wrap">' +
      list.slice(0, 6).map(render).join("") +
      btn(
        "More +",
        "more:" + id,
        "chip expand",
        'aria-expanded="false" aria-controls="' + id + '"',
      ) +
      "</div>" +
      '<div id="' +
      id +
      '" class="row wrap" hidden>' +
      list.slice(6).map(render).join("") +
      "</div>",
    "tight",
  );
}
const pleasures = [
  "Slow mornings",
  "A spacious home",
  "Luxury hotels",
  "Overseas trips",
  "Designer clothes",
  "Romantic dinners",
  "A thriving business",
  "Pilates and spa days",
  "Close friends",
  "A private garden",
  "Living by the sea",
  "Flexible work hours",
  "Being spoiled by my partner",
  "Feeling attractive and desired",
  "Family time",
  "Creative freedom",
  "Spontaneous adventures",
  "Supporting my loved ones",
];
function pronounInput(p) {
  return (
    '<label>Pronouns for this identity<select id="pronouns">' +
    [
      ["they", "They / them"],
      ["she", "She / her"],
      ["he", "He / him"],
    ]
      .map(
        ([key, label]) =>
          '<option value="' +
          key +
          '" ' +
          ((p.pronouns || "they") === key ? "selected" : "") +
          ">" +
          label +
          "</option>",
      )
      .join("") +
    "</select></label>"
  );
}
function nameFor(p) {
  const name = p.name?.trim() || "";
  return /^[a-z]+$/.test(name) ? name[0].toUpperCase() + name.slice(1) : name;
}
function hideName(text, p) {
  if (!text || !nameFor(p)) return text;
  const escaped = nameFor(p).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text.replace(
    new RegExp("(?<![\\p{L}\\p{N}])" + escaped + "(?![\\p{L}\\p{N}])", "giu"),
    "[Name]",
  );
}
function personalise(text, p) {
  const name = nameFor(p);
  return (text || "").replace(
    /\[Name\]/gi,
    (_, i) =>
      name ||
      (!i || /[.!?]\s*$/.test(text.slice(0, i))
        ? "Your future self"
        : "your future self"),
  );
}
function details() {
  if ($("#add")) addGoal();
  if (!draft.goals.length) return notify("Pick a dream to start.");
  show(
    back("choose", "Dreams") +
      title(
        "My identity",
        "What makes you, you?",
        "Pick up to three from each group, or use your own words.",
      ) +
      traitGroup("nature", "What’s already part of you?", familiar) +
      traitGroup("growth", "What would you like to bring out?", qualities) +
      '<label>Identity name or nickname (optional)<input id="nickname" maxlength="40" placeholder="What should we call your future self?" value="' +
      esc(draft.name) +
      '"></label>' +
      pronounInput(draft) +
      stack(
        "<h3>What would you love about this life?</h3>" +
          small("Optional · Choose the details you want to see in your day.") +
          '<div class="row wrap">' +
          [...new Set([...draft.pleasures, ...pleasures])]
            .slice(0, 6)
            .map((s) => chip(s, "pleasure", draft.pleasures.includes(s)))
            .join("") +
          btn(
            "More +",
            "more:pleasureList",
            "chip expand",
            'aria-expanded="false" aria-controls="pleasureList"',
          ) +
          "</div>" +
          '<div id="pleasureList" class="row wrap" hidden>' +
          [...new Set([...draft.pleasures, ...pleasures])]
            .slice(6)
            .map((s) => chip(s, "pleasure", draft.pleasures.includes(s)))
            .join("") +
          "</div>",
        "tight",
      ) +
      area(
        "details",
        "Add your own details (optional)",
        draft.details,
        "I’d love to have a sunny bedroom overlooking a garden, wear silk pyjamas and spend Fridays painting.",
        2000,
      ) +
      (draft.ordinaryAnswer || draft.frictionAnswer
        ? "<details><summary>Your earlier answers</summary>" +
          area(
            "ordinaryAnswer",
            "An ordinary day",
            draft.ordinaryAnswer,
            "",
            2000,
          ) +
          area(
            "frictionAnswer",
            "Difficult moments",
            draft.frictionAnswer,
            "",
            2000,
          ) +
          "</details>"
        : "") +
      btn(
        online() ? "Generate my identity" : "Create my identity",
        "build",
        "primary",
      ) +
      disclosure("build"),
  );
  for (const k of ["details", "ordinaryAnswer", "frictionAnswer"])
    if ($("#" + k)) $("#" + k).oninput = (e) => (draft[k] = e.target.value);
  $("#pronouns").onchange = (e) => (draft.pronouns = e.target.value);
  $("#nickname").oninput = (e) => (draft.name = e.target.value.trim());
}
function build(regenerating = false) {
  const prior = regenerating ? preview : null;
  const attempt = prior ? latestVersion + 1 : 1;
  const {
    goals,
    nature,
    growth,
    details: notes,
    ordinaryAnswer,
    frictionAnswer,
  } = draft;
  write(
    "build",
    {
      goals,
      nature,
      growth,
      details: notes,
      pronouns: draft.pronouns,
      pleasures: draft.pleasures,
      ordinaryAnswer,
      frictionAnswer,
      previous: hideName(prior ? prior.bio : draft.previous, draft)?.slice(
        0,
        2000,
      ),
    },
    () => guidedPortrait(draft, attempt, prior?.bio || draft.previous),
    (r) => {
      if (prior && prior.bio.trim() === r.bio.trim()) {
        identity(true);
        notify("That version sounded the same. Your draft is still here.");
        return;
      }
      alternate = prior;
      otherVersion = version;
      latestVersion = version = attempt;
      preview = { ...draft, ...r, version: 5 };
      delete preview.ordinary;
      delete preview.release;
      delete preview.previous;
      identity(true);
    },
    prior
      ? () => identity(true)
      : draft.previous && state.profile
        ? () => identity()
        : details,
    prior ? "regenerate" : "build",
  );
}
const legacyLabels = {
  bio: "Who I am",
  ordinary: "An ordinary day",
  friction: "What I trust",
  release: "What I’ve stopped doing",
};
function labels(p) {
  if (p.version !== 5) return legacyLabels;
  const subject =
    p.pronouns === "he" ? "he" : p.pronouns === "she" ? "she" : "they";
  const suffix = subject === "they" ? "" : "s";
  return {
    bio: "Personality",
    outlook: "How " + subject + " think" + suffix,
    social: "How " + subject + " relate" + suffix + " to people",
    focus: p.focusTitle,
    second: p.secondTitle,
    friction: "How " + subject + " handle" + suffix + " difficult days",
  };
}
function meet(p) {
  return nameFor(p) ? "Meet " + nameFor(p) : "My identity";
}
function tags(p) {
  return (
    [...new Set([...(p.nature || []), ...(p.growth || [])])].join(" · ") ||
    p.vibe ||
    "My future self"
  );
}
let identityReturn = ["home", "My Day"];
function identity(review = false) {
  const p = review ? preview : state.profile;
  show(
    (review ? back("details", "My answers") : back(...identityReturn)) +
      title(
        review ? "Identity preview" : "My identity",
        nameFor(p) ? meet(p) + "." : "My future self.",
      ) +
      (review
        ? '<div class="row previewBar">' +
          small(
            "Version " + version + " · " + (p.ai ? p.source || "AI" : "Guided"),
          ) +
          btn(icon("refresh") + "Regenerate", "regenerate", "chip regen") +
          "</div>" +
          (alternate
            ? btn("View version " + otherVersion, "swap", "text swap")
            : "")
        : small(
            p.ai ? p.source || "AI" : "Guided · Made from saved examples",
          )) +
      (!review && p.version !== 5
        ? panel(
            kicker("New identity format") +
              small(
                "Turn your answers into a profile of how you think, what you love and how you handle things. Preview it before replacing this version.",
              ) +
              pronounInput(p) +
              btn(
                online() ? "Rewrite with AI" : "Preview new profile",
                "rewrite",
                "primary",
              ) +
              disclosure("build"),
          )
        : "") +
      (!review
        ? item(
            "journal",
            "My moments",
            "Save or revisit a time you acted like your future self.",
            "receipts",
          )
        : "") +
      Object.entries(labels(p))
        .map(([k, label]) =>
          stack(
            '<div class="row"><h3>' +
              esc(personalise(label, p)) +
              "</h3>" +
              btn(
                "Edit",
                "line:" + k,
                "text",
                'aria-label="Edit ' + esc(label) + '"',
              ) +
              '</div><p class="copy">' +
              esc(personalise(p[k], p)) +
              "</p>",
            "split tight",
          ),
        )
        .join("") +
      "<details><summary>My choices</summary>" +
      small(p.goals.join(" · ")) +
      small(tags(p)) +
      small((p.pleasures || []).join(" · ")) +
      (p.details ? prose(p.details) : "") +
      "</details>" +
      (review
        ? btn("Keep this identity", "accept", "primary") +
          (online()
            ? disclosure("build")
            : small("Guided drafts use saved examples.")) +
          btn("Change my answers", "details", "text") +
          (state.profile
            ? btn("Keep my current identity", "identity", "text")
            : "")
        : btn(
            hasDay(day()) ? "Revisit today’s story" : "Live a day",
            "step",
            "primary",
          ) +
          (p.version === 5
            ? btn(
                online() ? "Rewrite with AI" : "Regenerate identity",
                "rewrite",
              )
            : "") +
          btn("Edit dreams and personality", "edit") +
          (state.favourites.length
            ? btn("Saved days", "favourites", "text")
            : "") +
          (online() ? disclosure("embody") : "")),
    review ? "setup" : "identity",
  );
}
function editLine(k) {
  const review = tab === "setup",
    p = review ? preview : state.profile;
  dialog.innerHTML = stack(
    '<h2 id="settingLabel">' +
      esc(personalise(labels(p)[k], p)) +
      "</h2>" +
      area(
        "line",
        "Your words",
        personalise(p[k], p),
        "",
        Math.max(2000, p[k].length),
      ) +
      '<div class="row actions">' +
      btn("Cancel", "close") +
      btn("Save", "saveLine", "primary") +
      "</div>",
  );
  dialog.showModal();
  $("[data-do=saveLine]").onclick = () => {
    let val = $("#line").value.trim();
    if (p.version === 5) val = hideName(val, p);
    if (val.length > Math.max(2000, p[k].length))
      return notify("Please shorten this section.");
    if (!val) {
      $("#line").focus();
      return;
    }
    if (p[k] !== val) {
      p[k] = val;
      if (!review) {
        state.scene = null;
        clearChat();
        persist();
      }
    }
    dialog.close();
    identity(review);
  };
}
const periods = [
  ["morning", "Morning", "morning"],
  ["afternoon", "Afternoon", "sun"],
  ["evening", "Evening", "evening"],
];
function hasDay(date) {
  const saved = state.scene;
  return (
    saved?.format === 2 &&
    saved.date === date &&
    periods.every(
      ([key]) => typeof saved[key] === "string" && saved[key].trim(),
    ) &&
    (saved.ai || !online() || saved.useGuided)
  );
}
function home() {
  if (!state.profile) return startEdit();
  const p = state.profile,
    done = hasDay(day());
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
    (nameFor(p) ? ",<br><em>" + esc(nameFor(p)) + "</em>" : "") +
    ".</h1>" +
    "<p>" +
    (done
      ? "Revisit today’s story, or imagine another day."
      : "Picture a day in your future life, from morning to evening.") +
    "</p>" +
    btn(
      icon("sun") +
        (done ? "Revisit today’s story" : "Live a day") +
        icon("arrow"),
      "step",
      "primary",
    ) +
    "</section>";
  show(
    left +
      stack(
        '<div class="list">' +
          (done ||
          state.favourites.length ||
          online() ||
          state.storyNotes.length
            ? kicker("My days")
            : small("Save a favourite day while reading to find it here.")) +
          (done
            ? item(
                "refresh",
                "Live another day",
                "Imagine a different day with this identity.",
                "another",
              )
            : "") +
          (state.favourites.length
            ? item(
                "journal",
                "Saved days",
                state.favourites.length === 1
                  ? "1 favourite"
                  : state.favourites.length + " favourites",
                "favourites",
              )
            : "") +
          (online() || state.storyNotes.length
            ? item(
                "journal",
                "Story so far",
                state.continuity
                  ? "Review what carries over to the next day."
                  : "Story memory paused.",
                "story",
              )
            : "") +
          "</div><div class=list>" +
          kicker("My identity") +
          item(
            "identity",
            meet(p),
            "Revisit your personality, beliefs and choices.",
            "identity",
          ) +
          "</div>" +
          disclosure("embody"),
      ),
    "home",
    "duo",
  );
}
let ritual;
let dayOrigin = "home",
  savedOrigin = "home";
const returnLabels = {
  home: "My Day",
  board: "Moodboard",
  identity: "Identity",
};
function leaveDay() {
  if (dayOrigin === "identity") {
    identityReturn = ["home", "My Day"];
    identity();
  } else if (dayOrigin === "board") moodboard();
  else home();
}
function startDay(fresh = false, skip = false) {
  if (!$(".dayPage"))
    dayOrigin = Object.hasOwn(returnLabels, tab) ? tab : "home";
  else if ($('[data-do^="unfavourite:"]')) dayOrigin = "home";
  step(fresh);
  if (skip && ritual) skipRitual();
}
function endRitual() {
  if (!ritual) return;
  for (const id of ritual.timers) clearTimeout(id);
  ritual = null;
}
function step(fresh = false) {
  const p = state.profile,
    date = day();
  const hasScene = !fresh && hasDay(date);
  const word =
    (p.growth?.length ? p.growth[dayNumber() % p.growth.length] : null) ||
    p.nature?.[0] ||
    p.vibe ||
    "At ease";
  show(
    '<div class="row">' +
      btn("← " + returnLabels[dayOrigin], "cancel", "text") +
      kicker("Live a day") +
      "</div>" +
      '<section class="ritual"><div class="arch"><div class="archImage"></div><div class="light"></div></div>' +
      '<div class="cue" aria-live="polite"><p class="kicker">' +
      esc(word) +
      '</p><h2 id="cue">Let your shoulders drop.</h2></div>' +
      '<div class="timeTrack" aria-hidden="true"><i></i></div>' +
      btn("Skip to my day", "skip", "text") +
      "</section>",
    "setup",
    "read",
  );
  const flow = { timers: [], done: false, ready: hasScene };
  ritual = flow;
  const wait = (ms, fn) =>
    flow.timers.push(
      setTimeout(() => {
        if (ritual === flow) fn();
      }, ms),
    );
  const say = (text) => {
    const el = $("#cue");
    el.textContent = text;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      el.animate(
        [
          { opacity: 0, transform: "translateY(4px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 480 },
      );
  };
  wait(3300, () => say("Take one easy breath."));
  wait(6700, () =>
    say(
      cues[word] ||
        "How would you hold yourself if this were already your life?",
    ),
  );
  wait(11700, () => skipRitual());
  if (!hasScene)
    write(
      "embody",
      {
        profile: cleanProfile(p),
        lastTitle:
          state.continuity && state.storyNotes.length
            ? hideName(state.scene?.title, p)?.slice(0, 160) || ""
            : "",
        storySoFar: state.continuity ? state.storyNotes : [],
        inspiration: inspiration(p),
      },
      () => guidedDay(p, dayNumber(), state.scene?.title),
      (r) => {
        if (ritual !== flow) return;
        const scene = {
          ...r,
          date,
          format: 2,
          identity: nameFor(p),
          useGuided: !!r.unavailable,
        };
        for (const key of ["title", "morning", "afternoon", "evening"])
          scene[key] = personalise(scene[key], p);
        if (
          fresh &&
          state.scene?.format === 2 &&
          (r.unavailable || scene.title === state.scene.title)
        ) {
          reading();
          notify(
            r.unavailable
              ? "Couldn’t write a new day. Your last one is still here."
              : "That day was too similar. Your last one is still here.",
          );
          return;
        }
        rememberDay(scene, p);
        state.scene = scene;
        persist();
        flow.ready = true;
        if (flow.done) reading();
      },
      leaveDay,
    );
}
function skipRitual() {
  if (!ritual) return;
  ritual.done = true;
  for (const id of ritual.timers) clearTimeout(id);
  if (ritual.ready) return reading();
  $("#cue").textContent = "Writing your day…";
  $("[data-do=skip]").hidden = true;
}
function savedDays() {
  show(
    back(savedOrigin, returnLabels[savedOrigin]) +
      title(
        "My Day",
        "Saved days",
        "Your favourites are saved in this browser.",
      ) +
      (state.favourites.length
        ? '<div class="list">' +
          state.favourites
            .map((d, i) =>
              item(
                "heart",
                d.title,
                [d.identity, nice(d.date)].filter(Boolean).join(" · "),
                "openDay:" + i,
              ),
            )
            .join("") +
          "</div>"
        : small("Tap Save this day at the end of a story to keep it here.")) +
      btn("Revisit my identity", "identity"),
    "home",
    "read",
  );
}
function favouriteIndex(m) {
  return state.favourites.findIndex(
    (d) => d.title === m.title && periods.every(([k]) => d[k] === m[k]),
  );
}
function reading(index = -1) {
  const saved = index >= 0;
  const m = saved ? state.favourites[index] : state.scene;
  if (!m) return home();
  const fav = favouriteIndex(m);
  const count = periods.reduce((n, [key]) => n + m[key].split(/\s+/).length, 0);
  show(
    '<div class="row">' +
      btn(
        saved ? "← Saved days" : "← " + returnLabels[dayOrigin],
        saved ? "favourites" : "dayBack",
        "text",
      ) +
      listen() +
      "</div>" +
      '<div class="banner dayBanner"></div>' +
      kicker(
        (saved
          ? nice(m.date)
          : m.identity
            ? "A day with " + m.identity
            : "A day in my future life") +
          " · " +
          Math.max(1, Math.ceil(count / 180)) +
          " min read",
      ) +
      '<h1 class="dayTitle">' +
      esc(m.title) +
      "</h1>" +
      (!saved && m.unavailable
        ? small(
            "AI couldn’t finish your day. This guided version uses saved examples.",
          ) + (online() ? btn("Try AI again", "retryDay", "text") : "")
        : "") +
      periods
        .map(
          ([key, name, symbol]) =>
            '<section class="chapter ' +
            key +
            '"><h2>' +
            icon(symbol) +
            name +
            "</h2>" +
            prose(m[key]) +
            "</section>",
        )
        .join("") +
      small(m.ai ? m.source || "AI" : "Guided · Made from saved examples") +
      btn(
        icon("heart") +
          (fav === -1 ? "Save this day" : "Saved · View favourites"),
        fav === -1 ? "saveDay" : "favourites",
      ) +
      btn("Revisit my identity", "identity") +
      (!saved && state.storyNotes.length ? btn("Story so far", "story") : "") +
      (saved && m.identity !== nameFor(state.profile)
        ? btn("Back to my current identity", "home", "primary")
        : btn("Live another day", "another", "primary")) +
      (saved
        ? btn("Remove from favourites", "unfavourite:" + index, "text")
        : "") +
      (online() ? disclosure("embody") : ""),
    "home",
    "read dayPage",
  );
}
let resetDraft;
function reset(restore = false) {
  if (!restore) resetDraft = { topic: "", text: "" };
  show(
    back("ask", "Ask") +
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
    "ask",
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
          btn("Done", "ask", "primary"),
        "ask",
        "read",
      );
    },
    () => reset(true),
  );
}
function receipts() {
  const items = state.evidence;
  show(
    back("identity", "Identity") +
      title(
        "Identity",
        "My moments",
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
        "Optional and private to this browser. Your moments are never sent to AI.",
      ),
    "identity",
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
function transferProfile(p) {
  const copy = {
    version: p.version === 5 ? 5 : 4,
    ai: p.ai === true,
    pronouns: p.pronouns || "they",
    pleasures: p.pleasures || [],
  };
  if (
    !["she", "he", "they"].includes(copy.pronouns) ||
    !Array.isArray(copy.pleasures) ||
    copy.pleasures.length > 24 ||
    copy.pleasures.some(
      (x) => typeof x !== "string" || !x.trim() || x.length > 80,
    )
  )
    throw Error();
  if (copy.ai) copy.source = "Imported AI";
  for (const [key, max] of Object.entries({
    name: 40,
    bio: 6000,
    ...(copy.version === 5
      ? {
          outlook: 2000,
          social: 2000,
          focus: 2000,
          focusTitle: 60,
          second: 2000,
          secondTitle: 60,
        }
      : { ordinary: 2000, release: 2000 }),
    friction: 2000,
    details: 2000,
    ordinaryAnswer: 2000,
    frictionAnswer: 2000,
  })) {
    const value = p[key] ?? "";
    if (
      typeof value !== "string" ||
      value.length > max ||
      ((Object.hasOwn(labels(copy), key) || key.endsWith("Title")) &&
        !value.trim())
    )
      throw Error();
    copy[key] = value;
  }
  for (const key of ["goals", "nature", "growth"]) {
    const list = p[key] || [];
    if (
      !Array.isArray(list) ||
      list.length > (key === "goals" ? 25 : 3) ||
      !list.every((s) => typeof s === "string" && s.trim() && s.length <= 120)
    )
      throw Error();
    if (key === "goals" && !list.length) throw Error();
    if (
      key !== "goals" &&
      list.some(
        (s) => !Object.hasOwn(key === "nature" ? familiar : qualities, s),
      )
    )
      throw Error();
    copy[key] = list;
  }
  return copy;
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
              (activeModel ? " · " + activeModel : "") +
              ". " +
              (onDevice
                ? "Your details stay on this device."
                : "AI uses your identity and relevant text for each feature. Your photos and saved moments stay here."),
          )
        : small(
            "Guided mode is available without an account. Your entries stay in this browser.",
          )) +
      (state.profile
        ? '<label>Identity name (optional)<input id="name" maxlength="40" value="' +
          esc(state.profile.name) +
          '"></label>'
        : "") +
      small(
        "Your identity, imagined days, story notes, moodboard and moments are saved on this device. Clearing browser data removes them. Audio uses your browser’s available voices.",
      ) +
      (state.profile ? btn("Export identity", "exportIdentity") : "") +
      btn("Import identity", "importIdentity") +
      '<input type="file" id="importFile" accept=".json,application/json" hidden>' +
      small(
        "Move your identity and answers between browsers. Keep the file private. Days, notes, moments and photos stay here.",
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
  if (
    $("#name") &&
    state.profile &&
    state.profile.name !== $("#name").value.trim()
  ) {
    clearChat();
    state.profile.name = $("#name").value.trim();
    state.scene = null;
    if ($(".dayPage") && !main.querySelector('[data-do^="unfavourite"]'))
      home();
  }
  if ($("#aiSwitch")) state.localOnly = !$("#aiSwitch").checked;
  persist();
  dialog.close();
  if ($("#nickname")) details();
  else if ($("#situation")) reset(true);
  else if ($("#question")) ask();
  else if (tab === "board") moodboard();
  else if ($(".today")) home();
  else if (tab === "identity" && !$("#log")) identity();
  else if (tab === "setup" && $('[data-do="accept"]')) identity(true);
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-do]");
  if (!b) return;
  const [act, n] = b.dataset.do.split(":");
  if (request) {
    if (act === "skip") return skipRitual();
    if (act !== "cancel" && act !== "home") return;
    const old = request;
    request = null;
    old.controller.abort();
    return act === "cancel" ? old.cancel() : home();
  }
  if (ritual && act === "settings") return;
  if (["home", "receipts", "identity", "edit"].includes(act)) resetDraft = null;
  if (featureAction(act, n)) return;
  switch (act) {
    case "home":
      home();
      break;
    case "identity": {
      const savedButton = $('[data-do^="unfavourite:"]');
      identityReturn =
        !b.closest("nav") && $(".dayPage")
          ? savedButton
            ? ["openDay:" + savedButton.dataset.do.split(":")[1], "Saved story"]
            : ["viewDay", "Today's story"]
          : ["home", "My Day"];
      identity();
      break;
    }
    case "edit":
      {
        const pronouns = $("#pronouns")?.value;
        startEdit();
        if (pronouns) draft.pronouns = pronouns;
      }
      break;
    case "choose":
      choose();
      break;
    case "skip":
      skipRitual();
      break;
    case "more": {
      const box = $("#" + n);
      box.hidden = !box.hidden;
      b.textContent = box.hidden ? "More +" : "Less −";
      b.setAttribute("aria-expanded", String(!box.hidden));
      break;
    }
    case "pleasure": {
      const value = b.textContent;
      const on = draft.pleasures.includes(value);
      draft.pleasures = on
        ? draft.pleasures.filter((s) => s !== value)
        : [...draft.pleasures, value];
      b.setAttribute("aria-pressed", String(!on));
      break;
    }
    case "growth":
    case "nature": {
      const value = b.textContent,
        on = draft[act].includes(value);
      if (!on && draft[act].length >= 3)
        return notify("Pick up to three here. Tap a selection to change it.");
      draft[act] = on
        ? draft[act].filter((s) => s !== value)
        : [...draft[act], value];
      b.setAttribute("aria-pressed", String(!on));
      break;
    }
    case "goal": {
      const s = b.textContent,
        on = draft.goals.includes(s);
      if (!on && draft.goals.length >= 25)
        return notify("Choose up to 25 dreams.");
      draft.goals = on
        ? draft.goals.filter((g) => g !== s)
        : [...draft.goals, s];
      b.setAttribute("aria-pressed", String(!on));
      break;
    }
    case "details":
      delete draft.previous;
      details();
      break;
    case "rewrite":
      startEdit(false);
      if ($("#pronouns")) draft.pronouns = $("#pronouns").value;
      draft.previous = state.profile.bio.slice(0, 2000);
      build();
      break;
    case "regenerate":
      build(true);
      break;
    case "swap":
      [preview, alternate] = [alternate, preview];
      [version, otherVersion] = [otherVersion, version];
      identity(true);
      break;
    case "build":
      build();
      break;
    case "line":
      editLine(n);
      break;
    case "accept":
      clearChat();
      state.storyNotes = [];
      state.profile = preview;
      alternate = preview = null;
      state.scene = null;
      persist();
      home();
      break;
    case "retryDay":
      startDay(true, true);
      break;
    case "another":
      startDay(true);
      break;
    case "saveDay":
      if (state.scene && favouriteIndex(state.scene) < 0) {
        state.favourites.unshift({ ...state.scene });
        persist();
        b.dataset.do = "favourites";
        b.innerHTML = icon("heart") + "Saved · View favourites";
        if ($("#warning").hidden) notify("Saved to your favourite days.");
      }
      break;
    case "favourites":
      if (!$(".dayPage") || !$("[data-do^=unfavourite]"))
        savedOrigin = tab === "identity" ? "identity" : "home";
      savedDays();
      break;
    case "openDay":
      reading(Number(n));
      break;
    case "unfavourite":
      if (confirm("Remove this day from favourites?")) {
        state.favourites.splice(Number(n), 1);
        persist();
        savedDays();
      }
      break;
    case "viewDay":
      reading();
      break;
    case "cancel":
    case "dayBack":
      leaveDay();
      break;
    case "step":
      startDay();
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
    case "exportIdentity": {
      const data = JSON.stringify({
        format: "alter-identity-1",
        profile: transferProfile(state.profile),
      });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(
        new Blob([data], { type: "application/json" }),
      );
      a.download = "Alter-identity.json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
      break;
    }
    case "importIdentity": {
      const input = $("#importFile");
      input.value = "";
      input.onchange = async () => {
        const file = input.files[0];
        if (!file) return;
        try {
          if (file.size > 100000) throw Error();
          const data = JSON.parse(await file.text());
          if (data.format !== "alter-identity-1") throw Error();
          const imported = transferProfile(data.profile);
          if (!dialog.open || !input.isConnected) return;
          closeSettings();
          preview = imported;
          alternate = null;
          version = latestVersion = 1;
          draft = {
            ...imported,
            goals: [...imported.goals],
            nature: [...imported.nature],
            growth: [...imported.growth],
            previous: imported.bio.slice(0, 2000),
          };
          identity(true);
        } catch {
          alert(
            "Choose an identity file exported from Alter. Your saved identity hasn’t changed.",
          );
        }
      };
      input.click();
      break;
    }
    case "settings":
      settings();
      break;
    case "close":
      if ($("#line")) dialog.close();
      else closeSettings();
      break;
    case "erase":
      if (
        confirm(
          "Delete your identity, days, notes, moodboard and moments from this browser? Classic saves will remain.",
        )
      ) {
        clearChat();
        state = empty();
        alternate = preview = draft = resetDraft = null;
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
  else if ($("#nickname")) {
    const button = $('[data-do="build"]');
    button.textContent = online()
      ? "Generate my identity"
      : "Create my identity";
    button.nextElementSibling.outerHTML = disclosure("build");
  } else if ($("#situation")) reset(true);
  else if ($("#question") && !dialog.open) ask();
  else if (tab === "board" && !dialog.open) moodboard();
  else if (tab === "identity" && !$("#log") && !dialog.open) identity();
  else if (tab === "setup" && $('[data-do="accept"]') && !dialog.open)
    identity(true);
});
if ("serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js").catch(() => {});
