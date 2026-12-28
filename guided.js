"use strict";
const motifs = [
  {
    goal: "Charisma",
    belief:
      "I’m comfortable starting conversations, even when I don’t know anyone yet.",
  },
  {
    goal: "Financial freedom",
    belief:
      "I have enough for my regular expenses and savings. I can spend money on things I enjoy.",
  },
  {
    goal: "A home I love",
    belief:
      "I live somewhere that suits the way I actually spend my time. I enjoy coming home.",
  },
  {
    goal: "A loving partner",
    belief:
      "My partner and I can tell each other what we need. I feel cared for in everyday ways.",
  },
  {
    goal: "A slim, healthy body",
    belief: "I feel comfortable in my clothes and enjoy taking care of myself.",
  },
  {
    goal: "Self-trust",
    belief: "I make my own decisions and I’m comfortable changing my mind.",
  },
  {
    goal: "My own business",
    belief:
      "I run a business that pays me well. I choose which work I take on.",
  },
  {
    goal: "Time freedom",
    belief: "I have time for the things I care about, even on weekdays.",
  },
  {
    goal: "Travel",
    belief: "I get to visit new places and plan trips at a pace I enjoy.",
  },
  {
    goal: "Close friendships",
    belief:
      "I have friends I can call for ordinary things as well as the big stuff.",
  },
  {
    goal: "Inner peace",
    belief: "I can relax even when I still have things to do.",
  },
  {
    goal: "A creative life",
    belief: "I make time for creative work and share it when I’m ready.",
  },
];
const resets = [
  [
    "Self-doubt",
    "Which part am I unsure about? I can ask for help with that part.",
    "Name one thing you already know how to do here.",
  ],
  [
    "Money worries",
    "What’s due next, and how much do I actually need? I can start there.",
    "Separate what needs attention today from what can wait.",
  ],
  [
    "Feeling unattractive",
    "I don’t like how I look today. I can still go out and enjoy myself.",
    "Notice one comfortable sensation, like the fabric against your shoulders.",
  ],
  [
    "Loneliness",
    "I could use some company. Who would I like to hear from?",
    "Think of someone you would feel at ease saying hello to.",
  ],
  [
    "Comparison",
    "Something about their life caught my attention. Which part would I actually enjoy, even if nobody saw it?",
    "Choose one part of that feeling you can explore today.",
  ],
  [
    "Overwhelm",
    "There’s a lot here. I can put some of it down and come back when I have more room.",
    "Let one non-urgent decision wait.",
  ],
  [
    "Disappointment",
    "I really wanted that to work. I can be sad about it and take my time deciding what comes next.",
    "Give yourself a minute before making a new plan.",
  ],
];
// A shorter format for later visits. The options are the actual words or actions to try.
const tones = {
  Calm: [
    "I take my time. I can leave a little silence before I answer.",
    "I let my shoulders drop and give myself a few seconds to decide what I need.",
  ],
  Bold: [
    "I say what I want while the idea is still fresh.",
    "I take a breath and say the part I usually keep to myself.",
  ],
  Playful: [
    "I follow my curiosity and I’m happy to laugh at myself.",
    "I take the pressure off. I can try something once and see how it feels.",
  ],
  Grounded: [
    "I know what matters to me and make time for it.",
    "I check what actually happened before deciding what to do next.",
  ],
  Warm: [
    "I’m open about how I feel and give other people room to do the same.",
    "I talk to myself the way I’d talk to someone I care about.",
  ],
};
const days = [
  "I walk into a room, say hello and find someone I’d like to get to know.",
  "My bills are covered and I’ve got room in my budget for things I look forward to.",
  "I wake up in a home I chose. I have a favourite place to sit and enjoy breakfast.",
  "We make time for each other, even when all we have is a few minutes before work.",
  "I pick out clothes I like and get on with the plans I’ve been looking forward to.",
  "I decide what I want to do before I ask anyone else what they think.",
  "I choose which projects I take on and know what I need to charge for my time.",
  "I get to choose when I start and finish work. I leave time for myself in between.",
  "I have a trip coming up and enough time to explore places at my own pace.",
  "I have people I can call just because I feel like talking.",
  "I can put my phone down and enjoy an hour to myself.",
  "I have time most weeks to work on an idea just because I like it.",
];
const themeFor = (g) => motifs.find((m) => m.goal === g);
const dayNumber = () => Math.floor(Date.parse(day()) / 86400000);
const relief = [
  "It’s hard to get started when you’re already second-guessing yourself.",
  "It makes sense that money is on your mind. You can take one expense at a time.",
  "Some days you feel uncomfortable with how you look. You can still have a good day.",
  "It’s okay to miss having someone around.",
  "Seeing someone else have something you want can hurt.",
  "It’s a lot to hold in your head at once.",
  "You wanted it to go well. Give yourself a minute to be disappointed.",
];
function localReset(p, topic, text) {
  if (!topic) {
    const topics = [
      [
        /\b(debt|money|rent|income|bills?|afford|broke|salary|payment)\b/i,
        "Money worries",
      ],
      [
        /\b(mirror|ugly|appearance|attractive|body|unattractive)\b/i,
        "Feeling unattractive",
      ],
      [/\b(lonely|alone|loneliness|left out)\b/i, "Loneliness"],
      [/\b(compar\w+|jealous|behind|envious)\b/i, "Comparison"],
      [/\b(busy|overwhelm\w*|deadline|too much|exhausted)\b/i, "Overwhelm"],
      [/\b(disappointed|rejected|rejection|let down)\b/i, "Disappointment"],
      [
        /\b(awkward|embarrass\w+|doubt|insecure|nervous|not good enough)\b/i,
        "Self-doubt",
      ],
    ];
    topic = topics.find(([match]) => match.test(text))?.[1];
  }
  const i = resets.findIndex((r) => r[0] === topic);
  return {
    ease:
      relief[i] ||
      "Take a moment. You can feel this way without having to solve everything right now.",
    thought: [
      p.version === 5 ? qualities[p.growth?.[0]]?.[1] : p.friction,
      resets[i]?.[1],
    ]
      .filter(Boolean)
      .join(" "),
    step:
      resets[i]?.[2] ||
      "Read your words again. What’s one thing you know for sure, and what do you still need to find out?",
  };
}

// Guided writing uses the same name token as the hosted and on-device writers.
function person(p) {
  const [s, poss, obj] =
    p.pronouns === "she"
      ? ["she", "her", "her"]
      : p.pronouns === "he"
        ? ["he", "his", "him"]
        : ["they", "their", "them"];
  const likes = (...labels) =>
    labels.some((k) => p.goals.includes(k) || p.pleasures?.includes(k));
  return {
    s,
    poss,
    obj,
    S: s[0].toUpperCase() + s.slice(1),
    P: poss[0].toUpperCase() + poss.slice(1),
    v: (single, plural = single.slice(0, -1)) =>
      s === "they" ? plural : single,
    likes,
    partner: likes(
      "A loving partner",
      "Romantic dinners",
      "Being spoiled by my partner",
    ),
    quiet: p.nature?.includes("Introverted"),
    work: likes(
      "My own business",
      "Work I enjoy",
      "A thriving business",
      "Meaningful work",
      "Leadership",
    ),
    money: likes(
      "Financial freedom",
      "Financial security",
      "Supporting my loved ones",
    ),
    creative: likes(
      "A creative life",
      "Creative freedom",
      "Creative recognition",
    ),
  };
}

function guidedPortrait(p, attempt = 1, prior = "") {
  const {
    s,
    S,
    P,
    poss,
    obj,
    v,
    likes,
    partner,
    quiet,
    work,
    money,
    creative,
  } = person(p);

  const self = p.nature?.find((k) => familiar[k]);
  const witty =
    likes("Charisma") ||
    p.growth?.some((g) => ["Witty", "Playful", "Magnetic"].includes(g));
  const openings = [
    quiet
      ? `[Name] warms up slowly in a group. Give ${obj} a little time with one person, though, and ${s} can talk for hours.${witty ? " At group dinners it’s usually the person sitting right beside " + obj + " who gets to hear the funniest comments." : ""}`
      : creative
        ? `[Name] is the person who comes home from an exhibition with three ideas to try. ${S} ${v("keeps")} a running list of them, usually with a sketch or a few words about what made each one interesting.`
        : work
          ? `[Name] is ambitious and quite particular about how ${s} ${v("spends")} ${poss} time. Before taking on a new project, ${s} ${v("wants")} to know what the work itself will be like once the initial excitement wears off.`
          : `[Name] has quite definite tastes. Ask ${obj} to describe a perfect weekend and ${s} can tell you exactly where to go, who to invite and which part of the day to leave free.`,
    `[Name] is easy to make plans with. If ${s} ${v("wants")} to see someone, ${s}’ll suggest a day and a place. ${quiet ? "A long lunch with two close friends is usually the first choice." : "Half the fun for " + obj + " is having something on the calendar to look forward to."}`,
    `[Name] is curious about the way other people live. When someone mentions making a big change, ${s} ${v("asks")} what a normal week looks like now and which bits they genuinely enjoy. ${S} often ${v("gets")} ideas for ${poss} own life that way.`,
  ];
  const description = self
    ? ` When someone asks what ${s}’${v("s", "re")} like, ${s} often ${v("says")}, “${familiar[self]}”`
    : "";
  const strength = p.growth?.find((k) => qualities[k]);
  const choice = strength
    ? `\n\nAsked what’s different these days, ${s} ${v("says")}, “${qualities[strength][0]}”`
    : "";
  const bio = openings
    .map(
      (_, i) =>
        openings[(attempt + i - 1) % openings.length] + (choice || description),
    )
    .find((t) => t !== prior);
  const topics = [];
  const topic = (heading, body) => topics.push([heading, body]);
  const own = p.goals.find(
    (g) => !themeFor(g) && !Object.hasOwn(extraDreams, g),
  );
  const training = own?.match(
    /^(?:i want to )?learn (?:how )?to (.{1,55})$/i,
  )?.[1];
  if (training)
    topic(
      "Learning something new",
      `[Name] looks forward to learning to ${training} every week. When ${s} ${v("gets")} stuck, ${s}’ll ask someone to slow down and show ${obj} the tricky part again. Seeing how much easier it feels a week later is half the fun.`,
    );
  else if (own)
    topic(
      "Personal priorities",
      `“${own}” is something [Name] makes time for even in a busy week. ${S} ${v("knows")} which parts ${s} ${v("enjoys")} most and who ${s} can call when ${s} ${v("wants")} to share a little good news.`,
    );
  if (partner)
    topic(
      "Love",
      `[Name] enjoys being looked after. ${S} ${v("loves")} it when ${poss} partner remembers something ${s} mentioned in passing and plans a whole date around it. When something bothers ${obj}, ${s} ${v("says")} so while it’s still small enough to talk about over dinner.`,
    );
  if (money)
    topic(
      "Money",
      `[Name] knows how much is put away for the future and how much is free to enjoy. ${likes("Supporting my loved ones") ? `Being able to pick up the bill for the whole family is one of ${poss} favourite things about earning well.` : `When friends suggest a weekend away, ${s} can say yes while everyone’s still comparing dates. There’s money set aside for exactly that.`}`,
    );
  if (work)
    topic(
      "Work",
      `[Name] likes having a say in how things get done. When a project sounds interesting, ${s} ${v("asks")} who it’s for, what would make it useful to them and how much time it really needs. ${S} ${v("leaves")} room for the part ${s} most ${v("enjoys")}, trying ${poss} own ideas.`,
    );
  if (creative)
    topic(
      "Creative work",
      `[Name] likes having several things on the go. If one idea gets stuck, ${s} can put it away and spend a few days on another. When ${s} ${v("shows")} a friend a new piece, ${s}’ll ask which detail they remember most.`,
    );
  if (
    likes(
      "A home I love",
      "A private garden",
      "A spacious home",
      "Living by the sea",
    )
  )
    topic(
      "Home",
      `[Name] has arranged ${poss} home around the things ${s} ${v("likes")} doing there. ${likes("A private garden") ? "There’s a shaded spot in the garden where breakfast can easily last an hour." : "The most comfortable seat in the house has the best view, and the table beside it is just big enough for breakfast."}`,
    );
  if (
    likes(
      "A personal style",
      "Designer clothes",
      "A slim, healthy body",
      "Feeling attractive and desired",
      "More energy",
      "Pilates and spa days",
    )
  )
    topic(
      "Feeling good",
      `[Name] likes getting dressed for the day, even when ${s} ${v("has", "have")} nowhere special to be. ${S} ${v("knows")} which cuts feel good to move in and which colours make ${obj} smile when ${s} ${v("sees", "see")} ${poss} reflection on the way out.`,
    );
  if (likes("Travel", "A new city", "Luxury hotels", "Overseas trips"))
    topic(
      "Exploring",
      `[Name] likes staying somewhere long enough to have a favourite place for lunch. ${S} ${v("keeps")} a list of recommendations from people who live there and often ${v("goes", "go")} back to the same place twice.`,
    );
  if (witty || likes("Close friendships", "A close family", "Family time"))
    topic(
      "Staying close",
      `[Name] remembers the little things people tell ${obj}. If a friend is nervous about a Friday meeting, there’s a good chance they’ll get a message from ${obj} on Friday afternoon asking how it went.`,
    );
  topic(
    "Time to spare",
    `[Name] keeps a couple of evenings free each week. ${S} ${v("likes")} being able to decide over lunch whether to go out later, get started on an idea or spend the whole evening with a book.`,
  );
  topic(
    "Making decisions",
    `[Name] likes hearing a second opinion when someone has experience with a decision ${s}’${v("s", "re")} making. Once ${s} ${v("knows")} enough, ${s}’ll pick the option ${s} ${v("likes")} and see how it goes.`,
  );
  const [[focusTitle, focus], [secondTitle, second]] = topics;
  return {
    bio,
    focusTitle,
    focus,
    secondTitle,
    second,
    outlook: `When [Name] envies something about someone else’s life, ${s} ${v("gets")} curious about it. Which part would ${s} want to try? Sometimes a single afternoon trying it is enough to know.`,
    social: witty
      ? `[Name] remembers funny details from conversations and brings them up weeks later. It’s one reason people feel at ease with ${obj}. ${S} can enjoy a good conversation without feeling responsible for every silence.`
      : `[Name] is comfortable with a pause in a conversation. ${S} ${v("figures")} the other person might need a second to think too. If a topic goes nowhere, ${s}’ll bring up something ${s}’${v("s", "re")} genuinely curious about or let the conversation end there.`,
    friction: `When someone seems a little distant, [Name] can still wonder if ${s} said something wrong. ${S} ${v("gives", "give")} it a little time. If it’s still on ${poss} mind later, ${s}’ll ask, “You seemed a bit quiet earlier. Is everything okay?” Then ${s} ${v("takes")} the answer seriously.`,
  };
}

function guidedDay(p, offset = dayNumber(), lastTitle = "") {
  const {
    s,
    S,
    P,
    poss,
    obj,
    v,
    likes,
    partner,
    quiet,
    work,
    money,
    creative,
  } = person(p);
  const who = partner
    ? "partner"
    : likes("A close family", "Family time")
      ? "family"
      : "friends";
  const skill = p.goals
    .map((g) => g.match(/^(?:i want to )?learn (?:how )?to (.{1,55})$/i)?.[1])
    .find(Boolean);
  const garden = likes("A private garden");
  const view = garden
    ? "the garden outside the bedroom windows"
    : likes("Living by the sea")
      ? "the water beyond the balcony"
      : "a patch of sky between the curtains";
  const fancy =
    likes("Designer clothes", "Luxury hotels") ||
    /silk pyjamas|silk pajamas/i.test(p.details || "");
  const wake = `Today, [Name] wakes up to sunlight on the bed. From the pillows ${s} can see ${view}. ${fancy ? `Still in ${poss} favourite silk pyjamas, ${s} ${v("pulls")} the duvet up a little higher. ` : ""}`;
  const choices = [];
  function add(score, title, morning, afternoon, evening) {
    if (score && title !== lastTitle)
      choices.push({ score, title, morning, afternoon, evening });
  }
  const match = (...keys) => keys.filter((k) => likes(k)).length;
  if (partner) {
    add(
      2 +
        match(
          "Travel",
          "Financial freedom",
          "Luxury hotels",
          "Overseas trips",
          "Romantic dinners",
          "Spontaneous adventures",
        ),
      "A long weekend for two",
      wake +
        `Beside ${obj}, ${poss} partner is scrolling through photos of a little hotel by the sea. They’ve both got next Friday off, and the room they like has a terrace overlooking the beach.

“Would you go in the water this time of year?” [Name] asks. The answer is an emphatic yes. They agree to book it over dinner tonight.`,
      `At lunch, [Name] looks up the train times. There’s one that gets in just before noon, in time for lunch by the harbour. A message comes through with a link to a seafood place five minutes from the station.

${S} ${v("laughs")} and ${v("sends")} back a screenshot. It’s the very same place ${s} just saved. ${money ? "They’ve put money aside for weekends away, enough for the terrace room and an extra night if they want it." : ""}`,
      `Dinner is almost cold by the time they’ve settled on three nights. [Name] reads out the confirmation while ${poss} partner sorts out the train tickets.

“Are you actually going to swim with me?” It takes a minute to agree on the terms. Whoever gets out of the water first buys breakfast. Before bed, [Name] puts two beach towels on top of the suitcase.`,
    );
  }
  add(
    match(
      "A home I love",
      "A spacious home",
      "A private garden",
      "A loving partner",
      "Close friendships",
      "A close family",
      "Family time",
      "Charisma",
      "Close friends",
    ),
    garden ? "Dinner in the garden" : "Everyone’s coming over",
    wake +
      `Tonight ${poss} ${who === "family" ? "family" : "friends"} are coming over for dinner. ${garden ? "It’s warm enough to eat outdoors, and the jasmine by the back door has just started flowering." : "There’s room for everyone around the big dining table, even with two extra guests."}

${partner ? `“If you’re doing dessert, I’ll do the rest,” ${poss} partner offers. That’s a very good deal as far as [Name] is concerned.` : "Someone’s just offered to bring dessert. All that’s left to decide is what to cook."}`,
    `[Name] is halfway through making ${partner ? "a lemon tart" : "fresh pasta"} when a friend texts to ask if it’s too early to come over. “Come now. You can keep me company.”

${quiet ? "This is often the best part of having people over, a little time with someone before the house fills up." : "They put on music and catch up while they cook."} By the time the others arrive the table is set ${garden ? "under the trees" : "by the open windows"} and they’ve already talked for an hour.`,
    `Halfway through dinner [Name] looks up and catches two people ${s} introduced ten minutes ago making plans for a hike. It turns out they live on the same street. Within minutes half the table wants to go too.

Everyone stays late enough to finish the last slice of dessert. They settle on a date for the walk and [Name] offers to have everyone back for breakfast afterwards. There’s already a request for pancakes.`,
  );
  add(
    skill
      ? 8
      : match(
          "A new skill",
          "Creative freedom",
          "A creative life",
          "More energy",
          "Time freedom",
          "Flexible work hours",
          "Pilates and spa days",
          "A slim, healthy body",
        ),
    skill
      ? "Learning to " + skill
      : likes("Pilates and spa days")
        ? "A Thursday at the studio"
        : "An afternoon class",
    wake +
      `${skill ? `Thursday afternoons are for learning to ${skill}.` : `It’s the day of ${poss} weekly ${likes("Pilates and spa days") ? "Pilates" : creative ? "painting" : "dance"} class.`} Today the teacher is going to show everyone how to do the part [Name] has been wanting to try for weeks.

${money ? "The whole term is already paid for, including the extra sessions next month." : "There’s a free hour afterwards, long enough to stay and get to know the others."}`,
    `The teacher takes it slowly the first time. [Name] has a question and asks for one more demonstration. This time ${s} can see exactly what to do.

A few minutes later ${s}’${v("s", "re")} doing it without looking over at the teacher at all. The person next to ${obj} grins. “How did you do that?” They spend the last ten minutes trying it together.`,
    `After class, a few people head to a little place nearby for dinner. It’s the first time [Name] has joined them and by the time the food arrives they’re already comparing schedules.

There’s a weekend session next month where they could have a whole afternoon to practise together. [Name] gets the dates from the teacher and, on the way home, sees three replies. They’re all in.`,
  );
  add(
    match(
      "My own business",
      "Financial freedom",
      "Financial security",
      "A thriving business",
      "Work I enjoy",
      "Time freedom",
      "Meaningful work",
      "Leadership",
      "Flexible work hours",
      "Supporting my loved ones",
    ),
    work ? "Finishing early on a Thursday" : "An afternoon to spend together",
    wake +
      `${work ? "There’s one last meeting before a long weekend. [Name] is looking forward to showing the people on the call a new idea and hearing what they think." : "The whole afternoon is free."}

A message from ${poss} ${partner ? "partner" : "friend"} comes through. “Lunch by the water? I can get there by two.” [Name] books a table on the terrace and asks if there are still tickets for the sunset boat ride.`,
    `${work ? "The meeting finishes early. The first question is how soon they can get started, and the answer is next Tuesday. " : ""}By two [Name] is sitting in the shade, watching the boats go past. Both lunch and the tickets are ${poss} treat today. ${money ? `The bills are covered and ${s}’${v("s", "ve")} already put money into savings this month. There’s plenty left to enjoy an afternoon like this.` : "There’s plenty of time for dessert before the boat leaves."}

They order another round of cold drinks and work out which boat is theirs.`,
    `There’s a seat right at the front. Five minutes out, [Name] spots the restaurant where they had lunch. From here the whole terrace looks tiny. They spend the trip pointing out places they know, trying to guess which street leads down to the water.

Back on shore, ${poss} ${partner ? "partner" : "friend"} suggests coming back for the evening market next week. “Same day?” [Name] checks the calendar. Thursday is wide open.`,
  );
  add(
    match(
      "Travel",
      "A new city",
      "Living by the sea",
      "Overseas trips",
      "Luxury hotels",
      "Spontaneous adventures",
      "Giving back",
      "A slower pace",
      "Inner peace",
    ),
    "The concert down by the water",
    `Today, [Name] wakes up in a bright ${likes("Luxury hotels") ? "hotel suite" : "room"} overlooking the harbour. There are musicians setting up on the promenade below. ${S} can hear someone testing a microphone, counting out loud in two languages.

There’s a free concert tonight, and the view from here is good enough to see it all. Still, [Name] would love a seat down by the stage.`,
    `On the way out for lunch [Name] stops to ask one of the volunteers when to come back. “About six. Bring something to sit on.”

There’s a market along the waterfront. ${S} ${v("picks")} out some peaches, bread and cheese for a picnic and ${v("finds")} a little shop selling striped cotton blankets. By five thirty ${s}’${v("s", "re")} back by the stage.`,
    `The woman beside [Name] knows the words to every song. By the third chorus ${s} ${v("knows")} a few of them too. They get talking during the break and the woman points to a small building across the square. Apparently the same band plays there most Sundays.

[Name] walks back along the water with the blanket folded under one arm. Sunday’s show starts at four. This time ${s}’ll know the words.`,
  );
  add(
    match(
      "Creative recognition",
      "A creative life",
      "Creative freedom",
      "Giving back",
      "Leadership",
      "Meaningful work",
      "A new skill",
    ),
    "Opening night",
    wake +
      `Tonight the neighbourhood art exhibition opens. ${creative ? "One of the pictures going up is something [Name] made. There’s a little card beside it with the title, and seeing that card yesterday was almost as exciting as seeing the picture on the wall." : "[Name] helped put it together and is looking forward to seeing everyone arrive."}

A friend has promised to be there when the doors open. They’ve already decided where to go for dinner afterwards.`,
    `[Name] gets to the gallery in time to help set out the last few pictures. The afternoon light catches the glass on one wall and makes it almost impossible to see the colours. Two of the organisers move the display to the opposite side of the room.

It looks so good there that they bring the rest of the collection over too. At six the first visitors walk in.`,
    `A small group is gathered around ${creative ? "[Name]’s picture" : "the new display"}. Someone asks how the exhibition came together. [Name] introduces the organisers and soon everyone’s talking about which local artists they would love to see next time.

At dinner ${poss} friend pulls out a phone to show ${obj} a photo from the opening. It’s a lovely shot of everyone laughing together. [Name] asks for a copy to put up at home.`,
  );
  add(
    match(
      "A personal style",
      "Designer clothes",
      "Charisma",
      "Feeling attractive and desired",
      "A slim, healthy body",
      "More energy",
      "Close friendships",
      "Close friends",
      "Self-trust",
      "A loving partner",
    ),
    "The song everyone knows",
    wake +
      `The first message on ${poss} phone is a photo of two tickets. ${P} ${partner ? "partner" : "friend"} has been counting down to tonight’s outdoor concert all week.

[Name] takes a favourite outfit out of the wardrobe, a soft white shirt and a pair of trousers that fit just right. ${S} ${v("puts")} the band’s latest album on while getting ready. By the second song ${s}’${v("s", "re")} dancing around the bedroom.`,
    `There’s a long queue outside the venue when they arrive. [Name] hears a couple behind them trying to remember the title of the song playing during the sound check. It’s the one from this morning.

${S} ${v("turns")} to tell them the name and they end up comparing favourite tracks. The four of them find a spot together near the front where there’s still room to dance.`,
    `It takes until the encore for the band to play that song. The moment the first few notes start, all four of them turn to each other. Everyone knows every word.

On the way out, ${poss} ${partner ? "partner" : "friend"} sends ${obj} a video. It’s mostly a blur of lights, with [Name] singing along at full volume. ${S} ${v("saves")} it to watch again over breakfast tomorrow.`,
  );
  add(
    match(
      "Slow mornings",
      "Inner peace",
      "A slower pace",
      "A home I love",
      "A spacious home",
      "A private garden",
      "Self-trust",
      "A loving partner",
      "Family time",
      "A close family",
      "Romantic dinners",
    ),
    "A rainy evening at home",
    `Today, [Name] wakes up to the sound of rain against the bedroom windows. ${partner ? `${P} partner is still asleep, one arm draped across ${poss} waist.` : `There’s a whole hour before ${s} ${v("needs")} to get up.`} It’s the perfect day to stay under the covers for a bit.

Tonight ${s} ${v("plans")} to watch a film ${s}’${v("s", "ve")} been saving for a rainy evening. The only question is what to have for dinner.`,
    `The rain lets up just long enough for [Name] to walk to a favourite restaurant and order takeaway for later. There’s a new dessert on the menu, a warm apple cake with vanilla ice cream.

${partner ? "On the way home a photo comes through. They’ve both bought the same cake." : "The owner packs the ice cream separately and explains exactly how long to warm the cake up before serving it."} By the time [Name] gets home it’s pouring again.`,
    `[Name] turns the lights down and settles into the deep sofa ${s} picked out for this room. ${partner ? "They spend ten minutes working out where they know the lead actor from and have to start the film again." : "The rain is loud enough to hear between lines of dialogue."}

By the time the credits roll the last of the ice cream has melted into the cake. There’s a sequel, and [Name] has already picked out the perfect night for it next week.`,
  );
  // A personal goal or a limited offline selection can still get a second day.
  const own = p.goals.find(
    (g) => !themeFor(g) && !Object.hasOwn(extraDreams, g),
  );
  if (!choices.length) {
    const next = lastTitle === "The afternoon off";
    const occasion = skill
      ? "learning to " + skill
      : own
        ? "“" + own + "”"
        : work
          ? "choosing which projects to take on"
          : creative
            ? "having time to make things"
            : money
              ? "being able to treat people to a day out"
              : "having time for the people who matter";
    return {
      title: next ? "A long lunch" : "The afternoon off",
      morning:
        wake +
        `${next ? "A friend is coming over for lunch." : "There’s a whole afternoon free and a friend has suggested meeting up."} It’s been a while since they’ve had time to catch up properly. The last time they spoke they only had ten minutes and spent most of it finding a date that worked for both of them.`,
      afternoon: `Over lunch the conversation turns to ${occasion}. [Name] gets halfway through explaining how it feels when ${poss} friend asks, “Can I come along one day and see what your week is like?”

They start comparing calendars, working out how much time they’d have if they gave themselves a whole Saturday together.`,
      evening: `Later that evening a message arrives with an idea for Saturday. Breakfast first, then the whole day together with plenty of time to show ${poss} friend around.

[Name] sends back the address of a favourite place for breakfast and checks the opening hours. There’s a table outside that gets the morning sun. ${S}’ll get there early to grab it.`,
    };
  }
  choices.sort((a, b) => b.score - a.score);
  const best = choices.filter((d) => d.score === choices[0].score);
  const { score, ...day } = best[offset % best.length];
  return day;
}
