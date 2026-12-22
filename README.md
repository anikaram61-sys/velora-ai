# Velora

A calm, multilingual-friendly virtual companion interface prototype.

## Current status
- Responsive Arabic-first chat UI.
- Frontend is wired to a secure Cloudflare Worker endpoint.
- Gemini is not live until the Worker is deployed, its secret is configured, and its URL is added to `app.js`.

## Deploy the backend
1. Open the Cloudflare dashboard and create a Worker.
2. Open the Worker editor and paste the full contents of `worker.js`, then deploy.
3. In the Worker settings, open Variables and Secrets. Add a **Secret** named `GEMINI_API_KEY` and paste your Gemini key there. Never add it to GitHub.
4. Deploy the Worker again if prompted and copy its public `workers.dev` URL.
5. In `app.js`, replace `PASTE_CLOUDFLARE_WORKER_URL_HERE` with that URL, then commit the change.
6. Enable GitHub Pages from Settings → Pages → Deploy from a branch → `main` → `/ (root)`.

The Worker currently allows requests from `https://anikaram61-sys.github.io`. If your Pages site uses a different hostname, update `ALLOWED_ORIGIN` in `worker.js` to match the exact site origin (scheme + hostname, no path), then redeploy.

## Security
Do not put a Gemini API key in `app.js`, HTML, or any public GitHub repository. Cloudflare Worker secrets keep the key server-side. The free usage limits of Gemini and Cloudflare can change and are not unlimited.

Velora is a virtual supportive character, not a replacement for trusted people or professional support.
