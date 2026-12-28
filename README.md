# alter. · Live as if

Build one editable future self from several dreams. Step into a first-person scene, choose an ending, come back for a reset or practise a real conversation.

## Run

Serve this folder with `python3 -m http.server 8000` or use GitHub Pages on main at the root. No build step or runtime dependencies. The previous experience and its local storage are available under Settings → Alter Classic, or at `classic.html`.

## How it works

- Pick one or more dreams or add your own. Review the portrait and edit the words before saving. Changing the portrait starts a fresh scene history and keeps journal entries.
- Step into me saves a daily scene and its chosen ending by local calendar date. Explore offers additional scenes and inner thoughts. Listen uses browser speech synthesis when available.
- Guided mode uses 12 written themes and five shared follow-up scenes. Custom dreams use reflective prompts. Rehearsals and resets use topic suggestions. Guided mode has no language understanding.
- The journal keeps real entries separate from saved fiction. Recent scenes also live in a small history used for continuity. Removing a bookmark does not remove the recent history. Clear this edition’s data in Settings to remove all local records for the new edition.
- The service worker caches the shell for offline use after a successful first load. Storage belongs to the current browser and origin. There is no cloud sync.

## Optional Gemini

In Settings, enter your own restricted Gemini API key. The app lists available models and selects a stable Flash model, or you can enter a specific model ID. Credentials only live in memory and are cleared on disconnect or reload. Your profile and relevant inputs are sent directly to Google when generating. Recent fictional scenes can inform new scenes. Real journal entries are excluded. Avoid sensitive information. Usage charges can apply.

AI is optional for every flow. If a request fails you can retry or use guided content. This static site has no shared provider credentials. For centrally funded access use an authenticated server with quotas and a server-side secret. Never embed a shared key in the site.

## Checks

Run the optional browser smoke test from the repository root with Python, Playwright and its Chromium installed, using `python3 smoke.py`. It runs a loopback server and mocks the Gemini endpoint. It does not make paid requests. For live testing verify model availability, narration on target devices and the tone of personalised responses separately.
