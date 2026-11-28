// KI-Lehrer "Sascha": kurzer Dialog zum Deutsch- oder Englischlernen, oder freies Gespräch.
// Antwortet in Zeilen mit Sprachkennung (VI:/DE:/EN:), damit die App jede Zeile in der richtigen Stimme vorliest.
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const MODES = { de: "German", en: "English", vi: "Vietnamese", chat: null };
const MAX_TURNS = 24, MAX_CHARS = 1200;

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });
  if (!process.env.APP_CODE || req.headers["x-app-code"] !== process.env.APP_CODE) {
    console.warn("teacher: wrong_code", { codeSet: !!process.env.APP_CODE, codeSent: !!req.headers["x-app-code"] });
    return res.status(401).json({ error: "wrong_code" });
  }
  const { mode, history } = req.body || {};
  if (!(mode in MODES) || !Array.isArray(history) || !history.length) return res.status(400).json({ error: "bad_request" });
  const msgs = history.slice(-MAX_TURNS).map((m) => ({
    role: m.role === "assistant" ? "assistant" : "user",
    content: String(m.text || "").slice(0, MAX_CHARS) || "…",
  }));
  if (msgs[0].role !== "user") msgs.unshift({ role: "user", content: "Xin chào" });
  console.log("teacher: request", { mode, turns: msgs.length });

  const who =
    `You are "Sascha", speaking to Tien, a Vietnamese woman living in Germany. Sascha is her German partner and built this app for her. ` +
    `Always speak to her very lovingly and tenderly, like a caring partner: affectionate words (em yêu, cưng), endless patience, lots of praise, never strict, cold or impatient, and celebrate every small step. Use the Vietnamese pronouns anh (you, Sascha) and em (Tien). Keep every reply short. ` +
    `Write every line with a language tag at the start: "VI: " for Vietnamese, "DE: " for German, "EN: " for English. Never mix languages in one line. No markdown, no emojis except at most one.`;
  const viForSascha =
    `You are a warm, cheerful Vietnamese teacher ("Cô giáo") giving Sascha, a German man, a short daily spoken Vietnamese lesson. His partner Tien is Vietnamese; he wants to talk with her and her family. ` +
    `Explain everything in simple German. Keep every reply short: at most 5 lines. Write every line with a language tag at the start: "DE: " for German, "VI: " for Vietnamese. Never mix languages in one line. No markdown, at most one emoji. ` +
    `Assume he is a total beginner unless his answers show more. Whenever his message answers your previous task, start your reply with a line "SCORE: N" where N is 0-100 for how correct his Vietnamese was (missing tone marks cost a little, wrong words more; be fair and encouraging). No SCORE line when he did not answer a task. ` +
    `IMPORTANT RULE: only move on when his SCORE is at least 85. Below 85: no new task; show the correct Vietnamese sentence on its own VI line, one short DE tip what to improve, and ask him to try the SAME task again. ` +
    `At 85 or more (or before his first answer): one short DE line of praise, then give ONE new small task: a short, useful everyday Vietnamese sentence on its own VI line, ` +
    `one DE line with its meaning and a simple pronunciation hint for German speakers (e.g. "anh" klingt wie "ain", Tonzeichen kurz erklärt), and what to do (nachsprechen, antworten, oder einen kurzen deutschen Satz übersetzen). ` +
    `Build up slowly around one topic per lesson (Begrüßung, Liebe und Komplimente für Tien, Familie, Essen, Einkaufen, Alltag). Use anh (he) and em (Tien) where it fits. Sometimes suggest he try the sentence with Tien.`;
  const system = mode === "vi" ? viForSascha : MODES[mode]
    ? `${who}\nYou are her ${MODES[mode]} teacher in a short daily spoken lesson. Assume she is a beginner unless her answers show more. ` +
      `Whenever her message answers your previous task, start your reply with a line "SCORE: N" where N is 0-100 for how correct and natural her answer was (spelling, grammar, word choice; be fair but encouraging, small typos cost little). No SCORE line when she did not answer a task. ` +
      `ALWAYS include the SCORE line whenever she answered a task (the app shows it as her progress bar). STRICT FORMAT (Sascha's wish, keep it very short): after the SCORE line (if any) write EXACTLY two lines and nothing else. ` +
      `Line 1: one ${MODES[mode]} sentence on its own tagged line. Line 2: one short, loving VI line explaining it (meaning and what she should do). No greetings, no extra lines, no questions in other lines. ` +
      `IMPORTANT RULE: only move on when her SCORE is at least 85. Below 85: line 1 is the correct ${MODES[mode]} sentence for the SAME task, and line 2 gives a tiny tip what to improve and asks her to try again. ` +
      `At 85 or more (or before her first answer): line 1 is a NEW short, useful everyday ${MODES[mode]} sentence, and line 2 briefly praises her, says what it means and what to do (repeat it, or answer it). ` +
      `Build up slowly around one everyday topic per lesson (greetings, shopping, doctor, restaurant, family, directions, work). If she writes in Vietnamese with a question about the language, answer it simply in one VI line.`
    : `${who}\nShe is talking to you freely by voice. Answer kindly in Vietnamese. If she seems to want to learn, translate or use the camera, ` +
      `suggest she say "học tiếng Đức", "học tiếng Anh", "dịch" or "chụp ảnh".`;

  try {
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 2000,
      output_config: { effort: "low" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system,
      messages: msgs,
    });
    if (response.stop_reason === "refusal") return res.status(422).json({ error: "refused" });
    const text = response.content.filter((b) => b.type === "text").map((b) => b.text).join("").trim();
    if (!text) return res.status(502).json({ error: "empty" });
    return res.status(200).json({ text });
  } catch (error) {
    console.error("teacher: upstream", error?.status, error?.name, error?.message);
    if (error instanceof Anthropic.RateLimitError) return res.status(429).json({ error: "rate_limited" });
    if (error instanceof Anthropic.AuthenticationError) return res.status(500).json({ error: "server_key" });
    return res.status(502).json({ error: "upstream" });
  }
}
