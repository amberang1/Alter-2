# alter. — Editorial edition

Another life, for a while. Standalone real-life role-playing and interactive fiction. Alter 1.0 is not modified; the first Alter 2.0 build is preserved on branch archive-first-playable.

## Run
No build step or dependencies. Serve this folder with python3 -m http.server 8000 or publish main / (root) on GitHub Pages. Open the hosted URL and refresh to receive the new assets. Service worker caches the app shell on compatible HTTPS browsers.

## Features
- Three-tab editorial interface: Today, Lives, Archive. Warm ivory, deep ink, forest accents, 16–17px body/reader text, original SVG environment illustrations.
- Six authored worlds, 18 episodes, 54 choices with distinct consequences. Scripted stories converge on the next authored episode; AI can branch from any decision.
- Separate per-life history, current decision, and saved AI-generated episode; browser-local notes, photos, favourites and export.
- Three character-specific daily scenes per life, five offline plan variants, optional AI personalisation and free-text situation role-play.
- Optional Gemini-powered custom world creation, free responses and continuing stories. No credentials included.

## Personal AI prototype
Settings accepts a user-supplied Gemini test key and editable model (default gemini-3.8-flash). Key is kept in page memory only and is lost on refresh. Requests go directly to the Google Gemini REST API and may incur charges. Story lore, up to 20 recent decisions and supplied context are sent to Google. Avoid sensitive or identifying details. Use a restricted low-quota key. Never use this client-side approach for a public commercial app; production should use an authenticated, rate-limited backend with server-side credentials.

## Limitations
This is not a fully deployed commercial product. No account, cross-device sync, import/restore or AI image/audio generation. Scripted worlds are finite; choices have authored consequences and converge, while AI continuations can diverge. Previous prototype storage remains unchanged, but is not migrated. Gemini connectivity and actual iPhone rendering need live testing with user credentials. The illustrations are original vector scenes, not photography. Local storage can be cleared or exhausted. No promise that imagined scenes change external outcomes.
