// ---------- Morgen-Herz: jeden Morgen öffnet Tien ein Herz von Sascha (30 Tage) ----------
// Inhalt: START = erster Tag (JJJJ-MM-TT). LIST = ein Eintrag pro Tag, vi = Vietnamesisch (wird angezeigt + gesprochen), de = Saschas Original.
// Solange LIST leer ist, ist nichts zu sehen. Vorschau mit Beispielen: Adresse mit #herzdemo öffnen.
(function(){
const START="2026-12-07";
const LIST=[
  {vi:"Chào buổi sáng, em yêu. Em là người đầu tiên anh nghĩ đến.",de:"Guten Morgen, mein Schatz. Du bist das Erste, an das ich denke."},
  {vi:"Anh yêu nụ cười của em. Nụ cười ấy làm mỗi ngày của anh sáng hơn.",de:"Ich liebe dein Lachen, es macht jeden Tag heller."},
  {vi:"Anh tự hào về em, vì em học tiếng Đức thật dũng cảm.",de:"Ich bin stolz auf dich, wie mutig du Deutsch lernst."},
  {vi:"Dù em ở đâu, trái tim anh luôn ở bên em.",de:"Egal wo du bist, mein Herz ist bei dir."},
  {vi:"Cảm ơn em vì đã có mặt trên đời này.",de:"Danke, dass es dich gibt."},
  {vi:"Em là nhà của anh.",de:"Du bist mein Zuhause."},
  {vi:"Ở bên em, mọi thứ đều nhẹ nhàng hơn.",de:"Mit dir fühlt sich alles leichter an."},
  {vi:"Anh nhớ em, dù em chỉ vừa đi một chút thôi.",de:"Ich vermisse dich, auch wenn du nur kurz weg bist."},
  {vi:"Đôi mắt em là nơi anh yêu nhất.",de:"Deine Augen sind mein Lieblingsort."},
  {vi:"Anh ước được thức dậy bên em mỗi ngày.",de:"Ich wünsche mir, jeden Tag mit dir aufzuwachen."},
  {vi:"Em làm anh trở thành người tốt hơn.",de:"Du machst mich zu einem besseren Menschen."},
  {vi:"Mỗi ngày anh lại học cách yêu em nhiều hơn.",de:"Ich lerne jeden Tag mehr, dich zu lieben."},
  {vi:"Mỗi khi nghĩ đến em, anh lại mỉm cười.",de:"Wenn ich an dich denke, muss ich lächeln."},
  {vi:"Em mạnh mẽ hơn em nghĩ.",de:"Du bist stärker, als du glaubst."},
  {vi:"Mỗi ngày bên em là một món quà.",de:"Jeder Tag mit dir ist ein Geschenk."},
  {vi:"Anh luôn giữ em thật chặt trong tâm trí.",de:"Ich halte dich in meinen Gedanken ganz fest."},
  {vi:"Em thật đẹp, cả bên trong lẫn bên ngoài.",de:"Du bist wunderschön, innen und außen."},
  {vi:"Anh mong chờ tất cả những gì chúng ta sẽ còn cùng nhau trải qua.",de:"Ich freue mich auf alles, was wir noch erleben."},
  {vi:"Bên em, anh được là chính mình.",de:"Bei dir kann ich ganz ich selbst sein."},
  {vi:"Em là ánh nắng của anh.",de:"Du bist mein Sonnenschein."},
  {vi:"Anh tin em và tin vào chúng ta.",de:"Ich glaube an dich und an uns."},
  {vi:"Giọng nói của em là bản nhạc anh yêu nhất.",de:"Deine Stimme ist meine Lieblingsmusik."},
  {vi:"Anh rất biết ơn vì có em trong cuộc đời anh.",de:"Ich bin so dankbar, dass du in meinem Leben bist."},
  {vi:"Em mang sắc màu đến cho cuộc đời anh.",de:"Du bringst Farbe in mein Leben."},
  {vi:"Anh nghĩ đến bàn tay em trong tay anh.",de:"Ich denke an deine Hand in meiner."},
  {vi:"Có em, ngay cả những ngày bình thường cũng thật đẹp.",de:"Mit dir ist sogar der Alltag schön."},
  {vi:"Em là người anh thương nhất.",de:"Du bist mein Lieblingsmensch."},
  {vi:"Anh yêu cách em nhìn thế giới.",de:"Ich liebe es, wie du die Welt siehst."},
  {vi:"Hôm nay anh gửi em một cái ôm thật chặt.",de:"Heute schicke ich dir eine Umarmung."},
  {vi:"Em có một trái tim thật lớn.",de:"Du hast so ein großes Herz."},
  {vi:"Anh hạnh phúc vì có em.",de:"Ich bin glücklich, weil es dich gibt."},
  {vi:"Mỗi bước đi cùng em là một cuộc phiêu lưu.",de:"Jeder Schritt mit dir ist ein Abenteuer."},
  {vi:"Anh yêu sự kiên nhẫn của em với anh.",de:"Ich liebe deine Geduld mit mir."},
  {vi:"Em là nơi bình yên của anh.",de:"Du bist mein Ruhepol."},
  {vi:"Anh mơ về tương lai của hai chúng ta.",de:"Ich träume von unserer gemeinsamen Zukunft."},
  {vi:"Em là ý nghĩ đẹp nhất của anh mỗi ngày.",de:"Du bist mein schönster Gedanke am Tag."},
  {vi:"Anh yêu em nhiều hơn hôm qua.",de:"Ich liebe dich mehr als gestern."},
  {vi:"Mỗi ngày em đều làm anh tự hào.",de:"Du machst mich stolz, jeden Tag."},
  {vi:"Trái tim anh đập vì em.",de:"Mein Herz schlägt für dich."},
  {vi:"Anh luôn ở bên em.",de:"Ich bin immer für dich da."},
  {vi:"Em là điều tuyệt vời nhất đã đến với anh.",de:"Du bist das Beste, was mir passiert ist."},
  {vi:"Cùng nhau, chúng ta sẽ vượt qua tất cả.",de:"Zusammen schaffen wir alles."},
  {vi:"Anh yêu em bằng mọi ngôn ngữ.",de:"Ich liebe dich in jeder Sprache."},
  {vi:"Mãi mãi là Sascha của em.",de:"Für immer dein Sascha."}
];
const DEMO=[
  {vi:"Chào buổi sáng, em yêu. Mỗi sáng thức dậy, người đầu tiên anh nghĩ đến là em.",de:"Guten Morgen, mein Schatz. Jeden Morgen bist du der erste Mensch, an den ich denke."},
  {vi:"Anh nhớ nụ cười của em. Khi em cười, cả thế giới của anh sáng lên.",de:"Ich vermisse dein Lächeln. Wenn du lachst, wird meine ganze Welt hell."},
  {vi:"Em mạnh mẽ hơn em nghĩ. Anh tự hào về em mỗi ngày.",de:"Du bist stärker, als du denkst. Ich bin jeden Tag stolz auf dich."}
];
const demo=location.hash.includes("herzdemo");
const H=demo?DEMO:LIST; if(!H.length) return;
const $=id=>document.getElementById(id);
const st={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const KEY=demo?"tien.hearts.demo":"tien.hearts.open";
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
// Tag 1 = START; im Demo-Modus ist heute immer der letzte Beispieltag
function today(){if(demo)return H.length;const a=new Date(START+"T00:00:00"),n=new Date(iso(new Date())+"T00:00:00");return Math.round((n-a)/864e5)+1}
const opened=()=>st.get(KEY,[]);
const css=document.createElement("style");css.textContent=`
.mh-card{display:flex;align-items:center;gap:14px;width:100%;border:1px solid rgba(232,120,140,.6);border-radius:20px;padding:14px 16px;background:linear-gradient(135deg,rgba(194,57,45,.38),rgba(34,24,21,.9));color:var(--egg,#F6EBD9);font:inherit;text-align:left;cursor:pointer;box-shadow:0 0 0 0 rgba(232,120,140,.5);animation:mhglow 2.6s ease-in-out infinite}
.mh-card.done{animation:none;opacity:.85;border-style:dashed}
.mh-card .mh-h{font-size:2.3rem;line-height:1;animation:mhbeat 1.3s ease-in-out infinite;font-family:initial}
.mh-card.done .mh-h{animation:none}
.mh-card b{display:block;font-family:var(--serif,serif);font-style:italic;font-size:1.15rem;color:#F7C6CF}
.mh-card small{display:block;color:var(--muted,#bba);font-size:.78rem;margin-top:2px}
@keyframes mhbeat{0%,100%{transform:scale(1)}15%{transform:scale(1.18)}30%{transform:scale(1)}45%{transform:scale(1.12)}}
@keyframes mhglow{0%,100%{box-shadow:0 0 0 0 rgba(232,120,140,0)}50%{box-shadow:0 0 22px 2px rgba(232,120,140,.45)}}
.mh-ov{position:fixed;inset:0;z-index:75;display:flex;align-items:center;justify-content:center;padding:20px;overflow:hidden;background:radial-gradient(circle at 50% 38%,rgba(214,70,100,.55),rgba(10,6,5,.94))}
.mh-ov[hidden]{display:none}
.mh-fl{position:absolute;inset:0;pointer-events:none}.mh-fl i{position:absolute;bottom:-40px;font-style:normal;animation:mhup 6s linear infinite;font-family:initial}
@keyframes mhup{to{transform:translateY(-115vh) rotate(30deg);opacity:0}}
.mh-big{position:relative;font-size:7rem;line-height:1;background:none;border:0;cursor:pointer;animation:mhbeat 1.2s ease-in-out infinite;font-family:initial;filter:drop-shadow(0 0 26px rgba(255,120,150,.7))}
.mh-big.pop{animation:mhpop .7s ease forwards}
@keyframes mhpop{40%{transform:scale(1.35)}100%{transform:scale(3);opacity:0}}
.mh-tap{position:absolute;bottom:18%;left:0;right:0;text-align:center;color:#F7C6CF;font-size:.95rem;animation:mhfade 2s ease-in-out infinite}
@keyframes mhfade{50%{opacity:.4}}
.mh-paper{position:relative;max-width:390px;width:100%;display:flex;flex-direction:column;gap:12px;text-align:center;background:linear-gradient(180deg,#FBF3E6,#F1E1C8);color:#3A2420;border-radius:22px;padding:24px 20px 20px;box-shadow:0 20px 60px rgba(0,0,0,.5);animation:mhin .7s cubic-bezier(.2,1.3,.4,1)}
@keyframes mhin{from{transform:translateY(30px) scale(.85);opacity:0}}
.mh-paper .mh-day{font-size:.7rem;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#B5485A}
.mh-paper .mh-vi{font-family:var(--serif,serif);font-style:italic;font-size:1.45rem;line-height:1.4;margin:0}
.mh-paper .mh-de{font-size:.9rem;color:#7A5A50;margin:0;line-height:1.45}
.mh-paper .mh-sig{font-family:var(--serif,serif);font-style:italic;color:#B5485A}
.mh-row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.mh-btn{border:0;border-radius:999px;padding:10px 16px;font:inherit;font-size:.88rem;font-weight:600;cursor:pointer;background:#B5485A;color:#fff}
.mh-btn.alt{background:rgba(181,72,90,.12);color:#8E3344}
.mh-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:7px;margin-top:4px}
.mh-grid button{aspect-ratio:1;border-radius:12px;border:1px solid rgba(181,72,90,.3);background:rgba(181,72,90,.08);font-size:1.1rem;cursor:pointer;font-family:initial;padding:0}
.mh-grid button.on{background:rgba(181,72,90,.22)}.mh-grid button.cur{outline:2px solid #B5485A}
.mh-grid button:disabled{opacity:.45;cursor:default}
`;document.head.append(css);
const HE=["💗","💖","💕","❤️","💝","🌹","💓","💞"];
// Startseiten-Karte (ganz oben)
function card(){let c=$("mh-card");const home=document.querySelector("#view-home .home");if(!home)return;
  const d=today();if(d<1){if(c)c.remove();return}
  // Das älteste noch nicht geöffnete Herz wartet, bis Tien die App öffnet (auch nachts, auch nach ausgelassenen Tagen)
  const op=opened(),last=Math.min(d,H.length);let n=last;for(let i=1;i<=last;i++){if(!op.includes(i)){n=i;break}}
  const done=op.includes(n),end=d>H.length&&done;
  if(!c){c=document.createElement("button");c.id="mh-card";c.className="mh-card";home.prepend(c)}
  c.onclick=()=>open(n);
  c.classList.toggle("done",done||end);
  c.innerHTML=end?`<span class="mh-h">💞</span><span><b>${H.length} trái tim của anh</b><small>Chạm để đọc lại · Alle ${H.length} Herzen von Sascha</small></span>`
   :done?`<span class="mh-h">💗</span><span><b>Trái tim thứ ${n} · Herz ${n}/${H.length}</b><small>Ngày mai anh lại có một trái tim cho em 💗 · Morgen wartet das nächste Herz</small></span>`
   :`<span class="mh-h">💗</span><span><b>Trái tim buổi sáng</b><small>Anh có điều muốn nói với em. Chạm vào nhé · Ein Herz von Sascha, antippen</small></span>`}
let ov;
function shell(){if(ov)return ov;ov=document.createElement("div");ov.className="mh-ov";ov.hidden=true;document.body.append(ov);return ov}
function floaters(){const f=document.createElement("div");f.className="mh-fl";for(let i=0;i<18;i++){const e=document.createElement("i");e.textContent=HE[i%HE.length];e.style.left=(Math.random()*100)+"%";e.style.fontSize=(14+Math.random()*22)+"px";e.style.animationDelay=(Math.random()*6)+"s";e.style.animationDuration=(5+Math.random()*4)+"s";f.append(e)}return f}
function say(t){try{if(typeof speakQueue==="function")speakQueue([{t,lang:"vi"}])}catch(e){}}
function hush(){try{speechSynthesis.cancel()}catch(e){}try{if(typeof SV!=="undefined"&&SV.el)SV.el.pause()}catch(e){}}
function open(n){const o=shell();o.replaceChildren(floaters());o.hidden=false;document.body.style.overflow="hidden";
  if(!opened().includes(n)){const b=document.createElement("button");b.className="mh-big";b.textContent="💗";b.setAttribute("aria-label","Herz öffnen");
    const t=document.createElement("div");t.className="mh-tap";t.textContent="Chạm vào trái tim · Herz antippen";
    b.onclick=()=>{b.onclick=null;try{navigator.vibrate&&navigator.vibrate([30,60,30])}catch(e){}b.classList.add("pop");t.remove();
      const L=opened();L.push(n);st.set(KEY,L);setTimeout(()=>{show(n);say(H[n-1].vi)},650);card()};
    o.append(b,t)}else show(n)}
function show(n,grid){const o=shell(),h=H[n-1];o.querySelectorAll(".mh-big,.mh-tap,.mh-paper").forEach(x=>x.remove());
  const p=document.createElement("div");p.className="mh-paper";
  p.innerHTML=`<div class="mh-day"></div><p class="mh-vi"></p><p class="mh-de"></p><div class="mh-sig">— Anh Sascha ❤️</div>
  <div class="mh-row"><button class="mh-btn" data-a="say">🔊 Nghe anh nói · Anhören</button><button class="mh-btn alt" data-a="all">💞 Tất cả · Alle</button></div>
  <div class="mh-grid" hidden></div><div class="mh-row"><button class="mh-btn alt" data-a="close">Cảm ơn anh 💗 · Danke</button></div>`;
  p.querySelector(".mh-day").textContent=`Trái tim thứ ${n} · Herz ${n} von ${H.length}`;
  p.querySelector(".mh-vi").textContent=h.vi;p.querySelector(".mh-de").textContent=h.de||"";if(!h.de)p.querySelector(".mh-de").remove();
  const g=p.querySelector(".mh-grid"),d=today(),op=opened();
  for(let i=1;i<=H.length;i++){const b=document.createElement("button");const ok=op.includes(i);
    b.textContent=ok?HE[i%HE.length]:(i<=d?"💗":"🔒");b.disabled=i>d;b.className=(ok?"on":"")+(i===n?" cur":"");b.setAttribute("aria-label","Herz "+i);
    b.onclick=()=>{hush();if(!op.includes(i)){open(i);return}show(i,true)};g.append(b)}
  if(grid)g.hidden=false;
  p.querySelector('[data-a="say"]').onclick=()=>say(h.vi);
  p.querySelector('[data-a="all"]').onclick=()=>{g.hidden=!g.hidden};
  p.querySelector('[data-a="close"]').onclick=()=>{hush();o.hidden=true;document.body.style.overflow=""};
  o.append(p)}
card();
document.addEventListener("visibilitychange",()=>{if(!document.hidden)card()});
setInterval(card,60000);
window.MorgenHerz={open:()=>open(Math.min(Math.max(today(),1),H.length)),count:H.length};
})();
