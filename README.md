# alter. · Live as if

Build one editable future self from several dreams. Step into a first-person scene, choose an ending, come back for a reset or practise a real conversation.

## Run

Serve this folder with `python3 -m http.server 8000` or use GitHub Pages on main at the root. No build step or runtime dependencies. The previous experience and its local storage are available under Settings → Alter Classic, or at `classic.html`.

## How it works

- Pick one or more dreams or add your own. Review the portrait and edit the words before saving. Changing the portrait starts a fresh scene history and keeps journal entries.
- Step into me saves a daily scene and its chosen ending by local calendar date. Explore offers additional scenes and inner thoughts. Listen uses browser speech synthesis when available.
- Guided mode uses 72 everyday situations across 12 themes, plus short reflection exercises. Custom dreams use reflective prompts. Rehearsals and resets use topic suggestions. Guided mode has no language understanding.
- The journal keeps real entries separate from saved fiction. Recent scenes also live in a small history used for continuity. Removing a bookmark does not remove the recent history. Clear this edition’s data in Settings to remove all local records for the new edition.
- The service worker caches the shell for offline use after a successful first load. Storage belongs to the current browser and origin. There is no cloud sync.

## Optional AI

Settings accepts a personal key for one provider at a time. Switching providers requires a fresh key. The app sends relevant profile data and prompts directly to that service, which may route them to a model provider. Recent AI scenes can inform new scenes. Real journal entries are excluded. Check provider privacy terms, plan and pricing. Use a restricted key and avoid sensitive information.

- Gemini uses generateContent. Leave the model blank to select an available stable Flash model, or enter an ID.
- OpenRouter and NanoGPT use their OpenAI-compatible Chat Completions endpoints. Enter a model ID or request the provider's public model list and type to filter. The list is not filtered by your account entitlements. Choose a text model that follows JSON instructions.
- Other compatible API requires an HTTPS base URL such as `https://example.org/v1`. The app adds `/chat/completions`. Confirm the address carefully. The service must support browser requests, bearer authentication and non-streaming chat with system messages. Redirects are disabled.

Settings does not make a paid test call. The first generation checks the key. When a request fails the user can retry or choose guided content. No automatic provider switching. The key is kept in memory only until disconnect or reload. Alter Classic keeps its original separate Gemini settings.

For a public service with centrally funded AI, use a backend with authentication, quotas and server-side credentials. Never put a shared API key in this repository.

## Checks

Run the optional browser smoke test from the repository root with Python, Playwright and its Chromium installed, using `python3 smoke.py`. It runs a loopback server and mocks Gemini, OpenRouter, NanoGPT and a custom provider. It does not make paid requests. For live testing verify model availability, narration on target devices and the tone of personalised responses separately.
