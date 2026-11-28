// Sprechender Comic-Sascha: ersetzt das Bild im runden Avatar (Begrüßung + Startseite).
// Atmet, blinzelt, schaut zum Finger und bewegt beim Sprechen den Mund
// (immer wenn der Ring die Klasse "talking" hat). Klappt etwas nicht, bleibt das Standbild.
import { prepare, draw } from "./comic-core.js";

const SRC = "icons/sascha-comic.jpg";
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function loadImage(src) {
  return new Promise((ok, fail) => { const i = new Image(); i.onload = () => ok(i); i.onerror = fail; i.src = src; });
}

async function start() {
  const slots = [...document.querySelectorAll(".ava-ring.avatar-slot")];
  if (!slots.length) return;
  const img = await loadImage(SRC);
  const P = prepare(img, (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h }));
  const canvas = document.createElement("canvas");
  canvas.className = "ava comic-head";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "Sascha");
  const ctx = canvas.getContext("2d");

  // Finger: Kopf neigt sich leicht in die Richtung und federt zurück
  let look = 0, lookT = 0;
  const onPoint = (e) => {
    const r = canvas.getBoundingClientRect();
    if (!r.width) return;
    lookT = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (innerWidth / 2)));
    clearTimeout(onPoint.t); onPoint.t = setTimeout(() => (lookT = 0), 1500);
  };
  addEventListener("pointerdown", onPoint, { passive: true });
  addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" || e.buttons) onPoint(e); }, { passive: true });

  let current = null, size = 0, open = 0, talkT = 0, last = performance.now();
  let blink = 0, nextBlink = performance.now() + 2500, blinkStart = -1;
  const visible = (el) => el.offsetParent !== null && !el.closest("[hidden]");

  function place() {
    const slot = slots.find(visible) || null;
    if (slot !== current) {
      if (current) current.querySelector("img.ava")?.style.removeProperty("display");
      current = slot;
      if (slot) {
        const im = slot.querySelector("img.ava");
        size = (im && im.getBoundingClientRect().width) || 140;
        const dpr = Math.min(devicePixelRatio || 1, 3);
        canvas.width = canvas.height = Math.round(size * dpr);
        canvas.style.width = canvas.style.height = size + "px";
        if (im) im.style.display = "none";
        slot.insertBefore(canvas, slot.firstChild);
      }
    }
    return slot;
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const slot = place();
    if (!slot) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const t = now / 1000;
    const talking = slot.classList.contains("talking");

    // Mund im Silbenrhythmus, mit kurzen Pausen
    let target = 0;
    if (talking) {
      talkT += dt;
      const syl = Math.abs(Math.sin(talkT * 9.5) * Math.sin(talkT * 4.1 + 1.3)) * 0.75 + 0.25 * Math.abs(Math.sin(talkT * 17));
      const gap = Math.sin(talkT * 1.6) > -0.75 ? 1 : 0.1;
      target = Math.min(0.9, syl * gap);
    }
    open += (target - open) * Math.min(1, dt * (target > open ? 26 : 18));

    // Blinzeln alle 2,5–6 Sekunden (manchmal doppelt)
    if (blinkStart < 0 && now > nextBlink) blinkStart = now;
    if (blinkStart >= 0) {
      const p = (now - blinkStart) / 160;
      blink = p < 0.5 ? p * 2 : Math.max(0, 2 - p * 2);
      if (p >= 1) { blinkStart = -1; blink = 0; nextBlink = now + (Math.random() < 0.15 ? 220 : 2500 + Math.random() * 3500); }
    }

    look += (lookT - look) * Math.min(1, dt * 3);
    const m = reduceMotion ? 0 : 1, amp = talking ? 1.7 : 1;
    draw(ctx, canvas.width, P, {
      open, blink,
      roll: m * (0.018 * Math.sin(t * 0.5) * amp + look * 0.05),
      dx: m * look * 8,
      dy: m * (2.2 * Math.sin(t * 1.4) + (talking ? 2.5 * Math.sin(t * 3.2) : 0)),
    });
  }
  requestAnimationFrame(frame);
}

start().catch((e) => console.warn("Comic-Sascha nicht geladen, Standbild bleibt:", e));
