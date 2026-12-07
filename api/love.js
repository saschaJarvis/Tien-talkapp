// "Wir zwei": gemeinsame Herzens-Sachen von Tien und Sascha, ganz ohne Kopplung der Handys.
// Sprachnachrichten, Fotoalbum (Lernkarten), Gutscheine, Lieder und das nächste Treffen liegen in Supabase (Tabelle love_items),
// Zugriff nur über die RPCs love_* mit STUDY_SECRET, das nur dieser Server kennt. Die App braucht nur den App-Code.
// GET  ?kind=voice            -> Liste (ohne Dateien)
// GET  ?blob=ID               -> Datei (Base64) eines Eintrags
// POST {a:"put", kind, sender, meta, blob}  -> neuer Eintrag (bei Nachricht/Gutschein von Tien: Telegram an Sascha)
// POST {a:"meta", id, patch}  -> Felder ändern (gehört, eingelöst ...)
// POST {a:"del", id}          -> löschen
// POST {a:"lyrics", lines, to}        -> Liedzeilen übersetzen (Claude)
// POST {a:"card", image, mediaType}   -> Lernkarte zu einem Foto vorschlagen (Claude)
import Anthropic from "@anthropic-ai/sdk";

export const config = { api: { bodyParser: { sizeLimit: "4mb" } }, maxDuration: 60 };

const SB_URL = "https://ornwndjujpkiqihlknmt.supabase.co";
const SB_KEY = "sb_publishable_El7s4sQ-kDB9nJucOn1wrg_YMTX7wzU";
const KINDS = ["voice", "photo", "gift", "song", "meet"];
const LANGS = { vi: "Vietnamese", de: "German", en: "English" };
const client = new Anthropic();

async function rpc(fn, args) {
  const r = await fetch(`${SB_URL}/rest/v1/rpc/${fn}`, {
    method: "POST", headers: { "Content-Type": "application/json", apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` },
    body: JSON.stringify({ p_secret: process.env.STUDY_SECRET, ...args }),
  });
  if (!r.ok) throw new Error(`supabase ${fn} ${r.status} ${(await r.text()).slice(0, 200)}`);
  return r.json();
}

async function tg(text) {
  const tok = process.env.TELEGRAM_BOT_TOKEN;
  if (!tok) return;
  try {
    let id = process.env.TELEGRAM_CHAT_ID;
    if (!id) {
      const u = await (await fetch(`https://api.telegram.org/bot${tok}/getUpdates`, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" })).json();
      const c = (u.result || []).map((x) => x.message && x.message.chat).filter((c) => c && c.type === "private").pop();
      id = c && c.id;
    }
    if (id) await fetch(`https://api.telegram.org/bot${tok}/sendMessage`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chat_id: id, text }) });
  } catch (e) { console.warn("love: telegram", e?.message); }
}

const s = (v, n) => String(v == null ? "" : v).slice(0, n);

async function ask(system, content, max = 3000, effort = "low") {
  const r = await client.beta.messages.create({
    model: "claude-opus-5-5", max_tokens: max, output_config: { effort },
    betas: ["server-side-fallback-2026-07-01"], fallbacks: "default",
    system, messages: [{ role: "user", content }],
  });
  if (r.stop_reason === "refusal") throw Object.assign(new Error("refused"), { code: "refused" });
  const out = r.content.filter((b) => b.type === "text").map((b) => b.text).join("").trim();
  const m = out.match(/[[{][\s\S]*[\]}]/);
  return JSON.parse(m ? m[0] : out);
}

export default async function handler(req, res) {
  if (!process.env.APP_CODE || req.headers["x-app-code"] !== process.env.APP_CODE) return res.status(401).json({ error: "wrong_code" });
  if (!process.env.STUDY_SECRET) return res.status(500).json({ error: "no_secret" });
  try {
    if (req.method === "GET") {
      if (req.query.blob) {
        const blob = await rpc("love_blob", { p_id: parseInt(req.query.blob, 10) || 0 });
        res.setHeader("Cache-Control", "private, max-age=86400");
        return res.status(200).json({ blob: blob || null });
      }
      const kind = KINDS.includes(req.query.kind) ? req.query.kind : null;
      const items = await rpc("love_list", { p_kind: kind });
      return res.status(200).json({ ok: true, items });
    }
    if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });
    let b = req.body || {};
    if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = {}; } }

    if (b.a === "put") {
      if (!KINDS.includes(b.kind) || !["tien", "sascha"].includes(b.sender)) return res.status(400).json({ error: "bad_request" });
      const meta = b.meta && typeof b.meta === "object" ? b.meta : {};
      const blob = typeof b.blob === "string" && b.blob.length ? b.blob : null;
      if (blob && blob.length > 2200000) return res.status(413).json({ error: "too_long" });
      const id = await rpc("love_put", { p_kind: b.kind, p_sender: b.sender, p_meta: meta, p_blob: blob });
      console.log("love: put", b.kind, b.sender, id, blob ? Math.round(blob.length / 1024) + "kb" : "");
      if (b.sender === "tien" && b.kind === "voice") await tg(`💌 Tien hat dir eine Sprachnachricht geschickt${meta.de ? `:\n„${s(meta.de, 500)}“` : "."}\nÖffne die Tien TalkApp → Wir zwei.`);
      if (b.sender === "tien" && b.kind === "gift") await tg(`🎁 Tien löst einen Gutschein ein: ${s(meta.de || meta.t, 200)}\nSie hat ihn sich mit einer geschafften Challenge verdient. ❤`);
      return res.status(200).json({ ok: true, id });
    }
    if (b.a === "meta") {
      const patch = b.patch && typeof b.patch === "object" ? b.patch : {};
      const ok = await rpc("love_meta", { p_id: parseInt(b.id, 10) || 0, p_patch: patch });
      if (patch.st === "sent" && b.from === "tien") await tg(`🎁 Tien möchte einen Gutschein einlösen: ${s(b.title, 200)}`);
      return res.status(200).json({ ok });
    }
    if (b.a === "del") {
      const ok = await rpc("love_del", { p_id: parseInt(b.id, 10) || 0 });
      return res.status(200).json({ ok });
    }
    if (b.a === "yt") {
      const m = String(b.url || "").match(/^https:\/\/www\.youtube\.com\/watch\?v=([A-Za-z0-9_-]{11})$/);
      if (!m) return res.status(400).json({ error: "bad_request" });
      const r = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(m[0])}`);
      const d = r.ok ? await r.json().catch(() => ({})) : {};
      return res.status(200).json({ ok: true, title: s(d.title, 120), author: s(d.author_name, 80) });
    }
    if (b.a === "lyrics") {
      const lines = (Array.isArray(b.lines) ? b.lines : []).slice(0, 120).map((l) => s(l, 200));
      const to = LANGS[b.to] ? b.to : "vi";
      if (!lines.length) return res.status(400).json({ error: "bad_request" });
      const out = await ask(
        `You translate song lyrics line by line for Tien (Vietnamese) and her German partner Sascha, so they can sing along and learn. ` +
        `For each input line give a natural, singable-meaning translation into ${LANGS[to]} (if a line already is ${LANGS[to]}, translate it into German instead). ` +
        `Keep empty lines empty. Answer only with a JSON array of strings, exactly one per input line, same order.`,
        JSON.stringify(lines), 6000);
      return res.status(200).json({ ok: true, lines: lines.map((_, i) => s(Array.isArray(out) ? out[i] : "", 300)) });
    }
    if (b.a === "card") {
      const TYPES = ["image/jpeg", "image/png", "image/webp"];
      if (typeof b.image !== "string" || b.image.length < 100 || !TYPES.includes(b.mediaType || "image/jpeg")) return res.status(400).json({ error: "bad_request" });
      const hint = s(b.hint, 200).trim();
      const out = await ask(
        `You make learning cards from private couple photos for Tien (Vietnamese woman learning German and English) and her German partner Sascha. ` +
        `Look very carefully at the whole photo first: who is in it (a man is most likely Sascha, a woman most likely Tien; do not guess other names), ` +
        `what exactly they are doing, the place (restaurant, beach, car, home, mall, desert, airport ...), food and drinks, objects, clothing, weather, time of day, mood, and any readable text or signs. ` +
        `In "scene" write 1-2 short German sentences that describe precisely what is happening. ` +
        `Then make ONE natural German learning sentence (A1-A2 level, max 12 words) about the main action or moment, ideally in the "wir" form (z. B. "Wir essen zusammen Sushi am Strand."), ` +
        `the English version, the Vietnamese translation (Sascha = anh, Tien = em, "wir" = "chúng mình"), and 4 useful concrete German words you really see in the photo (nouns with article, or verbs) with Vietnamese meaning. ` +
        (hint ? `Sascha or Tien says about the photo: "${hint.replace(/"/g, "'")}". Trust this information over your own guess. ` : "") +
        `Answer only JSON: {"scene":"","de":"","en":"","vi":"","words":[{"de":"","vi":""}]}`,
        [{ type: "image", source: { type: "base64", media_type: b.mediaType || "image/jpeg", data: b.image } }, { type: "text", text: "Bitte genau hinschauen und eine Lernkarte machen." }], 3000, "medium");
      return res.status(200).json({ ok: true, scene: s(out.scene, 300), de: s(out.de, 200), en: s(out.en, 200), vi: s(out.vi, 200), words: (out.words || []).slice(0, 5).map((w) => ({ de: s(w.de, 60), vi: s(w.vi, 60) })) });
    }
    return res.status(400).json({ error: "bad_request" });
  } catch (e) {
    console.error("love: failed", e?.code || "", e?.message);
    if (e?.code === "refused") return res.status(422).json({ error: "refused" });
    if (/credit balance/i.test(e?.message || "")) return res.status(402).json({ error: "no_credit" });
    return res.status(502).json({ error: "upstream" });
  }
}
