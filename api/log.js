// Fehlerschreiber: die App meldet hier Fehler und wichtige Ereignisse (Sprachausgabe, Mikrofon) vom echten Handy.
// Nur technische Angaben (Fehlertext, Bereich, Version, Gerät), keine Nachrichten oder Lerntexte.
// Zu sehen in den Vercel-Logs unter "diag".
const KEEP = (v, n) => String(v == null ? "" : v).replace(/[\u0000-\u001f]/g, " ").slice(0, n);

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  let b = req.body || {};
  if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  if (!process.env.APP_CODE || b.code !== process.env.APP_CODE) return res.status(204).end();
  const items = Array.isArray(b.items) ? b.items.slice(0, 40) : [];
  for (const it of items) {
    console.log("diag", JSON.stringify({
      v: KEEP(b.v, 12), dev: KEEP(b.dev, 160), sid: KEEP(b.sid, 12), page: KEEP(it.page, 30),
      k: KEEP(it.k, 30), d: KEEP(it.d, 400), t: Number(it.t) || 0,
    }));
  }
  return res.status(204).end();
}
