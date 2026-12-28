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
    thought: [p.friction, resets[i]?.[1]].filter(Boolean).join(" "),
    step:
      resets[i]?.[2] ||
      "Read your words again. What’s one thing you know for sure, and what do you still need to find out?",
  };
}

// Each guided reading is a complete day. Match whole stories to the
// profile, so the evening follows the morning even without a model.
function guidedDay(p, offset = dayNumber()) {
  const wants = (goal) => p.goals.includes(goal);
  const quiet = p.nature?.includes("Introverted");
  const partner = wants("A loving partner");
  const money = wants("Financial freedom") || wants("Financial security");
  const home = wants("A home I love");
  const family = wants("A close family");
  const business = wants("My own business");
  const people = family ? "my family" : "my friends";
  const skillGoal = p.goals.find((g) =>
    /^(?:i want to )?learn (?:how )?to [a-z][a-z '-]{1,45}$/i.test(g),
  );
  const skill = skillGoal?.replace(/^(?:i want to )?learn (?:how )?to /i, "");
  const stories = [];
  function add(goals, title, morning, afternoon, evening) {
    const score =
      goals.filter(wants).length +
      (skillGoal && goals.includes(skillGoal) ? 2 : 0);
    if (score)
      stories.push({ score, day: { title, morning, afternoon, evening } });
  }
  add(
    ["A home I love", "Close friendships", "A close family", "Charisma"],
    "Everyone’s coming over",
    `I wake up and remember that tonight, for once, everyone can make it. I can hear ${partner ? "my partner opening the kitchen cupboards" : "the first buses going past outside"}. I lie there for a minute, working out how many chairs we’ll need.

${home ? "I used to spend ages looking at pictures of long dining tables. Now I’ve got one of my own, and tonight we’ll be using every last inch of it." : "We’ve been trying to get the same group together for weeks. I can already picture who’ll end up sitting where."}`,
    `I put some music on and start making dinner. ${partner ? "My partner comes up behind me, tastes the sauce and goes back for a second spoonful." : "I taste the sauce, decide it needs a little more time and go back to setting the table."} There’s a message from the first person who’s due to arrive. “Is it too early?”

I tell them to come straight over. ${wants("Charisma") ? "When the others arrive, I introduce two friends who are both planning their first solo trip. By the time I come back with drinks, they’re comparing routes." : quiet ? "This is one of my favourite bits, getting a little time with somebody before the room gets loud." : "I love having someone to talk to while I finish cooking."}`,
    `Halfway through dinner I get up for more water. From the kitchen I can see ${people} leaning over each other to look at something on a phone. I stand there for a second, listening to everyone laugh.

By the time dessert comes round, someone’s suggested we do this every month. I’m the one who gets a date in the calendar before anyone leaves. Next time, apparently, all I have to do is open the door.`,
  );
  if (partner)
    add(
      ["A loving partner", "Financial freedom", "Travel", "Time freedom"],
      "A weekend for two",
      `My partner is still half asleep when I ask, “What if we leave on Friday instead?” We’ve been talking about spending a weekend by the sea. I want a whole extra day there, long enough to get bored of sitting on the beach.

There’s a pause. Then a hand reaches past me for the phone. We’re looking at train times before either of us has got out of bed.`,
      `Over lunch I find a little place with a balcony facing the water. I send the link and get a voice message back. “I know exactly which chair you’re going to sit in.” I look at the photo again. I do too.

${money ? "We’ve already put money aside for weekends away. It feels good to choose the room we actually want and still have plenty left for dinner out." : "I make the booking. My partner takes care of the train tickets and sends me the time we’ll need to leave."}`,
      `${home ? "The windows are open and I can hear the neighbours watering their plants." : "We’re sitting close together after dinner."} My partner asks what I’d like to do when we get there. We pick one place for lunch and leave the rest open.

Before bed, I spot two towels set aside for the trip. That’s the bit that makes me smile. We’re both excited enough to start packing three days early.`,
    );
  add(
    ["A loving partner", "Inner peace", "A slower pace", "A home I love"],
    "An evening with nowhere to be",
    `There’s rain tapping on the window when I wake up. ${partner ? "My partner asks if I still want to go out tonight. I tell them what I’d really love is a night in together, with a film and something good to eat." : "I’m looking forward to tonight. I’ve kept the whole evening free to watch a film I’ve been saving for a rainy day."}

I stay warm under the covers for a few more minutes. The room is still dark enough that I can see the street lights reflected in the glass.`,
    `By the time I head out for lunch, the rain has stopped. I pick up a few things for dinner and get a message asking if I’m free later. I smile at how quickly I know the answer.

I suggest another day that works for me and put my phone away. ${partner ? "A little later a photo comes through from my partner. We’ve both bought the same dessert." : "I stop on the way home to pick up the soft blanket I dropped off to be cleaned. It’s still warm."}`,
    `I settle into ${home ? "the deep sofa I picked out for this room" : "my favourite spot"} just as the rain starts again. ${partner ? "My partner puts both desserts on one plate. We spend ten minutes working out where we know the lead actor from and have to start the film again." : "I turn the lights down, pull the blanket up to my chin and let the opening music fill the room."}

When the credits roll, I see there’s a second film. That’s next Friday sorted.`,
  );
  add(
    ["Financial freedom", "Financial security", "Travel", "Time freedom"],
    "An extra day away",
    `Sunlight comes through a gap in the curtains. It takes me a second to remember where I am. Then I hear the shutters going up on the little shops downstairs.

${money ? "I’m on a trip I paid for months ago, and I’ve got enough left in my travel budget to stay another day." : "Today is the day I deliberately left blank on the itinerary."} ${partner ? "My partner is already looking out of the window." : "I pull the curtains open."} The market is setting up in the square below. There’s a sign going up by the fountain advertising a concert tonight. I’m staying for it.`,
    `I’ve spent most of the afternoon wandering around the market. One of the stallholders tells me there’s live music in the square tonight and points out the best place to sit. It’s right under the window of my room.

I find a table in the shade and order a late lunch. ${partner ? "We sit there picking out which songs we’d love to hear tonight." : "For a while I just sit there watching the musicians unload their instruments."} I’m so glad I gave myself the extra time.`,
    `The first few notes reach me upstairs while I’m getting changed. Down in the square the seats are filling up, but the spot under my window is still free.

Halfway through a song I realise I know the words. ${partner ? "My partner hears me singing and joins in." : "The person beside me is singing too."} On the walk back I see a poster for tomorrow’s boat trip. I take a photo of the departure times. The late one sounds perfect.`,
  );
  add(
    ["Financial freedom", "Financial security", "Self-trust", "A home I love"],
    "The one I keep coming back to",
    `I wake up thinking about the reading chair I tried out last weekend. There’s a space by the window where the light is just right in the late afternoon. I’ve measured it twice.

${money ? "I check the amount I’ve saved for the house. I can get the chair I actually want, including delivery, and still have money left over." : "I’ve had a week to think about it and I’m still picturing myself sitting there."} I call the shop and ask if I can come by today.`,
    `I bring a book with me this time. When the person in the shop asks if I need help, I tell them I’m giving the chair a proper test. Ten pages later I’m still comfortably curled up in it.

I pick the colour I liked the first time. ${p.growth?.includes("Decisive") ? "I’m halfway to the counter before I remember I’d planned to ask three people what they thought." : "It’s a little bolder than anything else in the room and that’s exactly why I like it."}`,
    `There’s a delivery date in my inbox by the time I get home. I move the little table over to the window and try the lamp on the other side.

${partner ? "My partner wants to know if there’s going to be a waiting list for this chair. I tell them they can have Tuesdays." : "I set aside a stack of books I’ve been meaning to read."} On Saturday afternoon I know exactly where I’ll be.`,
  );
  add(
    [
      "A slim, healthy body",
      "More energy",
      "A personal style",
      "Close friendships",
      "Charisma",
    ],
    "I’m staying for the music",
    `I wake up to a message from a friend asking what I’m wearing tonight. There’s an outdoor concert and we’ve both been looking forward to it for weeks.

I pull out an outfit I love moving in and try it on while I play a few songs from the band. ${wants("A personal style") ? "The jacket is the part I like best. I roll up the sleeves just enough to show the lining." : "I’ve got enough room to dance, and the shoes are comfortable enough to walk all the way home."}`,
    `I meet my friend a little early. We take the long way through the park, stopping to listen when we hear the sound check from the other side of the fence. I’m laughing because we’ve both started singing at exactly the same point.

A couple nearby offer to take our picture. I put my arm around my friend. The photo comes out a bit blurry because we’re still moving, and I make it my lock screen.`,
    `When the song from this morning comes on, I can feel the bass through the soles of my shoes. I know every word. By the last chorus, so does everyone around us.

On the way out we see a poster for a dance class in the park on Sundays. My friend looks at me. I’ve already got my phone out to check the times. I’d love to do this again in daylight.`,
  );
  add(
    ["My own business", "Work I enjoy", "Leadership", "Meaningful work"],
    "A yes I’ve been waiting for",
    `I wake up before my alarm. Today I get to show ${business ? "a new client" : "the people I work with"} an idea I’ve been working on for weeks. The part I’m most excited about took me a while to get right, and I keep imagining the moment they’ll see it.

I look through the presentation over breakfast. I move my favourite part to the beginning. If it were me on the other side of the table, that’s what I’d want to see first.`,
    `About ten minutes into the meeting someone asks if they can try it for themselves. I hand over my laptop. They work it out straight away, then turn to show the person next to them.

${business ? "When they ask about the cost, I give them my price and explain what’s included. I stay quiet long enough to hear their answer." : "I tell them who helped me work out that part and ask what they’d want to try next."} By the end of the meeting we’ve agreed to go ahead.`,
    `On the way home I call someone who knows how much I wanted this. They pick up and ask, “Well?” I manage to get as far as “They said yes” before we’re both talking at once.

Later I look at the date we’ve picked to start. ${business ? "I’ve left the following Friday free. One of my favourite things about running this business is getting to decide that." : "Next week I’ll get to see what happens when someone uses my idea for real."}`,
  );
  add(
    ["A creative life", "Creative recognition", "Self-trust"],
    "The first copy",
    `Before I’m even out of bed, I get a message saying my prints are ready. I’ve seen this design on a screen so many times that I could draw it with my eyes closed. Today I finally get to hold it.

I leave the best spot on the wall empty. ${partner ? "My partner has already put a frame by the door so we can check the size." : "I tuck a tape measure into my bag so I can pick up a frame on the way back."}`,
    `The printer slides the first copy across the counter. The colours look warmer on paper and I can feel the texture under my fingers. There’s a tiny detail in the corner that I nearly took out. It’s the first thing the printer mentions.

${business ? "I check the rest of the order and send a picture to the first few people who bought one. I’m keeping this copy for myself." : "I take a picture to send to a friend who asked to see it as soon as it was ready."}`,
    `I’m standing on the other side of the room looking at my work on the wall. I keep finding reasons to walk past it. ${partner ? "My partner catches me doing it again and starts laughing." : "A friend calls to ask where they can get a copy."}

Before bed I sketch out an idea for a second print to go beside it. I can see the two of them together already. I leave the sketchbook open so I can pick it up again tomorrow.`,
  );
  add(
    ["Giving back", "Meaningful work", "Leadership", "A new city"],
    "Opening the doors",
    `The first thing I see when I wake up is the bag of books by the door. Today is the first neighbourhood book swap I’ve helped organise. I’m particularly curious to see who ends up with my favourite.

Over breakfast I write a little note on a slip of paper about why I love it and tuck it inside the cover. I wonder if anyone else has thought to do that.`,
    `When I get there, a few people are already setting out tables. Someone asks where the books in other languages should go. We put them right by the entrance, and within half an hour there’s a group standing there trading recommendations.

${family ? "Someone from my family turns up with a whole suitcase of books." : "A neighbour spots my note and asks if we’ve got any spare paper."} Before long there are handwritten notes peeking out of books all over the room.`,
    `As we’re packing up, I spot my favourite book tucked under someone’s arm. They tell me the note was what made them pick it up. I tell them I wrote it. We stay talking while everyone else folds the tables.

We’ve agreed to meet here again next month. I’m going home with a book they chose for me and a very good reason to finish it before then.`,
  );
  add(
    ["Self-trust", "A new skill", skillGoal, "Time freedom"],
    "The afternoon I keep for myself",
    `I wake up and remember what day it is. Once a week I keep a few hours for ${skill ? "learning to " + skill : "a class I picked out purely because it looked fun"}. It’s become the part of the week I’d find hardest to give up.

I check what I need to take with me and put it by the door. ${quiet ? "I like going by myself. I get the whole journey there to let my mind wander." : "There’s a message in the class chat already. Someone’s asking who wants to stay for a drink afterwards."}`,
    `A few minutes into class I get to the bit that usually takes all my concentration. This time I’m already past it before I realise. I try it again to make sure. It works.

I catch the teacher’s eye and I can tell they saw it too. When they ask if I’d like to try the next part, I say yes. I’ve still got most of the afternoon to play around with it.`,
    `On my way home I call a friend to tell them what finally clicked. I’m so excited that I have to back up and explain what I was trying to do in the first place.

After dinner I get a message with the dates for the next group of classes. I pick the same afternoon again. I love seeing that little stretch of time in my calendar, knowing I get to keep it.`,
  );
  add(
    [
      "A new city",
      "Travel",
      "A slower pace",
      "Inner peace",
      "Time freedom",
      "Giving back",
    ],
    "A place I’ll come back to",
    `I wake to the sound of a street being swept outside. There’s a path along the water I’ve been meaning to follow all the way to the end. This morning I can take as long as I like.

I pack a book and leave early enough to see the shops opening. ${wants("A new city") ? "It’s starting to feel like my neighbourhood. I’m already on waving terms with the person at the corner shop." : "At the corner I pick up something warm to eat on the way."}`,
    `At the end of the path there’s a little public garden. A few people are putting up a sign for an evening walk and one of them offers to show me around. I rub a leaf between my fingers and the smell of lemon stays on my hands.

They tell me the flowers along the back wall only open after sunset. I find a comfortable spot with my book and decide to stay.`,
    `By the time I join the walk, the first few white flowers are open. The whole path smells different. Someone points out a moth hovering beside a flower and we all go quiet to watch.

On my way out I see that the garden takes volunteers on weekends. ${wants("Giving back") ? "I put my name down for Saturday. I’d like to be the person who gets to show someone else around." : "I take a picture of the opening hours. Next time I’m bringing someone with me."}`,
  );
  add(
    ["A new skill", "Charisma", "A loving partner"],
    "A seat at the table",
    `I wake up to a reminder for tonight’s cooking class. ${partner ? "My partner has already sent me a picture of the menu with a circle around the dish we both want to learn." : "I’m going to learn how to make the dish I always order when I’m out with friends."}

${money ? "I’ve started setting money aside for little things like this. It felt good to book as soon as I saw the date." : "I sit at the kitchen table looking through the ingredients. I’m curious about one in particular. I’ve never used it at home."}`,
    `I finish up early enough to walk there. The windows are open when I arrive and I can smell garlic hitting hot oil. ${partner ? "My partner waves me over to two spots near the front." : "I ask the person next to me what brought them here. It turns out we’ve both been trying to get the same sauce right."}

When the teacher asks for a volunteer to taste it, my hand goes straight up. There’s a sharpness at the end that I love. Now I know what’s been missing.`,
    `We all sit down to eat what we’ve made. ${partner ? "My partner is already working out who we should invite over to try it." : "Someone asks for a little more of the sauce I made. I pass the bowl down the table and take a picture of the recipe before I forget."}

Back home I put the ingredients on my shopping list. I know exactly what I’m making on Sunday, and this time I’m making enough for everyone to take some home.`,
  );
  if (business)
    add(
      [
        "My own business",
        "Financial freedom",
        "Financial security",
        "Time freedom",
        "Work I enjoy",
      ],
      "Fridays are mine again",
      `I open my eyes a little before the alarm and remember it’s Thursday. These days I finish work for the week at four on Thursdays. I’ve got one call left, with a customer who wants to work with me again.

${partner ? "Over breakfast my partner asks if we’re still on for dinner by the water. I’m already looking up the menu." : "A friend has booked us a table by the water tonight. I’ve been looking forward to sitting outside and catching up properly."} I like knowing I can stay out as late as I want.`,
      `The call goes well. We agree on a date next month and I send over the details while they’re fresh in my mind. Then I do the bit I secretly love. I pay myself.

There’s enough coming in to cover the business expenses, put some money away and pay me the salary I wanted when I decided to do this. I close the laptop at ten to four. I’ve even got time to walk to dinner.`,
      `We get a table right by the edge of the water. Someone’s learning to paddleboard and we’re both quietly rooting for them. When they finally stand up we clap and they give us a little wave.

We’re still there when the lights come on along the shore. ${partner ? "My partner leans over and asks, “What time do you want to get up tomorrow?”" : "My friend asks what I’ve got planned for tomorrow."} I’m thinking about a swim and a very late breakfast. I might make that my Friday thing.`,
    );
  add(
    ["A slim, healthy body", "More energy", "Time freedom"],
    "A swim before sunset",
    `The first thing I do when I wake up is check the weather. Clear all day. I reach for my phone and ${partner ? "ask my partner if we can meet at the pool before dinner" : "text a friend to see if they’re up for a swim after four"}. The outdoor pool stays open late tonight and you can see the sun go down from the far end.

I put my favourite swimsuit and a big towel in my bag. I’m already thinking about that first minute in the water.`,
    `I get there early enough to have a lane to myself. The water feels cold on my shoulders for about ten seconds. By the time I turn at the wall I’ve settled into a rhythm I can keep up for ages.

${partner ? "My partner" : "My friend"} arrives and asks how far I’ve gone. I honestly have no idea. I’ve been watching the ripples of light move along the bottom. We do a few lengths together and stop at the far end to catch up.`,
    `The sky is turning pink. We float on our backs until the lights come on under the water. I feel pleasantly tired and hungry enough to know exactly what I want for dinner.

There’s a place a short walk away that makes fresh noodles. We sit outside with our hair still wet and order a couple of things to share. Before we leave, we check which other evenings the pool is open late. Thursday works for both of us.`,
  );
  // A personal goal outside the preset list gets its own guided reflection.
  if (!stories.length) {
    const wish = p.goals[0];
    return {
      title: "A day I used to imagine",
      morning: `I wake up with a little time before I need to get going. I find an old note on my phone. All it says is “${wish}”. I remember how much I wanted that. Now it’s part of my life.

I lie here for a few minutes thinking about the ordinary things I get to do today that once felt a long way off.`,
      afternoon: `I’ve kept this part of the day free for myself. As I settle in, a friend calls to ask how things are going. I tell them about the change I’ve noticed most in the way I spend my time.

${qualities[p.growth?.[0]]?.[0] || "I can hear how excited I sound when I talk about it."} We end up making plans for the weekend so I can tell them the rest in person.`,
      evening: `I find that note again as I’m getting ready for bed. I leave the original words there and add today’s date. Underneath, I write down the part of today I’d like to remember.

I’m already thinking about the weekend. There’s something lovely about getting to tell someone who cares about me what it feels like to be here.`,
    };
  }
  stories.sort((a, b) => b.score - a.score);
  const strongest = stories[0].score;
  const best = stories.filter((s) => s.score === strongest);
  return best[offset % best.length].day;
}

function nextPortrait(draft, prior, attempt) {
  const p = { ...draft };
  const base = profileWords(p);
  // A different moment from the same life, without another network request.
  const story = guidedDay(p, attempt);
  const chosen = p.growth?.[(attempt - 2) % (p.growth.length || 1)];
  const habit = qualities[chosen]?.[0] || familiar[p.nature?.[0]];
  const options = [
    {
      ...base,
      bio: [story.morning, habit].filter(Boolean).join("\n\n"),
      ordinary: p.ordinaryAnswer || story.afternoon,
    },
    {
      ...base,
      bio: [base.ordinary, habit || base.friction].join("\n\n"),
      ordinary: p.ordinaryAnswer || story.morning,
    },
    base,
  ];
  const start = (attempt - 2) % options.length;
  return (
    [...options.slice(start), ...options.slice(0, start)].find(
      (x) => x.bio !== prior.bio,
    ) || base
  );
}
