"use strict";
// Each scene starts with a situation and a thought. Both choices get their own outcome.
function moment(title, scene, thought, a, one, b, two, action) {
  return {
    title,
    scene,
    thought,
    choices: [
      { label: a, end: one },
      { label: b, end: two },
    ],
    action,
  };
}
function theme(goal, belief, scenes) {
  return { goal, belief, scenes };
}
const motifs = [
  theme(
    "Charisma",
    "I’m comfortable starting conversations, even when I don’t know anyone yet.",
    [
      moment(
        "I only know the host",
        "I’m at a friend’s birthday dinner. My friend is busy greeting people and the person next to me is looking through the menu.",
        "I’d rather start talking now than spend the next ten minutes looking at my phone.",
        "Ask how they know my friend",
        "“How do you know each other?” They tell me they used to work together. I ask what my friend was like as a colleague.",
        "Ask about the food",
        "“Have you been here before? I can’t decide what to order.” They recommend two dishes and we agree to share both.",
        "Next time you’re beside someone new, ask about something you have in common.",
      ),
      moment(
        "Joining the conversation",
        "A few people are talking about a show I just finished. I’ve got a completely different opinion about the ending.",
        "I actually liked it. I’m curious why they didn’t.",
        "Share my take",
        "“I liked that she left. I’d have done the same.” Someone asks why, and I tell them.",
        "Ask what they expected",
        "“How did you want it to end?” Two people start answering at once. I get to hear both versions.",
        "Say what you actually think about something small.",
      ),
      moment(
        "Someone’s been left out",
        "I’m catching up with friends when I notice the person who just joined us hasn’t said much. We’re all talking about a trip they didn’t come on.",
        "They probably have no idea who we’re talking about.",
        "Fill them in",
        "I explain who we mean and why the story came up. They laugh and tell us something similar happened to them.",
        "Change the subject",
        "“Didn’t you just get back from a trip too?” I ask. They pull out their phone to show us where they went.",
        "Bring someone into a conversation with a question they can answer.",
      ),
    ],
  ),
  theme(
    "Financial freedom",
    "I have enough for my regular expenses and savings. I can spend money on things I enjoy.",
    [
      moment(
        "An unexpected repair",
        "My washing machine needs fixing. I’ve got the quote and I can cover it from my repair fund without changing my plans for the month.",
        "I’m glad I put that money aside. Now I just need to decide when to get it fixed.",
        "Book the repair",
        "I take the first appointment that works for me and get back to my day.",
        "Check the warranty",
        "I find the receipt and call to find out what’s covered before I book.",
        "Check the facts about one expense you’ve been worrying about.",
      ),
      moment(
        "A weekend away",
        "My friends suggest a short trip. I check the dates and my travel budget. I can afford either of the two places they’ve shortlisted.",
        "Which one would I actually enjoy?",
        "Choose the central hotel",
        "I tell them I’d like to stay near the places we want to visit. We can walk to dinner.",
        "Choose the quieter one",
        "I vote for the smaller place with a pool. I’d love a day with nothing planned.",
        "Name one thing you value enough to budget for.",
      ),
      moment(
        "Payday",
        "My bills are paid and my savings transfer has gone through. There’s money left for something I’ve wanted to do for a while.",
        "I check the price of the cooking class I’ve been looking at for months. It fits my budget.",
        "Try one session",
        "I book the Saturday class. I can decide afterwards if I want to keep going.",
        "Invite a friend",
        "I send my friend the schedule. We find an evening that works for both of us.",
        "Look up the real cost of something you’ve been putting off.",
      ),
    ],
  ),
  theme(
    "A home I love",
    "I live somewhere that suits the way I actually spend my time. I enjoy coming home.",
    [
      moment(
        "Having people over",
        "Two friends ask where we should meet on Friday. I have enough space for everyone to sit comfortably, and I’d rather stay in.",
        "We could just come to mine.",
        "Offer to host dinner",
        "“Come over at seven. We can order in.” They start sending restaurant options.",
        "Plan a film night",
        "I offer my place and send them two film options. One friend volunteers to bring snacks.",
        "Make one spot in your home comfortable for how you use it.",
      ),
      moment(
        "A room I actually use",
        "I’ve got a spare corner by the window. I was going to put a shelf there, but I spend most evenings reading on the sofa with a lamp that’s too far away.",
        "I could make this my reading spot.",
        "Move the chair",
        "I move my favourite chair over and sit down with a book to see how it feels.",
        "Try the lamp first",
        "I move the lamp next to the sofa. That’s better. I’ll leave the corner empty for now.",
        "Move one thing that makes a daily routine easier.",
      ),
      moment(
        "Getting home late",
        "I get home after a long day. My keys go on the hook, my shoes go by the door and I know exactly where everything is.",
        "I’m so glad I made this place easy to live in.",
        "Settle in for dinner",
        "I heat up leftovers and sit at the table with a show I’ve been saving.",
        "Get comfortable first",
        "I change into my favourite clothes and put my phone on charge in the other room.",
        "Give one thing you often lose a regular place.",
      ),
    ],
  ),
  theme(
    "A loving partner",
    "My partner and I can tell each other what we need. I feel cared for in everyday ways.",
    [
      moment(
        "A rough day",
        "I’ve just got home. My partner notices I’m quieter than usual and asks, “Do you want to talk about it or do you need a bit of time?”",
        "I’m glad they asked. I know what would help.",
        "Ask them to listen",
        "“Can I tell you what happened? I don’t need advice yet.” They put their phone down and sit with me.",
        "Ask for a little time",
        "“Can I have twenty minutes first?” Later, I go find them and tell them how my day went.",
        "When someone offers support, tell them what would actually help.",
      ),
      moment(
        "Making weekend plans",
        "My partner wants to see friends on Saturday. I was hoping we’d have some time together because we’ve barely seen each other this week.",
        "I can say I miss them.",
        "Ask for breakfast together",
        "“Can we go for breakfast, just us?” We pick a place we both like.",
        "Plan a night in",
        "“I’d love a night together this weekend. How’s Sunday?” We agree to keep it free.",
        "Make a specific invitation instead of hoping someone guesses.",
      ),
      moment(
        "I’ve got good news",
        "Something I’ve worked on for months has finally gone well. My partner picks up on the second ring. “How did it go?”",
        "I want to tell them every detail.",
        "Tell the whole story",
        "They listen, then ask about the part I was most nervous about. They remembered.",
        "Celebrate together",
        "“Can we do something after work?” We decide to go back to the place we had our first date.",
        "Share one small win with someone you trust.",
      ),
    ],
  ),
  theme(
    "A slim, healthy body",
    "I feel comfortable in my clothes and enjoy taking care of myself.",
    [
      moment(
        "Getting dressed",
        "I’m meeting friends for lunch. I’ve got two outfits I like and both fit comfortably. I’ve still got ten minutes before I need to leave.",
        "What do I feel like wearing today?",
        "Wear the brighter one",
        "I put it on and head out early. I’m looking forward to seeing everyone.",
        "Pick the comfortable favourite",
        "I choose the one I can walk around in all afternoon and text my friends that I’m on my way.",
        "Pick something that fits comfortably today.",
      ),
      moment(
        "A group photo",
        "Someone asks if we can take a group photo before we leave. I’ve had a good time and I’d like to be in it too.",
        "I want a copy of this one.",
        "Join my friends",
        "I put my arm around a friend. We start laughing just as the photo is taken.",
        "Set a timer",
        "I prop up my phone so everyone can be in the picture, including the friend who usually takes it.",
        "Notice what you enjoyed about a recent day with other people.",
      ),
      moment(
        "A free evening",
        "I’ve got time to move a little before dinner. I check how I’m feeling after a busy day.",
        "What would feel good right now?",
        "Take a short walk",
        "I put on a podcast and take the route I like through the neighbourhood.",
        "Stay in and stretch",
        "I play a favourite song and stretch for as long as it feels comfortable.",
        "Choose movement or rest based on how you feel today.",
      ),
    ],
  ),
  theme(
    "Self-trust",
    "I make my own decisions and I’m comfortable changing my mind.",
    [
      moment(
        "Everyone has an opinion",
        "I’m deciding whether to take a weekend class. One friend says it’s a waste of time. Another thinks I should sign up. I’ve already checked the cost and dates.",
        "Do I actually want to spend my Saturdays doing this?",
        "Give it a try",
        "I book a trial session so I can decide from experience.",
        "Keep my weekends free",
        "I decide to pass. I don’t ask another friend to talk me into it.",
        "Make one small decision before asking for advice.",
      ),
      moment(
        "I’ve changed my mind",
        "I said I could help organise an event. Now that I know how much work it involves, I can’t manage all of it.",
        "I’d rather be clear now than let people down later.",
        "Offer a smaller role",
        "“I can handle the invites. Can someone else take care of the venue?”",
        "Step back",
        "“I’ve looked at my week and I can’t take this on. I wanted to let you know early.”",
        "Check your schedule before saying yes.",
      ),
      moment(
        "A different opinion",
        "Everyone else seems happy with the plan. I’ve noticed the dates overlap with another commitment.",
        "I might be missing something. I’ll ask.",
        "Bring it up now",
        "“Have we checked those dates? I think there’s a clash.” We pull up the calendar together.",
        "Check my calendar",
        "I confirm the dates and send the group two alternatives I can make.",
        "Ask about one detail you’re unsure of.",
      ),
    ],
  ),
  theme(
    "My own business",
    "I run a business that pays me well. I choose which work I take on.",
    [
      moment(
        "Someone asks for a discount",
        "A potential customer likes what I offer but asks if I can lower the price. I know my costs and I have enough work booked this month.",
        "I can stick to my price and still be helpful.",
        "Keep the original price",
        "“That’s my price for everything we discussed. I’m happy to talk through what’s included.”",
        "Offer a smaller option",
        "“What’s most important to you? I can suggest a simpler option that costs less.”",
        "Practise stating a price or a boundary without apologising.",
      ),
      moment(
        "A previous customer comes back",
        "A customer asks if I can do more work for them. They want it next week, when I’m already fully booked.",
        "I’d like to work with them again. What can I actually promise?",
        "Offer the next opening",
        "I give them my earliest available date. They check their schedule and we agree on a time.",
        "Ask about the deadline",
        "I ask which part is urgent. It turns out they only need an estimate by Friday.",
        "Ask about timing before saying yes to extra work.",
      ),
      moment(
        "A day off",
        "I’m taking Friday off. A customer sends a question that can wait until Monday.",
        "I already told them when I’d be back.",
        "Leave it for Monday",
        "I close the app and go back to my plans. The message is there when I start work again.",
        "Schedule a reminder",
        "I add a task for Monday morning so I don’t have to keep reminding myself.",
        "Choose when you’ll deal with one non-urgent request.",
      ),
    ],
  ),
  theme(
    "Time freedom",
    "I have time for the things I care about, even on weekdays.",
    [
      moment(
        "A free afternoon",
        "I finish everything I planned to do by two. A friend who lives nearby asks if I’m free.",
        "I’ve got time. Do I feel like company?",
        "Meet up",
        "We agree to meet for an hour. I leave my laptop at home.",
        "Keep the afternoon free",
        "“I’m going to have a quiet afternoon. Are you around tomorrow?” I get back to my book.",
        "Keep a short break free of errands.",
      ),
      moment(
        "Picking a time",
        "Someone asks when I’m free for a call. I’ve got an open morning and two calls already planned for the afternoon.",
        "I like having a whole morning to myself.",
        "Group the calls",
        "I offer a time after the other calls and keep the morning clear.",
        "Ask for the question",
        "“What did you want to go over?” We sort it out in two messages.",
        "Offer a time that works well for you.",
      ),
      moment(
        "An evening to myself",
        "I’m done for the day. The laundry can wait and I don’t have to get up early tomorrow.",
        "I can finally start that series everyone keeps talking about.",
        "Watch an episode",
        "I settle in and watch the first episode without checking my messages.",
        "Call a friend first",
        "I ring the friend who recommended it. We end up talking for an hour.",
        "Make time for one thing you’ve been looking forward to.",
      ),
    ],
  ),
  theme(
    "Travel",
    "I get to visit new places and plan trips at a pace I enjoy.",
    [
      moment(
        "A day with no bookings",
        "I’m in a city I’ve wanted to visit for years. I’ve already seen the main sights and have a whole day left.",
        "What would I do here if I lived here?",
        "Explore a neighbourhood",
        "I take the train a few stops and find a busy place for lunch near the station.",
        "Go back somewhere I liked",
        "I go back to the market I rushed through yesterday. This time I have time to look around.",
        "Pick one place nearby you’d like to explore.",
      ),
      moment(
        "Choosing a trip",
        "I have time off next month. I’ve narrowed the trip down to a city break or a few days by the sea. Both fit my budget.",
        "How do I want to feel when I get back?",
        "Plan a city break",
        "I choose the city and make a short list of things I’d be sorry to miss.",
        "Book a quiet stay",
        "I choose the coast and leave most of the trip unplanned.",
        "Decide what matters most on your next day off.",
      ),
      moment(
        "It’s raining",
        "I planned to spend the day outside but the forecast says heavy rain until four. I’ve got another day here tomorrow.",
        "I can move a few things around.",
        "Find something indoors",
        "I check the local listings and find a museum with an exhibition I’d like.",
        "Take the morning off",
        "I have a late breakfast and move my walk to tomorrow.",
        "Let one plan change if it no longer makes sense.",
      ),
    ],
  ),
  theme(
    "Close friendships",
    "I have friends I can call for ordinary things as well as the big stuff.",
    [
      moment(
        "We keep saying we’ll meet",
        "A friend sends me a photo from the last time we met. We both thought it was a few weeks ago. It’s been three months.",
        "I miss them. I’ll suggest an actual time.",
        "Offer two dates",
        "“Lunch on Saturday or dinner next Thursday?” They pick Thursday and we put it in our calendars.",
        "Ask for a call",
        "“Are you free for a quick catch-up now?” We talk while we both get dinner ready.",
        "Offer someone a specific time to catch up.",
      ),
      moment(
        "I need a hand",
        "I’m moving a heavy table this weekend. A friend has offered to help and I know it’ll be easier with two of us.",
        "I’d be happy to help them if they asked.",
        "Accept the offer",
        "“Yes please. Is ten okay?” We finish in a few minutes and have breakfast together.",
        "Find a better time",
        "They’re busy on Saturday, so we move it to Sunday. There’s no rush.",
        "Accept a small offer of help if you want it.",
      ),
      moment(
        "A friend cancels",
        "My friend has had a hard week and cancels dinner. They ask if we can do something less tiring.",
        "I just want to spend time together.",
        "Suggest a call",
        "We chat for half an hour from our own sofas.",
        "Offer another day",
        "We agree to try again when they’ve had some rest. I send a message the next day to see how they are.",
        "Offer someone an easy way to stay in touch.",
      ),
    ],
  ),
  theme("Inner peace", "I can relax even when I still have things to do.", [
    moment(
      "Still waiting for a reply",
      "I sent a message an hour ago and I’ve checked my phone four times. There’s nothing else I need to send.",
      "I don’t know what’s taking them so long. I can leave it for now.",
      "Put my phone away",
      "I leave it in the other room while I finish lunch.",
      "Set a time to check",
      "I decide to look again after my next appointment and get back to what I was doing.",
      "Choose when you’ll next check for a reply.",
    ),
    moment(
      "A mistake I keep replaying",
      "I mixed up two names earlier. I corrected myself and the conversation carried on. Now I’m thinking about it again.",
      "If someone else did that, I’d have forgotten by now.",
      "Check what actually happened",
      "I remember that we spent the next ten minutes talking normally. I’ve already apologised.",
      "Go back to my evening",
      "I let the thought pass and put on the next episode of my show.",
      "Ask yourself whether the situation still needs anything from you.",
    ),
    moment(
      "A busy tomorrow",
      "I’m getting ready for bed and thinking about everything I have to do tomorrow. I know what time I need to start.",
      "What would help me switch off?",
      "Write down the first task",
      "I make a short note so I won’t have to remember it in the morning.",
      "Set things out",
      "I put what I need by the door and leave the rest for tomorrow.",
      "Pick one thing you can leave until tomorrow.",
    ),
  ]),
  theme(
    "A creative life",
    "I make time for creative work and share it when I’m ready.",
    [
      moment(
        "Sharing a first draft",
        "I’ve finished the first version of a project. A friend who’s been following it asks if they can see it.",
        "I’d like feedback on one part I’m still unsure about.",
        "Ask a specific question",
        "“Could you tell me which part caught your attention first?” Their answer helps me decide what to keep.",
        "Show a small section",
        "I share the part I’m happiest with and explain what I want to try next.",
        "Ask for feedback on one specific thing.",
      ),
      moment(
        "I’ve got half an hour",
        "I’ve set aside time for a project. I open my notes and find three ideas I’d like to try.",
        "Which one sounds fun right now?",
        "Try the easiest idea",
        "I get a rough version finished before the half hour is up.",
        "Try the unfamiliar one",
        "I test a technique I’ve never used before and make a note of what worked.",
        "Give yourself ten minutes to try an idea.",
      ),
      moment(
        "Deciding when to stop",
        "I’ve changed the same detail three times. I’m starting to like the original version best.",
        "I need to see this again tomorrow.",
        "Save both versions",
        "I put both versions side by side. When I come back the next day, the choice is easy.",
        "Ask for a second opinion",
        "I show someone both options without telling them which I prefer. They spot something I missed.",
        "Save a draft before making another change.",
      ),
    ],
  ),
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
const followUps = {
  Charisma: [
    [
      "Meeting someone again",
      "I recognise someone from last week’s class. I remember what we talked about, but their name has slipped my mind.",
      "I’d like to say hi anyway.",
      "“Hi again! How did your interview go?”",
      "They give me an update and introduce me to their friend.",
      "“Remind me of your name?”",
      "We swap names again. They’d forgotten mine too.",
    ],
    [
      "Giving a compliment",
      "Someone has just given a presentation I really enjoyed. They’re packing up and I have time to say hello.",
      "What did I like about it?",
      "Mention the example I liked",
      "“The story about your first job made a lot of sense to me.” We compare first jobs for a minute.",
      "Ask about their work",
      "“How did you get into this?” They tell me where they started.",
    ],
    [
      "Ending a conversation",
      "I’ve enjoyed talking to someone at a party and I’m ready to leave.",
      "I’d like to talk to them again.",
      "Ask to stay in touch",
      "“Can we swap numbers? I’d love to hear how it goes.”",
      "Suggest meeting again",
      "“I’m coming back next week. Will I see you here?”",
    ],
  ],
  "Financial freedom": [
    [
      "A pay rise",
      "My income has gone up. I’ve covered the bills and I get to decide what to do with the extra.",
      "What would make the biggest difference to me?",
      "Save for a bigger goal",
      "I work out how much closer I’ll be in six months.",
      "Make weekdays easier",
      "I set aside some money for help with a chore I dislike.",
    ],
    [
      "An invitation",
      "Two friends suggest an expensive dinner. I can afford it, but I don’t especially like the place.",
      "I’d rather spend that money on something I enjoy.",
      "Suggest a different place",
      "I send them a menu I think we’d all like.",
      "Join them afterwards",
      "We agree to meet for dessert nearby.",
    ],
    [
      "A free Saturday",
      "I’m offered extra paid work this weekend. I’ve got enough set aside to take the day off.",
      "Do I want the extra work?",
      "Keep Saturday free",
      "I turn it down and keep my plans.",
      "Offer another date",
      "I ask if they still need help next week.",
    ],
  ],
  "A home I love": [
    [
      "Working from home",
      "I finally have room for a desk. I take video calls and I’d like a little privacy.",
      "Where will I be comfortable working?",
      "Face the window",
      "I check the light on a test call before moving everything.",
      "Try the spare room",
      "I close the door. It’s much quieter in here.",
    ],
    [
      "A visitor",
      "Someone I care about is coming to stay. I have space for them and want them to feel at home.",
      "What would help them settle in?",
      "Make space for their things",
      "I clear a drawer and leave a spare key out.",
      "Ask about breakfast",
      "I find out what they like and put it on my shopping list.",
    ],
    [
      "A favourite photo",
      "I’ve printed a photo that always makes me smile. I’m deciding where to put it.",
      "Where will I see it most often?",
      "Put it by the door",
      "It’s the first thing I see when I get home.",
      "Keep it near my bed",
      "I see it when I reach over to set my alarm.",
    ],
  ],
  "A loving partner": [
    [
      "Running late",
      "My partner texts to say they’ll be late for dinner. I’m hungry and we’d planned to eat together.",
      "I can tell them what works for me.",
      "Start dinner now",
      "“I’ll eat now and sit with you when you get in.”",
      "Ask when they’ll arrive",
      "They’re ten minutes away, so I wait and we eat together.",
    ],
    [
      "We disagree",
      "My partner and I disagree about holiday plans. We’ve both started repeating ourselves.",
      "I want to understand what they care about.",
      "Ask about their priority",
      "“What’s the one thing you’d hate to miss?” We start there.",
      "Suggest a break",
      "We take a walk and come back to the conversation later.",
    ],
    [
      "A small surprise",
      "My partner has taken care of an errand I was dreading. I want them to know I noticed.",
      "That’s made my day a lot easier.",
      "Thank them directly",
      "“I was really putting that off. Thanks for doing it.”",
      "Offer a hand",
      "“You’ve saved me so much time. Can I take care of dinner?”",
    ],
  ],
  "A slim, healthy body": [
    [
      "Trying something new",
      "A friend invites me to a beginner dance class. I’m interested, but I’ve never done it before.",
      "I’m allowed to be a beginner.",
      "Go together",
      "We get a few steps wrong and keep going.",
      "Ask about the class",
      "I check what the session involves and choose a pace that suits me.",
    ],
    [
      "A favourite pair of jeans",
      "I like how these jeans look, but they’re uncomfortable when I sit down.",
      "I want clothes that feel good all day.",
      "Try another fit",
      "I sit down in the next pair before deciding.",
      "Wear something else",
      "I choose something I already know I feel good in.",
    ],
    [
      "An unhelpful comment",
      "Someone comments on my body. I don’t want to make my appearance the topic of conversation.",
      "I can change the subject.",
      "Say that directly",
      "“I’d rather we didn’t talk about my body.”",
      "Move on",
      "“Anyway, how was your weekend?” We start talking about their trip.",
    ],
  ],
  "Self-trust": [
    [
      "A recommendation",
      "A friend recommends a course they loved. I’m unsure it covers what I want to learn.",
      "What do I want to get out of it?",
      "Read the outline",
      "I find the topic I was hoping for and check how much time it gets.",
      "Ask the teacher",
      "I send a question about what I’ll be able to do by the end.",
    ],
    [
      "Choosing where to eat",
      "I’m asked where I’d like to go for dinner. I usually say anywhere. Today I have a preference.",
      "I’d actually love noodles.",
      "Suggest a place",
      "I name the place I like and ask if that works for everyone.",
      "Suggest the food",
      "“How about noodles?” Someone knows a new place nearby.",
    ],
    [
      "A second opinion",
      "I’ve already made a decision and I’m about to ask a third person what they think.",
      "Is there anything I still need to know?",
      "Check one detail",
      "I verify the only thing I was unsure about.",
      "Stick with my choice",
      "I close the chat and get on with my plan.",
    ],
  ],
  "My own business": [
    [
      "A new enquiry",
      "Someone asks what my business does. I have a minute to explain.",
      "What would be useful to them?",
      "Ask what they need",
      "I find out what they’re looking for and explain where I can help.",
      "Give an example",
      "I describe one problem I recently solved for a customer.",
    ],
    [
      "A late payment",
      "A customer’s payment was due last week. My business has enough cash to cover the delay, but I want to sort it out.",
      "A polite reminder is reasonable.",
      "Send a reminder",
      "“Could you confirm when we can expect payment?” I attach the invoice.",
      "Check with their team",
      "I ask who handles payments and get the right contact.",
    ],
    [
      "An opportunity",
      "I’m asked to take part in an event for free. My calendar is full and the organiser wants an answer today.",
      "What would make this worth my time?",
      "Ask about a fee",
      "“Do you have a budget for this?” I wait for their answer before deciding.",
      "Decline the invitation",
      "I thank them and keep the day for work I’ve already committed to.",
    ],
  ],
  "Time freedom": [
    [
      "A weekday appointment",
      "I can choose my own hours now. The only appointment available this week is at noon.",
      "I can plan around that.",
      "Book the noon slot",
      "I leave enough time to get there without rushing.",
      "Take the afternoon off",
      "I finish my work early and plan lunch nearby afterwards.",
    ],
    [
      "An empty Sunday",
      "I’ve kept Sunday free and a few errands have come up. None is urgent.",
      "How much of my day do I want to spend on this?",
      "Do one errand",
      "I finish the nearest one and go home.",
      "Group them for later",
      "I save them for a day when I’ll already be in the area.",
    ],
    [
      "An early finish",
      "I finish a task an hour ahead of schedule. I could start tomorrow’s work now.",
      "I’d like to use the hour for myself.",
      "Go outside",
      "I take a walk while it’s still light.",
      "Call someone",
      "I finally have time for a proper conversation.",
    ],
  ],
  Travel: [
    [
      "Packing for a trip",
      "I’m away for three nights and deciding how much to take.",
      "What do I actually use when I travel?",
      "Pack light",
      "I choose clothes I can wear more than once and fit everything into one bag.",
      "Plan for comfort",
      "I make room for the shoes I know I can walk in all day.",
    ],
    [
      "A local recommendation",
      "I ask someone at my hotel where they usually go for dinner. They suggest a place I haven’t heard of.",
      "It sounds good. How do I get there?",
      "Ask for directions",
      "They show me the route on a map.",
      "Check the menu first",
      "I find a dish I’ve been wanting to try.",
    ],
    [
      "A day trip",
      "I’ve got time for one day trip before I go home. Two nearby towns look interesting.",
      "What would I regret missing?",
      "Choose the closer town",
      "I spend less time on the train and have a long lunch.",
      "Choose the one further away",
      "I take the early train and get to see the place I’ve been reading about.",
    ],
  ],
  "Close friendships": [
    [
      "Good news",
      "My friend tells me they got a job they really wanted.",
      "I remember how much work they put into this.",
      "Give them a call",
      "I ask how they found out and hear the whole story.",
      "Offer to celebrate",
      "We pick a day to meet before they start.",
    ],
    [
      "A misunderstanding",
      "I made a joke that upset a friend. They tell me privately after we get home.",
      "I’m glad they told me. I want to make it right.",
      "Apologise",
      "“I’m sorry I said that. I can see why it hurt.”",
      "Ask to talk",
      "“I’m sorry. Can I call you? I’d like to understand.”",
    ],
    [
      "A regular catch-up",
      "We enjoy seeing each other but it takes weeks to agree on dates.",
      "Maybe a regular plan would be easier.",
      "Suggest a monthly lunch",
      "We put the first Saturday of the month in our calendars.",
      "Start a weekly walk",
      "We pick a route near both of us and try it this week.",
    ],
  ],
  "Inner peace": [
    [
      "Plans change",
      "A train delay means I’ll be late. I’ve already told the person I’m meeting.",
      "I’ve done what I can for now.",
      "Listen to something",
      "I put on a podcast while I wait.",
      "Check the next update time",
      "I set a reminder so I can stop refreshing the timetable.",
    ],
    [
      "Too many notifications",
      "My phone keeps buzzing while I’m trying to enjoy dinner. None of the messages is urgent.",
      "I can reply later.",
      "Mute the group chat",
      "I finish eating before I check the conversation.",
      "Put the phone away",
      "I leave it charging and go back to dinner.",
    ],
    [
      "An awkward email",
      "An email sounds a bit abrupt. I’m tempted to reply immediately.",
      "I’m not sure how they meant it.",
      "Read it again later",
      "After a break I can see the one question I need to answer.",
      "Ask what they meant",
      "I send a short question instead of guessing.",
    ],
  ],
  "A creative life": [
    [
      "An idea on the go",
      "I have an idea while I’m out. I won’t be able to work on it until tonight.",
      "What do I need to remember?",
      "Record a voice note",
      "I describe the idea the way I’d explain it to a friend.",
      "Make a quick sketch",
      "I draw the part I’m most likely to forget.",
    ],
    [
      "An invitation to share",
      "A local group is inviting people to bring something they’ve made. I have two pieces I could show.",
      "What do I want to talk about?",
      "Bring a finished piece",
      "I tell the group how I made it and answer questions.",
      "Bring work in progress",
      "I show them where I got stuck and ask what they’d try next.",
    ],
    [
      "A project stalls",
      "I’m halfway through a project and the original idea isn’t working.",
      "Which part do I still like?",
      "Keep the best part",
      "I start a simpler version around the one part I love.",
      "Try a different approach",
      "I give myself a few minutes to try something completely different.",
    ],
  ],
};
for (const m of motifs) {
  for (const row of followUps[m.goal]) {
    m.scenes.push(
      moment(
        ...row,
        "Think of a similar situation in your own day. Which option would you feel comfortable trying?",
      ),
    );
  }
}

// Plain-language examples used when the app is offline or the owner allowance runs out.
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
function blueprint(p) {
  const habits = p.goals.map(themeFor).filter(Boolean);
  const extra = p.goals.filter((g) => !themeFor(g));
  const [tone, friction] = tones[p.vibe] || tones.Calm;
  return {
    bio: [
      tone,
      ...habits.map((m) => m.belief),
      ...extra.map((g) => "One thing I want in my life is “" + g + "”."),
    ].join(" "),
    ordinary:
      p.ordinaryAnswer ||
      habits
        .slice(0, 2)
        .map((m) => days[motifs.indexOf(m)])
        .join(" ") ||
      "I make time in my day for what matters to me.",
    friction: p.frictionAnswer || friction,
  };
}
const dayNumber = () => Math.floor(Date.parse(day()) / 86400000);
function morningFor(p) {
  const n = dayNumber(),
    goal = p.goals[n % p.goals.length],
    m = themeFor(goal);
  const index = Math.floor(n / p.goals.length),
    scene = m?.scenes[index % m.scenes.length];
  const openers = [
    "I’ve got a minute before I start my day. I put my feet on the floor and let my hands relax. I think about what a normal day in this life feels like.",
    "I pause before picking up my phone. I can hear a few sounds around me. I let myself wake up properly and think about the day ahead.",
    "I sit up, take a slow breath and stretch my shoulders. I think about an ordinary moment I used to wish for and what I do now that it’s part of my life.",
  ];
  const endings = [
    "I notice how I’m sitting and how I’d speak. I try saying that thought again at my own pace. I can bring the same feeling into the next conversation I have today.",
    "I take a few seconds to picture what happens next. How am I standing? What do I say to myself once it’s over? I try that same tone of voice now.",
    "I stay here for one more breath. I think of one moment coming up today when I could respond in a similar way. I picture the first few seconds of it.",
  ];
  const part = scene
    ? scene.scene +
      " " +
      scene.thought +
      " " +
      scene.choices[Math.floor(index / m.scenes.length) % 2].end
    : "I picture a moment when “" +
      goal +
      "” is part of my everyday life. Where am I? What am I doing? I let myself imagine what I can hear and who else is there. What would feel easy now?";
  const cue =
    {
      Calm: "I loosen my jaw and give myself time to finish the thought.",
      Grounded: "I feel my feet against the floor and let my breathing settle.",
      Bold: "I sit up a little taller. I hear how clearly I can say what I mean.",
      Warm: "I let my shoulders relax. My voice sounds kind and familiar.",
      Playful:
        "I smile a little. I can try things without worrying about getting them right.",
    }[p.vibe] || tones.Calm[1];
  const personal = p.ordinary
    .trim()
    .split(/(?<=[.!?])\s+/)[0]
    .split(/\s+/)
    .slice(0, 26)
    .join(" ");
  const anchor = personal
    ? personal.endsWith(".") || personal.endsWith("!") || personal.endsWith("?")
      ? personal
      : personal + "."
    : "";
  return {
    title: scene?.title || goal,
    body: [
      openers[n % 3] + " " + anchor,
      "I picture one moment from this life. " + part,
      cue + " " + endings[index % 3],
    ].join("\n\n"),
  };
}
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
