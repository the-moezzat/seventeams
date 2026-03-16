# CORS fix (no backend changes)

Requests from your deployed app to the backend are blocked by CORS. Fix: proxy API through your app’s domain.

---

## Coolify / VPS (Hetzner)

Your app runs as a **Node server** that serves the built frontend and proxies `/api` to the backend.

### In Coolify

1. **Build command:** `npm run build`
2. **Start command:** `npm start` (runs `server.js` — serves `dist/` and proxies `/api` to backend)
3. **Environment variables** (in Coolify → your service → Environment):
   - `VITE_API_URL=/api` — so the built app calls your own domain (required for build)
   - `BACKEND_URL=http://134.199.190.75:4000` — optional; default is that URL if not set
   - `PORT=4000` — optional; Coolify often sets this automatically

Redeploy. The browser will call `https://your-domain.com/api/graphql` (same origin), and the Node server will proxy those requests to the backend. No CORS.

---

## Vercel / Netlify

- **vercel.json** and **netlify.toml** — proxy `/api/*` to the backend.
- Set **VITE_API_URL=/api** in the hosting dashboard and redeploy.

---

## Local dev

Keep `VITE_API_URL=http://134.199.190.75:4000` in `.env`, or use `VITE_API_URL=/api` and the Vite dev proxy in `vite.config.ts` will forward `/api` to the backend.
