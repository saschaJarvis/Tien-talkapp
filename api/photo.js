// Foto-Übersetzung: Die App schickt ein verkleinertes Foto, Claude liest den Text darauf und übersetzt ihn.
// Der Claude-Schlüssel bleibt nur hier auf dem Server.
import Anthropic from "@anthropic-ai/sdk";

export const config = { api: { bodyParser: { sizeLimit: "4mb" } } };

const client = new Anthropic();
const LANGS = { vi: "Vietnamese", de: "German", en: "English" };
const TYPES = ["image/jpeg", "image/png", "image/webp"];

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });
  if (!process.env.APP_CODE || req.headers["x-app-code"] !== process.env.APP_CODE) {
    console.warn("photo: wrong_code", { codeSet: !!process.env.APP_CODE, codeSent: !!req.headers["x-app-code"] });
    return res.status(401).json({ error: "wrong_code" });
  }

  const { image, mediaType = "image/jpeg", to } = req.body || {};
  console.log("photo: request", { to, kb: typeof image === "string" ? Math.round(image.length / 1024) : -1 });
  if (typeof image !== "string" || image.length < 100 || !LANGS[to] || !TYPES.includes(mediaType)) {
    return res.status(400).json({ error: "bad_request" });
  }

  const system =
    `You help Tien, a Vietnamese woman living in Germany, understand photos of text: signs, menus, letters, ` +
    `packaging, forms, screens. Read all readable text in the photo and translate it into ${LANGS[to]}. ` +
    `Keep the layout simple: one line per line or item, keep prices, numbers, dates and names as they are. ` +
    `Use natural everyday ${LANGS[to]}. If the text is already in ${LANGS[to]}, translate it into German instead ` +
    `(or into Vietnamese if it is German). If a letter or form asks the reader to do something, add one short ` +
    `line at the end starting with "→ " that says what to do, in ${LANGS[to]}.\n` +
    `Answer exactly in this format:\n<original>\nthe text as written in the photo\n</original>\n` +
    `<translation>\nthe translation\n</translation>\n` +
    `If there is no readable text, describe briefly in ${LANGS[to]} what the photo shows inside <translation> and leave <original> empty.`;

  try {
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 6000,
      output_config: { effort: "low" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system,
      messages: [{
        role: "user",
        content: [
          { type: "image", source: { type: "base64", media_type: mediaType, data: image } },
          { type: "text", text: "Bitte lesen und übersetzen." },
        ],
      }],
    });

    if (response.stop_reason === "refusal") return res.status(422).json({ error: "refused" });
    const out = response.content.filter((b) => b.type === "text").map((b) => b.text).join("");
    const pick = (tag) => (out.match(new RegExp(`<${tag}>([\\s\\S]*?)(?:</${tag}>|$)`)) || [])[1]?.trim() || "";
    const translation = pick("translation") || out.replace(/<\/?(original|translation)>/g, "").trim();
    if (!translation) return res.status(502).json({ error: "empty" });
    return res.status(200).json({ original: pick("original"), translation });
  } catch (error) {
    console.error("photo: upstream", error?.status, error?.name, error?.message);
    if (error instanceof Anthropic.RateLimitError) return res.status(429).json({ error: "rate_limited" });
    if (error instanceof Anthropic.AuthenticationError) return res.status(500).json({ error: "server_key" });
    if (/credit balance/i.test(error?.message || "")) return res.status(402).json({ error: "no_credit" });
    return res.status(502).json({ error: "upstream" });
  }
}
