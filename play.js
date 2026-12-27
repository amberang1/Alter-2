// Each choice pairs a character's private reaction with a small real-world experiment.
// A leading ~ marks a habit the player can put down for a while.
const cast = {
  unbothered: {
    motto: 'I can be the quiet one in the room.',
    intro:
      'I’ll get something to drink first. Oh, there’s a seat by the window. Lovely. I used to walk into these things trying to work out who I should impress. Today I’d quite like to find out where that woman got her earrings. And if we have nothing else to say after that, well, I still like her earrings.',
    off: [
      'For one conversation, let a pause last as long as it lasts.',
      'Take the next hour off from rehearsing conversations that haven’t happened.',
      'Leave one harmless preference unexplained. Including the fact that you want to go home.',
    ],
    scenes: [
      [
        'Everyone seems to know each other. You’ve just walked in. What’s your move?',
        [
          'Find the other quiet person.',
          'There are two of us admiring the same plant. ‘Do you know anyone here?’ seems like a perfectly good start.',
          'Ask someone one question you genuinely want answered. You’re excused from being interesting.',
        ],
        [
          'Head straight for the snacks.',
          'I came for the conversation. I’m staying for this tiny potato. Someone else agrees and now we’re talking.',
          '~At your next gathering, give yourself five minutes to settle in before you try to make conversation.',
        ],
        [
          'Take the seat with a view.',
          'I like this seat. I can see the whole room and the moon. Nobody has asked for my opening remarks.',
          '~Let someone else fill the next silence. You can finish your drink.',
        ],
      ],
      [
        'You sent a message three hours ago. They’ve read it. Now what?',
        [
          'Decide what’s for dinner.',
          'I’ve got six eggs and a very good chilli oil. This is a much more interesting puzzle.',
          '~Give the next ten minutes to something you can taste instead of checking a read receipt.',
        ],
        [
          'Reread it once.',
          'It says ‘See you Thursday.’ A bold piece of writing. I stand by it.',
          '~Let one perfectly clear message go without a second explanation.',
        ],
        [
          'Check whether I actually need an answer.',
          'I need a headcount by Friday. It’s Tuesday. I can put this down.',
          'Choose when you really need a reply. Follow up then if you still need it.',
        ],
      ],
      [
        'Someone asks what you did this weekend. You barely left the house.',
        [
          '‘Very little. It was lovely.’',
          'I’ve never seen anyone look so jealous of a sofa.',
          'Tell someone about one ordinary thing you enjoyed without dressing it up.',
        ],
        [
          'Give a review of my nap.',
          'Exceptional pillow. Neighbour’s drill cost it a star.',
          'Give something gloriously mundane a very serious review.',
        ],
        [
          'Ask about theirs.',
          'They went camping. I’m now even happier with my weekend.',
          '~Let a good story stand without finding one of your own to match.',
        ],
      ],
      [
        'A colleague replies ‘Fine.’ Just that. Including the full stop.',
        [
          'Take it literally.',
          'Fine. Excellent. That makes two of us who can use punctuation.',
          '~Read one routine message for its actual request. Skip the imaginary director’s commentary.',
        ],
        [
          'Ask one clear question.',
          '‘Are we good to send this?’ There. Much quicker than asking three friends to interpret a full stop.',
          'Ask for the one detail that would let you move forward.',
        ],
        [
          'Go back to my lunch.',
          'My noodles are getting cold. The full stop can wait.',
          '~Take the next few bites without composing a reply in your head.',
        ],
      ],
    ],
  },
  free: {
    motto: 'I have time for things that go nowhere.',
    intro:
      'The café’s almost empty. I can have the table by the tree. The invoice is paid, I’ve got the call at two, and the rest of the page in my diary is blank. I think I’ll leave it like that. Mum mentioned a little place with a garden. I’ll see if she’s free. If she isn’t, I’ve still got half a book in my bag.',
    off: [
      'For fifteen minutes, retire from figuring out your entire financial future.',
      'Leave a small gap in your day unclaimed, even by a useful podcast.',
      'Let a hobby stay a hobby for its next outing. No pricing, posting or planning.',
    ],
    scenes: [
      [
        'A meeting disappears. You’ve got an unexpected hour all to yourself.',
        [
          'Take breakfast extremely seriously.',
          'Real plate. Good mug. I’ve even cut the fruit on a diagonal. Ridiculous how much I like it.',
          'Give your next snack the presentation it would get at a very small hotel.',
        ],
        [
          'Get lost in a bookshop.',
          'I’m three pages into a book about a lighthouse. I have no practical use for this information. Wonderful.',
          '~Spend ten minutes following an interest with absolutely no commercial potential.',
        ],
        [
          'Keep working on the interesting bit.',
          'I’d forgotten how much I like making the first rough version when nobody’s waiting for it.',
          'Pick one part of today’s work you’d do out of curiosity. Give it ten uninterrupted minutes.',
        ],
      ],
      [
        'You’re halfway home when the rain starts. There’s a little café on the corner.',
        [
          'Watch from the doorway.',
          'The whole pavement looks like a painting. I can give it another minute.',
          'Spend a spare minute looking out of a window without checking anything.',
        ],
        [
          'Call Mum.',
          'She’s telling me, in detail, about a mango. I’m glad I’ve got time for the long version.',
          'Ask someone you love for the long version of an ordinary story.',
        ],
        [
          'Take the scenic bus.',
          'That balcony has a lemon tree on it. How have I never noticed?',
          '~On a familiar journey, take five minutes off from optimising the route.',
        ],
      ],
      [
        'You love making pottery. A friend says you should open a shop.',
        [
          '‘I like having wonky bowls.’',
          'There’s no returns department in my kitchen. Just as well.',
          'Keep the next thing you make for yourself, imperfections included.',
        ],
        [
          'Make one as a gift.',
          'I know exactly who needs a bowl with a slightly alarming duck on it.',
          'Think of someone who’d enjoy a tiny thing you already know how to make.',
        ],
        [
          'Think about it next month.',
          'It’s a nice idea. It’s also a very nice afternoon. The afternoon wins.',
          '~Write down a non-urgent idea once and leave the business plan for another day.',
        ],
      ],
      [
        'Dinner is on the table. Your phone lights up with a new opportunity.',
        [
          'Finish the soup.',
          'There are very few offers that expire before the soup gets cold.',
          '~Finish one meal before opening a non-urgent work message.',
        ],
        [
          'Check the dates first.',
          'It pays well. It would also cost me every Thursday with Mum. That belongs in the calculation.',
          'Name one thing a new commitment would displace before saying yes.',
        ],
        [
          'Ask for a smaller role.',
          'I like the project. I like my Fridays slightly more.',
          'Ask whether one optional commitment can be shorter.',
        ],
      ],
    ],
  },
  founder: {
    motto: 'I can make one useful decision and leave the rest alone.',
    intro:
      'Jamie’s put the samples by the window. I still love opening these boxes. The last time we had a problem with a colour, six of us spent a week replying to one another. Today I’m going to take the two samples outside, choose one in daylight, and let the team have the afternoon back. I’ve got a very good feeling about the green.',
    off: [
      'Take the next hour off from checking on a task someone else owns.',
      'Leave one harmless formatting detail alone until the actual decision is made.',
      'Skip one extra round of research on a tiny, reversible choice.',
    ],
    scenes: [
      [
        'Your work trip has a gap on Monday. The empty square is bothering you.',
        [
          'Book the one useful conversation.',
          'If we leave with a decision on the sample, that’s worth the trip. I know exactly who needs to be there.',
          'Write down one decision a meeting should make possible. Invite only the people it needs.',
        ],
        [
          'Protect the gap.',
          'I’ve had some of my best conversations on the way out of meetings. Hard to do that if I’m sprinting to the next one.',
          '~Leave a little breathing room between two commitments if you can.',
        ],
        [
          'Go look at the actual product.',
          'I’ll learn more in ten minutes by the shelf than in another hour of slides.',
          'Look at one thing through a customer’s eyes and jot down what surprises you.',
        ],
      ],
      [
        'Two samples. Four opinions. Everyone wants a decision before lunch.',
        [
          'Take them into daylight.',
          'Oh. One of them’s orange. That was easy.',
          'Change the setting of a small decision. Look at the actual thing where it’ll be used.',
        ],
        [
          'Ask who uses it most.',
          'The person who opens this box fifty times a day has a remarkably strong opinion about the lid.',
          'Ask the person closest to a problem what they’d change first.',
        ],
        [
          'Run a tiny test.',
          'One test, one afternoon. I’ve already learnt more than I did in the last three emails.',
          'Find the smallest reversible way to test a hunch.',
        ],
      ],
      [
        'The team has solved a problem a little differently from how you would.',
        [
          'Let it work.',
          'I’m admiring my own restraint. And the result is good.',
          '~Let somebody else’s perfectly workable method stand today.',
        ],
        [
          'Ask how they did it.',
          'That shortcut just saved us an hour. I’m stealing it.',
          'Ask someone to show you their quickest way of doing a familiar task.',
        ],
        [
          'Give them the credit.',
          'I love being able to say ‘That was all Jamie.’',
          'Name the person behind one small win out loud.',
        ],
      ],
      [
        'You’ve got ten tabs open and a decision you’ve been avoiding.',
        [
          'Write the decision in one line.',
          'Ah. I’m picking a box size. Somehow I’ve ended up reading about the history of paper.',
          'Reduce one stalled decision to a single sentence.',
        ],
        [
          'Choose a trial version.',
          'We can change it on Thursday. The box police have yet to visit.',
          'Give a reversible decision a review date and choose a first version.',
        ],
        [
          'Close nine tabs.',
          'Oh look. There’s the original question.',
          '~Pause the search for a better tool and spend five minutes with the one you have.',
        ],
      ],
    ],
  },
  lucky: {
    motto: 'There might be an option I haven’t spotted yet.',
    intro:
      'I’ve missed the bus. I can still get there in time if I take the train. Oh, the flower stall’s open on this side today. Those are the little white flowers I was trying to describe to Mum. I’ll ask what they’re called. I’ve walked past here for years and never once come down these stairs.',
    off: [
      'Give your first prediction about today ten minutes off.',
      'Let one small change of plan unfold before deciding whether it spoiled the day.',
      'For one errand, retire from trying to guess the answer before you ask.',
    ],
    scenes: [
      [
        'The café you came all this way for is closed. Where to?',
        [
          'Follow the smell of toast.',
          'A bakery down the lane sells exactly one sandwich. It’s excellent. I’m already plotting the return trip.',
          'Find one place on a familiar route you’ve never looked at properly.',
        ],
        [
          'Ask the florist next door.',
          'She says the place upstairs does the best noodles here. There’s an upstairs?',
          'Ask someone for their favourite local discovery.',
        ],
        [
          'Make it a picnic.',
          'I’ve got a bun in my bag. The bench comes with a very serious duck.',
          'Take a familiar snack somewhere slightly more interesting.',
        ],
      ],
      [
        'The class you wanted is full. The receptionist is about to hang up.',
        [
          'Ask about cancellations.',
          'There’s a list. I’m number two. I’ll take it.',
          'Ask about one alternative before ruling something out.',
        ],
        [
          'Find out what’s on next door.',
          'I came for ceramics and apparently I’m curious about printmaking.',
          'Look one shelf, room or category beyond your usual choice.',
        ],
        [
          'Keep the afternoon free.',
          'A surprise three hours. I know just the park.',
          '~Leave one gap unscheduled long enough for an idea to turn up.',
        ],
      ],
      [
        'You find an old postcard inside a second-hand book.',
        [
          'Look up the place.',
          'It’s a short train ride away. Well, there’s a Saturday idea.',
          'Look up one place or word you’ve been curious about.',
        ],
        [
          'Send someone a photo.',
          'My friend recognises the pier. Now I’m getting a very good story.',
          'Share one odd little discovery with someone who’d get it.',
        ],
        [
          'Leave it for the next reader.',
          'I’ll put it on exactly the right page. A tiny surprise for a stranger.',
          'Do one small, anonymous favour.',
        ],
      ],
      [
        'It starts to rain halfway through your walk.',
        [
          'Duck into the library.',
          'They’re setting up a free exhibition. I’m visitor number one.',
          'Notice a free thing happening nearby.',
        ],
        [
          'Watch it from shelter.',
          'A man’s put a tiny umbrella over his dog. This walk was worth it.',
          'Find one detail today that would make a good postcard.',
        ],
        [
          'Change course.',
          'I’ve never seen this street from this direction. There’s a whole garden behind the wall.',
          'Try a different safe way home if you have time.',
        ],
      ],
    ],
  },
  love: {
    motto: 'I can ask for what I want and give people room to answer.',
    intro:
      'I’ve got the place to myself till seven. Excellent. I’ll put on that album Alex doesn’t get, make a cup of tea and finish the bit of the book I’ve been saving. I’ve just thought of something funny to tell them. I’ll keep it for dinner. The story’s no good without the hand gestures.',
    off: [
      'Let a kind gesture land without working out how to repay it immediately.',
      'Give up trying to read someone’s mind for the next conversation.',
      'Take twenty minutes for something you like doing alone. No progress report required.',
    ],
    scenes: [
      [
        'You’ve got an evening to yourself. Nobody needs a thing. What’s first?',
        [
          'Play the album only I like.',
          'Every track. Including the nine-minute one with the flute.',
          'Play a song you love without worrying about anyone else’s taste.',
        ],
        [
          'Make a proper dinner for one.',
          'I’ve used the nice bowl and put the little lamp on. I’m excellent company.',
          'Give yourself one detail you’d normally reserve for a guest.',
        ],
        [
          'Send a very specific compliment.',
          '‘I still think about the time you picked all the raisins out for me.’ That’s the whole message.',
          'Tell somebody one tiny thing they did that stayed with you.',
        ],
      ],
      [
        'You’d love some company but you’re tempted to drop a hint.',
        [
          'Ask for a walk.',
          '‘Fancy ten minutes round the block?’ That was considerably easier than my elaborate plan involving a photo of the sunset.',
          'Ask directly for one small thing you’d enjoy.',
        ],
        [
          'Send a voice note.',
          'I laughed halfway through. I’m keeping that bit in.',
          '~Let one warm message go without polishing it.',
        ],
        [
          'Make plans for tomorrow.',
          'I can look forward to the coffee and still enjoy tonight.',
          'Suggest an actual time for something you keep meaning to do together.',
        ],
      ],
      [
        'Someone says something lovely about you. You’re about to deflect.',
        [
          'Just say thanks.',
          'Two words. Surprisingly pleasant.',
          '~Accept a compliment without a disclaimer.',
        ],
        [
          'Tell them it mattered.',
          'I’m quite glad they know that made my day.',
          'Tell someone which part of a kind gesture you noticed.',
        ],
        [
          'Remember it for later.',
          'I’m keeping that sentence. It was a good one.',
          'Write down a kind thing somebody actually said to you.',
        ],
      ],
      [
        'Two people, one sofa, completely different ideas of a good film.',
        [
          'Trade film nights.',
          'I’m choosing tomorrow. The eighties detective marathon is back on.',
          'Offer a fair trade for one small shared decision.',
        ],
        [
          'Read beside them.',
          'Different stories, same blanket. This works beautifully.',
          'Share a little quiet time without needing to entertain anyone.',
        ],
        [
          'Make the case for my favourite.',
          'I’ve got three reasons and a bowl of popcorn. The popcorn is doing most of the work.',
          'Say what you’d enjoy before asking what everyone else wants.',
        ],
      ],
    ],
  },
  creative: {
    motto: 'My taste is allowed to show.',
    intro:
      'The bus seats are exactly the green I’ve been trying to describe. I’m going to take a picture before anyone sits down. That green, the pink of the ticket, and the brown paper bag in my hand. There’s the whole palette. I spent all of yesterday looking for it on a screen, and here it is on the number twelve.',
    off: [
      'Take one walk without looking for anything worth posting.',
      'Spend five minutes making something that nobody else gets to judge.',
      'Put the references away for one first draft. See what your own taste does.',
    ],
    scenes: [
      [
        'Your kitchen is the set of a magazine shoot. What gets the cover?',
        [
          'The weirdly perfect pear.',
          'One pear. A very dramatic shadow. I’d buy the issue.',
          'Find one ordinary object and move it into beautiful light.',
        ],
        [
          'The mess after breakfast.',
          'There’s a story in those two cups. I’m leaving the crumbs exactly where they are.',
          '~Let one imperfect detail stay in the picture today.',
        ],
        [
          'The back of the cereal box.',
          'Incredible yellow. Terrible type. I’ve found my afternoon project.',
          'Find three colours near you and give the palette an absurdly specific name.',
        ],
      ],
      [
        'The brief says ‘make it pop’. You have a pencil and five minutes.',
        [
          'Draw the worst version first.',
          'I’ve given the logo legs. Oddly enough the legs are staying.',
          'Give yourself two minutes to make a deliberately terrible first draft.',
        ],
        [
          'Ask what they saw first.',
          'They didn’t even see the title. We have an actual problem to solve now.',
          'Ask someone what they notice first, without explaining your intention.',
        ],
        [
          'Take something away.',
          'Look at that. The tiny red dot has the whole room to itself.',
          'Remove one unnecessary thing and see what comes forward.',
        ],
      ],
      [
        'You’re on a painfully familiar commute. A film starts here. What’s the opening shot?',
        [
          'A reflection in the glass.',
          'Two streets laid over each other. I’d wait a whole minute before cutting away.',
          'Find a reflection with two scenes in it.',
        ],
        [
          'A pair of shoes.',
          'One spotless trainer. One muddy one. I need the backstory.',
          'Invent a six-word title for something you pass today.',
        ],
        [
          'A long shot of the sky.',
          'All that grey. And one deeply unnecessary pink balloon.',
          'Notice the one colour that doesn’t belong.',
        ],
      ],
      [
        'You’re choosing a notebook. The sensible one is grey.',
        [
          'Pick the outrageous orange.',
          'I’ll be able to find it in my bag. A perfectly practical orange.',
          'Let a small choice today reflect your actual taste.',
        ],
        [
          'Keep the grey. Change the label.',
          'A small handwritten title in blue ink. Now it’s mine.',
          'Make one thing you already own feel a little more yours.',
        ],
        [
          'Sketch on the receipt.',
          'It turns out I wanted to draw more than I wanted to shop.',
          '~Use whatever’s within reach for the first version. Skip shopping for supplies.',
        ],
      ],
    ],
  },
};
