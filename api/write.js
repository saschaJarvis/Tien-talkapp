// Handschrift lesen: Tien schreibt mit dem Finger, die App schickt das Bild, Claude liest genau, was dasteht.
import Anthropic from "@anthropic-ai/sdk";

export const config = { api: { bodyParser: { sizeLimit: "2mb" } } };

const client = new Anthropic();
const LANGS = { vi: "Vietnamese", de: "German", en: "English" };

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });
  if (!process.env.APP_CODE || req.headers["x-app-code"] !== process.env.APP_CODE) {
    console.warn("write: wrong_code");
    return res.status(401).json({ error: "wrong_code" });
  }
  const { image, lang } = req.body || {};
  if (typeof image !== "string" || image.length < 100 || !LANGS[lang]) return res.status(400).json({ error: "bad_request" });
  console.log("write: request", { lang, kb: Math.round(image.length / 1024) });
  try {
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5", max_tokens: 400, output_config: { effort: "low" },
      betas: ["server-side-fallback-2026-07-01"], fallbacks: "default",
      system: `The image shows handwriting drawn with a finger on a phone by a beginner learning ${LANGS[lang]}. ` +
        `Transcribe exactly what is written, letter by letter, including mistakes and missing accents or umlauts. Do not correct anything. ` +
        `Answer with the transcribed text only. If nothing readable is there, answer with a single "?".`,
      messages: [{ role: "user", content: [
        { type: "image", source: { type: "base64", media_type: "image/png", data: image } },
        { type: "text", text: "Was steht hier?" },
      ] }],
    });
    const text = response.content.filter((b) => b.type === "text").map((b) => b.text).join("").trim();
    return res.status(200).json({ text: text === "?" ? "" : text });
  } catch (error) {
    console.error("write: upstream", error?.status, error?.name, error?.message);
    if (error instanceof Anthropic.RateLimitError) return res.status(429).json({ error: "rate_limited" });
    if (error instanceof Anthropic.AuthenticationError) return res.status(500).json({ error: "server_key" });
    return res.status(502).json({ error: "upstream" });
  }
}
