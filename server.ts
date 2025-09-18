
import express from "express";
import helmet from "helmet";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";
import fs from "node:fs";
import { z } from "zod";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(helmet());
app.use(cors({ origin: "*" })); // TODO: in Produktion auf Domain begrenzen
app.use(express.json());

app.use("/", express.static(path.join(__dirname, "public")));

const DATA_DIR = path.join(__dirname, "data");
const ALERTS_PATH = path.join(DATA_DIR, "alerts.json");
fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(ALERTS_PATH)) fs.writeFileSync(ALERTS_PATH, "[]", "utf8");

function saveAlert(rec: any) {
  try {
    const all = JSON.parse(fs.readFileSync(ALERTS_PATH, "utf8")) as any[];
    all.push(rec);
    fs.writeFileSync(ALERTS_PATH, JSON.stringify(all, null, 2));
  } catch (e) {
    console.error("saveAlert error", e);
  }
}

app.get("/health", (_req, res) => res.json({ ok: true }));

const AlertSchema = z.object({
  email: z.string().email(),
  keywords: z.string().min(2),
  priceMin: z.number().optional(),
  priceMax: z.number().optional(),
  channel: z.enum(["email","telegram"]).default("email")
});

app.post("/api/alerts", (req, res) => {
  const parsed = AlertSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

  const { email, keywords, priceMin, priceMax, channel } = parsed.data;
  const pseudo = email.replace(/(.).+(@.+)/, "$1***$2");
  console.log("Create alert:", { email: pseudo, keywords, channel });

  saveAlert({ email, keywords, priceMin, priceMax, channel, createdAt: new Date().toISOString() });
  return res.json({ ok: true });
});

app.get("/api/alerts", (_req, res) => {
  try {
    const all = JSON.parse(fs.readFileSync(ALERTS_PATH, "utf8")) as any[];
    const redacted = all.slice(-10).map(a => ({ ...a, email: a.email.replace(/(.).+(@.+)/, "$1***$2") }));
    return res.json({ ok: true, data: redacted });
  } catch (e) {
    return res.status(500).json({ ok: false });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Super-Agent running on http://localhost:${PORT}`));
