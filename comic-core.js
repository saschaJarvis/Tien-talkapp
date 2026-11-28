// Kern des sprechenden Comic-Avatars (läuft im Browser und zum Testen in Node).
// Alle Maße in Pixeln des Original-Comicbilds (688 × 1504). icons/sascha-comic.jpg ist davon
// nur der Ausschnitt ab y = oy; er wird an seiner Originalposition gezeichnet.
export const FACE = {
  oy: 420,
  cx: 340, cy: 790, r: 300,                // sichtbarer Kreis
  mouth: { x0: 252, x1: 430, mid: 341, y: 872, smile: 4 },
  eyes: [
    { cx: 254, top: 731, bottom: 752, rx: 34 },
    { cx: 396, top: 729, bottom: 751, rx: 38 },
  ],
  pivot: { x: 340, y: 1130 },              // Hals: um diesen Punkt neigt sich der Kopf
  jaw: { x: 130, y: 855, w: 420, h: 260 }, // Bereich, der sich beim Sprechen nach unten bewegt
};

const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// Lippenlinie (leichtes Lächeln: Mundwinkel etwas höher)
export function lipY(x) {
  const m = FACE.mouth, half = (m.x1 - m.x0) / 2, u = (x - m.mid) / half;
  return m.y - m.smile * Math.min(1, u * u);
}

export function prepare(img, makeCanvas) {
  const J = FACE.jaw;
  const jaw = makeCanvas(J.w, J.h), jc = jaw.getContext("2d");
  jc.drawImage(img, J.x, J.y - FACE.oy, J.w, J.h, 0, 0, J.w, J.h);
  const d = jc.getImageData(0, 0, J.w, J.h), px = d.data;
  const m = FACE.mouth, half = (m.x1 - m.x0) / 2;
  for (let j = 0; j < J.h; j++) {
    const y = J.y + j;
    for (let i = 0; i < J.w; i++) {
      const x = J.x + i, hx = Math.abs(x - m.mid);
      const out = Math.max(0, hx - half);              // Abstand außerhalb der Mundwinkel
      const edge = lipY(Math.max(m.x0, Math.min(m.x1, x))) + out * 0.55;
      const feather = 1.2 + out * 0.6;
      let a = ss(edge - feather * 0.3, edge + feather, y);
      a *= 1 - ss(150, 200, hx);                       // seitlich weich auslaufen
      a *= 1 - ss(1050, 1110, y);                      // unten weich auslaufen
      px[(j * J.w + i) * 4 + 3] *= a;
    }
  }
  jc.putImageData(d, 0, 0);
  return { img, jaw };
}

// st: { open 0..1, blink 0..1, roll (rad), dx, dy (Bildpixel) }
export function draw(ctx, size, P, st) {
  const k = size / (2 * FACE.r), pv = FACE.pivot;
  ctx.save();
  ctx.clearRect(0, 0, size, size);
  ctx.translate(size / 2, size / 2);
  ctx.scale(k, k);
  ctx.translate(-FACE.cx, -FACE.cy);
  // Hintergrund ruhig, Kopf bewegt sich davor: erst ganzes Bild, dann Kopf-Bewegung
  ctx.translate(pv.x + st.dx, pv.y + st.dy);
  ctx.rotate(st.roll);
  ctx.translate(-pv.x, -pv.y);
  ctx.drawImage(P.img, 0, FACE.oy);

  // Blinzeln: Haut über dem Auge wird nach unten über das Auge gezogen
  if (st.blink > 0.02) {
    FACE.eyes.forEach((e) => {
      const H = (e.bottom - e.top + 2) * st.blink, src = 10, y0 = e.top - src;
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(e.cx, e.top + H / 2, e.rx, (H + src) / 2 + 2, 0, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(P.img, e.cx - e.rx, y0 - FACE.oy, e.rx * 2, src, e.cx - e.rx, y0, e.rx * 2, src + H);
      ctx.restore();
      if (st.blink > 0.45) {
        const yb = e.top + H;
        ctx.strokeStyle = "rgba(25,12,8,.9)"; ctx.lineWidth = 3.2; ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(e.cx - e.rx + 4, yb - 3);
        ctx.quadraticCurveTo(e.cx, yb + 4, e.cx + e.rx - 4, yb - 3);
        ctx.stroke();
      }
    });
  }

  // Mund
  const s = st.open * 24;
  if (s > 0.4) {
    const m = FACE.mouth, x0 = m.x0 + 6, x1 = m.x1 - 6;
    ctx.beginPath();
    for (let x = x0; x <= x1; x += 4) ctx.lineTo(x, lipY(x) - 0.5);
    for (let x = x1; x >= x0; x -= 4) {
      const u = (x - m.mid) / ((x1 - x0) / 2);
      ctx.lineTo(x, lipY(x) + s * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(u), 3))) + 1);
    }
    ctx.closePath();
    const gr = ctx.createLinearGradient(0, lipY(m.mid), 0, lipY(m.mid) + s);
    gr.addColorStop(0, "#1e0806"); gr.addColorStop(1, "#4a1a14");
    ctx.fillStyle = gr; ctx.fill();
    ctx.strokeStyle = "rgba(18,7,5,.85)"; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.stroke();
    ctx.save(); ctx.clip();
    const th = Math.min(6, s * 0.3);         // Zähne oben, folgen der Lippenlinie
    ctx.beginPath();
    for (let x = m.mid - 42; x <= m.mid + 42; x += 3) ctx.lineTo(x, lipY(x) - 1);
    for (let x = m.mid + 42; x >= m.mid - 42; x -= 3) {
      const u = (x - m.mid) / 42;
      ctx.lineTo(x, lipY(x) + th * Math.sqrt(1 - u * u));
    }
    ctx.closePath(); ctx.fillStyle = "rgba(226,214,195,.92)"; ctx.fill();
    ctx.fillStyle = "rgba(160,60,55,.55)";   // Zunge unten
    ctx.beginPath(); ctx.ellipse(m.mid, lipY(m.mid) + s + 2, 40, s * 0.45, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.drawImage(P.jaw, FACE.jaw.x, FACE.jaw.y + s);
  }
  ctx.restore();
}
