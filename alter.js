"use strict";
const $ = (s) => document.querySelector(s);
const main = $("main"),
  nav = $("nav"),
  dialog = $("dialog");
const KEY = "alter-future-1";
const empty = () => ({ profile: null, days: [], saved: [], evidence: [] });
let state = empty();
try {
  const data = JSON.parse(localStorage.getItem(KEY));
  if (data && Array.isArray(data.days)) state = data;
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
let draft, preview, current, formData, run, noticeTimer, voice;
let key = "",
  model = "",
  session = 0,
  tab = "home",
  book = "evidence";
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
$("#settings").innerHTML = icon("settings") + " Settings";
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
const source = (o) =>
  o.ai ? providers[o.provider]?.name || "Gemini" : "Guided";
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
function show(html, t = tab, cls = "") {
  stop();
  tab = t;
  $("#notice").hidden = true;
  nav.hidden = !state.profile || t === "setup";
  nav.innerHTML = ["Home", "Explore", "Identity", "Journal"]
    .map((label) => {
      const id = label.toLowerCase();
      return btn(
        icon(id) + label,
        id,
        "",
        id === t ? 'aria-current="page"' : "",
      );
    })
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
  u.rate = 0.92;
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

async function create({ task, input, fields, guided, finish, cancel }) {
  if (!key) return finish({ ...guided(), ai: false });
  const controller = new AbortController(),
    id = ++session;
  run = { cancel, controller };
  show(
    '<div class="spinner"></div><h2 role="status">Writing this for you…</h2>' +
      btn("Cancel", "cancel", "text"),
    "setup",
  );
  const timeout = setTimeout(() => controller.abort(), 45000);
  try {
    const result = await generate(task, input, fields, controller.signal);
    if (id === session) {
      run = null;
      finish({ ...result, ai: true, provider });
    }
  } catch (e) {
    if (id !== session) return;
    run = {
      cancel,
      controller,
      local: () => finish({ ...guided(), ai: false }),
      retry: () => create({ task, input, fields, guided, finish, cancel }),
    };
    show(
      title(
        "Connection",
        "Your draft is safe.",
        controller.signal.aborted
          ? service() + " took too long."
          : e instanceof TypeError
            ? "Couldn’t reach " +
              service() +
              ". Check the connection and whether the service allows browser requests."
            : e.message,
      ) +
        btn("Use guided version", "local", "primary") +
        btn("Try again", "retry") +
        btn("Go back", "cancel", "text"),
      "setup",
    );
  } finally {
    clearTimeout(timeout);
  }
}
function settings() {
  dialog.innerHTML = stack(
    '<div class="row"><h2 id="settingLabel">Settings</h2>' +
      btn("Close", "close", "text") +
      "</div>" +
      providerForm() +
      small(
        "Your profile, scenes and journal live in this browser. Reloading keeps them. Clearing site data removes them. Device narration uses your browser’s voices.",
      ) +
      '<a href="./classic.html">Open Alter Classic and previous saves ↗</a>' +
      (state.profile
        ? "<details><summary>Manage data</summary>" +
          btn("Clear this edition’s data", "erase", "text") +
          "</details>"
        : ""),
  );
  setupProviderForm();
  dialog.showModal();
}
function startEdit() {
  const p = state.profile;
  draft = p
    ? { name: p.name, goals: [...p.goals], details: p.details }
    : { name: "", goals: [], details: "" };
  choose();
}
function choose() {
  const editing = !!state.profile;
  const options = [...new Set([...motifs.map((m) => m.goal), ...draft.goals])];
  const left =
    '<section class="cover welcome">' +
    kicker(editing ? "My identity" : "Live as if") +
    "<h1>" +
    (editing ? "What’s changed?" : "Who do you<br>want to <em>be?</em>") +
    "</h1></section>";
  show(
    left +
      stack(
        '<div><h2>Choose your dreams</h2><p class="dim">Choose as many as you like or add your own.</p></div>' +
          '<div class="row wrap" id="options">' +
          options
            .map((s, i) => chip(s, "goal:" + i, draft.goals.includes(s)))
            .join("") +
          "</div>" +
          '<form class="row" id="add"><input aria-label="Custom dream" maxlength="120" placeholder="Add a dream of your own"><button class="chip">+ Add</button></form>' +
          btn("Continue " + icon("arrow"), "details", "primary") +
          (editing
            ? btn("Cancel", "identity", "text")
            : small(
                "Your choices stay in this browser unless you connect an AI provider in Settings.",
              )),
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
    s = el.value.trim();
  if (!s) return;
  const b = [...$("#options").children].find(
    (x) => x.textContent.toLowerCase() === s.toLowerCase(),
  );
  if (b) {
    if (b.getAttribute("aria-pressed") === "false") b.click();
  } else {
    draft.goals.push(s);
    $("#options").insertAdjacentHTML(
      "beforeend",
      chip(s, "goal:" + $("#options").children.length, true),
    );
  }
  el.value = "";
}
function details() {
  addGoalIfPresent();
  if (!draft.goals.length) return notify("Choose or add a dream first.");
  show(
    back("choose", "Dreams") +
      title(
        "Make it yours",
        "What makes you, you?",
        "Both fields are optional.",
      ) +
      '<label>First name<input id="name" maxlength="40" placeholder="Your name" value="' +
      esc(draft.name) +
      '"></label>' +
      area(
        "details",
        "What matters to you?",
        draft.details,
        "What do you want a normal day to look like? What would you keep about yourself?",
      ) +
      small(draft.goals.join("  ·  ")) +
      btn(
        key ? "Create with " + service() : "Create my identity",
        "build",
        "primary",
      ) +
      (key
        ? small("Your choices and details will be sent to " + service() + ".")
        : small(
            "Guided mode combines written scenes with your choices. For custom writing, connect an AI provider in Settings.",
          )) +
      btn(key ? "AI settings" : "Connect AI", "settings", "text"),
    "setup",
  );
  const sync = () => {
    draft.name = $("#name").value;
    draft.details = $("#details").value;
  };
  $("#name").oninput = $("#details").oninput = sync;
}
function addGoalIfPresent() {
  if ($("#add")) addGoal();
}
const matching = (p) =>
  p.goals.map((s) => motifs.find((m) => m.goal === s)).filter(Boolean);
function build() {
  draft.name = draft.name.trim();
  draft.details = draft.details.trim();
  create({
    task: "Write one first-person profile in the present tense. In bio use 50 to 85 words to describe how I live and how I make everyday decisions. Take the user’s goals seriously, including custom details. No fictional backstory. In belief give one thought I would actually have. In release name one specific thing I no longer feel I have to do. Avoid describing an ideal personality that everyone should have.",
    input: draft,
    fields: ["bio", "belief", "release"],
    guided: () => {
      const themes = matching(draft);
      const custom = draft.goals.filter(
        (g) => !themes.some((m) => m.goal === g),
      );
      return {
        bio: [
          themes.map((m) => m.belief).join(" "),
          custom.length ? "My goals · " + custom.join(", ") + "." : "",
          draft.details,
        ]
          .filter(Boolean)
          .join("\n\n"),
        belief: themes.length
          ? [
              "I’m allowed to take a moment before I answer. Other people enjoy being heard, too.",
              "I can take my time with decisions about money.",
              "I know what feels like home to me.",
              "I can be honest about what I need and still be loved.",
              "I get to enjoy being seen today, exactly as I am.",
              "My preferences count, even if I’m the only one who feels that way.",
              "I can change my approach if something doesn’t work.",
              "My time belongs to me, even on busy days.",
              "I can enjoy being a beginner in an unfamiliar place.",
              "I can be the first one to reach out.",
              "I can give myself room to feel what I feel.",
              "I can make a start without knowing what the finished thing will look like.",
            ][motifs.indexOf(themes[0])]
          : "I can decide what matters to me as I go.",
        release: "I don’t need to get everything right the first time.",
      };
    },
    cancel: details,
    finish: (r) => {
      preview = { ...draft, ...r };
      portrait(true);
    },
  });
}
function portrait(review = false) {
  const p = review ? preview : state.profile;
  show(
    title(
      source(p) + " · My future self",
      p.name ? "Meet " + p.name + "." : "This is me.",
    ) +
      prose(p.bio) +
      panel(kicker("What I trust") + prose(p.belief)) +
      kicker("What I’m letting go of") +
      prose(p.release) +
      "<details><summary>Edit these words</summary>" +
      stack(
        area("bio", "My portrait", p.bio, "", 6000) +
          area("belief", "What I trust", p.belief) +
          area("release", "Letting go", p.release) +
          btn("Apply edits", "apply", "primary"),
      ) +
      "</details>" +
      (review
        ? btn("Keep this identity " + icon("arrow"), "accept", "primary") +
          btn("Change my answers", "details", "text")
        : small(p.goals.join(" · ")) +
          btn("Edit dreams or regenerate", "edit") +
          btn("Settings & previous saves", "settings", "text")),
    review ? "setup" : "identity",
  );
}
function applyPortrait() {
  if (!$("#bio")) return true;
  const p = tab === "setup" ? preview : state.profile;
  const edits = {};
  for (const k of ["bio", "belief", "release"]) {
    edits[k] = $("#" + k).value.trim();
    if (!edits[k]) {
      notify("Keep a little text in each field.");
      return false;
    }
  }
  if (Object.keys(edits).some((k) => edits[k] !== p[k])) {
    Object.assign(p, edits);
    if (p === state.profile) {
      state.days = [];
      persist();
    }
  }
  return true;
}

function today() {
  return state.days.find((d) => d.date === day() && d.daily && d.edition === 2);
}
function home() {
  if (!state.profile) return startEdit();
  const p = state.profile,
    d = today(),
    hour = new Date().getHours();
  const greeting = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
  const left =
    '<section class="cover">' +
    kicker(
      new Date().toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
      }),
    ) +
    "<h1>Good " +
    greeting +
    (p.name ? ",<br><em>" + esc(p.name) + "</em>" : "") +
    ".</h1>" +
    "<p>" +
    esc(d ? d.title : "Spend a moment in the life you imagine.") +
    "</p>" +
    btn(
      (d ? "Revisit today’s scene" : "Step into me") + icon("arrow"),
      "step",
      "primary",
    ) +
    "</section>";
  show(
    left +
      stack(
        '<div class="list">' +
          item(
            "heart",
            "Return to me",
            "A gentle reset for a difficult moment",
            "reset",
          ) +
          item(
            "talk",
            "How would I respond?",
            "Rehearse a real situation",
            "respond",
          ) +
          "</div>" +
          panel(
            kicker(d ? "Today’s experiment" : "A thought to borrow") +
              '<p class="quote">' +
              esc(d ? d.action : p.belief) +
              "</p>",
          ) +
          '<div class="row">' +
          btn("Explore another scene", "explore", "text") +
          btn(key ? service() + " on" : "Guided mode", "settings", "text") +
          "</div>",
      ),
    "home",
    "duo",
  );
}
function explore() {
  const p = state.profile;
  show(
    title(
      "Explore",
      "Where to next?",
      "Choose a part of your life to step into.",
    ) +
      '<div class="row wrap">' +
      p.goals.map((s, i) => btn(esc(s), "focus:" + i, "chip")).join("") +
      "</div>" +
      (key
        ? area(
            "wish",
            "Or request a scene",
            "",
            "A dinner where I feel comfortable meeting everyone.",
          ) + btn("Write this scene", "request", "primary")
        : btn("Connect AI for a custom scene", "settings")) +
      '<div class="list">' +
      item("sun", "Borrow my thoughts", "Hear an inner monologue", "thought") +
      item("heart", "Return to me", "When you want to feel grounded", "reset") +
      item(
        "talk",
        "How would I respond?",
        "Rehearse a real situation",
        "respond",
      ) +
      "</div>",
    "explore",
  );
}
function guidedScene(p, focus) {
  const m = motifs.find((x) => x.goal === focus);
  const choices =
    m?.scenes ||
    customScenes(focus, "Try one small part of the routine you pictured.");
  const last = state.days.find(
    (d) => d.focus === focus && !d.ai && d.edition === 2,
  );
  return choices[
    (choices.findIndex((c) => c.title === last?.title) + 1) % choices.length
  ];
}
function scene(focus, daily = false) {
  const p = state.profile;
  if (daily && today()) {
    current = today();
    return reader();
  }
  const date = day();
  focus =
    focus || p.goals[Math.floor(Date.parse(date) / 86400000) % p.goals.length];

  const recent = state.days
    .filter((s) => s.edition === 2 && s.ai)
    .slice(0, 3)
    .map((s) => ({
      title: s.title,
      scene: s.scene,
      ending: s.choices[s.pick]?.end,
    }));
  create({
    task: "Write a first-person everyday situation that lets me practise the requested goal. Title names the situation in 2 to 6 words. In scene use 35 to 65 words. Explain where I am, who is involved if anyone, and what I need to decide. Stop before the decision. One goal is enough. Only continue a recent event if it makes sense and you restate the necessary context. In thought give a short, casual thought about the actual decision. In a and b give two distinct plausible choices, under 8 words each. In one and two show the direct result of a and b respectively in one or two sentences. Include the words I would say if useful. In action offer a small specific thing I can try today. Check that the setup and both choices make sense on their own. No random banter or assumed career.",
    input: { profile: p, focus, recent, date },
    fields: ["title", "scene", "thought", "a", "b", "one", "two", "action"],
    guided: () => guidedScene(p, focus),
    cancel: daily ? home : explore,
    finish: (r) => {
      current = {
        title: r.title,
        scene: r.scene,
        thought: r.thought,
        action: r.action,
        ai: r.ai,
        provider: r.provider,
        edition: 2,
        focus,
        daily,
        date,
        id: Date.now(),
        choices: r.choices || [
          { label: r.a, end: r.one },
          { label: r.b, end: r.two },
        ],
      };
      state.days.unshift(current);
      state.days = state.days.filter(
        (d, i) => i < 12 || (d.daily && d.date === day()),
      );
      persist();
      reader();
    },
  });
}
function reader() {
  const c = current,
    ending = c.choices[c.pick];
  const saved = state.saved.some((s) => s.id === c.id);
  const content = ending
    ? stack(
        prose(ending.end) +
          panel(kicker("Carry it into today") + prose(c.action)) +
          btn("I’m ready " + icon("arrow"), "home", "primary") +
          btn("Try the other ending", "again", "text"),
      )
    : stack(
        kicker("What do I do?") +
          c.choices.map((o, i) => btn(esc(o.label), "pick:" + i)).join(""),
      );
  show(
    '<div class="row">' +
      btn("← Home", "home", "text") +
      listen() +
      btn(saved ? "Saved ✓" : "Save scene", "save", "text") +
      "</div>" +
      '<div class="banner"></div>' +
      kicker("Imagined · " + source(c) + " · " + nice(c.date)) +
      "<h1>" +
      esc(c.title) +
      "</h1>" +
      (c.echo
        ? "<details><summary>From the last scene</summary>" +
          small(c.echo) +
          "</details>"
        : "") +
      prose(c.scene) +
      '<p class="quote">' +
      esc(c.thought) +
      '</p><div id="ending">' +
      content +
      "</div>",
    c.daily ? "home" : "explore",
    "read",
  );
}
function saveScene() {
  const i = state.saved.findIndex((s) => s.id === current.id);
  if (i < 0) state.saved.unshift(current);
  else state.saved.splice(i, 1);
  persist();
  reader();
  notify(i < 0 ? "Saved to imagined scenes." : "Removed from saved scenes.");
}
function thoughts() {
  const p = state.profile,
    m = matching(p);
  const theme = m[Math.floor(Math.random() * m.length)];
  const s = theme?.scenes[Math.floor(Math.random() * theme.scenes.length)];
  create({
    task: "Write 40 to 60 words of private thoughts in first person. Pick one of my goals. Explain the immediate situation first. Let me hear what I consider and what I decide. Use ordinary conversational English.",
    input: p,
    fields: ["text"],
    guided: () => ({
      text: s
        ? s.scene + "\n\n" + s.thought + "\n\n" + s.choices[0].end
        : p.bio + "\n\n" + p.belief,
    }),
    cancel: explore,
    finish: (r) =>
      show(
        back("explore", "Explore") +
          title(source(r) + " · Imagined", "Borrow my thoughts") +
          prose(r.text) +
          listen() +
          btn("Back to my day", "home", "primary"),
        "explore",
        "read",
      ),
  });
}
function practice(mode, restore = false) {
  if (!restore) formData = { index: -1, text: "", mode };
  const reset = mode === "reset",
    list = reset ? resets : rehearsals;
  show(
    back() +
      title(
        reset ? "Return to me" : "How would I respond?",
        reset ? "What’s on your mind?" : "What’s happening?",
        reset
          ? "Pick the closest feeling, or use your own words."
          : "Try the words out before you need them.",
      ) +
      '<div class="row wrap" id="topics">' +
      list
        .map(([name], i) => chip(name, "topic:" + i, i === formData.index))
        .join("") +
      "</div>" +
      area(
        "situation",
        reset ? "Add details (optional)" : "Your situation",
        formData.text,
        reset
          ? "I could use a moment…"
          : "I’m walking into a room where I know nobody…",
      ) +
      btn(
        reset ? "Take a moment" : "Rehearse my response",
        "practice",
        "primary",
      ) +
      (key
        ? small(
            "Your text and profile will go to " +
              service() +
              ". This exercise isn’t saved.",
          )
        : small(
            "Guided mode uses the selected topic. Your words stay here for reflection. Connect AI in Settings for a tailored reply.",
          )),
    "home",
  );
  $("#situation").oninput = (e) => (formData.text = e.target.value);
}
function practise() {
  const { mode, index, text } = formData,
    reset = mode === "reset",
    p = state.profile;
  if (index < 0 && !text.trim())
    return notify("Choose a topic or write a few words.");
  const topic =
    (reset ? resets : rehearsals)[index] ||
    (reset
      ? [
          "A hard moment",
          "I can feel this and still be myself. I don’t have to work it all out in this minute.",
          "What might make the next five minutes a little easier?",
        ]
      : rehearsals.at(-1));
  create({
    task: reset
      ? "Address the actual worry in plain language. In thought name why it might be hard. In line give one believable first-person thought that fits the worry. In action suggest a specific manageable thing I can do now. No need to mention an unrelated goal."
      : "Rehearse the specific real situation. In thought give a grounded first-person perspective from the identity. In line write one natural, speakable sentence for the conversation. In action suggest one low-risk next step. Do not invent facts.",
    fields: ["thought", "line", "action"],
    input: { profile: p, topic: topic[0], situation: text },
    guided: () => ({
      thought: topic[1],
      line: reset ? topic[1] : topic[2],
      action: reset ? topic[2] : topic[3],
    }),
    cancel: () => practice(mode, true),
    finish: (r) =>
      show(
        back("revise", "Change situation") +
          title(
            source(r) + " · " + topic[0],
            reset ? "Take a moment." : "Try this on.",
          ) +
          (text.trim() ? small(text) : "") +
          (reset
            ? "<p>Feel the surface beneath you. Let your shoulders settle if that feels comfortable.</p>"
            : "") +
          (reset && !r.ai ? "" : prose(r.thought)) +
          panel(
            kicker(reset ? "A thought to borrow" : "What I could say") +
              prose(r.line),
          ) +
          prose(r.action) +
          listen() +
          btn(
            reset ? "Step into my day" : "Back to my day",
            reset ? "step" : "home",
            "primary",
          ) +
          (reset ? btn("Rehearse a response", "respond") : ""),
        "home",
        "read",
      ),
  });
}
function journal() {
  const real = book === "evidence",
    list = state[book];
  const notes = list
    .map((s, i) =>
      panel(
        '<div class="row">' +
          kicker(nice(s.date)) +
          btn("Remove", "remove:" + i, "text") +
          "</div>" +
          (real
            ? prose(s.text)
            : item("journal", s.title, "Imagined · " + source(s), "read:" + i)),
      ),
    )
    .join("");
  show(
    title("Journal", "Moments to keep") +
      '<div class="row wrap">' +
      chip("Real moments", "evidence", real) +
      chip("Imagined scenes", "saved", !real) +
      "</div>" +
      (real
        ? area(
            "entry",
            "When did you feel like this version of you?",
            "",
            "I spoke up today even though I was nervous.",
          ) + btn("Keep this moment", "entry", "primary")
        : small("Fictional experiences you’ve saved from your scenes.")) +
      (notes ||
        small(
          real
            ? "Your real-life entries will appear here."
            : "Use Save scene while reading to keep a favourite.",
        )),
    "journal",
  );
}
function syncChoice() {
  for (const list of [state.saved, state.days]) {
    const c = list.find((x) => x.id === current.id);
    if (c) c.pick = current.pick;
  }
  persist();
  reader();
  $("#ending").scrollIntoView({ block: "nearest" });
}
function refreshForm() {
  if ($("#options")) return;
  if ($("#details")) details();
  else if ($("#situation")) practice(formData.mode, true);
  else if (main.querySelector("[data-do=thought]")) explore();
  else if (main.querySelector(".duo") && state.profile) home();
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-do]");
  if (!b) return;
  const [act, n] = b.dataset.do.split(":"),
    i = Number(n);
  if (run && !["cancel", "retry", "local"].includes(act)) {
    if (act !== "home") return notify("Cancel the current request first.");
    session++;
    run.controller.abort();
    run = null;
  }
  switch (act) {
    case "home":
      formData = null;
      home();
      break;
    case "explore":
      explore();
      break;
    case "identity":
      portrait();
      break;
    case "journal":
      journal();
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
    case "build":
      build();
      break;
    case "apply":
      if (applyPortrait()) {
        main.querySelector("details").open = false;
        portrait(tab === "setup");
        notify("Words updated.");
      }
      break;
    case "accept":
      if (!applyPortrait()) break;
      state.profile = preview;
      state.days = [];
      persist();
      home();
      break;
    case "step":
      scene(null, true);
      break;
    case "focus":
      scene(state.profile.goals[i]);
      break;
    case "request":
      if ($("#wish").value.trim()) scene($("#wish").value.trim());
      else notify("Describe a scene first.");
      break;
    case "thought":
      thoughts();
      break;
    case "pick":
      current.pick = i;
      syncChoice();
      break;
    case "again":
      delete current.pick;
      syncChoice();
      break;
    case "save":
      saveScene();
      break;
    case "listen":
      speak();
      break;
    case "reset":
    case "respond":
      practice(act);
      break;
    case "topic":
      formData.index = i;
      [...$("#topics").children].forEach((x, j) =>
        x.setAttribute("aria-pressed", String(i === j)),
      );
      break;
    case "practice":
      practise();
      break;
    case "revise":
      practice(formData.mode, true);
      break;
    case "evidence":
    case "saved":
      book = act;
      journal();
      break;
    case "entry": {
      const text = $("#entry").value.trim();
      if (!text) return notify("Write a moment first.");
      state.evidence.unshift({ date: day(), text });
      persist();
      journal();
      break;
    }
    case "remove":
      if (confirm("Remove this journal item?")) {
        state[book].splice(i, 1);
        persist();
        journal();
      }
      break;
    case "read":
      current = state.saved[i];
      reader();
      break;
    case "settings":
      settings();
      break;
    case "close":
      dialog.close();
      break;
    case "models":
      listModels();
      break;
    case "connect":
      connect();
      break;
    case "disconnect":
      disconnect();
      dialog.close();
      refreshForm();
      notify("AI disconnected.");
      break;
    case "erase":
      if (
        confirm(
          "Delete this profile, scenes and journal on this device? Classic saves will remain.",
        )
      ) {
        state = empty();
        disconnect();
        current = preview = formData = null;
        persist();
        dialog.close();
        home();
      }
      break;
    case "cancel":
    case "retry":
    case "local": {
      const old = run;
      session++;
      run = null;
      old.controller.abort();
      old[act]();
      break;
    }
  }
});
dialog.onclose = () => dialog.replaceChildren();
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && state.profile && main.querySelector(".duo")) home();
});
home();
if ("serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js").catch(() => {});
