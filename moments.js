// Each row adds two readings to a time of day. The original four are kept, too.
const readings = {
  free: [
    [
      'The bakery’s still putting loaves on the shelf. I’ll take the warm one and walk back along the water. There’s plenty of time before my call.',
      'The gardener next door is singing again. I know the entire second verse now. I’ll put the coffee on and see if he remembers the bridge.',
    ],
    [
      'The last invoice went out yesterday. That leaves me the whole table for repotting this ridiculous basil plant.',
      'They’ve asked if I want another project. I should read the brief after breakfast. I’m quite enjoying having Thursdays to myself.',
    ],
    [
      'I can see my usual seat at the library from here. I’ll take the stairs. Maybe I’ll stay until the sun moves off the page.',
      'Mum’s called twice about the same recipe. I think she just wants company. I’ll take the long bus over with something for tea.',
    ],
    [
      'There’s a very good dinner in the fridge if I can find the other half of that lemon. I might eat outside while it’s still light.',
      'I’ve pulled all the books off one shelf. Apparently I own three copies of the same novel. That takes care of two birthday presents.',
    ],
    [
      'I can hear rain in the gutters. The garden’s sorted for tomorrow, then. I’ll turn the alarm off.',
      'There’s nothing in the diary before eleven. I might leave the curtains a little open. I like waking up to the light.',
      'The new book is terrible. I’ve got fifty pages in and I’m returning it tomorrow. I’ve already got the next one on the bedside table.',
    ],
  ],
  founder: [
    [
      'The courier’s early. I recognise the tape on that box. I’ll put the kettle on first or it’ll be noon before I remember breakfast.',
      'That tiny shop I liked has asked for a catalogue. I remember standing outside it years ago with my nose against the glass.',
    ],
    [
      'Jamie’s already sorted the missing cartons. Good. I’m going to leave that thread alone and go see what’s on the sample table.',
      'I can tell which sample they’ll like by which one’s gone missing from my desk. It’s usually upstairs with the design team.',
    ],
    [
      'The meeting ended twenty minutes early. There’s a noodle place downstairs I keep meaning to try. I’ll see if Leila’s free.',
      'I still get a kick out of seeing our boxes on someone else’s shelf. I took a photo for the team. Crooked price tag and all.',
    ],
    [
      'Sam’s banned me from talking about packaging over dinner. Fair enough. I do have one question about this menu paper, though.',
      'I’ve left the keys with Jamie. I can see the studio lights go out from the bus stop. That’s us done for the day.',
    ],
    [
      'There’s a name for the new colour somewhere in my head. I’ll write down ‘plum, but tired’ and see if it still makes sense tomorrow.',
      'The first order we ever got was for six. I just remembered how we went out to celebrate and spent the entire profit on noodles.',
      'The group chat’s gone quiet. Half the team’s probably asleep. I’ll save the photograph of the window display for breakfast.',
    ],
  ],
  lucky: [
    [
      'I caught the lift just as the doors were closing. Someone inside was holding a bunch of sweet peas. Now the whole lobby smells of them.',
      'They had one almond bun left. Apparently it broke in half, so she’s put both bits in a bag and thrown in a biscuit.',
    ],
    [
      'Someone’s cancelled their spot by the window. I can see right into the kitchen from here. So that’s how they fold those things.',
      'I got off a stop early by accident. There’s a market here on weekdays. I might make this my usual stop.',
    ],
    [
      'There’s a receipt tucked into this second-hand book. Someone bought it on my birthday, twelve years ago. I’m keeping it.',
      'The rain’s stopped just in time. I’ll take the path through the park. They’ve opened the little gate by the pond again.',
    ],
    [
      'The people upstairs are practising the same song again. They’ve finally got the ending right. I nearly clapped.',
      'I was going to eat leftovers. Then Jo appeared with a bag of dumplings and an extremely flimsy excuse to come in.',
    ],
    [
      'I turned the light off just in time to see the moon between the buildings. Ten minutes later and I’d have missed it.',
      'I found the missing earring while looking for the charger. Still no charger. I’ll borrow the one from the kitchen.',
      'The sheets are still warm from the dryer. I’d completely forgotten I changed them this morning. Lovely.',
    ],
  ],
  love: [
    [
      'There’s a cup on my side of the bed and a very small apology for finishing the milk. The apology appears to be a croissant.',
      'Alex has put the radio on in the kitchen. I can tell by the singing that we’re going to be late.',
    ],
    [
      'A photo of a wonky chair and the words ‘our next dining table?’ I’m glad I married someone equally bad at measuring things.',
      'I’ve just remembered the story I wanted to tell Alex. I’ll save it for dinner. It needs both hands.',
    ],
    [
      'I have an hour to myself before we meet. I might drift around the bookshop. We can compare what we found on the train home.',
      'There’s a postcard here with that ridiculous dog we saw on holiday. I’ll post it to our own address. Alex will know.',
    ],
    [
      'Two forks, one slice of cake. I know exactly how this ends. I’ll get another slice while I’m up.',
      'Alex is doing the washing up and giving me a detailed account of a stranger’s argument on the train. I’ve stopped pretending to read.',
    ],
    [
      'I can hear the page turning next to me. One more chapter, apparently. That was three chapters ago.',
      'The duvet’s migrated again. I’ll put my cold feet on Alex’s ankle. That usually fixes it.',
      'We’ve been saying goodnight for twenty minutes. I’d forgotten all about the neighbour’s dog until Alex brought it up.',
    ],
  ],
  creative: [
    [
      'That’s a very good red on the jam jar. I’ve peeled the label off in one piece. Today’s off to an excellent start.',
      'The light’s coming through the blinds in perfect stripes. I’ve put the little blue vase in the middle of them. Much better.',
    ],
    [
      'If I make the title any smaller, someone will have to explain it to the printer. I think that’s exactly the size I want.',
      'There’s a typo in the mock-up. Annoyingly the wrong word fits beautifully.',
    ],
    [
      'The museum shop’s playing a song I haven’t heard in years. The sleeve was orange. I can see it more clearly than I remember the tune.',
      'The bus seats are the exact green I was trying to describe to Min. I’ve taken a picture. I should probably explain why.',
    ],
    [
      'I’ve paused the film to look at the hallway wallpaper. Again. The lighting in that flat deserves a credit of its own.',
      'Somewhere in this drawer is the perfect scrap of paper for the cover. I’ve been saving it since March.',
    ],
    [
      'The lampshade puts a perfect circle on the ceiling. If I move it a little closer to the wall it looks like an eclipse.',
      'I’ve drawn the layout on the back of a receipt. I’ll leave it under my glasses so I can’t lose it in the morning.',
      'There’s a new idea in the margin of the book. The handwriting’s awful. I hope I can still read it tomorrow.',
    ],
  ],
  unbothered: [
    [
      'I’ve got ten minutes before I need to leave. I could check the group chat. Or I could finish my toast while it’s hot.',
      'I’ve put on the same shirt I wore last week. I like it. That’s probably why I bought it.',
    ],
    [
      'They’ve asked if anyone wants to volunteer. I don’t. Someone else has already started typing.',
      'I said I’d check and get back to them. I’ve checked. It’s a no. That’s a pleasantly short email.',
    ],
    [
      'There’s a table for one by the window. Perfect. I’ve got the whole crossword and nobody’s going to give away the answers.',
      'They’ve picked the place with the terrible chairs again. I’ll meet them afterwards for coffee. My back will be delighted.',
    ],
    [
      'I’m home before nine and the good towel is dry. I’m counting that as an excellent night out.',
      'I left when I started looking at the clock. I’m quite pleased I’ve caught the last bit of daylight on the way home.',
    ],
    [
      'I’ve thought of a better reply, several hours too late. It can live in my head. I’m going to sleep.',
      'The phone’s charging in the kitchen. Whatever the group’s decided about brunch, I’m certain it’ll still be there tomorrow.',
      'I think I’m done with this book. I might just read the ending. Nobody’s going to check.',
    ],
  ],
};
// One small thread per life. Each entry links a message to a calendar item,
// an illustrated keepsake and an optional scripted exchange.
const threads = {
  free: [
    'Maya',
    [
      [
        'Remember that café behind the nursery? I found the courtyard. Lunch there in two days?',
        'Look up the courtyard café',
        'A green gate behind the nursery',
        'Absolutely. Outside?',
        'Of course. Under the enormous tree.',
      ],
      [
        'Got us a table for tomorrow. Apparently the lemon cake sells out by one.',
        'Check the bus to the nursery',
        'A menu with a little lemon drawn on it',
        'Cake first, then.',
        'I like the way you think.',
      ],
      [
        'I’m by the green gate. Come through the nursery, it’s much quieter.',
        'Courtyard lunch with Maya',
        'Two empty plates in the sunshine',
        'Save me a seat.',
        'Already have. The shady one.',
      ],
      [
        'Found the recipe for yesterday’s cake! It’s the whole lemon, skin and all.',
        'Pick up lemons',
        'Lemons on the kitchen table',
        'Even the skin?',
        'Every bit. I checked twice.',
      ],
      [
        'How’s the cake? Mine’s a little lopsided but the middle’s good.',
        'Tea and a slice of lemon cake',
        'The last slice',
        'I’ll bring you a piece.',
        'Excellent. A proper taste test.',
      ],
    ],
  ],
  founder: [
    'Leila',
    [
      [
        'Our two new samples are here. Can we look in daylight?',
        'Unpack the two samples',
        'A parcel tied with string',
        'By the big window?',
        'I’ll clear a space.',
      ],
      [
        'I keep coming back to the rust colour. Can we test it in the window?',
        'Try the rust sample in the window',
        'A square of rust in the sun',
        'Let’s try it.',
        'I’ll put it next to the cream.',
      ],
      [
        'The shop wants a pair for the display. I can drop them off.',
        'Send the display pair',
        'Two samples ready to go',
        'Take the cream one too.',
        'Already in my bag.',
      ],
      [
        'They’ve put them right by the door. Walk past if you’re nearby.',
        'Stop by the shop',
        'A familiar shape in a shop window',
        'How does it look?',
        'Like it’s always been there.',
      ],
      [
        'The shop sent us a photo. I’m printing one for the wall.',
        'Pin up the new display photo',
        'A print above the studio desk',
        'Leave room for more.',
        'I’ve got a whole wall.',
      ],
    ],
  ],
  lucky: [
    'Ellis',
    [
      [
        'I found a copy of that book you asked about. Want me to hold it?',
        'Visit Ellis at the bookshop',
        'A faded blue spine',
        'Please!',
        'It’s behind the till.',
      ],
      [
        'Was there a postcard inside your book? The seller’s looking for one.',
        'Check inside the blue book',
        'A seaside postmark',
        'There was!',
        'That’s the one. Lovely.',
      ],
      [
        'The owner’s coming by for the card. She used to run the cinema.',
        'Return the postcard',
        'A postcard on the counter',
        'What are the chances?',
        'Wait until you hear the rest.',
      ],
      [
        'She’s left two tickets for you as a thank you. Tomorrow night.',
        'Pick up the tickets',
        'Two ticket stubs',
        'Can you make it?',
        'I was hoping you’d ask.',
      ],
      [
        'I’ll get the popcorn. Meet you by the old sign?',
        'Film with Ellis',
        'The cinema sign at dusk',
        'I’ll get the drinks.',
        'Perfect.',
      ],
    ],
  ],
  love: [
    'Alex',
    [
      [
        'I found the pasta machine. Remember when we thought we’d use it every week?',
        'Find the pasta recipe',
        'The kitchen drawer, finally tidy',
        'This is our week.',
        'I’ve heard that before.',
      ],
      [
        'I’m getting flour. Do we have eggs?',
        'Check the fridge',
        'Three eggs in a blue bowl',
        'I’ll check.',
        'I’m by the bread.',
      ],
      [
        'I can be home early to help roll the pasta. Clear the whole table.',
        'Make pasta together',
        'Flour on absolutely everything',
        'Bring an apron.',
        'Make that two.',
      ],
      [
        'There’s still flour on the door handle. How?',
        'A quick kitchen clean-up',
        'A perfect white fingerprint',
        'Art.',
        'We should frame it.',
      ],
      [
        'Same again next week? Or we could just go to the place downstairs.',
        'Dinner downstairs',
        'Two places at the window',
        'Downstairs, definitely.',
        'I’ll get us the window seat.',
      ],
    ],
  ],
  creative: [
    'Min',
    [
      [
        'That odd green is on a poster near the station. I took a picture.',
        'Collect colour references',
        'A poster at the station',
        'Send it over?',
        'Check the bottom left corner.',
      ],
      [
        'I tried mixing that green. It needs more yellow.',
        'Mix the green again',
        'Two wet paint swatches',
        'Just a drop.',
        'Exactly.',
      ],
      [
        'The print shop has paper in that exact shade.',
        'Visit the print shop',
        'A stack of green paper',
        'Save a sheet.',
        'I got us six.',
      ],
      [
        'I used the green for the invitation. Come see the proof.',
        'Check the invitation proof',
        'A single printed invitation',
        'How’s the type?',
        'Tiny. You’ll love it.',
      ],
      [
        'The first invitation’s up in the station. Right next to the old poster.',
        'Take a photo at the station',
        'Two greens, side by side',
        'Full circle.',
        'And only six attempts.',
      ],
    ],
  ],
  unbothered: [
    'Jo',
    [
      [
        'Book swap this week? Just us. I remember how you feel about organised fun.',
        'Pick a book for Jo',
        'A dog-eared paperback',
        'Just us sounds good.',
        'No spreadsheet, I promise.',
      ],
      [
        'I’ll leave mine at your door tomorrow. There’s a strange bookmark inside.',
        'Find a spare bookmark',
        'A strip of old film',
        'Should I be worried?',
        'Only about my haircut.',
      ],
      [
        'Your book’s outside. No rush, I’m still on page four of yours.',
        'Pick up Jo’s book',
        'A book on the doorstep',
        'Sounds about right.',
        'An exceptionally good page four.',
      ],
      [
        'Are you enjoying it? You can be honest.',
        'Read a few pages in the park',
        'An empty park bench',
        'I have opinions.',
        'Good. Bring them.',
      ],
      [
        'Tea and a very short book club? We can stop when we run out of biscuits.',
        'Tea with Jo',
        'A plate of crumbs',
        'I’ll bring six.',
        'Perfect length for a meeting.',
      ],
    ],
  ],
};
