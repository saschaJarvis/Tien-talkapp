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
    let text = response.content.filter((b) => b.type === "text").map((b) => b.text).join("").trim();
    if (text === "?") text = "";
    // Zweiter Schritt: Grammatik des Geschriebenen prüfen (erst nach dem neutralen Lesen, damit nichts geschönt wird)
    const grammar = text ? await checkGrammar(text, lang, String(target).slice(0, 300), String(topic).slice(0, 200)) : null;
    return res.status(200).json({ text, grammar });
  } catch (error) {
    console.error("write: upstream", error?.status, error?.name, error?.message);
    if (error instanceof Anthropic.RateLimitError) return res.status(429).json({ error: "rate_limited" });
    if (error instanceof Anthropic.AuthenticationError) return res.status(500).json({ error: "server_key" });
    if (/credit balance/i.test(error?.message || "")) return res.status(402).json({ error: "no_credit" });
    return res.status(502).json({ error: "upstream" });
  }
}

async function checkGrammar(text, lang, target, topic) {
  const expl = lang === "vi" ? "German" : "Vietnamese";
  const system =
    `You are a kind, precise ${LANGS[lang]} teacher. A learner handwrote the text below. Check spelling, capitalization ` +
    `(German nouns!), articles and gender, verb forms, word order and punctuation. ` +
    (target ? `The intended sentence was: "${target}". Judge whether the learner's text is correct ${LANGS[lang]}; a different but correct wording is fine. ` : "") +
    (topic ? `The learner was asked to write freely about: ${topic}. ` : "") +
    `Answer ONLY with JSON: {"score":0-100 grammar and spelling quality,"fixed":"the corrected text in ${LANGS[lang]}",` +
    `"notes":["max 3 very short explanations in simple ${expl}, each naming the mistake and the rule, e.g. Haus viết hoa vì là danh từ"]}. ` +
    `If everything is correct, notes is [] and score 95-100. Be encouraging, no extra text.`;
  try {
    const r = await client.beta.messages.create({
      model: "claude-opus-5-5", max_tokens: 700, output_config: { effort: "low" },
      betas: ["server-side-fallback-2026-07-01"], fallbacks: "default",
      system, messages: [{ role: "user", content: text }],
    });
    const out = r.content.filter((b) => b.type === "text").map((b) => b.text).join("");
    const j = JSON.parse((out.match(/\{[\s\S]*\}/) || ["{}"])[0]);
    const score = Math.max(0, Math.min(100, Math.round(Number(j.score))));
    if (!Number.isFinite(score)) return null;
    return { score, fixed: String(j.fixed || "").slice(0, 500), notes: (Array.isArray(j.notes) ? j.notes : []).slice(0, 3).map((n) => String(n).slice(0, 240)) };
  } catch (error) {
    console.error("write: grammar", error?.status, error?.message);
    return null;
  }
}
