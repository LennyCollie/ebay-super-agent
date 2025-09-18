# eBay Super-Agent (Codespaces-ready)

Minimaler Startpunkt für deine eBay-Alert-App.
- **Dev/Demo:** GitHub Codespaces
- **Port:** 5000
- **Landing:** `/public/index.html`
- **API:** `POST /api/alerts` (Demo – speichert in `data/alerts.json`)

## Schnellstart (Codespaces)
1) Neues **GitHub-Repo** erstellen und diese Dateien hochladen.
2) **Code → Create codespace on main**.
3) Terminal:
   ```bash
   npm i
   npm run dev
   ```
4) Im **Ports-Panel** Port **5000** auf **Public** stellen und öffnen.

## Endpunkte
- `GET /` – Landing (statisch)
- `POST /api/alerts` – Alert anlegen (JSON: `{ email, keywords, priceMin?, priceMax?, channel? }`)
- `GET /api/alerts` – Liste der letzten Alerts (E-Mail redacted)
- `GET /health` – Healthcheck

## Sicherheit (Kurz)
- Secrets **nicht** ins Repo. In Production CORS auf deine Domain begrenzen.
- eBay-API immer serverseitig nutzen (keine Tokens im Browser).
- Input wird mit **zod** validiert.

## Deploy (später)
- **Render** Web Service (Node 20) → `npm i` + `npm run dev` (bzw. `node` in Prod).
- Cron/Worker für das eigentliche Monitoring (Cloudflare Workers / Render Cron).

Viel Erfolg! 🚀
