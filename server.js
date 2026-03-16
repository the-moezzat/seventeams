import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const BACKEND_URL = process.env.BACKEND_URL || "http://134.199.190.75:4000";
const PORT = process.env.PORT || 4000;

const app = express();

// Proxy /api to backend (fixes CORS on Coolify/VPS)
app.use(
  "/api",
  createProxyMiddleware({
    target: BACKEND_URL,
    changeOrigin: true,
    pathRewrite: { "^/api": "" },
  })
);

// Static files from Vite build
app.use(express.static(path.join(__dirname, "dist")));

// SPA fallback: all other routes serve index.html
app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server on port ${PORT}, proxying /api -> ${BACKEND_URL}`);
});
