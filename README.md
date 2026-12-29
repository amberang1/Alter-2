# alter. · Live as if

Four tabs, free to use.

- **Identity** starts with dreams. Choose up to three traits to keep and three to develop, or describe yourself in your own words. Choose pronouns and optional lifestyle details. A third-person profile explains personality, outlook, relationships, two topics chosen for the person’s dreams and how they handle difficulties. On an older profile, use the rewrite preview to opt in without losing the original. Regenerate from the first preview and switch between the latest two drafts. Edit any section before saving. Only the accepted identity is kept after a reload. My moments holds your earlier receipts and new real-life moments.
- **Live a day** starts with a skippable 12-second visual ritual. Read or listen to one connected day told in three parts, Morning, Afternoon and Evening. All parts are generated together from the saved identity. Reopening a completed day reuses it until the local date or identity changes. Save favourite days, revisit the profile from the reading, or explicitly request another day. Favourites stay on this browser and are separate from profile exports. Story so far lets you edit, clear or pause the four latest story notes. One brief note is generated with each AI day in the same request. Accepting a replacement profile clears the notes. Guided mode uses a limited set of prewritten days matched to selected goals.
- **Ask** lets you talk through real situations with your imagined future self. AI replies use the profile and up to three recent AI exchanges. Chat history stays in page memory and clears on reload. Guided mode offers reflection prompts. Pull Me Back is available here for a quick reset.
- **Moodboard** suggests six images based on your choices. Choose other images or use your own. AI days can use matched descriptions and captions. Blank out a description to exclude it. Photos stay in local browser storage and are excluded from AI requests and exports.

GitHub Pages can use an already available English browser LanguageModel. It never requests a model download. When a model is unavailable it uses clearly marked, prewritten guided material. User entries live in browser storage for that origin. The app preserves earlier blueprints and receipts there. Previously saved fiction remains available in Settings. Alter Classic is a separate legacy experience with its original settings.

## Enable owner-funded AI on Vercel

1. Create a dedicated [OpenRouter key](https://openrouter.ai/settings/keys) and give it a small credit limit before you test. Keep it private.
2. [Import the existing repository](https://vercel.com/new/import) from GitHub. Choose `amberang1/Alter-2`, the repository root and the Other framework preset. The included `vercel.json` builds the browser files into `dist` and exposes the functions in `api/`.
3. Under the project's Environment Variables, add `OPENROUTER_API_KEY` as a Secret for Production. Deploy. If you created the project first, redeploy after saving the secret. Don't add a public prefix. No user has to supply their own key.
4. Open the new Vercel URL. Check `/api/status` for `enabled: true`, `OpenRouter`, and `google/gemini-3.8-flash`. This only checks configuration. Generate a test identity and look for **AI · OpenRouter** on the preview to confirm a real response. If generation fails, check the key, its credit limit and the model before retrying.
5. To bring over an existing identity, use Settings → Export identity on GitHub Pages and Settings → Import identity on Vercel. The private file includes your profile text and answers. Your receipts stay in the original browser. Choose **Rewrite with AI** on a guided profile to preview new writing before replacing the saved version.

A nonempty NANOGPT_API_KEY on Vercel selects NanoGPT DeepSeek V4 Pro 0813 ahead of other keys or generic model overrides. Set NANOGPT_MODEL to change just the NanoGPT model. Remove NANOGPT_API_KEY and redeploy to restore the previous provider.

The default OpenRouter model is Gemini 3.8 Flash (`google/gemini-3.8-flash`). Direct Gemini uses `gemini-3.8-flash`. Use just one key. Vercel also recognises `GEMINI_API_KEY` and `NANOGPT_API_KEY` or an `ALTER_AI_KEY` paired with `ALTER_PROVIDER` set to `openrouter`, `gemini` or `nano`. The optional `ALTER_MODEL` overrides the selected provider's default model. Use a model that supports JSON output.

The Vercel limits of 100 requests a day and 8 per network address apply separately to each running function instance. Counts reset on cold starts. Set the provider credit limit to control total model spending. For a public launch use shared rate limiting or the Cloudflare deployment below.

## Alternative deployment on Cloudflare

[Deploy the app and Worker to Cloudflare](https://deploy.workers.cloudflare.com/?url=https://github.com/amberang1/Alter-2)

Use the Worker URL for the AI-enabled app. GitHub Pages cannot run the backend. Users on a different origin start with a new browser profile.

1. Choose your Cloudflare account. The Worker serves the app and API together. The Durable Object binding for usage limits is declared in `wrangler.jsonc`.
2. Set **ALTER_AI_KEY** as a Worker secret. Use a separate restricted key with a provider spending cap. Avoid pasting it into source code, chat, regular environment variables or GitHub Pages. If setup doesn't prompt, add the secret in the Worker's Settings under Variables and Secrets, then deploy.
3. The default **PROVIDER** is `openrouter` using `google/gemini-3.8-flash`. Other options are `gemini` and `nano`. Match the key to the provider. To override the server's model set **MODEL** to a chat model that accepts JSON responses. Keep environment settings in sync with Wrangler configuration on future deployments.
4. Visit `/api/status` on the Worker. Enabled means a secret and usage binding are present. Create one test identity to verify the provider accepts the key and model. Guided mode remains available if generation fails or is disabled.

For CLI deployment run `npm install`, `npm run deploy` and `npx wrangler secret put ALTER_AI_KEY` in an authenticated Cloudflare account. The last command prompts privately.

## Cost and privacy

No subscriptions or payment infrastructure. On Cloudflare the Durable Object reserves up to 100 generations across the service per UTC day and 8 per network address, including failed provider calls. Networks shared by multiple visitors may reach their allowance together. The service stores counts by feature and a daily digest of the network address for throttling. The usage record is replaced on the next active UTC day. The limits are request counts, not a monetary guarantee. A provider cap is important for a public service.

The server accepts only identity, embodiment, Ask and reset requests with fixed prompts and bounded inputs. It does not save profile text, chats, story notes, moments or reset messages. The name field is filled into the writing locally. Names typed into free text may still be included. Hosted AI sends the necessary fields to the configured provider and its model service. The on-device model and guided mode keep writing in the browser. Turn off AI personalisation in Settings to use guided mode. Browser speech synthesis depends on available voices. No sync or account recovery.

## Checks

- `npm test` runs Vercel and Worker tests with a simulated model.
- `python3 smoke.py` runs the browser flows with Python Playwright and Chromium, including offline reload and simulated hosted and browser AI responses. Set CHROME to use an existing executable.
- `npx wrangler deploy --dry-run` checks the bundle and bindings.
- For a guided-only preview, serve the repository root with `python3 -m http.server 8000`.
