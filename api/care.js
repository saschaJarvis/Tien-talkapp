// Anweisungen: Claude liest ein Pflege-Etikett (oder erkennt das Kleidungsstück) und schlägt Waschregeln auf Deutsch und Vietnamesisch vor.
// Der Claude-Schlüssel bleibt nur hier auf dem Server.
import Anthropic from "@anthropic-ai/sdk";

export const config = { api: { bodyParser: { sizeLimit: "3mb" } } };
const client = new Anthropic();
const TAGS = ["30", "40", "60", "fein", "wolle", "hand", "nowash", "notrockner", "trockner", "links", "nobuegeln", "buegeln1", "buegeln2", "reinigung", "nobleach", "liegend", "allein", "netz"];

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });
  if (!process.env.APP_CODE || req.headers["x-app-code"] !== process.env.APP_CODE) return res.status(401).json({ error: "wrong_code" });
  const { image } = req.body || {};
  if (typeof image !== "string" || image.length < 100 || image.length > 2800000) return res.status(400).json({ error: "bad_request" });
  const system =
    `You help Tien (Vietnamese) wash her partner Sascha's expensive clothes without damaging them. The photo shows a care label or a garment. ` +
    `Read the care symbols and text if visible; otherwise judge from the fabric and type, and be cautious (expensive clothes: prefer cold, delicate, no dryer). ` +
    `Answer only with JSON: {"name_de":"short German name of the item","name_vi":"Vietnamese name","tags":[...],"de":"2-4 short German instructions","vi":"the same in simple Vietnamese","label":true|false} ` +
    `where tags are chosen only from: ${TAGS.join(", ")} (30/40/60 = max. washing temperature, fein = delicate program, wolle = wool program, hand = hand wash, nowash = do not wash, notrockner = no tumble dryer, trockner = dryer ok, links = turn inside out, nobuegeln = do not iron, buegeln1 = iron low, buegeln2 = iron medium, reinigung = dry clean, nobleach = no bleach, liegend = dry flat, allein = wash separately (colour may run), netz = use a laundry bag). label = whether a care label was readable.`;
  try {
    const response = await client.messages.create({
      model: "claude-haiku-5-5", max_tokens: 900, output_config: { effort: "low" }, system,
      messages: [{ role: "user", content: [
        { type: "image", source: { type: "base64", media_type: "image/jpeg", data: image } },
        { type: "text", text: "Wie wasche ich das richtig?" }] }],
    });
    if (response.stop_reason === "refusal") return res.status(422).json({ error: "refused" });
    const out = response.content.filter((b) => b.type === "text").map((b) => b.text).join("");
    const m = out.match(/\{[\s\S]*\}/);
    let d; try { d = JSON.parse(m ? m[0] : out); } catch (e) { return res.status(502).json({ error: "empty" }); }
    const s = (x, n) => String(x || "").slice(0, n);
    return res.status(200).json({ name_de: s(d.name_de, 60), name_vi: s(d.name_vi, 60), de: s(d.de, 600), vi: s(d.vi, 600), label: !!d.label,
      tags: (Array.isArray(d.tags) ? d.tags : []).map(String).filter((t) => TAGS.includes(t)).slice(0, 8) });
  } catch (error) {
    console.error("care: upstream", error?.status, error?.name, error?.message);
    if (error instanceof Anthropic.RateLimitError) return res.status(429).json({ error: "rate_limited" });
    if (error instanceof Anthropic.AuthenticationError) return res.status(500).json({ error: "server_key" });
    if (/credit balance/i.test(error?.message || "")) return res.status(402).json({ error: "no_credit" });
    return res.status(502).json({ error: "upstream" });
  }
}
