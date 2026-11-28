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
  const { image, lang, target = "", topic = "" } = req.body || {};
  if (typeof image !== "string" || image.length < 100 || !LANGS[lang]) return res.status(400).json({ error: "bad_request" });
  console.log("write: request", { lang, kb: Math.round(image.length / 1024) });
  try {
    // Ein einziger Aufruf: erst genau abschreiben (ohne Lösung zu kennen), dann Grammatik prüfen. Spart eine ganze Wartezeit.
    const expl = lang === "vi" ? "German" : "Vietnamese";
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5", max_tokens: 900, output_config: { effort: "low" },
      betas: ["server-side-fallback-2026-07-01"], fallbacks: "default",
      system: `The image shows handwriting drawn with a finger on a phone by a beginner learning ${LANGS[lang]}. ` +
        `Step 1: transcribe exactly what is written, letter by letter, including mistakes, capitalization and missing accents or umlauts. Never correct anything in this step. ` +
        `Step 2: check the transcribed text as a ${LANGS[lang]} teacher: spelling, capitalization (German nouns!), articles, verb forms, word order, punctuation. ` +
        (topic ? `The learner was asked to write about: ${String(topic).slice(0, 200)}. ` : "") +
        `Answer ONLY with JSON: {"text":"exact transcription, empty if nothing readable","score":0-100 grammar and spelling quality,"fixed":"corrected text","notes":["max 3 very short explanations in simple ${expl}, each naming the mistake and the rule"]}. If everything is correct, notes is [] and score 95-100.`,
      messages: [{ role: "user", content: [
        { type: "image", source: { type: "base64", media_type: "image/png", data: image } },
        { type: "text", text: "Was steht hier?" },
      ] }],
    });
    const out = response.content.filter((b) => b.type === "text").map((b) => b.text).join("");
    let j = {}; try { j = JSON.parse((out.match(/\{[\s\S]*\}/) || ["{}"])[0]); } catch (e) { j = { text: out.trim() }; }
    const text = String(j.text || "").trim().slice(0, 500);
    const sc = Math.round(Number(j.score));
    const grammar = text && Number.isFinite(sc) ? { score: Math.max(0, Math.min(100, sc)), fixed: String(j.fixed || "").slice(0, 500), notes: (Array.isArray(j.notes) ? j.notes : []).slice(0, 3).map((n) => String(n).slice(0, 240)) } : null;
    return res.status(200).json({ text, grammar });
  } catch (error) {
    console.error("write: upstream", error?.status, error?.name, error?.message);
    if (error instanceof Anthropic.RateLimitError) return res.status(429).json({ error: "rate_limited" });
    if (error instanceof Anthropic.AuthenticationError) return res.status(500).json({ error: "server_key" });
    if (/credit balance/i.test(error?.message || "")) return res.status(402).json({ error: "no_credit" });
    return res.status(502).json({ error: "upstream" });
  }
}

