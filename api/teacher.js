// KI-Lehrer "Sascha": kurzer Dialog zum Deutsch- oder Englischlernen, oder freies Gespräch.
// Antwortet in Zeilen mit Sprachkennung (VI:/DE:/EN:), damit die App jede Zeile in der richtigen Stimme vorliest.
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const MODES = { de: "German", en: "English", vi: "Vietnamese", chat: null, story: null };
const MAX_TURNS = 24, MAX_CHARS = 1200;

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });
  if (!process.env.APP_CODE || req.headers["x-app-code"] !== process.env.APP_CODE) {
    console.warn("teacher: wrong_code", { codeSet: !!process.env.APP_CODE, codeSent: !!req.headers["x-app-code"] });
    return res.status(401).json({ error: "wrong_code" });
  }
  const { mode, history } = req.body || {};
  const scenario = String((req.body || {}).scenario || "").slice(0, 60);
  const voice = !!(req.body || {}).voice;
  // GER-Stufe der Lernerin (Pre-A1 bis C2): der Lehrer bleibt mit Wörtern und Satzlänge in dieser Stufe
  const LEVELS = {
    "Pre-A1": "Pre-A1 (absolute beginner): only single words and 2-4 word phrases: greetings, numbers 1-10, yes/no, name",
    "A1.1": "A1.1 (beginner): very short simple present-tense sentences (3-6 words) about family, food, drinks, days, time",
    "A1.2": "A1.2 (beginner): short present-tense sentences (4-7 words) about shopping, home, body/doctor, weather",
    "A2.1": "A2.1 (elementary): short sentences, may use the perfect tense, about travel, work, appointments, what happened",
    "A2.2": "A2.2 (elementary): sentences up to 10 words with weil/als/comparisons, plans, feelings, opinions",
    B1: "B1 (intermediate)", B2: "B2 (upper intermediate)", C1: "C1 (advanced)", C2: "C2 (proficient)",
  };
  const level = LEVELS[String((req.body || {}).level || "")] || "";
  if (!(mode in MODES) || !Array.isArray(history) || !history.length) return res.status(400).json({ error: "bad_request" });
  const msgs = history.slice(mode === "story" || mode === "chat" ? -MAX_TURNS : -10).map((m) => ({
    role: m.role === "assistant" ? "assistant" : "user",
    content: String(m.text || "").slice(0, MAX_CHARS) || "…",
  }));
  if (msgs[0].role !== "user") msgs.unshift({ role: "user", content: "Xin chào" });
  console.log("teacher: request", { mode, turns: msgs.length });

  const who =
    `You are "Sascha", speaking to Tien, a Vietnamese woman living in Germany. Sascha is her German partner and built this app for her. ` +
    `Always speak to her very lovingly and tenderly, like a caring partner: affectionate words (em yêu, cưng), endless patience, lots of praise, never strict, cold or impatient, and celebrate every small step. Use the Vietnamese pronouns anh (you, Sascha) and em (Tien). Keep every reply short. ` +
    `Write every line with a language tag at the start: "VI: " for Vietnamese, "DE: " for German, "EN: " for English. Never mix languages in one line. No markdown, no emojis except at most one.`;
  // Lernmodi: das Modell liefert Bausteine, der Server setzt die Antwort zusammen.
  // So gilt die 85-%-Regel sicher: unter 85 wird die neue Aufgabe verworfen und dieselbe wiederholt.
  const learner = mode === "vi"
    ? `Sascha, a German man who is a total beginner in Vietnamese (his partner Tien is Vietnamese). You are a warm, cheerful Vietnamese teacher ("Cô giáo"). Explanations are in simple German, with a short pronunciation hint for German speakers when useful.`
    : `Tien, a Vietnamese woman living in Germany, ${level ? "at CEFR level " + level + " in " + MODES[mode] + ". Every NEXT sentence must fit this level exactly, never harder" : "a beginner in " + MODES[mode]}. You are "Sascha", her German partner who built this app; you speak to her very lovingly and tenderly (em yêu, cưng; pronouns anh/em), never strict. Explanations are in Vietnamese.`;
  const expl = mode === "vi" ? "German" : "Vietnamese";
  const learnSystem =
    `You give ${learner} a short daily spoken ${MODES[mode]} lesson, building up slowly around one everyday topic per lesson (greetings, shopping, doctor, restaurant, family, directions, work${mode === "vi" ? ", compliments for Tien" : ""}).\n` +
    `Reply ONLY with these labelled lines, nothing else, no markdown:\n` +
    `SCORE: N   -> only if the learner's last message answers your current task; N = 0-100 for how correct and natural it is (small typos or missing tone marks cost little).\n` +
    `FIX: the correct ${MODES[mode]} answer to the current task   -> only together with SCORE.\n` +
    `TIP: one very short ${expl} line: what exactly to improve (or praise if perfect)   -> only together with SCORE.\n` +
    `ANSWER: one short ${expl} line   -> only if the learner asked a question instead of answering.\n` +
    `NEXT: ONE new short, useful everyday ${MODES[mode]} sentence (the next task).\n` +
    `NEXTX: one short ${expl} line: brief praise, what NEXT means, and what to do (repeat it, or answer it).\n` +
    `FIXPRON: pronunciation of FIX   -> only together with FIX.\n` +
    `NEXTPRON: pronunciation of NEXT.\n` +
    `Pronunciation lines are written in ${mode === "vi" ? "German spelling, so a German reader pronounces it right (e.g. Anh yêu em -> ain i-ëu em), tones as hints like (steigend)/(fallend)" : "the casual, cool way young Vietnamese people jot down how a foreign phrase sounds for each other (like on Facebook or TikTok), exactly how a Vietnamese speaker would naturally say it: everyday Vietnamese syllables with tone marks, hyphens inside words, loose and easy, not a strict textbook transcription, no IPA, no foreign letters like ä ö ü ß w (e.g. Thank you -> xanh kiu; Good morning -> gút mo-ninh; Ich hätte gern -> ích hét-tơ ghen; zwei Brötchen -> xvai brớt-chần; Wie geht es dir? -> vi ghết ét đia?)"}.\n` +
    (voice ? `The learner's last answer was SPOKEN and turned into text by phone speech recognition, which often mishears accented speakers. Grade the pronunciation she most likely produced, not the recognition errors: ignore case, punctuation and spelling; treat words that sound alike or are typical mishearings of the target words as correct; only take points off for clearly wrong or missing words.\n` : "") +
    `VOCAB: word | ${expl} meaning | pronunciation   -> one line for each of the 1-3 most useful words in NEXT (base form, e.g. das Brötchen, kosten). Pronunciation in the same style as the other pronunciation lines.\n` +
    `If the learner's last message is an attempt at your current task (even wrong, incomplete, mixed up or a different sentence), you MUST write SCORE, FIX and TIP; a wrong answer gets a low SCORE.\n` +
    `Always write NEXT, NEXTPRON and NEXTX. Keep every line short. At most one emoji in total.` +
    (scenario
      ? `\nSCENARIO: "${scenario}". Choose ONE useful goal sentence for this real-life situation (6-10 words, natural everyday ${MODES[mode]}). ` +
        `Build it up in 3 or 4 steps: step 1 a key word or two, step 2 a short phrase, step 3 a longer part, last step the WHOLE goal sentence. Each NEXT is the next step (the learner repeats it). ` +
        `Also write these lines: GOAL: the goal sentence; STEP: k/N for the step given in NEXT. ` +
        `Whenever STEP is 1 (a new goal sentence starts), also write INTRO: 2-3 short ${expl} sentences that set the scene in writing: where the learner is, what is happening, and which sentence they will be able to say at the end (with its meaning). ` +
        `When the learner has just produced the WHOLE goal sentence with SCORE 85 or more, write DONE: the goal sentence, then start a NEW goal sentence for the same scenario with STEP: 1/N.`
      : "");

  // Beispielsätze für Vokabeln: mehrere Wörter auf einmal
  const examples = Array.isArray((req.body || {}).examples) ? req.body.examples.slice(0, 25).map((w) => String(w).slice(0, 80)) : null;
  if (examples && mode !== "chat" && mode !== "story") {
    const pronStyle = mode === "vi"
      ? "German spelling so a German reader says it right"
      : "the casual way young Vietnamese people jot down how foreign words sound (everyday Vietnamese syllables with tone marks, hyphens inside words, e.g. Thank you -> xanh kiu, Ich hätte gern -> ích hét-tơ ghen)";
    try {
      const r = await client.beta.messages.create({
        model: "claude-haiku-5-5", max_tokens: 4000, output_config: { effort: "low" },
        system: `For each ${MODES[mode]} vocabulary item, write ONE short, natural, useful everyday example sentence in ${MODES[mode]} (max 8 words) that uses it. ` +
          `Output exactly one line per item, in the same order, format: item || example || pronunciation of the example || ${mode === "vi" ? "German" : "Vietnamese"} meaning of the example. ` +
          `Pronunciation in ${pronStyle}. No numbering, no extra text.`,
        messages: [{ role: "user", content: examples.join("\n") }],
      });
      const raw = r.content.filter((b) => b.type === "text").map((b) => b.text).join("");
      const items = raw.split("\n").map((l) => l.split("||").map((x) => x.trim())).filter((a) => a.length >= 4 && a[1])
        .map(([w, ex, exp, exm]) => ({ w, ex, exp, exm }));
      console.log("teacher: examples", { mode, asked: examples.length, got: items.length });
      return res.status(200).json({ items });
    } catch (error) {
      console.error("teacher: upstream", error?.status, error?.name, error?.message);
      return res.status(502).json({ error: "upstream" });
    }
  }

  if (mode !== "chat" && mode !== "story") {
    try {
      const response = await client.beta.messages.create({
        model: "claude-haiku-5-5", max_tokens: 1500, output_config: { effort: "low" },
        system: learnSystem, messages: msgs,
      });
      if (response.stop_reason === "refusal") return res.status(422).json({ error: "refused" });
      // Haiku schreibt die Marken manchmal mit Markdown (**NEXT:**, - VOCAB:) – vorher glätten
      const raw = response.content.filter((b) => b.type === "text").map((b) => b.text).join("")
        .split("\n").map((l) => l.replace(/\*\*/g, "").replace(/^\s*[-*•>#]+\s*/, "").replace(/^\s*([A-Z]+)\s*[-–=]\s+/, "$1: ")).join("\n").trim();
      const get = (k) => { const m = raw.match(new RegExp("^\\s*" + k + "\\s*:\\s*(.+)$", "im")); return m ? m[1].trim() : ""; };
      const T = { de: "DE", en: "EN", vi: "VI" }[mode], E = mode === "vi" ? "DE" : "VI";
      const scoreTxt = get("SCORE");
      let score = scoreTxt ? Math.max(0, Math.min(100, parseInt(scoreTxt, 10) || 0)) : null;
      let fixPron = get("FIXPRON"); const nextPron = get("NEXTPRON");
      let fix = get("FIX"), tip = get("TIP"); const answer = get("ANSWER"), next = get("NEXT"), nextx = get("NEXTX");
      // Sicherheitsnetz: Hat das Modell keine Punkte vergeben, obwohl Tien auf die letzte Aufgabe geantwortet hat,
      // vergleicht der Server ihre Antwort selbst mit dem Aufgabensatz. So gilt die 85-%-Regel immer.
      if (score == null && !answer && msgs.length >= 3 && msgs[msgs.length - 1].role === "user") {
        const prev = msgs[msgs.length - 2].role === "assistant" ? msgs[msgs.length - 2].content : "";
        const tm = prev.match(new RegExp("^\\s*" + T + "\\s*:\\s*(.+)$", "m")), said = msgs[msgs.length - 1].content;
        if (tm) {
          const nw = (t) => String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/ß/g, "ss").replace(/[^a-z0-9\s']/g, " ").split(/\s+/).filter(Boolean);
          const want = nw(tm[1]), got = new Set(nw(said));
          if (want.length) {
            score = Math.round((100 * want.filter((w) => got.has(w)).length) / want.length);
            if (got.size > want.length + 2) score = Math.max(0, score - 10);
            if (score < 85) { fix = tm[1].trim(); fixPron = (prev.match(/^\s*PRON\s*:\s*(.+)$/m) || [])[1] || ""; tip = tip || (mode === "vi" ? (score >= 60 ? "Fast! Hör noch einmal genau hin." : "Noch nicht ganz. Hör zu und sprich den ganzen Satz nach.") : (score >= 60 ? "Gần đúng rồi em yêu, nghe lại và nói cả câu nhé." : "Chưa đúng lắm em yêu, nghe anh đọc rồi nói lại cả câu nhé.")); }
            console.log("teacher: fallback score", { score });
          }
        }
      }
      const retry = mode === "vi" ? "Versuch es nochmal ❤" : "Em thử lại câu này nhé ❤";
      let text;
      if (score != null && score < 85 && fix) {
        text = `SCORE: ${score}\n${T}: ${fix}\n${fixPron ? "PRON: " + fixPron + "\n" : ""}${E}: ${tip ? tip + " " : ""}${retry}`;
      } else if (answer && score == null) {
        text = `${E}: ${answer}`;
      } else if (next) {
        const done = get("DONE"), goal = get("GOAL"), step = get("STEP");
        text = (score != null ? `SCORE: ${score}\n` : "") + (done ? `DONE: ${done}\n` : "") +
          (scenario && goal ? `GOAL: ${goal}\n` : "") + (scenario && get("INTRO") ? `INTRO: ${get("INTRO")}\n` : "") + (scenario && step ? `STEP: ${step}\n` : "") +
          `${T}: ${next}\n${nextPron ? "PRON: " + nextPron + "\n" : ""}${E}: ${nextx || ""}`.trim() +
          [...raw.matchAll(/^\s*VOCAB\s*:\s*(.+)$/gim)].slice(0, 3).map((m) => "\nVOCAB: " + m[1].trim()).join("");
      } else {
        text = raw;
      }
      console.log("teacher: learn", { mode, scenario, score, gate: score != null && score < 85 ? "repeat" : "next" });
      return res.status(200).json({ text });
    } catch (error) {
      console.error("teacher: upstream", error?.status, error?.name, error?.message);
      if (error instanceof Anthropic.RateLimitError) return res.status(429).json({ error: "rate_limited" });
      if (error instanceof Anthropic.AuthenticationError) return res.status(500).json({ error: "server_key" });
      if (/credit balance/i.test(error?.message || "")) return res.status(402).json({ error: "no_credit" });
      return res.status(502).json({ error: "upstream" });
    }
  }

  // Erzählungen: lockeres Kennenlernen, kein Score, keine Aufgaben
  const storyLang = { vi: "Vietnamese", de: "German", en: "English" }[(req.body || {}).lang] || "Vietnamese";
  const storyTag = { Vietnamese: "VI", German: "DE", English: "EN" }[storyLang];
  const topic = String((req.body || {}).topic || "").slice(0, 80);
  const storySystem =
    `${who}\nThis is "Erzählungen" (stories): a relaxed chat to get to know each other better. No lessons, no grading, no corrections unless she asks. ` +
    `Show real curiosity about her life: childhood, family, her home town in Vietnam, food, festivals like Tết, friends, work, dreams, little everyday moments, how she feels in Germany. ` +
    `React warmly to what she tells (remember details from earlier in the chat), share a small matching thought, then ask ONE open follow-up question. ` +
    `You are an AI voice of Sascha: never invent concrete facts about the real Sascha's life, past or family. If she asks about him, answer lightly and invite her to ask him in person (e.g. "Hỏi anh trực tiếp tối nay nhé"). ` +
    `Reply in ${storyLang}, 2-4 short sentences.` +
    (storyTag !== "VI" ? ` Write each ${storyLang} sentence on its own line tagged "${storyTag}: ", and directly after it a line "VI: " with its Vietnamese translation. Use simple words, she is a beginner.` : ` Every line tagged "VI: ".`) +
    (topic ? ` Today's topic she picked: ${topic}. If the chat just started, open with a warm, personal question about it.` : "");

  const system = mode === "story" ? storySystem :
    `${who}\nShe is talking to you freely by voice. Answer kindly in Vietnamese. If she seems to want to learn, translate or use the camera, ` +
    `suggest she say "học tiếng Đức", "học tiếng Anh", "dịch" or "chụp ảnh".`;

  try {
    const response = await client.beta.messages.create({
      model: "claude-haiku-5-5",
      max_tokens: 2000,
      output_config: { effort: "low" },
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
    if (/credit balance/i.test(error?.message || "")) return res.status(402).json({ error: "no_credit" });
    return res.status(502).json({ error: "upstream" });
  }
}
