# Deploy 7Teams frontend on Coolify (Hetzner)

## Test locally with Docker (before deploying)

Make sure **Docker** is installed and running (Docker Desktop or `dockerd`).

```bash
# Build and run (app at http://localhost:4000)
docker compose up --build
```

Or without Compose:

```bash
docker build -t seventeams-front .
docker run -p 4000:4000 -e BACKEND_URL=http://134.199.190.75:4000 seventeams-front
```

Then open **http://localhost:4000** and test login + API. Same setup as on Coolify.

---

## 1. Push your code

Make sure the repo (with `server.js`, `Dockerfile`, and `package.json` scripts) is pushed to GitHub/GitLab.

---

## 2. In Coolify: create or edit the resource

- **New app:** Resource → Add Resource → Application → connect your repo.
- **Existing app:** Open the application and go to the **Configuration** tab.

---

## 3. Choose how to run the app

### Option A: Dockerfile (recommended)

Coolify will detect the `Dockerfile` in the repo.

1. **Build Pack:** Dockerfile (or leave auto-detect).
2. **Dockerfile location:** `Dockerfile` (root).
3. **Port:** `4000` (same as in `server.js` / `EXPOSE 4000`).

### Option B: Nixpacks / Buildpack (no Dockerfile)

1. **Build Pack:** Nixpacks (or Node).
2. **Build Command:** `npm run build`
3. **Start Command:** `npm start`
4. **Port:** `4000`

---

## 4. Environment variables

In the application → **Environment Variables**, add:

| Variable          | Value                         | When        |
|------------------|-------------------------------|-------------|
| `VITE_API_URL`   | `/api`                        | **Required** (so the app calls your domain and avoids CORS) |
| `BACKEND_URL`    | `http://134.199.190.75:4000`  | Optional (this is the default in `server.js`) |
| `PORT`           | `4000`                        | Optional (Coolify often sets it) |

For **Dockerfile** builds, `VITE_API_URL` must be set **before** the image is built (so it’s used at build time). In Coolify, env vars are usually available at build time; if not, add a build argument in the Dockerfile and set it in Coolify’s “Build Args” if that option exists.

---

## 5. Deploy

- **Deploy** (or **Redeploy**) the application.
- Wait for the build to finish and the container to start.
- Open the URL Coolify gives you (or your custom domain). The app and `/api` (proxied to the backend) should work without CORS.

---

## 6. Custom domain (optional)

In Coolify: Application → **Domains** → add your domain (e.g. `app.b-vision.tech`) and point DNS to the server. Coolify will handle HTTPS (e.g. Let’s Encrypt).

---

## Quick checklist

- [ ] Repo pushed with `server.js`, `Dockerfile`, and `npm start`
- [ ] Build uses Dockerfile **or** Build Command + Start Command
- [ ] `VITE_API_URL=/api` set in Coolify env
- [ ] Port `4000` configured if required
- [ ] Deploy and test login + API (e.g. GraphQL)
