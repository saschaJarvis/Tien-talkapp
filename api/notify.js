// Telegram-Nachricht an Sascha, z. B. wenn Tien einen Stufentest besteht.
// Braucht TELEGRAM_BOT_TOKEN (von @BotFather) als Vercel-Umgebungsvariable. TELEGRAM_CHAT_ID ist Saschas Chat mit dem Bot;
// fehlt sie noch, nimmt der Server den letzten privaten Chat, der dem Bot geschrieben hat (Sascha drückt dort einmal „Start“).
// Der Text wird hier auf dem Server zusammengebaut, die App schickt nur erlaubte Werte.
const LEVELS = ["Pre-A1", "A1.1", "A1.2", "A2.1", "A2.2", "B1", "B2", "C1", "C2"];
const LANG = { de: "Deutsch", en: "Englisch" };

async function tg(method, body) {
  const r = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/${method}`, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body || {}),
  });
  const d = await r.json().catch(() => ({}));
  if (!d.ok) throw new Error(`telegram ${method} ${r.status} ${d.description || ""}`);
  return d.result;
}

async function chatId() {
  if (process.env.TELEGRAM_CHAT_ID) return process.env.TELEGRAM_CHAT_ID;
  const ups = await tg("getUpdates", { limit: 50 });
  const priv = ups.map((u) => u.message && u.message.chat).filter((c) => c && c.type === "private");
  const c = priv[priv.length - 1];
  if (c) console.log("notify: chat found, set TELEGRAM_CHAT_ID", { chat: c.id, name: c.first_name || "" });
  return c ? c.id : null;
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });
  if (!process.env.APP_CODE || req.headers["x-app-code"] !== process.env.APP_CODE) return res.status(401).json({ error: "wrong_code" });
  if (!process.env.TELEGRAM_BOT_TOKEN) return res.status(200).json({ ok: false, error: "no_token" });
  const { kind, lang, level, next, p } = req.body || {};
  let text;
  if (kind === "test") text = "✅ Tien TalkApp ist mit Telegram verbunden. Hier kommt ab jetzt eine Nachricht, wenn Tien einen Stufentest besteht.";
  else if (kind === "pass" && LANG[lang] && LEVELS.includes(level) && Number.isInteger(p) && p >= 0 && p <= 100) {
    text = `🎓 Tien hat den Stufentest ${LANG[lang]} ${level} bestanden, mit ${p} %!` +
      (LEVELS.includes(next) ? ` Neue Stufe: ${next}.` : "") + " Sag ihr, wie stolz du bist ❤";
  } else return res.status(400).json({ error: "bad_request" });
  try {
    const id = await chatId();
    if (!id) return res.status(200).json({ ok: false, error: "no_chat" });
    await tg("sendMessage", { chat_id: id, text });
    console.log("notify: sent", { kind, lang: lang || "", level: level || "" });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error("notify: failed", e?.message);
    return res.status(502).json({ ok: false, error: "upstream" });
  }
}
