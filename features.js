"use strict";
// Conversations live only in the open page, separate from imagined days.
let chat = [],
  askDraft = "";
function clearChat() {
  chat = [];
  askDraft = "";
}
function askLabel() {
  return "Ask " + (nameFor(state.profile) || "my future self");
}
function ask(scroll = false) {
  const name = nameFor(state.profile) || "My future self";
  const goal = state.profile.goals[0];
  const prompts = [
    "What would you do first?",
    "How would you say no?",
    "What would you stop worrying about?",
  ];
  const examples = [
    "If you were starting from where I am today, what’s one thing you’d try this week toward my goal of “" +
      goal +
      "”?",
    "I’ve agreed to something I don’t have time for. How would you tell them you’ve changed your mind?",
    "What’s something you’d stop worrying about while working toward “" +
      goal +
      "”? How would you think about it instead?",
  ];
  show(
    back() +
      title(
        "A conversation",
        askLabel(),
        chat.length
          ? ""
          : "What’s on your mind? Get a second opinion from the person you’re becoming.",
      ) +
      (chat.length
        ? btn("Clear conversation", "clearChat", "text clearChat") +
          chat
            .map(({ question, answer, ai }) =>
              stack(
                '<div class="question">' +
                  esc(question) +
                  "</div>" +
                  kicker(ai ? name : "Guided reflection") +
                  prose(answer),
                "exchange tight",
              ),
            )
            .join("")
        : '<div class="row wrap starters">' +
          prompts
            .map(
              (q) =>
                '<button type="button" class="chip">' + esc(q) + "</button>",
            )
            .join("") +
          "</div>") +
      stack(
        area(
          "question",
          chat.length ? "Follow up" : "Your question",
          askDraft,
          "I’ve been offered a new role, but I like my team. What would you consider?",
          800,
        ) +
          btn(
            online() ? "Send " + icon("arrow") : "Show a guided reflection",
            "askSend",
            "primary",
          ) +
          disclosure("ask"),
        "tight",
      ) +
      item(
        "heart",
        "Pull Me Back",
        "Feeling overwhelmed? Try a quick reset.",
        "reset",
      ),
    "ask",
  );
  const input = $("#question");
  input.dataset.mode = online() ? "ai" : "guided";
  input.oninput = (e) => (askDraft = e.target.value);
  main.querySelectorAll(".starters button").forEach(
    (button, i) =>
      (button.onclick = () => {
        input.value = askDraft =
          input.value.trim() && !examples.includes(input.value)
            ? (input.value.trim() + " " + prompts[i]).slice(0, 800)
            : examples[i];
        input.focus();
      }),
  );
  if (scroll && chat.length)
    [...document.querySelectorAll(".exchange")]
      .at(-1)
      .scrollIntoView({ block: "start" });
}
function sendQuestion() {
  const p = state.profile,
    question = $("#question").value.trim();
  if (!question) return $("#question").focus();
  askDraft = question;
  if (online() && $("#question").dataset.mode === "guided") {
    ask();
    notify("AI is available again. Review your question before sending.");
    return;
  }
  const turns = chat
    .filter((t) => t.ai)
    .slice(-3)
    .map((t) => ({
      question: hideName(t.question, p).slice(0, 800),
      answer: hideName(t.answer, p).slice(0, 1600),
    }));
  write(
    "ask",
    {
      profile: cleanProfile(p),
      question: hideName(question, p).slice(0, 800),
      turns,
    },
    () => {
      const social = /reply|say|tell|text|friend|partner|talk|message/i.test(
        question,
      );
      const detail = (social ? p.social : p.outlook) || p.friction || p.bio;
      return {
        answer:
          personalise(detail, p) +
          "\n\n" +
          (social
            ? "With that in mind, what’s the one thing you want the other person to understand? Try saying it in a single sentence."
            : "Which choice fits what matters to you here? What’s one way you could try it before you commit?"),
      };
    },
    ({ answer, ai }) => {
      chat.push({ question, answer, ai });
      chat = chat.slice(-12);
      askDraft = "";
      ask(true);
    },
    (message) => {
      ask();
      $("#question").focus();
      if (message) notify(message);
    },
  );
}
function rememberDay(scene, p) {
  if (scene.ai && scene.thread && state.continuity) {
    const note = hideName(scene.thread, p).slice(0, 400);
    state.storyNotes = [
      ...state.storyNotes.filter((s) => s !== note),
      note,
    ].slice(-4);
  }
  delete scene.thread;
}
let storyOrigin = "home";
function leaveStory() {
  if (storyOrigin === "viewDay") reading();
  else home();
}
function story() {
  const p = state.profile;
  show(
    back(storyOrigin, storyOrigin === "viewDay" ? "Today's story" : "My Day") +
      title(
        "My Day",
        "Story so far",
        "These are details from imagined days. Edit anything you’d like to change, or clear a note to forget it.",
      ) +
      '<label class="row"><span>Continue the story across AI days</span><input type="checkbox" id="continueStory" ' +
      (state.continuity ? "checked" : "") +
      "></label>" +
      small(
        "When this is on, each new AI day can build on the four most recent notes. Turning it off pauses new notes and keeps these here.",
      ) +
      (state.storyNotes.length
        ? state.storyNotes
            .map((note, i) =>
              area(
                "note" + i,
                "Story note " + (i + 1),
                personalise(note, p),
                "",
                400,
              ),
            )
            .join("")
        : panel(
            small(
              "Your next AI day will leave a short note here if continuity is on.",
            ),
          )) +
      btn("Save changes", "saveStory", "primary") +
      (state.storyNotes.length
        ? btn("Clear all notes", "clearStory", "text")
        : "") +
      disclosure("embody"),
    "home",
  );
}
function saveStory() {
  const notes = state.storyNotes
    .map((note, i) => {
      const val = $("#note" + i).value.trim();
      return val === personalise(note, state.profile)
        ? note
        : hideName(val, state.profile);
    })
    .filter(Boolean);
  if (notes.some((s) => s.length > 400))
    return notify("Shorten your notes to 400 characters each.");
  state.storyNotes = notes;
  state.continuity = $("#continueStory").checked;
  persist();
  leaveStory();
  notify("Story settings saved");
}
const pictures = [
  [
    "Slow mornings",
    "A bedroom overlooking the trees",
    /home|morning|peace|calm|quiet/,
  ],
  [
    "By the sea",
    "A coastal getaway",
    /travel|sea\b|trip|adventure|luxury hotel/,
  ],
  [
    "Date night",
    "Dinner for two overlooking the bay",
    /romance|romantic|loving partner|partner|relationship/,
  ],
  [
    "Time to create",
    "Painting flowers in a sketchbook",
    /creativ|artist|paint|draw|art\b|curious/,
  ],
  [
    "My own studio",
    "A studio with a garden view",
    /work|business|career|studio|money|wealth|financial|ambitious/,
  ],
  [
    "Personal style",
    "Silk and gold accessories",
    /style|designer|clothes|luxury|attractive|confiden|elegant/,
  ],
  [
    "Good company",
    "Lunch with friends in the garden",
    /friend|charisma|family|social|outgoing|witty/,
  ],
  [
    "Time to move",
    "A quiet Pilates studio",
    /fitness|pilates|body|health|strong|sport|run\b/,
  ],
  [
    "My garden",
    "A path through a rose garden",
    /garden|nature|outdoor|peace|country|flower/,
  ],
];
function boardTiles() {
  const p = state.profile;
  const score = ([, , match]) =>
    [p.pleasures, p.goals, [p.details], p.nature, p.growth].reduce(
      (n, group, i) =>
        n +
        (group || []).filter((v) => match.test(String(v).toLowerCase()))
          .length *
          [6, 5, 4, 2, 2][i],
      0,
    );
  const defaults = pictures
    .map((pic, id) => ({ id, score: score(pic) }))
    .sort((a, b) => b.score - a.score);
  const chosen = Object.values(state.board).map((t) => t.id);
  // Preserve the other slots when a photo replaces a suggestion.
  const tiles = defaults
    .slice(0, 6)
    .map((t, i) => state.board[i] || (!chosen.includes(t.id) ? t : null));
  const rest = defaults.filter((t) => !tiles.some((slot) => slot?.id === t.id));
  return tiles.map((t) => t || rest.shift());
}
function inspiration(p) {
  return hideName(
    boardTiles()
      .map((t) => t.caption ?? (t.score ? pictures[t.id][1] : ""))
      .filter(Boolean)
      .join(". "),
    p,
  ).slice(0, 700);
}
function picture(tile) {
  if (
    tile.photo &&
    /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(tile.photo)
  )
    return '<img class="photo" alt="" src="' + tile.photo + '">';
  const x = tile.id % 3,
    y = Math.floor(tile.id / 3);
  return (
    '<span class="photo" style="background-position:' +
    [1.5, 50, 98.5][x] +
    "% " +
    [1.5, 50, 98.5][y] +
    '%"></span>'
  );
}
function moodboard() {
  const p = state.profile;
  show(
    back() +
      title(
        "Moodboard",
        nameFor(p) ? nameFor(p) + "’s world" : "My future life",
        "Choose a photo to change it or add a detail you’d love to see in a future day.",
      ) +
      '<div class="board">' +
      boardTiles()
        .map((t, i) =>
          btn(
            picture(t) +
              "<span>" +
              esc(t.caption || (t.photo ? "My photo" : pictures[t.id][0])) +
              "</span>",
            "tile:" + i,
            "tile",
          ),
        )
        .join("") +
      "</div>" +
      small(
        "Photos stay in this browser. AI days can draw on your captions and the picture descriptions that match your choices.",
      ) +
      btn(
        hasDay(day()) ? "Revisit today’s story" : "Live a day",
        "step",
        "primary",
      ) +
      disclosure("embody"),
    "board",
  );
}
async function localPhoto(file) {
  if (!file.type.startsWith("image/") || file.size > 20000000) throw Error();
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const size = Math.min(img.naturalWidth, img.naturalHeight);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = Math.min(size, 600);
    canvas
      .getContext("2d")
      .drawImage(
        img,
        (img.naturalWidth - size) / 2,
        (img.naturalHeight - size) / 2,
        size,
        size,
        0,
        0,
        canvas.width,
        canvas.height,
      );
    const result = canvas.toDataURL("image/jpeg", 0.78);
    if (!result.startsWith("data:image/jpeg") || result.length > 400000)
      throw Error();
    return result;
  } finally {
    URL.revokeObjectURL(url);
  }
}
function editTile(i) {
  const tiles = boardTiles(),
    original = tiles[i];
  let tile = { ...original },
    pending = 0;
  const captionFor = (t) => t.caption ?? (t.score ? pictures[t.id][1] : "");
  dialog.innerHTML = stack(
    '<div class="row"><h2 id="settingLabel">Choose a photo</h2><button class="text" id="cancelPhoto">Cancel</button></div>' +
      '<div class="choices">' +
      pictures
        .map(
          (pic, id) =>
            '<button class="tile" aria-label="' +
            esc(pic[1]) +
            '" aria-pressed="' +
            (id === tile.id) +
            '">' +
            picture({ id }) +
            "</button>",
        )
        .join("") +
      "</div>" +
      '<input type="file" accept="image/*" id="upload" hidden><button id="chooseFile" class="outline">Use my own photo</button>' +
      '<div id="photoPreview">' +
      (tile.photo ? picture(tile) : "") +
      '</div><span role="alert" id="photoError"></span>' +
      '<label>Detail for AI days (optional)<input id="caption" maxlength="100" placeholder="Sunday dinners with friends" value="' +
      esc(captionFor(tile)) +
      '"></label>' +
      small(
        "Leave blank to keep this picture visual only. Your photo stays on this device.",
      ) +
      '<button class="primary" id="saveTile">Save photo</button>' +
      (state.board[i]
        ? '<button class="text" id="restoreTile">Use a suggested photo</button>'
        : ""),
    "tight",
  );
  dialog.showModal();
  const save = $("#saveTile"),
    upload = $("#upload"),
    error = $("#photoError");
  $("#cancelPhoto").onclick = () => dialog.close();
  $("#chooseFile").onclick = () => upload.click();
  const buttons = [...dialog.querySelectorAll(".choices button")];
  function select(t) {
    pending++;
    tile = t;
    buttons.forEach((b, id) => b.setAttribute("aria-pressed", id === t.id));
    $("#photoPreview").innerHTML = t.photo ? picture(t) : "";
    $("#caption").value = captionFor(t);
    save.disabled = false;
    error.textContent = "";
  }
  buttons.forEach(
    (b, id) => (b.onclick = () => select({ id, caption: pictures[id][1] })),
  );
  upload.onchange = async () => {
    if (!upload.files[0]) return;
    const token = ++pending;
    save.disabled = true;
    try {
      const photo = await localPhoto(upload.files[0]);
      if (token === pending && upload.isConnected)
        select({ photo, caption: "" });
    } catch {
      if (token === pending) {
        error.textContent = "Try a JPG or PNG under 20 MB.";
        save.disabled = false;
      }
    }
  };
  function commit(restore) {
    const previous = state.board;
    state.board = { ...previous };
    if (restore) delete state.board[i];
    else {
      const other = tiles.findIndex(
        (t) => t.id !== undefined && t.id === tile.id,
      );
      if (other >= 0 && other !== i) state.board[other] = original;
      state.board[i] = { ...tile, caption: $("#caption").value.trim() };
    }
    if (!persist()) {
      state.board = previous;
      persist();
      error.textContent =
        "There isn’t room to save this photo. Try a smaller image.";
      return;
    }
    dialog.close();
    moodboard();
  }
  save.onclick = () => commit(false);
  if ($("#restoreTile")) $("#restoreTile").onclick = () => commit(true);
}
function featureAction(act, n) {
  switch (act) {
    case "ask":
      ask();
      break;
    case "askSend":
      sendQuestion();
      break;
    case "clearChat":
      clearChat();
      ask();
      break;
    case "story":
      storyOrigin = $(".dayPage") ? "viewDay" : "home";
      story();
      break;
    case "saveStory":
      saveStory();
      break;
    case "clearStory":
      if (confirm("Forget all story notes? Your saved days will stay.")) {
        state.storyNotes = [];
        persist();
        story();
      }
      break;
    case "board":
      moodboard();
      break;
    case "tile":
      editTile(Number(n));
      break;
    default:
      return false;
  }
  return true;
}
