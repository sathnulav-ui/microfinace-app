# CreditEye Gemini AI Worker

This Worker provides the secure backend for the CreditEye AI chat. The Gemini API key is stored as a Worker secret and is never placed in the HTML.

## Deploy
1. Create a Cloudflare account and open Workers & Pages.
2. Create a Worker named `crediteye-ai`, or deploy this folder using Wrangler.
3. In the Worker settings, add a secret named `GEMINI_API_KEY` with a newly generated Gemini API key.
4. After deployment, copy the Worker URL (for example, `https://crediteye-ai.<your-subdomain>.workers.dev`).
5. Set the frontend API endpoint to `https://crediteye-ai.<your-subdomain>.workers.dev/api/ai/chat`.

## Important
- Do not put Gemini API keys in HTML, JavaScript, GitHub commits, or screenshots.
- The API key visible in the previously shared screenshot should be revoked and replaced.
- `ALLOWED_ORIGINS = "*"` is a temporary setup value. Before production, change it to the exact GitHub Pages origin, such as `https://sathnulav-ui.github.io`.
- The AI only answers from the text supplied to it. This Worker does not read CreditEye's localStorage or database.
