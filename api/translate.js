// Sicherer Vermittler: Nur dieser Server kennt den Claude-Schlüssel (Umgebungsvariable ANTHROPIC_API_KEY).
// Die App auf dem Handy schickt nur den Text und den App-Code, nie den Schlüssel.
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic(); // liest ANTHROPIC_API_KEY aus der Umgebung
const LANGS = { vi: "Vietnamese", de: "German", en: "English" };
const MAX_CHARS = 1500;

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });

  // Zugangscode, damit Fremde den Vermittler nicht auf deine Kosten benutzen.
  if (!process.env.APP_CODE || req.headers["x-app-code"] !== process.env.APP_CODE) {
    console.warn("translate: wrong_code", { codeSet: !!process.env.APP_CODE, codeSent: !!req.headers["x-app-code"] });
    return res.status(401).json({ error: "wrong_code" });
  }

  const { text, from, to, who = "partner", context = [] } = req.body || {};
  console.log("translate: request", { from, to, chars: typeof text === "string" ? text.length : -1 });
  if (typeof text !== "string" || !text.trim() || !LANGS[from] || !LANGS[to] || from === to) {
    return res.status(400).json({ error: "bad_request" });
  }
  if (text.length > MAX_CHARS) return res.status(413).json({ error: "too_long" });

  const ctx = (Array.isArray(context) ? context : []).slice(-4)
    .map((c) => `- ${String(c.src || "").slice(0, 300)} => ${String(c.t || "").slice(0, 300)}`).join("\n");
  const register = who === "partner"
    ? `The conversation is between Tien and her German partner Sascha, a loving couple. In Vietnamese, Sascha is "anh" and Tien is "em" ` +
      `(when Sascha speaks: anh = I, em = you; when Tien speaks: em = I, anh = you). In German use "du"; in English keep it warm and casual.`
    : `Tien is talking with other people (shop staff, doctors, officials, neighbours). In Vietnamese use polite neutral forms ` +
      `(tôi; anh/chị or bạn as fits the context). In German use the polite "Sie" unless the text clearly uses "du".`;
  const system =
    `You are an expert interpreter for everyday spoken conversation between Tien, a Vietnamese woman living in Germany, ` +
    `and German or English speakers. Translate the user's text from ${LANGS[from]} to ${LANGS[to]}.\n` +
    `${register}\n` +
    `Translate the meaning, not word by word: sound like a native speaker would naturally say it, keep the tone (affection, humour, politeness), ` +
    `use correct Vietnamese diacritics and natural particles (nhé, ạ, nha) where they fit. The input often comes from speech recognition: ` +
    `silently fix obvious recognition mistakes and missing punctuation. Keep names, numbers, times and addresses exact.\n` +
    (ctx ? `Recent conversation for context (do not translate it):\n${ctx}\n` : "") +
    `If the text is already in ${LANGS[to]}, translate it into ${LANGS[from]} instead. ` +
    `Reply with only the translation: no quotes, no notes, no explanation.`;

  try {
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 4000,
      output_config: { effort: "medium" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system,
      messages: [{ role: "user", content: text }],
    });

    if (response.stop_reason === "refusal") return res.status(422).json({ error: "refused" });
    const translation = response.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();
    if (!translation) return res.status(502).json({ error: "empty" });
    return res.status(200).json({ translation });
  } catch (error) {
    console.error("translate: upstream", error?.status, error?.name, error?.message);
    if (error instanceof Anthropic.RateLimitError) return res.status(429).json({ error: "rate_limited" });
    if (error instanceof Anthropic.AuthenticationError) return res.status(500).json({ error: "server_key" });
    if (/credit balance/i.test(error?.message || "")) return res.status(402).json({ error: "no_credit" });
    if (error instanceof Anthropic.APIError) return res.status(502).json({ error: "upstream", status: error.status });
    return res.status(502).json({ error: "upstream" });
  }
}
