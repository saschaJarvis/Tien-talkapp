// Saschas eigene Stimme: Text -> Sprachdatei, erzeugt von der Stimm-KI auf Saschas Laptop.
// Weg: App -> diese Funktion -> Warteschlange in Supabase (voice_enqueue) -> Laptop holt ab,
// erzeugt MP3 und legt es zurück (voice_done) -> diese Funktion wartet darauf (voice_get).
// Gleiche Sätze werden aus dem Speicher geliefert. Ist der Laptop aus, kommt 503 und die App
// nimmt die iPhone-Stimme. Schlüssel VOICE_SECRET liegt nur hier auf dem Server.
export const config = { maxDuration: 40 };

const SB_URL = "https://ornwndjujpkiqihlknmt.supabase.co";
const SB_KEY = "sb_publishable_El7s4sQ-kDB9nJucOn1wrg_YMTX7wzU"; // öffentlicher Schlüssel (steht auch in app.js)
const WAIT_MS = 30000;

async function rpc(fn, body) {
  const r = await fetch(`${SB_URL}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`${fn} ${r.status} ${(await r.text()).slice(0, 200)}`);
  return r.json();
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export default async function handler(req, res) {
  if (req.method === "GET") return res.status(200).json({ configured: !!process.env.VOICE_SECRET });
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });
  if (!process.env.APP_CODE || req.headers["x-app-code"] !== process.env.APP_CODE) {
    return res.status(401).json({ error: "wrong_code" });
  }
  const secret = process.env.VOICE_SECRET;
  if (!secret) return res.status(501).json({ error: "not_configured" });

  const { text, lang } = req.body || {};
  const t = String(text || "").trim().slice(0, 600);
  if (!t || !["de", "en", "vi"].includes(lang)) return res.status(400).json({ error: "bad_request" });

  try {
    const [job] = await rpc("voice_enqueue", { p_secret: secret, p_text: t, p_lang: lang });
    if (!job || job.status === "offline") return res.status(503).json({ error: "offline" });
    if (job.status === "done" && job.audio) {
      res.setHeader("Cache-Control", "private, max-age=86400");
      return res.status(200).json({ audio: job.audio, cached: true });
    }
    const start = Date.now();
    while (Date.now() - start < WAIT_MS) {
      await sleep(350);
      const [r] = await rpc("voice_get", { p_secret: secret, p_id: job.id });
      if (r?.status === "done" && r.audio) {
        console.log("voice: done", { lang, chars: t.length, ms: Date.now() - start });
        return res.status(200).json({ audio: r.audio });
      }
      if (!r || r.status === "failed") return res.status(502).json({ error: "failed", detail: r?.err || null });
    }
    return res.status(504).json({ error: "timeout" });
  } catch (e) {
    console.error("voice: error", String(e).slice(0, 300));
    return res.status(500).json({ error: "server" });
  }
}
