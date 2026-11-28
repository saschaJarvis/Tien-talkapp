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

  const { text, from, to } = req.body || {};
  console.log("translate: request", { from, to, chars: typeof text === "string" ? text.length : -1 });
  if (typeof text !== "string" || !text.trim() || !LANGS[from] || !LANGS[to] || from === to) {
    return res.status(400).json({ error: "bad_request" });
  }
  if (text.length > MAX_CHARS) return res.status(413).json({ error: "too_long" });

  const system =
    `You translate everyday spoken conversation between Tien, a Vietnamese woman living in Germany, ` +
    `and German or English speakers. Translate the user's text from ${LANGS[from]} to ${LANGS[to]}. ` +
    `Use natural, friendly, polite everyday language that a native speaker would say. ` +
    `In Vietnamese prefer neutral pronouns (tôi / bạn) unless the text makes the relationship clear. ` +
    `If the text is already in ${LANGS[to]}, translate it into ${LANGS[from]} instead. ` +
    `Reply with only the translation: no quotes, no notes, no explanation.`;

  try {
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 4000,
      output_config: { effort: "low" },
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
    if (error instanceof Anthropic.APIError) return res.status(502).json({ error: "upstream", status: error.status });
    return res.status(502).json({ error: "upstream" });
  }
}
