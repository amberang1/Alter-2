"use strict";
// Each motif has a belief, a scene, two playable endings and a small real action.
const motifs = [
  [
    "Charisma",
    "I let people hear the odd little thoughts I usually keep to myself.",
    "The empty seat",
    "There’s one seat left at the long table. I slide in, catching the tail end of a very serious argument about whether a croissant counts as bread. Someone turns to me. “We need a deciding vote.”",
    "Side with the croissant",
    "“I’ll need a sample first.” Someone pushes the basket towards me. By the time I’ve finished my very thorough investigation we’re all laughing.",
    "Ask how this started",
    "“Wait. How long has this been going on?” The woman beside me shows me a group chat going back three entire years. I like her immediately.",
    "Say one thing you find genuinely interesting before deciding how it might sound.",
  ],
  [
    "Financial freedom",
    "I know what I can afford and I make room for things I love.",
    "A clear afternoon",
    "The last invoice lands just as I’m closing my laptop. My bills are covered and the money for my next trip is already set aside. I look at the clock twice. The whole afternoon is mine.",
    "Take the long way out",
    "I leave my laptop where it is. A few streets over I notice a tiny bookshop with a chair in the window. So that’s where the afternoon goes.",
    "Make a date",
    "“Free for a very late lunch?” The reply arrives almost instantly. “Finally. I thought you’d never ask.” I put the phone in my pocket and go find my shoes.",
    "Choose one small pleasure that fits comfortably within your plans.",
  ],
  [
    "A home I love",
    "I live in a home that feels unmistakably mine.",
    "The patch of light",
    "A bright square of sunlight moves across my floor. I follow it into the room where the last unpacked box sits, labelled MISC in very optimistic handwriting. Under a stack of tea towels, I find a photo I thought I’d lost.",
    "Find a place for the photo",
    "I prop it against the books. Suddenly the room has a history. I sit on the floor and look at it for a while.",
    "Leave the box for later",
    "I carry a cushion over to the window and settle into the patch of light. I know exactly where it’ll be tomorrow.",
    "Arrange one corner of your space exactly the way you like it.",
  ],
  [
    "A loving partner",
    "I feel loved in the small, ordinary parts of a day. I can ask for what I need.",
    "Two forks",
    "There’s a little paper bag on the counter. My partner is already holding two forks. “They only had one left,” I hear, followed by an entirely unconvincing “I was going to save it for you.”",
    "Negotiate the first bite",
    "“I get the corner with all the icing.” A fork hovers over the disputed corner, then carefully slides the whole thing onto my plate.",
    "Pull up a chair",
    "We sit knee to knee and trade the least important news of our day. Halfway through a story I realise my hand has found theirs.",
    "Tell someone you trust one specific thing you would enjoy doing together.",
  ],
  [
    "A slim, healthy body",
    "I feel at ease in my body. I enjoy dressing it and taking care of it.",
    "Out the door",
    "I reach for the outfit I used to save for special occasions. The fabric feels cool against my skin. I turn to see the back and discover, for the first time, very deep pockets. Excellent.",
    "Put on a favourite song",
    "By the second chorus I’m dancing down the hallway. I start it again so I get the good bit on the way out.",
    "Leave early",
    "The air outside is lovely. I spot my reflection in a shop window and notice how much I like this colour in the sun.",
    "Wear something that feels good on your body as it is today.",
  ],
  [
    "Self-trust",
    "I can make up my own mind and change it when I learn something new.",
    "A table for one",
    "“We’ve got a seat at the bar, or you can wait for the terrace.” I know exactly what I want. I’m already smiling by the time I answer.",
    "Choose the terrace",
    "I get the last of the light, an excellent view of the passing dogs and the satisfaction of having asked for exactly what I wanted.",
    "Sit at the bar",
    "I can see the whole kitchen from here. The chef catches me watching and turns the pan a little so I can see better.",
    "Give a simple answer the next time someone asks what you prefer.",
  ],
  [
    "My own business",
    "I run a business I’m proud of and give good ideas time to develop.",
    "The sample arrives",
    "I recognise the tape on the parcel before I see the label. Inside is the thing I sketched on the back of a receipt months ago. I turn it over in my hands. Someone has fixed the tiny detail that bothered me.",
    "Call the maker",
    "“How did you do it?” I ask. We spend ten minutes happily talking about the smallest part of the whole project.",
    "Find the old sketch",
    "I lay the crumpled receipt beside the sample and take a picture. It’s going in the folder I open on difficult days.",
    "Make one small decision about a project you care about.",
  ],
  [
    "Time freedom",
    "I have space in my days for the things I’m curious about.",
    "Half past ten",
    "I glance at my calendar out of habit. A whole stretch of white. I have enough time to do the thing I’m always saying I’d do if I had enough time. I find that slightly funny.",
    "Follow a curiosity",
    "I pull a notebook over and draw a terrible first sketch. The second one is better. The tea goes cold.",
    "Stay right here",
    "I turn the phone face down and pick up my book. Three chapters later, I finally remember my tea.",
    "Keep ten minutes free for whatever catches your attention.",
  ],
  [
    "Travel",
    "I have the freedom to explore unfamiliar places at my own pace.",
    "The wrong turn",
    "I’ve walked past the same little fountain twice. The second time I notice the narrow street behind it, the striped awning and a queue of people who seem to know exactly what they’re waiting for.",
    "Join the queue",
    "It’s warm bread wrapped in paper. I eat mine on a bench by the fountain and mark this spot on my map.",
    "Keep wandering",
    "The street opens onto a view of rooftops and sea. For a minute I’m very pleased with my sense of direction.",
    "Take a different route somewhere familiar and notice one detail.",
  ],
  [
    "Close friendships",
    "I have people I can be completely myself with.",
    "Come as you are",
    "My friend arrives holding a bunch of flowers and a bag of ice. “I forgot which one you asked for.” Neither, actually. We stand in the doorway laughing.",
    "Find a vase",
    "A measuring jug does the job. We agree the flowers look expensive in it and take a photo for the group chat.",
    "Make something cold",
    "We clink our glasses. Within minutes we’re talking about something I’ve been meaning to tell someone for weeks.",
    "Send a friend one thing that made you think of them.",
  ],
  [
    "Inner peace",
    "I can leave things unfinished and still enjoy the moment I’m in.",
    "Rain on the glass",
    "Rain taps on the glass. I’ve been trying to remember something that felt terribly urgent five minutes ago. It can wait until it comes back to me. The kettle clicks off.",
    "Sit by the window",
    "A drop runs down the pane, collecting smaller ones on the way. I follow it all the way to the sill.",
    "Pick up a book",
    "I read the same paragraph twice because I like the sound of it. Outside, the rain gets louder.",
    "Finish a drink without checking your phone.",
  ],
  [
    "A creative life",
    "I make things for the pleasure of seeing an idea take shape.",
    "The good paper",
    "I open the drawer with the paper I’ve been saving for a sufficiently brilliant idea. Today I take out the top sheet. The blank page looks almost too perfect.",
    "Make a mess",
    "I drag a thick line straight across it. Much better. Now it needs a tiny, ridiculous bird at one end.",
    "Write a first line",
    "I write down something I overheard on the train. By the end of the page I’ve invented a whole life for a stranger.",
    "Use something you’ve been saving for a special project.",
  ],
].map(([goal, belief, title, scene, a, one, b, two, action]) => ({
  goal,
  belief,
  title,
  scene,
  choices: [
    { label: a, end: one },
    { label: b, end: two },
  ],
  action,
}));

const resets = [
  [
    "Self-doubt",
    "What part of this am I actually unsure about? I can name the missing piece and leave the rest of my ability out of it.",
    "Name one thing you already know how to do here.",
  ],
  [
    "Money worries",
    "I can look at one figure at a time. My whole future doesn’t need a verdict today.",
    "Separate what needs attention today from what can wait.",
  ],
  [
    "Feeling unattractive",
    "I can have a difficult day with my reflection and still be good company. I get to take up space today.",
    "Notice one comfortable sensation, like the fabric against your shoulders.",
  ],
  [
    "Loneliness",
    "I wish I had company right now. It’s okay to want that. I can make a small opening for connection.",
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
const rehearsals = [
  [
    "Meeting people",
    "I can be curious about one person. I don’t have to entertain the whole room.",
    "How did you end up here?",
    "Find one person and listen for something you want to ask about.",
  ],
  [
    "Work",
    "What do I want us to decide by the end of this conversation?",
    "Here’s what I’d like us to settle today. Can I walk you through it?",
    "Write the one decision you need in a sentence.",
  ],
  [
    "Money",
    "I can check the facts before I commit.",
    "Let me check the numbers and get back to you.",
    "Check the cost and the room you actually have in your plans.",
  ],
  [
    "Relationships",
    "I can say what I need without guessing what the other person thinks.",
    "I’d like to tell you what that felt like. Is this a good time?",
    "Pick a private moment when you both have time to talk.",
  ],
  [
    "Boundaries",
    "I can be kind and clear at the same time.",
    "That doesn’t work for me this time.",
    "Practise saying it once without adding an excuse.",
  ],
  [
    "Something else",
    "What do I know for sure and what am I filling in?",
    "I’d like a little time to think about that.",
    "Try a small, reversible next step.",
  ],
];

// Alternative scenes are shared across themes and personalised with the user's words.
function variations(focus, thought, action) {
  const alternative = (
    title,
    scene,
    label,
    end,
    other,
    second,
    experiment,
  ) => ({
    title,
    scene,
    thought,
    action: experiment || action,
    choices: [
      { label, end },
      { label: other, end: second },
    ],
  });
  return [
    alternative(
      "A page in my notebook",
      "I turn a page in my notebook. There’s a line in my own handwriting, “" +
        focus +
        "”. I remember how far away that used to feel. I look around for one small thing that tells me it’s part of my life now.",
      "Look a little closer",
      "I let my eyes settle on that detail. I notice its colour, the way the light falls and the sound closest to me. I want to remember this part.",
      "Write a line back",
      "“You’d be surprised how normal it feels.” I add the date and tuck the page between two favourite photos.",
    ),
    alternative(
      "The photo I nearly missed",
      "I’m halfway through a roll of photos, looking for a receipt, when I stop. There it is. A bit blurry, beautifully ordinary. If I’d had to describe what “" +
        focus +
        "” looked like a few years ago, I’d have picked something much grander. I zoom in. What did I catch at the edge of the frame?",
      "Make it my wallpaper",
      "I crop it just so. Every time I check the time I’ll get a glimpse of the thing I used to daydream about.",
      "Send it to a friend",
      "“Remember those long walks when we’d talk about this?” Three dots appear. A photo comes back from one of those walks. I’d forgotten that haircut.",
      "Take a picture of a detail of your day that you want to keep.",
    ),
    alternative(
      "A voice note",
      "“Tell me everything. What’s it really like?” I tap the little microphone. How do I fit “" +
        focus +
        "” into a voice note? I start with the bit that would have surprised me most.",
      "Tell the funny version",
      "Halfway through, I start laughing and lose my place. I send it anyway. My friend calls back before the recording could possibly have finished.",
      "Tell the quiet version",
      "“I think it’s what I’ve stopped worrying about.” There’s a long gap in the recording while I work out what I get to think about instead.",
      "Name one thing you’d like to spend less time worrying about.",
    ),
    alternative(
      "A decision before breakfast",
      "The toast pops up. I’ve got a whole day ahead of me and a small decision I’ve been putting off. I picture the life I used to call “" +
        focus +
        "”. Here I am, standing in it. Which choice feels a little more like me?",
      "Say yes",
      "I type “I’d love to.” I’m surprised by how simple that sounds. The toast is still warm.",
      "Leave some space",
      "I send a kind, short no. I spread butter all the way to the corners of my toast and enjoy the time I’ve just given myself.",
      "Pause for a moment before agreeing to the next thing someone asks.",
    ),
    alternative(
      "A very ordinary ending",
      "The sky outside has gone that particular shade of blue that lasts about ten minutes. I’m putting the day away, one cup and one book at a time. “" +
        focus +
        "” used to be on every wish list I wrote. Now it’s woven through the day I just had. I replay the best ten seconds.",
      "Stay with the sound",
      "I can hear it again. I close my eyes until the sound in my head meets the sounds coming through the open window.",
      "Remember how I felt",
      "I notice the way I was standing in that moment and try it again, here in the quiet room. I like the way it feels.",
      "Notice one ordinary moment that you hope will still be part of your future.",
    ),
  ];
}
