// Fotoalbum: Claude erkennt Dinge auf einem Foto und macht daraus Vokabel-Karten (DE/EN/VI mit Lautschrift).
// Der Claude-Schlüssel bleibt nur hier auf dem Server.
import Anthropic from "@anthropic-ai/sdk";

export const config = { api: { bodyParser: { sizeLimit: "3mb" } } };
const client = new Anthropic();

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });
  if (!process.env.APP_CODE || req.headers["x-app-code"] !== process.env.APP_CODE) return res.status(401).json({ error: "wrong_code" });
  const { image } = req.body || {};
  if (typeof image !== "string" || image.length < 100 || image.length > 2800000) return res.status(400).json({ error: "bad_request" });

  const system =
    `You make vocabulary cards from a personal photo for Tien (Vietnamese, learning German and English) and her partner Sascha (German, learning Vietnamese). ` +
    `Pick up to 6 clearly visible, useful everyday things or actions in the photo. For each give: German word with article, ` +
    `a loose pronunciation of the German written with Vietnamese letters, the English word, a loose pronunciation of the English with Vietnamese letters, ` +
    `the Vietnamese word, and a loose pronunciation of the Vietnamese in German spelling. Also write one short warm caption of the photo in Vietnamese and in German. ` +
    `Answer only with JSON: {"vi":"caption","de":"Bildunterschrift","words":[["der Tisch","đe tít-sơ","table","thêi-bồ","cái bàn","kai ban"]]}`;
  try {
    const response = await client.messages.create({
      model: "claude-haiku-5-5", max_tokens: 1200, output_config: { effort: "low" }, system,
      messages: [{ role: "user", content: [
        { type: "image", source: { type: "base64", media_type: "image/jpeg", data: image } },
        { type: "text", text: "Vokabel-Karten bitte." }] }],
    });
    if (response.stop_reason === "refusal") return res.status(422).json({ error: "refused" });
    const out = response.content.filter((b) => b.type === "text").map((b) => b.text).join("");
    const m = out.match(/\{[\s\S]*\}/);
    let d; try { d = JSON.parse(m ? m[0] : out); } catch (e) { return res.status(502).json({ error: "empty" }); }
    const words = (Array.isArray(d.words) ? d.words : []).filter((w) => Array.isArray(w) && w.length >= 6).slice(0, 6)
      .map((w) => w.slice(0, 6).map((x) => String(x).slice(0, 80)));
    return res.status(200).json({ vi: String(d.vi || "").slice(0, 300), de: String(d.de || "").slice(0, 300), words });
  } catch (error) {
    console.error("words: upstream", error?.status, error?.name, error?.message);
    if (error instanceof Anthropic.RateLimitError) return res.status(429).json({ error: "rate_limited" });
    if (error instanceof Anthropic.AuthenticationError) return res.status(500).json({ error: "server_key" });
    if (/credit balance/i.test(error?.message || "")) return res.status(402).json({ error: "no_credit" });
    return res.status(502).json({ error: "upstream" });
  }
}
