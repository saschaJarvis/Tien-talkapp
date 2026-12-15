// Tiens echte Lernzeit: das Handy misst pro Bereich, wie lange Tien aktiv ist (auch offline) und schickt die Tageszahlen hierher.
// Gespeichert wird in Supabase (Tabelle study_days, nur über study_put/study_list mit STUDY_SECRET, das nur dieser Server kennt).
// POST  {code, dev, rows:[{d:"2026-12-05", data:{...}}]}   -> Tageszahlen eines Geräts speichern (überschreibt den Tag)
// GET   ?days=14  (Header x-app-code)                       -> Tage zusammengefasst, für Saschas Ansicht
// GET   vom Vercel-Zeitplan (Authorization: Bearer CRON_SECRET) -> Telegram-Zusammenfassung an Sascha
// POST  {code, dev, live:{sec, act}}                       -> Live-Status (v111): Bereich + Art (tippt/spricht/…), nie Inhalte
// GET   ?live=1 (Header x-app-code)                        -> Live-Status für Saschas Handy
// Es werden nur Zahlen gespeichert (Sekunden pro Bereich, Anzahl Antworten usw.), keine Texte.
const SB_URL = "https://ornwndjujpkiqihlknmt.supabase.co";
const SB_KEY = "sb_publishable_El7s4sQ-kDB9nJucOn1wrg_YMTX7wzU";

export const SECTIONS = {
  learn: ["Lehrer (Thầy Sascha)", 1], vocab: ["Vokabeln", 1], levels: ["Lernstufen und Lernkartei", 1], daily: ["Tages-Challenge", 1],
  grammar: ["Grammatik", 1], write: ["Schreiben", 1], story: ["Erzählungen", 1], duel: ["Duell", 1], phrases: ["Sätze", 1],
  "3d": ["Mit 3D-Sascha reden", 1], home: ["Startseite (mit Sascha reden)", 1],
  translate: ["Übersetzer", 0], convo: ["Gespräch (Übersetzer)", 0], photo: ["Foto übersetzen", 0], pair: ["Chat mit Sascha", 0],
  letters: ["Liebesbriefe", 0], explore: ["Entdecken", 0], care: ["Anweisungen", 0], old: ["Lernen (frühere Messung)", 1],
};
const LIVE_ACTS = ["type", "talk", "tap", "listen", "idle", "off"];
const NUMS = ["a", "p", "k", "ch", "lt", "xp", "lvl", "st", "f", "l", "ll", "ss", "tz", "hz"];
// Morgen-Herz (hearts.js): erster Tag und Anzahl, für die Meldung "Herz nicht geöffnet"
const HEART_START = "2026-12-07"; // läuft jedes Jahr von vorne, kein Ende

async function rpc(fn, args) {
  const r = await fetch(`${SB_URL}/rest/v1/rpc/${fn}`, {
    method: "POST", headers: { "Content-Type": "application/json", apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` },
    body: JSON.stringify({ p_secret: process.env.STUDY_SECRET, ...args }),
  });
  if (!r.ok) throw new Error(`supabase ${fn} ${r.status} ${(await r.text()).slice(0, 200)}`);
  const t = await r.text(); // live_put liefert nichts zurück (leere Antwort)
  return t ? JSON.parse(t) : null;
}

// nur bekannte Felder und Zahlen übernehmen
function clean(data) {
  const out = { s: {} };
  const s = data && typeof data.s === "object" ? data.s : {};
  for (const [k, v] of Object.entries(s)) if (SECTIONS[k] && Number.isFinite(+v) && +v > 0) out.s[k] = Math.min(86400, Math.round(+v));
  for (const k of NUMS) if (data && data[k] != null && Number.isFinite(+data[k])) out[k] = Math.round(+data[k]);
  for (const k of ["de", "en"]) if (data && typeof data[k] === "string") out[k] = data[k].slice(0, 12);
  if (data && typeof data.dv === "string") out.dv = data.dv.slice(0, 40);
  if (data && Array.isArray(data.h) && data.h.length <= 24) out.h = Array.from({ length: 24 }, (_, i) => Math.max(0, Math.min(3600, Math.round(+data.h[i] || 0))));
  return out;
}

// alle Geräte eines Tages zusammenzählen (Tien kann Safari und die Home-Bildschirm-App getrennt nutzen)
function merge(list) {
  const by = {};
  for (const row of list) {
    const d = row.day, x = row.data || {}, m = (by[d] = by[d] || { d, s: {}, a: 0, psum: 0, k: 0, ch: 0, lt: 0, f: 0, l: 0, hz: 0, devs: 0 });
    m.devs++;
    if (Array.isArray(x.h)) { m.h = m.h || Array(24).fill(0); x.h.forEach((v, i) => { if (i < 24) m.h[i] += +v || 0; }); }
    for (const [k, v] of Object.entries(x.s || {})) m.s[k] = (m.s[k] || 0) + v;
    m.a += x.a || 0; m.psum += (x.p || 0) * (x.a || 0); m.k += x.k || 0; m.ch = Math.max(m.ch, x.ch || 0); m.lt += x.lt || 0; m.hz = Math.max(m.hz, x.hz || 0);
    if (x.f && (!m.f || x.f < m.f)) m.f = x.f;
    if (x.l && x.l > m.l) { m.l = x.l; m.tz = x.tz; }
    if (x.ll && x.ll > (m.ll || 0)) { m.ll = x.ll; m.ss = x.ss || 0; m.lltz = x.tz; }
    for (const k of ["xp", "lvl", "st", "de", "en"]) if (x[k] != null && (m._t == null || x.l >= m._t)) m[k] = x[k];
    if (x.l != null && (m._t == null || x.l >= m._t)) m._t = x.l;
  }
  return Object.values(by).map((m) => {
    let learn = 0, other = 0;
    for (const [k, v] of Object.entries(m.s)) (SECTIONS[k] && SECTIONS[k][1] ? (learn += v) : (other += v));
    const p = m.a ? Math.round(m.psum / m.a) : null;
    delete m.psum; delete m._t;
    return { ...m, p, learn, other };
  }).sort((a, b) => (a.d < b.d ? 1 : -1));
}

const mins = (sec) => { const m = Math.round((sec || 0) / 60); return m < 60 ? `${m} Min.` : `${Math.floor(m / 60)} Std. ${m % 60} Min.`; };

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
  return c ? c.id : null;
}

// Tiens Ortszeit aus dem letzten Eintrag (tz = Minuten Abstand zu UTC, wie vom Handy gemeldet)
function tienDay(days, now = Date.now()) {
  const tz = (days.find((d) => d.tz != null) || {}).tz;
  const off = tz != null ? -tz : 60; // ohne Angabe: deutsche Zeit
  const local = new Date(now + off * 60000);
  if (local.getUTCHours() < 12) local.setUTCDate(local.getUTCDate() - 1); // am frühen Morgen: den Vortag melden
  return local.toISOString().slice(0, 10);
}

export function reportText(days, now) {
  const dk = tienDay(days, now), t = days.find((d) => d.d === dk);
  const dt = new Date(dk + "T12:00:00Z").toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "numeric", timeZone: "UTC" });
  const week = days.filter((d) => d.d > new Date(new Date(dk + "T12:00:00Z").getTime() - 7 * 864e5).toISOString().slice(0, 10) && d.d <= dk);
  const wk = week.reduce((a, d) => a + d.learn, 0), wd = week.filter((d) => d.learn >= 60).length, wt = `${wd} ${wd === 1 ? "Tag" : "Tagen"}`;
  const heart = dk >= HEART_START ? (t && t.hz ? `💗 Morgen-Herz geöffnet (Herz ${t.hz})` : "💔 Tien hat ihr Morgen-Herz heute nicht angetippt.") : "";
  if (!t || (!t.learn && !t.other)) return [`📚 Tiens Lerntag (${dt}): nichts gelernt.`, heart, `Diese Woche: ${mins(wk)} an ${wt}.`].filter(Boolean).join("\n");
  const parts = Object.entries(t.s).filter(([k, v]) => SECTIONS[k] && SECTIONS[k][1] && v >= 30).sort((a, b) => b[1] - a[1]).map(([k, v]) => `• ${SECTIONS[k][0]}: ${mins(v)}`);
  const extra = Object.entries(t.s).filter(([k, v]) => SECTIONS[k] && !SECTIONS[k][1] && v >= 30).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${SECTIONS[k][0]} ${mins(v)}`);
  const facts = [];
  if (t.a) facts.push(`✍️ ${t.a} Antworten${t.p != null ? `, Schnitt ${t.p} %` : ""}`);
  if (t.k) facts.push(`🗂 ${t.k} Karteikarten`);
  if (t.ch) facts.push(`🏆 Challenge ${t.ch}/5`);
  if (t.lt) facts.push(`🎓 Stufentest gemacht`);
  const hm = (ts) => new Date(ts + (t.tz != null ? -t.tz : 60) * 60000).toISOString().slice(11, 16);
  return [`📚 Tiens Lerntag (${dt}): ${mins(t.learn)} gelernt`,
    ...parts,
    facts.join(" · "),
    extra.length ? `Sonst in der App: ${extra.join(", ")}` : "",
    t.f && t.l ? `Aktiv zwischen ${hm(t.f)} und ${hm(t.l)} Uhr (ihre Zeit)` : "",
    heart,
    `Diese Woche: ${mins(wk)} an ${wt}${t.st ? ` · 🔥 ${t.st} Tage am Stück` : ""}`,
  ].filter(Boolean).join("\n");
}

export default async function handler(req, res) {
  if (!process.env.STUDY_SECRET) return res.status(200).json({ ok: false, error: "no_secret" });
  try {
    // Zeitplan (oder Test-Knopf in Saschas Ansicht): Telegram-Nachricht mit dem Lerntag
    const auth = req.headers.authorization || "";
    const isCron = req.method === "GET" && process.env.CRON_SECRET && auth === `Bearer ${process.env.CRON_SECRET}`;
    const isTest = req.method === "GET" && req.query.report === "1" && process.env.APP_CODE && req.headers["x-app-code"] === process.env.APP_CODE;
    if (isCron || isTest) {
      if (!process.env.TELEGRAM_BOT_TOKEN) { console.log("study: report skipped, no TELEGRAM_BOT_TOKEN"); return res.status(200).json({ ok: false, error: "no_token" }); }
      const from = new Date(Date.now() - 9 * 864e5).toISOString().slice(0, 10);
      const days = merge(await rpc("study_list", { p_from: from }));
      const id = await chatId();
      if (!id) { console.log("study: report skipped, no chat"); return res.status(200).json({ ok: false, error: "no_chat" }); }
      await tg("sendMessage", { chat_id: id, text: reportText(days) });
      console.log("study: report sent", isCron ? "cron" : "test");
      return res.status(200).json({ ok: true });
    }

    if (req.method === "POST") {
      let b = req.body || {};
      if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = {}; } }
      const code = b.code || req.headers["x-app-code"];
      if (!process.env.APP_CODE || code !== process.env.APP_CODE) return res.status(401).json({ error: "wrong_code" });
      const dev = String(b.dev || "");
      if (b.live && typeof b.live === "object" && /^[a-z0-9]{6,24}$/.test(dev)) {
        const sec = String(b.live.sec || "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 16);
        const act = LIVE_ACTS.includes(b.live.act) ? b.live.act : "";
        await rpc("live_put", { p_dev: dev, p_sec: sec, p_act: act });
        return res.status(200).json({ ok: true });
      }
      if (!/^[a-z0-9]{6,24}$/.test(dev) || !Array.isArray(b.rows)) return res.status(400).json({ error: "bad_request" });
      const rows = b.rows.slice(0, 70).filter((r) => r && /^\d{4}-\d{2}-\d{2}$/.test(r.d)).map((r) => ({ d: r.d, data: clean(r.data) }));
      const n = rows.length ? await rpc("study_put", { p_dev: dev, p_rows: rows }) : 0;
      console.log("study: put", JSON.stringify({ dev, n, days: rows.map((r) => r.d + "=" + Object.values(r.data.s).reduce((a, v) => a + v, 0)).slice(0, 4).join(",") }));
      return res.status(200).json({ ok: true, n });
    }

    if (req.method === "GET") {
      if (!process.env.APP_CODE || req.headers["x-app-code"] !== process.env.APP_CODE) return res.status(401).json({ error: "wrong_code" });
      if (req.query.live === "1") {
        const list = await rpc("live_get", {});
        return res.status(200).json({ ok: true, live: list.map((r) => ({ sec: r.sec, act: r.act, age: r.age_s })) });
      }
      const n = Math.min(400, Math.max(1, parseInt(req.query.days, 10) || 14));
      const from = new Date(Date.now() - (n + 1) * 864e5).toISOString().slice(0, 10);
      const days = merge(await rpc("study_list", { p_from: from }));
      return res.status(200).json({ ok: true, days, names: Object.fromEntries(Object.entries(SECTIONS).map(([k, v]) => [k, v])) });
    }
    return res.status(405).json({ error: "method_not_allowed" });
  } catch (e) {
    console.error("study: failed", e?.message);
    return res.status(502).json({ ok: false, error: "upstream" });
  }
}
