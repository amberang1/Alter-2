"use strict";
const familiar = {
  Introverted: "I like having time to myself after being around people.",
  Outgoing: "I get a lot of energy from being around other people.",
  Curious: "I always have a few questions I want to ask.",
  Sensitive: "I pick up on small changes in how people are feeling.",
  Playful:
    "I like making people laugh, especially when we’re taking ourselves too seriously.",
  Practical: "I like knowing what will actually work in my day.",
  Imaginative: "I’m usually thinking of another way something could be done.",
  Observant: "I tend to notice small things other people miss.",
  Independent: "I like figuring things out on my own.",
  Thoughtful: "I like giving myself time to think before I speak.",
  Spontaneous: "I like being able to change my plans at the last minute.",
  Organised: "I enjoy having a plan I can count on.",
  Warm: "I make an effort to help people feel welcome.",
  Analytical: "I like to understand how things work before making a decision.",
  Ambitious: "I enjoy having a goal that takes a while to reach.",
  "Dry humour": "I tend to make people laugh when they least expect it.",
};
// First-person habits, private assumptions and patterns to release.
const qualities = {
  "Quietly confident": [
    "I share my opinion without waiting for someone else to say it first.",
    "I can be quiet and still have something worth saying.",
    "I don’t need to rehearse every sentence in my head.",
  ],
  Witty: [
    "I let myself say the funny thing that comes to mind.",
    "A conversation can be fun without me having to impress anyone.",
    "I don’t have to come up with a clever reply every time.",
  ],
  Decisive: [
    "I make a choice when I have enough information.",
    "I can change my mind if I learn something new.",
    "I don’t need one more opinion before I decide.",
  ],
  "At ease": [
    "I take my time, even when people are watching.",
    "I can have an awkward moment and still enjoy myself.",
    "I don’t have to fill every silence.",
  ],
  Consistent: [
    "I do a little of what I care about even on busy days.",
    "A small start counts.",
    "I don’t have to start over because I missed a day.",
  ],
  "Open to love": [
    "I let someone know when I’m happy to see them.",
    "It’s okay to be the first person to say how I feel.",
    "I don’t have to act less interested than I am.",
  ],
  Assertive: [
    "I say what works for me and what doesn’t.",
    "I can be kind and still say no.",
    "I don’t owe everyone a long explanation.",
  ],
  Adventurous: [
    "I try things I’ve been curious about, even if I go on my own.",
    "I’m allowed to be new at something.",
    "I don’t have to wait for someone to come with me.",
  ],
  "Comfortable being seen": [
    "I let people see what I’m proud of.",
    "I can enjoy a compliment.",
    "I don’t have to downplay my work.",
  ],
  "Emotionally steady": [
    "I give myself a minute before I reply when something bothers me.",
    "I can be upset and still trust myself.",
    "I don’t have to fix everything the moment I feel uneasy.",
  ],
  "Good with money": [
    "I look at my numbers and decide what I want my money to do.",
    "I can plan ahead and enjoy what I have.",
    "I don’t need to compare what I spend with anyone else.",
  ],
  Receptive: [
    "I say thank you when someone offers help and I want it.",
    "People can enjoy doing things for me.",
    "I don’t need to repay every kindness immediately.",
  ],
  Calm: [
    "I take my time when I’m deciding what to do.",
    "I can pause and think before I respond.",
    "I don’t need to answer every message right away.",
  ],
  Bold: [
    "I go ahead and ask for what I want.",
    "I can handle hearing no.",
    "I don’t need to wait for someone to invite me.",
  ],
  Grounded: [
    "I check what I know before I jump to a conclusion.",
    "I know what matters to me.",
    "I can let an anxious thought pass without acting on it.",
  ],
  "Self-assured": [
    "I can hear someone disagree and still trust my judgement.",
    "I know what matters to me.",
    "I don’t need everyone’s approval to get started.",
  ],
  Magnetic: [
    "I give people my full attention and tell them what I’m genuinely curious about.",
    "People can enjoy my company just as I am.",
    "I don’t have to watch every reaction to work out if I’m liked.",
  ],
  Resourceful: [
    "When a plan falls through, I try another way.",
    "I can ask for information I don’t have.",
    "A setback doesn’t have to decide what happens next.",
  ],
  Affectionate: [
    "I let people know what I appreciate about them.",
    "I can tell someone I miss them.",
    "I don’t need a special occasion to show that I care.",
  ],
  "Self-compassionate": [
    "I speak to myself the way I would to a good friend.",
    "I deserve patience while I learn.",
    "I don’t need to criticise myself to improve.",
  ],
  Disciplined: [
    "I keep the commitments I make to myself.",
    "I can do the next ten minutes even when I don’t feel motivated.",
    "I don’t have to wait for the perfect mood.",
  ],
  Creative: [
    "I find time to make something just to see how it turns out.",
    "I can make a rough first version.",
    "I don’t need a finished plan to try an idea.",
  ],
  Playful: [
    "I suggest something fun simply because I feel like it.",
    "I can be a little silly around people I trust.",
    "I don’t have to be productive every time I have a free hour.",
  ],
  Patient: [
    "I give myself and other people time to think.",
    "Some things can take a while.",
    "I don’t need an answer straight away.",
  ],
  Courageous: [
    "I take a first step even when I feel nervous.",
    "I can handle a little uncertainty.",
    "I don’t need to feel completely ready.",
  ],
  Direct: [
    "I ask the question that’s on my mind.",
    "People can tell me what they think.",
    "I don’t have to guess how people feel about me.",
  ],
  Present: [
    "I put my phone away when I want to enjoy someone’s company.",
    "One thing at a time is enough.",
    "I don’t have to be available all day.",
  ],
};
const extraDreams = {
  "Financial security":
    "I have savings to cover the unexpected and know what I can spend.",
  "Work I enjoy": "I look forward to the work I do and the people I work with.",
  "A close family": "We make time to catch up even when everyone’s busy.",
  "A personal style": "I know what I like wearing and feel like myself in it.",
  "More energy":
    "I have energy left for the things I enjoy at the end of my day.",
  "A new city":
    "I have places I like to go and familiar faces in my new neighbourhood.",
  "Meaningful work": "I can see who benefits from the work I do.",
  "A new skill":
    "I use what I’ve learnt in real life, even when I’m still getting the hang of it.",
  "Giving back":
    "I have the time and resources to help with something I care about.",
  Leadership: "I can make decisions and give people clear direction.",
  "Creative recognition": "People recognise my work and ask me about it.",
  "A slower pace": "I leave space between plans so I can enjoy where I am.",
};
const pairings = {
  Introverted: {
    Witty:
      "I’m quiet for the first few minutes. Then I make a joke under my breath and the person next to me nearly spits out their drink. We get along just fine after that.",
    Magnetic:
      "I like talking to one person at a time. I remember the little things they tell me and ask about them the next time we meet.",
  },
  Warm: {
    Assertive:
      "When a friend suggests a day that doesn’t work for me, I tell them I’d love to see them and suggest another one.",
  },
  Sensitive: {
    "Emotionally steady":
      "I notice when someone sounds a little off. I give them a moment and ask how they’re doing before I assume it’s about me.",
  },
  Imaginative: {
    Decisive:
      "I usually have three or four ideas I’d love to try. I pick the one I’m most excited about and see how far I can take it.",
  },
  Independent: {
    Receptive:
      "I enjoy doing things on my own. When a friend offers to lend a hand, I sometimes say yes and enjoy the company.",
  },
  Analytical: {
    Decisive:
      "I like doing my research. Once I know enough to make a choice, I close the tabs and decide.",
  },
};
function ordinaryMoment(goals) {
  const has = (...items) => items.every((goal) => goals.includes(goal));
  if (has("A home I love", "Charisma"))
    return "I’m setting out plates for dinner when the doorbell rings. A friend has brought someone I haven’t met. I ask them to keep me company in the kitchen while I finish up.";
  if (has("A home I love", "A loving partner"))
    return "I hear the key turn in the door. My partner comes in, gives me a kiss and asks what I’m making. We end up eating together at the kitchen counter.";
  if (has("Charisma", "Close friendships"))
    return "A friend brings someone new to dinner. I move my bag so they can sit beside me and ask how the two of them met.";
  if (has("Financial freedom", "Travel"))
    return "I’m looking at train times for my next trip. There’s room in my budget to stay an extra night, so I book the later train.";
  if (has("My own business", "Time freedom"))
    return "I wrap up a call with a client, close my laptop and head out to meet a friend for a long lunch. I’ve kept the afternoon free.";
  if (has("Financial freedom", "A home I love"))
    return "I’ve finished paying this month’s bills. I sit down in my favourite spot by the window and look through the plans for the weekend.";
  for (const goal of goals) {
    const m = themeFor(goal);
    if (m) return days[motifs.indexOf(m)];
    if (Object.hasOwn(extraMoments, goal)) return extraMoments[goal];
  }
  return "";
}
const portraits = {
  Charisma:
    "A friend introduces me to someone at dinner. We get talking and it turns out we both nearly stayed home. By the time our food arrives we’ve made plans to meet again. I’m glad I came.",
  "Financial freedom":
    "My friend sends me dates for a few days away. I check my calendar before I think about the cost. I’ve already put money aside for trips like this, so the only thing we have to agree on is where to go.",
  "A home I love":
    "There’s a spot in my home where everyone ends up sitting, even when I’ve laid the table somewhere else. I love that people know where the glasses are and feel comfortable helping themselves.",
  "A loving partner":
    "Halfway through a story, my partner interrupts to ask what happened with the thing I was worried about last week. I’d forgotten I even mentioned it. I love how much of my everyday life we share.",
  "A slim, healthy body":
    "Someone takes a photo while we’re all laughing. I ask them to send it to me. When I look at it later, I remember exactly what was so funny. I’m glad I’m in the picture.",
  "Self-trust":
    "A friend asks what I’m going to do. I hear myself give a clear answer and realise I’ve known for a while. It feels good to talk about what comes next instead of going over the whole decision again.",
  "My own business":
    "An enquiry comes in for the kind of work I really like doing. I read it twice, check my schedule and send over my price. Then I remember how much I used to agonise over that last part.",
  "Time freedom":
    "A friend asks if I can do lunch on a weekday. We end up talking for two hours. It’s only on the way home that I realise I never once checked the time.",
  Travel:
    "It’s my second time at this little place for lunch and I already know what I want to order. Getting to know a neighbourhood like this is my favourite part of being away.",
  "Close friendships":
    "I call a friend on the way home because I’ve just seen something I know they’ll find funny. Twenty minutes later I’m standing outside my door, still talking.",
  "Inner peace":
    "I notice I’ve been sitting here for a few minutes with nothing playing in the background. My phone is in the other room. I’m happy to leave it there a little longer.",
  "A creative life":
    "I show a friend something I’ve been making. They point out a detail I almost took out and tell me it’s their favourite part. As soon as I get home I want to work on it again.",
};
function profileWords(p) {
  const { goals, nature = [], growth = [] } = p;
  const has = (g) => goals.includes(g);
  const words = growth.map((k) => qualities[k]).filter(Boolean);
  const [tone, friction] = tones[p.vibe] || tones.Calm;
  const match = nature.find((n) => growth.some((g) => pairings[n]?.[g]));
  const pair = match && pairings[match][growth.find((g) => pairings[match][g])];
  let opening = goals
    .map((g) =>
      Object.hasOwn(portraits, g)
        ? portraits[g]
        : Object.hasOwn(extraDreams, g)
          ? extraDreams[g]
          : null,
    )
    .find(Boolean);
  if (has("A home I love") && has("A loving partner")) {
    opening =
      "We’re on our way back from a few days away when my partner asks what I’d like to do tonight. We both say “stay in” at the same time. I love that we’ve made a home we’re excited to come back to.";
  } else if (has("Charisma") && nature.includes("Introverted")) {
    opening =
      "I like getting to know one person at a time. Tonight I’m at a dinner where I only know the host. I ask the person beside me how they met.";
  } else if (has("Financial freedom") && has("My own business")) {
    opening =
      "I turn down a project that would have taken up most of my weekends. The business is doing well enough that I can be choosy, and there’s something else I’ve been itching to work on.";
  }
  const custom = goals.find(
    (g) => !themeFor(g) && !Object.hasOwn(extraDreams, g),
  );
  if (!opening)
    opening =
      "“" +
      custom +
      "” used to be something I pictured for someday. Now it’s part of how I plan my week.";
  const personal =
    (nature.includes("Introverted") &&
    growth.includes("Witty") &&
    has("Charisma") &&
    !(has("A home I love") && has("A loving partner"))
      ? "We find out we’ve both been warned about our friend’s taste in music. By the time the first song comes on, one look across the table is enough to set us both off laughing."
      : pair) ||
    words[0]?.[0] ||
    familiar[nature[0]] ||
    goals.map(themeFor).find(Boolean)?.belief ||
    tone;
  const skill = custom?.match(
    /^learn (?:how )?to ([a-z][a-z '-]{1,50})$/i,
  )?.[1];
  const daily =
    skill && has("Financial freedom")
      ? "I’ve been wanting to learn to " +
        skill +
        ". I find a class that fits my schedule, check the price and book it. There’s room in my budget for things like this."
      : goals.length > 1 && ordinaryMoment(goals) === ordinaryMoment([goals[0]])
        ? ordinaryMoment(goals.slice(1))
        : null;
  return {
    bio: [opening, personal].join("\n\n"),
    ordinary:
      p.ordinaryAnswer ||
      daily ||
      ordinaryMoment(goals) ||
      words[0]?.[0] ||
      naturalDay(nature),
    friction: p.frictionAnswer || words[0]?.[1] || friction,
    release:
      words.at(-1)?.[2] ||
      "I don’t have to get everything right before I enjoy my day.",
  };
}
function naturalDay(nature) {
  return (
    familiar[nature[0]] ||
    "I look at the week ahead and make time for something I’ve been looking forward to."
  );
}
const extraMoments = {
  "Financial security":
    "The repair bill comes in. I see the total and breathe out. I’ve already put money aside for this kind of thing. I pay it, close the app and get back to planning my weekend.",
  "Work I enjoy":
    "We’ve just finished something I’ve been working on for weeks. Someone asks how it went. I turn my screen round so I can show them the part I’m most proud of.",
  "A close family":
    "My phone buzzes and I see an old family photo. I call to ask who took it. We end up laughing about the completely different things we remember from that day.",
  "A personal style":
    "I stop in front of the mirror on my way out. I turn up the sleeves, check how the fabric falls and smile. This feels like me.",
  "More energy":
    "I get a message asking if I’m free later. I’ve had a full day and I still feel up for going out. I send back a time and start looking forward to it.",
  "A new city":
    "I recognise the smell of fresh bread before I turn the corner. The person behind the counter waves. I remember how often I used to check the map on this street.",
  "Meaningful work":
    "Someone tells me that a change I helped make has saved them an hour every week. I ask what they do with the extra time. I’m still smiling about their answer on my way home.",
  "A new skill":
    "I get to the part I used to have to look up every time. My hands know what to do. I finish it and try it again just because it feels good.",
  "Giving back":
    "I arrive a few minutes early to help set up. Someone I met last week calls out my name. We catch up as we unfold chairs and get ready for everyone else.",
  Leadership:
    "I ask the quietest person in the group what they think. They point out something we’ve all missed. I give them credit and explain how we’ll change the plan.",
  "Creative recognition":
    "Someone sends me a photo of my work in their home. I zoom in for a closer look. They’ve given it a whole wall. I write back to tell them how much I love seeing it there.",
  "A slower pace":
    "I finish lunch and check the time. There’s a whole hour before I need to be anywhere. I take the long way back, past the shady trees I usually hurry by.",
};
const cues = {
  Consistent: "Picture yourself getting started on an ordinary, busy day.",
  Adventurous:
    "Imagine arriving somewhere new. Look around for the first thing you’d explore.",
  "Good with money":
    "Picture checking your balance and knowing what you can comfortably spend.",
  "Self-assured": "Sit how you would if you knew your opinion mattered.",
  Resourceful:
    "Imagine a change of plan. Take a breath as another idea comes to mind.",
  Affectionate:
    "Picture someone you care about. What would you love to tell them?",
  "Self-compassionate":
    "Soften your voice. How would you speak to a close friend?",
  Disciplined:
    "Picture the first minute of something you do regularly. How do you begin?",
  Creative:
    "Imagine holding something you just made. Notice one detail you love.",
  Patient:
    "Rest your hands. Give yourself a few seconds without checking the time.",
  Courageous: "Feel your feet on the ground. Picture taking the first step.",
  Direct:
    "Picture asking the question you really want answered. Say it to yourself.",
  Calm: "Let your hands rest. Notice where your body feels supported.",
  Grounded: "Notice the weight of your body and the sounds in the room.",
  Bold: "Lift your head and picture asking for exactly what you want.",
  Witty: "Feel the little smile you get just before you make a joke.",
  "Quietly confident":
    "Look up. Imagine you’re about to say exactly what you think.",
  Assertive: "Picture yourself saying what you want in your normal voice.",
  "Emotionally steady":
    "Let your jaw relax. Give yourself a moment before you reply.",
  Decisive: "Imagine you’ve made your choice. What changes in your shoulders?",
  Magnetic: "Picture someone you enjoy talking to. Let your face soften.",
  Receptive: "Unclench your hands. Imagine accepting a little help.",
  "Open to love":
    "Picture someone you’re glad to see. Let it show on your face.",
  "At ease": "Let yourself get comfortable. There’s no rush.",
  "Comfortable being seen":
    "Lift your gaze. Imagine hearing a compliment and smiling.",
  Present: "Notice one sound around you. Let the rest wait.",
  Playful: "Picture a friend who makes you laugh. Notice your expression.",
};
