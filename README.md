# alter. — Your life. Different character.

Serve the root folder with `python3 -m http.server 8000`. Open localhost:8000. There are no build dependencies. Run `node --test test.mjs` with Node 20 or later.

## Play

Choose one of three responses on Today. The character’s reaction leads to a small experiment, including Off Duty options that let you try dropping a habit. Tap Something else to change it. Accepted experiments survive a reload. Tap I tried it to keep a reflection or move on. No scoring or streaks.

- Six identities each have four rotating scenes and twelve choices. A new local day advances the current scene unless a quest is in progress. Surprise me switches characters.
- Step into character has a first-person introduction and time-of-day readings. Listen uses the device speech engine.
- Borrow a thought matches six written themes locally. Switch perspectives without changing Today. An optional Gemini test connection supports personalised responses.
- Mine collects saved thoughts and real-life reflections. Make this mine starts a custom identity with your own assumption and a starter character’s scenes. Past reflections can resurface in that identity’s readings.
- Play time is optional. Choose five minutes, an hour, until midnight or until switching. Expiry is checked while the app is open and when it becomes visible. No background notifications.

## Privacy and deployment

The identity-edition storage key is retained. The previous five-day preview is read as a fallback on the same origin. Earlier phone data remains in the JSON export. No sync or import. The simulated phone, calendar, notes, music links and fixed five-day timeline are retired.

AI is off by default. The optional user-supplied key lives only in memory until disconnection or reload. Google receives your chosen identity and situation for personalised requests and comparisons. Use a restricted test key and avoid sensitive details. Charges may apply. A public managed AI launch would need backend controls. The service worker is enabled on HTTPS outside the private preview host.
