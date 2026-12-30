# Tushar Sharma portfolio

React 18, TypeScript, Vite, Tailwind, Three.js and React Three Fiber. Ask Tushar AI runs entirely in the browser. No server, database or login is required.

## Local use

Run `npm install` and `npm run dev`. Open the URL Vite prints. Use `npm run dev -- --port 5173` if port 8080 is unavailable.

The launcher works immediately with predefined portfolio FAQs. For live responses, copy .env.example to .env.local and replace XYXXXXXXXXX with a Gemini API key. Restart Vite after changes. Never commit a real key.

## Vercel

In Project → Settings → Environment Variables set **VITE_GEMINI_API_KEY** for Production. Save and rebuild or redeploy. The existing GitHub integration and Vite build command stay unchanged. No model variable is needed.

## Public key and privacy limitations

Vite substitutes VITE_ variables into public browser JavaScript at build time. **Anyone can retrieve and reuse this key, even when it is set through Vercel.** Client-side limits, link validation and model instructions cannot protect a public credential. Google recommends keeping production keys server-side. This intentionally browser-only design accepts that exposure. Use a separate restricted key, configure applicable service restrictions and usage limits, monitor usage, and revoke or rotate the key if misused. Leave the variable unset for local FAQ mode without this exposure.

When live mode is enabled, each submitted question, recent conversation (including earlier FAQ turns) and public portfolio facts are sent to Google Gemini. Do not enter sensitive information. The app uses sessionStorage in the current tab for the last six exchanges, introductory tip and request limits. Clear conversation removes the local transcript, not the request count or data already sent to Google. Closing the window stops generation. Minimizing keeps it running. No application backend stores chats.

## Maintenance and checks

- src/config/gemini.config.ts selects gemini-3.1-flash-lite and sets 1,000 input characters, 768 output tokens, 3 seconds between live submissions and 30 live requests per tab session.
- src/content.ts, src/data/services.ts and src/data/portfolioKnowledge.ts supply public facts and allowlisted destinations. Update only with public information. The FAQ is predefined in src/components/ai-assistant/guide.ts.
- The window and Markdown load on first open. The Google SDK loads only on the first live submission. Failed requests show local answers or preserve interrupted output.
- Enter sends, Shift+Enter adds a line, Escape closes. Downloaded chats are plain text.
- Run `npm run test`, `npm run lint`, `npx tsc --noEmit -p tsconfig.app.json`, `npm run build` and `npm run preview` for checks.
