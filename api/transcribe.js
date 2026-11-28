// Sprache zu Text: nimmt eine Aufnahme aus der App und lässt sie von ElevenLabs (Scribe) umwandeln.
// Der ElevenLabs-Schlüssel liegt nur hier auf dem Server (Umgebungsvariable ELEVENLABS_API_KEY).
export const config = { api: { bodyParser: false } };

const LANG = { vi: "vie", de: "deu", en: "eng" };
const MAX_BYTES = 8 * 1024 * 1024; // etwa 2 bis 3 Minuten Sprache

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const c of req) {
    size += c.length;
    if (size > MAX_BYTES) throw new Error("too_large");
    chunks.push(c);
  }
  return Buffer.concat(chunks);
}

export default async function handler(req, res) {
  if (req.method === "GET") return res.status(200).json({ configured: !!process.env.ELEVENLABS_API_KEY });
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });
  if (!process.env.APP_CODE || req.headers["x-app-code"] !== process.env.APP_CODE) {
    return res.status(401).json({ error: "wrong_code" });
  }
  if (!process.env.ELEVENLABS_API_KEY) return res.status(501).json({ error: "not_configured" });

  const lang = LANG[req.query?.lang] || null;
  let audio;
  try {
    audio = await readBody(req);
  } catch {
    return res.status(413).json({ error: "too_long" });
  }
  if (!audio.length) return res.status(400).json({ error: "bad_request" });

  const type = req.headers["content-type"] || "audio/mp4";
  const form = new FormData();
  form.append("model_id", "scribe_v1");
  if (lang) form.append("language_code", lang);
  form.append("file", new Blob([audio], { type }), "aufnahme" + (type.includes("webm") ? ".webm" : ".m4a"));

  try {
    const r = await fetch("https://api.elevenlabs.io/v1/speech-to-text", {
      method: "POST",
      headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY },
      body: form,
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      console.error("transcribe: upstream", r.status);
      return res.status(r.status === 429 ? 429 : 502).json({ error: r.status === 429 ? "rate_limited" : "upstream" });
    }
    return res.status(200).json({ text: String(data.text || "").trim() });
  } catch (e) {
    console.error("transcribe: fetch failed", e?.message);
    return res.status(502).json({ error: "upstream" });
  }
}
