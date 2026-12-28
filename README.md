# alter. · Live as if

Four everyday features, free to use.

- **Identity** starts with dreams. Choose up to three traits to keep and three to develop, or describe yourself in your own words. Edit your first-person description, an ordinary day, a belief and an old habit to let go of.
- **Embody this identity** starts with a skippable 12-second visual ritual. Read the scene or listen with a browser voice. The app reuses the local day's scene until the identity changes.
- **Pull Me Back** uses a trigger or a sentence. Guided mode matches common themes locally. AI mode can use the specific situation.
- **Receipts** keeps real moments on this device. No streaks or billing.

GitHub Pages can use an already available English browser LanguageModel. It never requests a model download. When a model is unavailable it uses clearly marked, prewritten guided material. User entries live in browser storage for that origin. The app preserves earlier blueprints and receipts there. Previously saved fiction remains available in Settings. Alter Classic is a separate legacy experience with its original settings.

## Enable owner-funded AI

[Deploy the app and Worker to Cloudflare](https://deploy.workers.cloudflare.com/?url=https://github.com/amberang1/Alter-2)

Use the Worker URL for the AI-enabled app. GitHub Pages cannot run the backend. Users on a different origin start with a new browser profile.

1. Choose your Cloudflare account. The Worker serves the app and API together. The Durable Object binding for usage limits is declared in `wrangler.jsonc`.
2. Set **ALTER_AI_KEY** as a Worker secret. Use a separate restricted key with a provider spending cap. Avoid pasting it into source code, chat, regular environment variables or GitHub Pages. If setup doesn't prompt, add the secret in the Worker's Settings under Variables and Secrets, then deploy.
3. The default **PROVIDER** is `openrouter` using `google/gemini-3.5-flash-lite`. Other options are `gemini` and `nano`. Match the key to the provider. To override the server's model set **MODEL** to a chat model that accepts JSON responses. Keep environment settings in sync with Wrangler configuration on future deployments.
4. Visit `/api/status` on the Worker. Enabled means a secret and usage binding are present. Create one test identity to verify the provider accepts the key and model. Guided mode remains available if generation fails or is disabled.

For CLI deployment run `npm install`, `npm run deploy` and `npx wrangler secret put ALTER_AI_KEY` in an authenticated Cloudflare account. The last command prompts privately.

## Cost and privacy

No subscriptions or payment infrastructure. Defaults reserve 100 generations across the service per UTC day and 8 per network address, including failed provider calls. Networks shared by multiple visitors may reach their allowance together. The service stores counts by feature and a daily digest of the network address for throttling. The usage record is replaced on the next active UTC day. The limits are request counts, not a monetary guarantee. A provider cap is important for a public service.

The server accepts only identity, embodiment and reset requests with fixed prompts and bounded inputs. It does not save profile text, receipts or reset messages. Hosted AI sends the necessary fields to the configured provider and its model service. The on-device model and guided mode keep writing in the browser. Turn off AI personalisation in Settings to use guided mode. Browser speech synthesis depends on available voices. No sync or account recovery.

## Checks

- `npm test` runs offline Worker tests with a simulated model.
- `python3 smoke.py` runs the browser flows with Python Playwright and Chromium, including offline reload and simulated hosted and browser AI responses. Set CHROME to use an existing executable.
- `npx wrangler deploy --dry-run` checks the bundle and bindings.
- For a guided-only preview, serve the repository root with `python3 -m http.server 8000`.
