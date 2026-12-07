// ---------- "Anh & Em · Wir zwei": sechs Herzens-Funktionen für Tien und Sascha ----------
// 1. Sprachnachrichten mit Übersetzung (beide Richtungen)   2. Gemeinsames Fotoalbum als Lernkarten
// 3. Gutscheine nach jeder geschafften Challenge (+ Blumenstrauß nach jeder 2.), große Ziele B2/C1/C2 für Tiens Eltern
// 4. Lieder lernen (Text Zeile für Zeile mit Übersetzung)    5. Countdown bis zum nächsten Treffen mit wachsendem Herz
// 6. Stufen-Feier mit 3D-Sascha und Konfetti
// Gemeinsame Daten: /api/love (Supabase love_items). Keine Kopplung nötig, nur der App-Code.
// Wer bin ich? Schalter "Das ist Saschas Handy" (tien.notme) oder Kopplung als Sascha.
// Vorschau ohne Daten: #feierdemo, #gutscheindemo, #wirzwei
(function(){
if(!window.TT||window.LOVE)return;
const {store}=TT;
const $=id=>document.getElementById(id);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const isS=()=>{const p=store.get("tien.pair",null);return store.get("tien.notme",false)===true||!!(p&&p.me==="sascha")};
const me=()=>isS()?"sascha":"tien";
const toast=t=>{try{TT.toast(t)}catch(e){}};
const errT=e=>{try{return TT.errText(e)}catch(x){return "Fehler"}};
const pad=n=>String(n).padStart(2,"0");
const dkey=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());

// ---------- Server ----------
async function api(q,body){const code=TT.appCode();if(!code)throw{code:"no_code"};if(navigator.onLine===false)throw{code:"offline"};let r;
  try{r=await fetch("/api/love"+(body?"":q),body?{method:"POST",headers:{"Content-Type":"application/json","x-app-code":code},body:JSON.stringify(body)}:{headers:{"x-app-code":code}})}catch(e){throw{code:"offline"}}
  const d=await r.json().catch(()=>({}));if(!r.ok){window.diag&&window.diag("api-love",r.status+" "+(d.error||""));throw{code:d.error||"upstream"}}return d}
async function tr(text,from,to){const code=TT.appCode();if(!code)throw{code:"no_code"};
  const r=await fetch("/api/translate",{method:"POST",headers:{"Content-Type":"application/json","x-app-code":code},body:JSON.stringify({text,from,to,who:"partner"})});
  const d=await r.json().catch(()=>({}));if(!r.ok)throw{code:d.error||"upstream"};return String(d.translation||"").trim()}
let ITEMS=store.get("tien.love.items",[]);
const of=k=>ITEMS.filter(x=>x.kind===k);
let refreshing=null;
function refresh(){if(refreshing)return refreshing;if(!TT.appCode()||navigator.onLine===false)return Promise.resolve();
  refreshing=api("?").then(d=>{ITEMS=d.items||[];
    // fürs Offline-Öffnen merken, aber ohne die Vorschaubilder (Speicher sparen)
    try{store.set("tien.love.items",ITEMS.map(x=>x.kind==="photo"?{...x,meta:{...x.meta,th:""}}:x))}catch(e){}
    homeCards();if(ov&&!ov.hidden&&!busy&&!(document.activeElement&&ov.contains(document.activeElement)&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))&&(tab==="voice"||tab==="gift"))renderTab();flushQ()}).catch(()=>{}).finally(()=>{refreshing=null});return refreshing}
const blobs={};
async function blob(id){if(blobs[id])return blobs[id];const d=await api("?blob="+id);if(d.blob)blobs[id]=d.blob;return d.blob}
// Warteschlange für Sachen, die ohne Internet entstanden sind (Gutscheine)
function queue(job){const Q=store.get("tien.love.q",[]);Q.push(job);store.set("tien.love.q",Q.slice(-30));flushQ()}
let flushing=false;
async function flushQ(){if(flushing)return;flushing=true;try{let Q=store.get("tien.love.q",[]);const rest=[];
  for(const j of Q){try{const d=await api("",j.body);if(j.lid&&d.id){const V=store.get("tien.love.vouchers",[]);const v=V.find(x=>x.lid===j.lid);if(v){v.sid=d.id;store.set("tien.love.vouchers",V)}}}
    catch(e){if(e.code!=="bad_request")rest.push(j)}}
  store.set("tien.love.q",rest)}finally{flushing=false}}

// ---------- Aussehen ----------
const css=document.createElement("style");css.textContent=`
.lv-cards{display:flex;flex-direction:column;gap:10px;width:100%}
.lv-card{display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;border:1px solid var(--line);border-radius:20px;padding:12px 16px;background:linear-gradient(135deg,rgba(194,57,45,.22),rgba(34,24,21,.92));color:var(--egg);font:inherit;text-align:left;cursor:pointer}
.lv-card b{display:block;font-size:1rem}.lv-card small{display:block;color:var(--muted);font-size:.8rem;line-height:1.35}
.lv-card .lv-ic{font-size:1.9rem;line-height:1;font-family:initial;flex:none;width:58px;text-align:center}
.lv-card.goal{border:2px solid var(--gold);background:linear-gradient(135deg,rgba(217,166,70,.32),rgba(34,24,21,.92));animation:lvglow 2.4s ease-in-out infinite}
@keyframes lvglow{50%{box-shadow:0 0 22px rgba(217,166,70,.55)}}
.lv-card.new{border-color:rgba(232,120,140,.8)}
.lv-heart{display:inline-block;font-family:initial;animation:lvbeat 1.2s ease-in-out infinite;transform-origin:center}
@keyframes lvbeat{0%,100%{scale:1}15%{scale:1.16}30%{scale:1}45%{scale:1.09}}
.lv-ov{position:fixed;inset:0;z-index:70;overflow-y:auto;background:#140d0b;-webkit-overflow-scrolling:touch}
.lv-ov[hidden]{display:none}
.lv-in{max-width:560px;margin:0 auto;padding:max(14px,env(safe-area-inset-top)) 14px 60px;display:flex;flex-direction:column;gap:12px}
.lv-top{display:flex;align-items:center;gap:10px}.lv-top h2{flex:1;margin:0;font-family:var(--serif);font-size:1.3rem}
.lv-x{border:0;background:rgba(255,255,255,.08);color:var(--egg);border-radius:50%;width:40px;height:40px;font-size:1.2rem;cursor:pointer}
.lv-tabs{display:flex;flex-wrap:wrap;gap:6px;padding-bottom:4px}
.lv-tabs button{flex:none;border:1px solid var(--line);background:var(--panel);color:var(--egg);border-radius:999px;padding:8px 12px;font:inherit;font-size:.85rem;cursor:pointer;position:relative}
.lv-tabs button.on{background:var(--cinnabar);border-color:var(--cinnabar)}
.lv-tabs button i{position:absolute;top:-3px;right:-3px;width:10px;height:10px;border-radius:50%;background:#ff5c8a}
.lv-box{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:10px}
.lv-box h3{margin:0;font-size:1rem}.lv-note{color:var(--muted);font-size:.82rem;margin:0;line-height:1.4}
.lv-btn{border:0;border-radius:999px;padding:11px 16px;font:inherit;font-weight:600;font-size:.92rem;cursor:pointer;background:var(--cinnabar);color:#fff}
.lv-btn.alt{background:rgba(255,255,255,.08);color:var(--egg)}.lv-btn.gold{background:var(--gold);color:#2a1a0c}
.lv-btn:disabled{opacity:.5}
.lv-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.lv-f{width:100%;box-sizing:border-box;background:var(--panel-2);color:var(--egg);border:1px solid var(--line);border-radius:12px;padding:10px 12px;font:inherit;font-size:16px}
textarea.lv-f{min-height:110px;resize:vertical}
.lv-msg{max-width:86%;border-radius:18px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;background:var(--panel-2)}
.lv-msg.mine{align-self:flex-end;background:rgba(194,57,45,.35)}
.lv-msg .lv-who{font-size:.72rem;color:var(--muted)}.lv-msg .lv-mbig{font-size:1.02rem}.lv-msg .lv-morig{font-size:.82rem;color:var(--muted)}
.lv-msg .lv-mnew{color:#ff8fb1;font-weight:700}
.lv-list{display:flex;flex-direction:column;gap:10px}
.lv-rec{width:84px;height:84px;border-radius:50%;border:0;background:var(--cinnabar);color:#fff;font-size:2rem;cursor:pointer;align-self:center;font-family:initial}
.lv-rec.on{animation:lvrec 1s ease-in-out infinite;background:#e0243c}
@keyframes lvrec{50%{box-shadow:0 0 0 14px rgba(224,36,60,.25)}}
.lv-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.lv-th{position:relative}.lv-trash{position:absolute;top:5px;right:5px;border:0;border-radius:999px;min-width:34px;height:34px;padding:0 8px;background:rgba(0,0,0,.65);color:#fff;font:inherit;font-size:.85rem;cursor:pointer;font-family:initial}
.lv-trash.ask{background:#e0243c;font-family:inherit;font-weight:700}
.lv-grid .lv-th>button:first-child{width:100%}.lv-grid .lv-th>button:first-child{aspect-ratio:1;border:0;border-radius:12px;overflow:hidden;padding:0;background:var(--panel-2);cursor:pointer}
.lv-grid img{width:100%;height:100%;object-fit:cover;display:block}
.lv-photo{width:100%;border-radius:14px;display:block;max-height:60vh;object-fit:contain;background:#000}
.lv-de{font-family:var(--serif);font-size:1.25rem}.lv-vi{font-size:1.02rem;color:var(--gold)}
.lv-words{display:flex;flex-wrap:wrap;gap:6px}.lv-words span{background:rgba(217,166,70,.14);border-radius:999px;padding:4px 10px;font-size:.82rem}
.lv-v{display:flex;gap:10px;align-items:center;border:1px solid var(--line);border-radius:14px;padding:10px;background:var(--panel-2)}
.lv-v .lv-ve{font-size:1.8rem;font-family:initial}.lv-v .lv-vt{flex:1}.lv-v small{display:block;color:var(--muted);font-size:.78rem}
.lv-v.done{opacity:.55}
.lv-goal{border:2px solid var(--gold);border-radius:16px;padding:12px;background:linear-gradient(135deg,rgba(217,166,70,.25),rgba(34,24,21,.6));display:flex;flex-direction:column;gap:8px}
.lv-goal .g{display:flex;align-items:center;gap:10px}.lv-goal .g b{flex:1}.lv-goal .amt{font-weight:800;color:var(--gold);font-size:1.05rem;white-space:nowrap}
.lv-goal .g.ok{opacity:.6;text-decoration:line-through}
.lv-bar{height:10px;border-radius:999px;background:rgba(255,255,255,.08);overflow:hidden}.lv-bar i{display:block;height:100%;background:linear-gradient(90deg,var(--cinnabar),var(--gold))}
.lv-song{display:flex;flex-direction:column;gap:2px;padding:8px 10px;border-radius:12px;cursor:pointer}
.lv-song.cur{background:rgba(217,166,70,.18)}.lv-song .lv-so{font-size:1.02rem}.lv-song .lv-st{font-size:.85rem;color:var(--gold)}
.lv-big{text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 0}
.lv-big .h{font-family:initial;line-height:1;filter:drop-shadow(0 0 22px rgba(255,92,138,.6))}
.lv-big .n{font-size:2.6rem;font-weight:800;font-family:var(--serif)}
.lv-pop{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;padding:18px;background:radial-gradient(circle at 50% 40%,#4a3412,#0a0605 72%);overflow-y:auto}
.lv-pop[hidden]{display:none}
.lv-pc{max-width:400px;width:100%;display:flex;flex-direction:column;gap:12px;align-items:center;text-align:center;animation:lvin .7s cubic-bezier(.2,1.3,.4,1)}
@keyframes lvin{from{transform:translateY(30px) scale(.85);opacity:0}}
.lv-pc img.vou{width:100%;border-radius:18px;box-shadow:0 20px 60px rgba(0,0,0,.6)}
.lv-pc h2{margin:0;font-family:var(--serif)}.lv-pc p{margin:0}
.lv-ava{position:relative;width:190px;height:190px;border-radius:50%;overflow:hidden;border:3px solid var(--gold);box-shadow:0 0 40px rgba(217,166,70,.55);background:radial-gradient(circle at 50% 45%,rgba(217,166,70,.25),rgba(34,24,21,.9))}
.lv-ava img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .6s}
.lv-ava iframe{position:absolute;inset:-10% -25% -30%;width:150%;height:140%;border:0;background:transparent;pointer-events:none;opacity:0;transition:opacity .8s}
.lv-ava.on3d iframe{opacity:1}.lv-ava.on3d img{opacity:0}
.lv-conf{position:fixed;inset:0;pointer-events:none;z-index:85;overflow:hidden}
.lv-conf i{position:absolute;top:-20px;width:9px;height:15px;border-radius:2px;animation:lvfall linear forwards;font-style:normal}
@keyframes lvfall{to{transform:translateY(110vh) rotate(720deg)}}
`;document.head.append(css);

function confetti(n=90,emo){const c=el("div","lv-conf");const col=["#D9A646","#C2392D","#ff8fb1","#F4EADA","#7fd1ae","#6aa8ff"];
  for(let i=0;i<n;i++){const p=el("i");p.style.left=Math.random()*100+"%";p.style.animationDelay=Math.random()*1.2+"s";p.style.animationDuration=(2.2+Math.random()*2)+"s";
    if(emo&&i%4===0){p.textContent=emo[i%emo.length];p.style.background="none";p.style.fontSize="22px";p.style.width="auto";p.style.height="auto"}else p.style.background=col[i%col.length];c.append(p)}
  document.body.append(c);setTimeout(()=>c.remove(),5200)}

// ---------- Startseite: Karten + Knopf ----------
function meet(){const M=of("meet").filter(x=>x.meta&&x.meta.d).sort((a,b)=>a.id<b.id?1:-1);return M[0]||null}
function meetInfo(m){if(!m)return null;const t=new Date(m.meta.d).getTime();if(!isFinite(t))return null;
  const set=new Date(m.meta.set||m.created_at).getTime(),now=Date.now(),ms=t-now;
  const d0=new Date();d0.setHours(0,0,0,0);const td=new Date(t);td.setHours(0,0,0,0);const days=Math.round((td-d0)/864e5);
  const prog=Math.max(0,Math.min(1,(now-set)/Math.max(1,t-set)));return {t,ms,days,prog,place:m.meta.place||"",note:m.meta.note||"",noteVi:m.meta.vi||""}}
function unheard(){return of("voice").filter(x=>x.sender!==me()&&!(x.meta&&x.meta.h))}
function homeCards(){const home=document.querySelector("#view-home .home");if(!home)return;
  let box=$("lv-cards");if(!box){box=el("div","lv-cards");box.id="lv-cards";const ref=$("mh-card");ref?ref.after(box):home.prepend(box)}
  else{const ref=$("mh-card");if(ref&&ref.nextSibling!==box)ref.after(box)}
  box.replaceChildren();
  const mi=meetInfo(meet());
  if(mi&&mi.days>=-1){const c=el("button","lv-card");const sz=(1.5+mi.prog*1.9).toFixed(2);
    c.innerHTML=`<span class="lv-ic"><span class="lv-heart" style="font-size:${sz}rem">${mi.days<=0?"💞":"❤️"}</span></span><span><b></b><small></small></span>`;
    c.querySelector("b").textContent=mi.days>1?`Còn ${mi.days} ngày nữa mình gặp nhau`:mi.days===1?"Ngày mai mình gặp nhau!":mi.days===0?"Hôm nay mình gặp nhau! 💞":"Mình đã gặp nhau rồi 💗";
    c.querySelector("small").textContent=(mi.days>1?`Noch ${mi.days} Tage bis zum Wiedersehen`:mi.days===1?"Morgen sehen wir uns!":mi.days===0?"Heute sehen wir uns!":"Wir haben uns gesehen")+(mi.place?" · "+mi.place:"");
    c.onclick=()=>openHub("meet");box.append(c)}
  const U=unheard();
  if(U.length){const c=el("button","lv-card new");c.innerHTML=`<span class="lv-ic"><span class="lv-heart">💌</span></span><span><b></b><small></small></span>`;
    c.querySelector("b").textContent=isS()?`${U.length} Sprachnachricht${U.length>1?"en":""} von Tien`:`Anh gửi em ${U.length} tin nhắn thoại`;
    c.querySelector("small").textContent=isS()?"Antippen zum Anhören":"Chạm để nghe · Sprachnachricht von Sascha";c.onclick=()=>openHub("voice");box.append(c)}
  const V=store.get("tien.love.vouchers",[]).filter(v=>v.st==="new");
  if(V.length&&!isS()){const c=el("button","lv-card new");c.innerHTML=`<span class="lv-ic"><span class="lv-heart">🎁</span></span><span><b></b><small></small></span>`;
    c.querySelector("b").textContent=`Em có ${V.length} phiếu quà chưa gửi!`;c.querySelector("small").textContent="Gửi ảnh cho anh để đổi quà · Gutschein an Sascha schicken";c.onclick=()=>openHub("gift");box.append(c)}
  // großes Ziel für Tiens Eltern: immer sichtbar
  const g=nextGoal();if(g){const c=el("button","lv-card goal");c.innerHTML=`<span class="lv-ic">❗👆</span><span><b></b><small></small></span>`;
    c.querySelector("b").textContent=`${g.n}: ${fmt(g.aed)} AED cho bố mẹ em!`;c.querySelector("small").textContent=`Mục tiêu lớn · Großes Ziel: Stufe ${g.n} = ${fmt(g.aed)} AED für deine Eltern`;c.onclick=()=>openHub("gift");box.append(c)}
  // Knopf "Anh & em" in den Schnellstart
  const q=document.querySelector("#view-home .quick");if(q&&!$("lv-quick")){const b=el("button","wide");b.id="lv-quick";b.innerHTML='<span class="em">💞</span>Anh & em<small>Wir zwei: Nachrichten, Fotos, Gutscheine, Lieder</small>';b.onclick=()=>openHub();q.prepend(b)}
  const qb=$("lv-quick");if(qb){const n=U.length;qb.querySelector(".em").textContent=n?"💌":"💞"}}
const fmt=n=>n.toLocaleString("de-DE");

// ---------- Große Ziele (Stufen) ----------
const ORDER=["Pre-A1","A1.1","A1.2","A2.1","A2.2","B1","B2","C1","C2"];
const GOALS=[{n:"B2",i:6,aed:5000},{n:"C1",i:7,aed:10000},{n:"C2",i:8,aed:20000}];
// lv = Index der Stufe, an der Tien gerade arbeitet; bestanden ist alles darunter
function passed(){return Math.max(store.get("tien.cefr.de",{lv:0}).lv||0,store.get("tien.cefr.en",{lv:0}).lv||0)}
function nextGoal(){const p=passed();return GOALS.find(g=>p<=g.i)||null}
function goalsBox(){const b=el("div","lv-goal");const p=passed();
  b.append(el("b",null,"❗👆 Mục tiêu lớn của em · Deine großen Ziele"));
  b.append(el("p","lv-note","Khi em đạt các cấp này, anh Sascha sẽ tặng tiền cho bố mẹ em! · Wenn du diese Stufen schaffst, bekommen deine Eltern Geld von Sascha!"));
  GOALS.forEach(g=>{const r=el("div","g"+(p>g.i?" ok":""));r.innerHTML=`<span style="font-size:1.4rem;font-family:initial">${p>g.i?"✅":"👆"}</span><b></b><span class="amt"></span>`;
    r.querySelector("b").textContent=`Cấp ${g.n} · Stufe ${g.n}`;r.querySelector(".amt").textContent=fmt(g.aed)+" AED ❗";b.append(r)});
  const ng=nextGoal();if(ng){const bar=el("div","lv-bar");bar.innerHTML=`<i style="width:${Math.round(100*p/(ng.i+1))}%"></i>`;b.append(bar);
    b.append(el("small","lv-note",`Em đang ở cấp ${ORDER[Math.min(p,8)]}. Còn ${ng.i+1-p} cấp nữa đến ${ng.n}! · Du bist bei ${ORDER[Math.min(p,8)]}, noch ${ng.i+1-p} Stufen bis ${ng.n}.`))}
  return b}

// ---------- Fenster "Anh & em" ----------
let ov=null,tab="voice",busy=false;
const TABS=[["voice","💌","Tin nhắn","Nachrichten"],["photo","📸","Album","Fotos"],["gift","🎁","Phiếu quà","Gutscheine"],["song","🎵","Bài hát","Lieder"],["meet","⏳","Gặp nhau","Treffen"]];
function openHub(t){if(t)tab=t;if(!ov){ov=el("div","lv-ov");ov.hidden=true;document.body.append(ov)}
  ov.hidden=false;document.body.style.overflow="hidden";renderTab();refresh()}
function closeHub(){stopAll();if(ov)ov.hidden=true;document.body.style.overflow="";homeCards()}
let curAudio=null;function stopAll(){try{curAudio&&curAudio.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}if(rec){try{rec.stop()}catch(e){}}}
function renderTab(){if(!ov)return;const inn=el("div","lv-in");
  const top=el("div","lv-top");top.append(el("h2",null,isS()?"💞 Wir zwei":"💞 Anh & em"));const x=el("button","lv-x","✕");x.onclick=closeHub;top.append(x);inn.append(top);
  const tb=el("div","lv-tabs");TABS.forEach(T=>{const b=el("button",tab===T[0]?"on":"",T[1]+" "+(isS()?T[3]:T[2]));if(T[0]==="voice"&&unheard().length)b.append(el("i"));b.onclick=()=>{stopAll();tab=T[0];renderTab()};tb.append(b)});inn.append(tb);
  const body=el("div");body.style.display="flex";body.style.flexDirection="column";body.style.gap="12px";inn.append(body);
  ({voice:tVoice,photo:tPhoto,gift:tGift,song:tSong,meet:tMeet})[tab](body);
  ov.replaceChildren(inn)}

// ---------- 1. Sprachnachrichten ----------
let rec=null;
function pickMime(){const L=["audio/mp4","audio/webm;codecs=opus","audio/webm","audio/ogg"];try{for(const m of L)if(window.MediaRecorder&&MediaRecorder.isTypeSupported(m))return m}catch(e){}return ""}
const b64=bl=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(",")[1]);r.onerror=no;r.readAsDataURL(bl)});
function tVoice(b){const S=isS(),from=S?"de":"vi",to=S?"vi":"de";
  const box=el("div","lv-box");box.append(el("h3",null,S?"🎙 Nachricht an Tien aufnehmen":"🎙 Gửi tin nhắn thoại cho anh"));
  box.append(el("p","lv-note",S?"Antippen, sprechen, nochmal antippen. Danach kurz den Text dazuschreiben (am besten mit dem Diktat-Mikro der Tastatur), dann bekommt Tien die Übersetzung auf Vietnamesisch.":"Chạm, nói, chạm lại. Sau đó viết (hoặc đọc bằng micro bàn phím) điều em nói, anh sẽ thấy bản dịch tiếng Đức. · Antippen, sprechen, nochmal antippen."));
  const rb=el("button","lv-rec","🎙");const info=el("p","lv-note","");info.style.textAlign="center";
  const after=el("div");after.style.display="none";after.style.flexDirection="column";after.style.gap="8px";
  const au=el("audio");au.controls=true;au.style.width="100%";const f=el("textarea","lv-f");f.placeholder=S?"Was hast du gesagt? (für die Übersetzung)":"Em đã nói gì? (để dịch cho anh)";f.style.minHeight="70px";
  const send=el("button","lv-btn",S?"💌 An Tien senden":"💌 Gửi cho anh · Senden");const again=el("button","lv-btn alt",S?"Neu aufnehmen":"Ghi lại · Neu");
  const row=el("div","lv-row");row.append(send,again);after.append(au,f,row);box.append(rb,info,after);b.append(box);
  let chunks=[],blobV=null,t0=0,timer=0,stream=null;
  const stopRec=()=>{if(rec&&rec.state!=="inactive")rec.stop()};
  rb.onclick=async()=>{if(rec&&rec.state==="recording"){stopRec();return}
    if(!window.MediaRecorder){info.textContent="Dieses Handy kann hier nicht aufnehmen.";return}
    try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){info.textContent=S?"Mikrofon ist nicht erlaubt.":"Micro chưa được cho phép · Mikrofon nicht erlaubt.";return}
    const mt=pickMime();chunks=[];rec=new MediaRecorder(stream,mt?{mimeType:mt}:undefined);
    rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
    rec.onstop=async()=>{clearInterval(timer);rb.classList.remove("on");rb.textContent="🎙";try{stream.getTracks().forEach(t=>t.stop())}catch(e){}
      blobV=new Blob(chunks,{type:(rec&&rec.mimeType)||mt||"audio/mp4"});const dur=Math.round((Date.now()-t0)/1000);rec=null;
      if(blobV.size<1500){info.textContent=S?"Nichts gehört, bitte nochmal.":"Không nghe thấy gì, thử lại nhé.";return}
      blobV.dur=dur;au.src=URL.createObjectURL(blobV);after.style.display="flex";rb.style.display="none";info.textContent=dur+" s";
      // Text automatisch erkennen, wenn der Server das kann (ElevenLabs), sonst selbst schreiben/diktieren
      try{const r=await fetch("/api/transcribe?lang="+from,{method:"POST",headers:{"Content-Type":blobV.type,"x-app-code":TT.appCode()||""},body:blobV});const d=await r.json().catch(()=>({}));if(r.ok&&d.text&&!f.value)f.value=d.text}catch(e){}};
    rec.start();t0=Date.now();rb.classList.add("on");rb.textContent="⏹";info.textContent="0 s";
    timer=setInterval(()=>{const s=Math.round((Date.now()-t0)/1000);info.textContent=s+" s / 90 s";if(s>=90)stopRec()},500)};
  again.onclick=()=>{blobV=null;f.value="";after.style.display="none";rb.style.display="";info.textContent=""};
  send.onclick=async()=>{if(!blobV)return;send.disabled=true;busy=true;info.textContent=S?"Wird gesendet …":"Đang gửi …";
    try{const txt=f.value.trim();let trn="";if(txt){try{trn=await tr(txt,from,to)}catch(e){}}
      const data=await b64(blobV);if(data.length>2100000)throw{code:"too_long"};
      await api("",{a:"put",kind:"voice",sender:me(),meta:{txt,tr:trn,from,to,dur:blobV.dur||0,mime:blobV.type},blob:data});
      toast(S?"💌 Gesendet":"💌 Đã gửi · Gesendet");busy=false;await refresh();renderTab()}
    catch(e){info.textContent=errT(e);send.disabled=false;busy=false}};
  // Verlauf (neueste unten)
  const L=of("voice").slice(0,40).reverse();const list=el("div","lv-list");
  if(!L.length)list.append(el("p","lv-note",S?"Noch keine Nachrichten.":"Chưa có tin nhắn nào · Noch keine Nachrichten."));
  L.forEach(x=>{const m=x.meta||{},mine=x.sender===me(),d=el("div","lv-msg"+(mine?" mine":""));
    const when=new Date(x.created_at);d.append(el("span","lv-who",(x.sender==="sascha"?"Anh Sascha":"Tien")+" · "+when.toLocaleDateString("de-DE")+" "+pad(when.getHours())+":"+pad(when.getMinutes())+(m.dur?" · "+m.dur+" s":"")));
    if(!mine&&!m.h)d.append(el("span","lv-mnew","● mới · neu"));
    // Wer liest, sieht zuerst seine Sprache
    const myLang=S?"de":"vi",main=m.from===myLang?m.txt:(m.tr||m.txt),sub=m.from===myLang?m.tr:m.txt;
    if(main)d.append(el("span","lv-mbig",main));if(sub&&sub!==main)d.append(el("span","lv-morig",sub));
    const r=el("div","lv-row");const pl=el("button","lv-btn","▶ "+(S?"Anhören":"Nghe"));
    pl.onclick=async()=>{pl.disabled=true;try{stopAll();const data=await blob(x.id);if(!data)throw{};const a=new Audio("data:"+(m.mime||"audio/mp4")+";base64,"+data);curAudio=a;await a.play();
        if(!mine&&!m.h){m.h=1;api("",{a:"meta",id:x.id,patch:{h:1}}).catch(()=>{});homeCards()}}catch(e){toast(S?"Abspielen ging nicht":"Không phát được")}pl.disabled=false};
    r.append(pl);
    const tt=m.from===myLang?m.tr:(m.tr||"");if(tt){const sp=el("button","lv-btn alt","🔊 "+(S?"Übersetzung":"Bản dịch"));sp.onclick=()=>{stopAll();try{TT.speak(m.from===myLang?m.tr:m.tr,m.to)}catch(e){}};r.append(sp)}
    if(mine){const del=el("button","lv-btn alt","🗑");del.onclick=async()=>{if(!confirmIn(del))return;await api("",{a:"del",id:x.id}).catch(()=>{});await refresh();renderTab()};r.append(del)}
    d.append(r);list.append(d)});
  b.append(list)}
// Löschen erst beim zweiten Antippen (keine Browser-Dialoge)
function confirmIn(btn){if(btn.dataset.ok)return true;const old=btn.textContent;btn.dataset.ok="1";btn.textContent="Wirklich löschen? · Xoá thật nhé?";setTimeout(()=>{delete btn.dataset.ok;btn.textContent=old},3500);return false}

function trashBtn(id){const S=isS(),tr=el("button","lv-trash","🗑");tr.setAttribute("aria-label",S?"Löschen":"Xoá");
  tr.onclick=async ev=>{ev.stopPropagation();if(!tr.dataset.ok){tr.dataset.ok="1";tr.textContent=S?"Löschen?":"Xoá?";tr.classList.add("ask");setTimeout(()=>{delete tr.dataset.ok;tr.textContent="🗑";tr.classList.remove("ask")},3500);return}
    tr.disabled=true;try{await api("",{a:"del",id});toast(S?"🗑 Gelöscht":"🗑 Đã xoá");await refresh();renderTab()}catch(e){tr.disabled=false;toast(errT(e))}};return tr}
// ---------- 2. Fotoalbum als Lernkarten ----------
function resize(file,max,q){return new Promise((ok,no)=>{const img=new Image();img.onload=()=>{const k=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
  const c=document.createElement("canvas");c.width=Math.round(img.naturalWidth*k);c.height=Math.round(img.naturalHeight*k);c.getContext("2d").drawImage(img,0,0,c.width,c.height);
  URL.revokeObjectURL(img.src);ok(c.toDataURL("image/jpeg",q).split(",")[1])};img.onerror=no;img.src=URL.createObjectURL(file)})}
function tPhoto(b){const S=isS();
  const add=el("div","lv-box");add.append(el("h3",null,S?"📸 Foto hinzufügen":"📸 Thêm ảnh · Foto hinzufügen"));
  add.append(el("p","lv-note",S?"Ein Foto von euch. Die App schlägt einen kleinen deutschen Satz mit Übersetzung vor, den du ändern kannst. So wird jedes Foto eine Lernkarte für Tien.":"Ảnh của hai đứa mình. Ứng dụng gợi ý một câu tiếng Đức ngắn, em có thể sửa. · Jedes Foto wird eine Lernkarte."));
  const inp=el("input");inp.type="file";inp.accept="image/*";inp.style.display="none";const pick=el("button","lv-btn","＋ "+(S?"Foto wählen":"Chọn ảnh"));pick.onclick=()=>inp.click();
  const form=el("div");form.style.display="none";form.style.flexDirection="column";form.style.gap="8px";
  const pv=el("img","lv-photo");const fde=el("input","lv-f");fde.placeholder="Satz auf Deutsch";const fen=el("input","lv-f");fen.placeholder="Englisch (optional)";
  const fvi=el("input","lv-f");fvi.placeholder="Tiếng Việt";const msg=el("p","lv-note","");const save=el("button","lv-btn",S?"💾 Ins Album":"💾 Lưu · Speichern");
  const scene=el("p","lv-note","");const hint=el("input","lv-f");hint.placeholder=S?"Was macht ihr da? (optional, z. B. Sushi essen am Strand)":"Hai đứa mình đang làm gì? (không bắt buộc)";
  const again=el("button","lv-btn alt","🔄 "+(S?"Nochmal erkennen":"Nhận diện lại"));const cancel=el("button","lv-btn alt","✕ "+(S?"Abbrechen":"Huỷ"));
  const r2=el("div","lv-row");r2.append(again);const r3=el("div","lv-row");r3.append(save,cancel);
  form.append(pv,scene,hint,r2,fde,fen,fvi,msg,r3);add.append(pick,inp,form);b.append(add);
  let big="",th="",words=[];
  const recog=async(force)=>{if(!big)return;again.disabled=true;msg.textContent=S?"Claude schaut sich das Foto genau an …":"Đang xem ảnh …";
    try{const d=await api("",{a:"card",image:big,mediaType:"image/jpeg",hint:hint.value.trim()});
      scene.textContent=d.scene?"👀 "+d.scene:"";if(force||!fde.value)fde.value=d.de||"";if(force||!fen.value)fen.value=d.en||"";if(force||!fvi.value)fvi.value=d.vi||"";words=d.words||[];
      msg.textContent=S?"Vorschlag fertig. Stimmt etwas nicht? Oben kurz schreiben, was ihr macht, und „Nochmal erkennen“.":"Xong! Em có thể sửa."}
    catch(e){msg.textContent=(S?"Kein Vorschlag, bitte selbst schreiben. ":"")+errT(e)}again.disabled=false};
  again.onclick=()=>recog(true);cancel.onclick=()=>{busy=false;renderTab()};
  inp.onchange=async()=>{const file=inp.files&&inp.files[0];if(!file)return;busy=true;msg.textContent=S?"Foto wird vorbereitet …":"Đang chuẩn bị …";form.style.display="flex";
    try{big=await resize(file,1280,.78);th=await resize(file,180,.55);pv.src="data:image/jpeg;base64,"+big;
      await recog(false)}
    catch(e){msg.textContent=(S?"Foto ging nicht. ":"")+errT(e)}};
  save.onclick=async()=>{if(!big)return;save.disabled=true;
    try{let de=fde.value.trim(),vi=fvi.value.trim();if(de&&!vi){try{vi=await tr(de,"de","vi")}catch(e){}}if(vi&&!de){try{de=await tr(vi,"vi","de")}catch(e){}}
      await api("",{a:"put",kind:"photo",sender:me(),meta:{de,en:fen.value.trim(),vi,w:words,th,d:dkey(new Date())},blob:big});
      toast("📸 ✓");busy=false;await refresh();renderTab()}catch(e){msg.textContent=errT(e);save.disabled=false;busy=false}};
  const P=of("photo");
  if(P.length>=2){const lb=el("button","lv-btn gold","🧠 "+(S?"Lernkarten üben":"Học bằng ảnh · Lernkarten üben"));lb.onclick=()=>learn(b,P);b.append(lb)}
  if(P.length)b.append(el("p","lv-note",S?"Foto antippen = groß ansehen, anhören oder löschen.":"Chạm vào ảnh để xem, nghe hoặc xoá."));
  const g=el("div","lv-grid");if(!P.length)b.append(el("p","lv-note",S?"Noch keine Fotos im Album.":"Album còn trống · Noch keine Fotos."));
  P.forEach(x=>{const bt=el("button");const im=el("img");im.alt=(x.meta&&x.meta.de)||"Foto";im.loading="lazy";
    if(x.meta&&x.meta.th)im.src="data:image/jpeg;base64,"+x.meta.th;else{blob(x.id).then(d=>{if(d)im.src="data:image/jpeg;base64,"+d}).catch(()=>{})}
    bt.append(im);bt.onclick=()=>showPhoto(b,x);
    const w=el("div","lv-th");const tr=el("button","lv-trash","🗑");tr.setAttribute("aria-label",S?"Foto löschen":"Xoá ảnh");
    tr.onclick=async ev=>{ev.stopPropagation();if(!tr.dataset.ok){tr.dataset.ok="1";tr.textContent=S?"Löschen?":"Xoá?";tr.classList.add("ask");setTimeout(()=>{delete tr.dataset.ok;tr.textContent="🗑";tr.classList.remove("ask")},3500);return}
      tr.disabled=true;try{await api("",{a:"del",id:x.id});toast(S?"🗑 Gelöscht":"🗑 Đã xoá");await refresh();renderTab()}catch(e){tr.disabled=false;toast(errT(e))}};
    w.append(bt,tr);g.append(w)});b.append(g)}
function photoCard(x,reveal){const m=x.meta||{},c=el("div","lv-box");const im=el("img","lv-photo");im.alt="";
  if(m.th)im.src="data:image/jpeg;base64,"+m.th;blob(x.id).then(d=>{if(d)im.src="data:image/jpeg;base64,"+d}).catch(()=>{});c.append(im);
  const vi=el("div","lv-vi",m.vi||"");const de=el("div","lv-de",m.de||"");const en=m.en?el("div","lv-note","🇬🇧 "+m.en):null;
  c.append(vi);if(reveal){c.append(de);if(en)c.append(en)}
  const ws=el("div","lv-words");(m.w||[]).forEach(w=>{const s=el("span",null,w.de+" = "+w.vi);s.onclick=()=>{try{TT.speak(w.de,"de")}catch(e){}};ws.append(s)});
  if(reveal&&(m.w||[]).length)c.append(ws);
  return {c,de,en,ws}}
function showPhoto(b,x){b.replaceChildren();const S=isS(),m=x.meta||{};const top=el("div","lv-row");const back=el("button","lv-btn alt","← Album");back.onclick=renderTab;
  const del0=el("button","lv-btn","🗑 "+(S?"Foto löschen":"Xoá ảnh"));del0.onclick=async()=>{if(!confirmIn(del0))return;del0.disabled=true;
    try{await api("",{a:"del",id:x.id});toast(S?"🗑 Gelöscht":"🗑 Đã xoá");await refresh();renderTab()}catch(e){del0.disabled=false;toast(errT(e))}};top.append(back,del0);b.append(top);
  const {c}=photoCard(x,true);const r=el("div","lv-row");
  const sd=el("button","lv-btn","🔊 Deutsch");sd.onclick=()=>{try{TT.speak(m.de,"de")}catch(e){}};r.append(sd);
  if(m.en){const se=el("button","lv-btn alt","🔊 English");se.onclick=()=>{try{TT.speak(m.en,"en")}catch(e){}};r.append(se)}
  const del=el("button","lv-btn alt","🗑 "+(S?"Foto löschen":"Xoá ảnh"));del.onclick=async()=>{if(!confirmIn(del))return;del.disabled=true;
    try{await api("",{a:"del",id:x.id});toast(S?"🗑 Gelöscht":"🗑 Đã xoá");await refresh();renderTab()}catch(e){del.disabled=false;toast(errT(e))}};r.append(del);
  c.append(r);b.append(c)}
function learn(b,P){const L=P.filter(x=>x.meta&&x.meta.de).sort(()=>Math.random()-.5);let i=0,ok=0;const S=isS();
  const step=()=>{b.replaceChildren();const back=el("button","lv-btn alt","← Album");back.onclick=renderTab;b.append(back);
    if(i>=L.length){const d=el("div","lv-big");d.append(el("div","h","🎉"),el("b",null,`${ok}/${L.length} ✓`),el("p","lv-note",S?"Super!":"Giỏi lắm! · Super!"));b.append(d);confetti(50);try{TT.markDay()}catch(e){}return}
    const x=L[i],{c,de,en,ws}=photoCard(x,false);c.append(el("p","lv-note",S?"Wie heißt das auf Deutsch?":"Câu này tiếng Đức nói thế nào? Nói to rồi lật thẻ · Wie heißt das auf Deutsch?"));
    const r=el("div","lv-row");const show=el("button","lv-btn gold","🔄 "+(S?"Umdrehen":"Lật thẻ · Umdrehen"));r.append(show);c.append(r);b.append(c);
    show.onclick=()=>{show.remove();c.insertBefore(de,r);if(en)c.insertBefore(en,r);if((x.meta.w||[]).length)c.insertBefore(ws,r);try{TT.speak(x.meta.de,"de")}catch(e){}
      const y=el("button","lv-btn","✓ "+(S?"Gewusst":"Biết rồi"));const n=el("button","lv-btn alt","✗ "+(S?"Noch nicht":"Chưa biết"));
      y.onclick=()=>{ok++;i++;step()};n.onclick=()=>{i++;step()};r.append(y,n)}};
  step()}

// ---------- 3. Gutscheine ----------
// Jede Belohnung bis 200 AED und nur für Tien. Immer abwechselnd (andere Art als zuletzt) und immer etwas Neues, bis alle einmal dran waren.
const POOL=[
 ["food","🍽️","Đi ăn ở nhà hàng em thích, em gọi món gì cũng được","Essen gehen, wo du willst, bestell was du magst"],
 ["beauty","💅","Làm móng tay và móng chân thật đẹp","Maniküre und Pediküre"],
 ["well","💆‍♀️","Một buổi mát-xa thư giãn chỉ dành cho em","Eine Massage nur für dich"],
 ["cafe","🍰","Trà chiều sang trọng với bánh ngọt em thích","Afternoon Tea mit deinem Lieblingskuchen"],
 ["gift","🌸","Một chai nước hoa em chọn","Ein Parfüm deiner Wahl"],
 ["shop","👗","Mua sắm: một món đồ thật đẹp cho em","Shopping: ein schönes Kleidungsstück für dich"],
 ["beauty","💇‍♀️","Đi tiệm làm tóc: gội, sấy và tạo kiểu","Friseur: Waschen, Föhnen, Styling"],
 ["well","🧖‍♀️","Chăm sóc da mặt ở spa","Gesichtsbehandlung im Spa"],
 ["food","🍣","Món em thích nhất, giao tận nhà","Dein Lieblingsessen nach Hause geliefert"],
 ["gift","💄","Một thỏi son hoặc mỹ phẩm em chọn","Ein Lippenstift oder Make-up deiner Wahl"],
 ["gift","💍","Một món trang sức nhỏ xinh","Ein kleines Schmuckstück"],
 ["cafe","🧋","Trà sữa và tráng miệng thoả thích","Bubble Tea und Dessert, so viel du magst"],
 ["fun","🎬","Một suất xem phim kèm bắp rang, em chọn phim","Kino mit Popcorn, du suchst den Film aus"],
 ["well","🦶","Mát-xa chân thật dễ chịu","Eine wohltuende Fußmassage"],
 ["beauty","🧴","Một bộ dưỡng da em thích","Ein Hautpflege-Set deiner Wahl"],
 ["fun","🎨","Một buổi học em thích: vẽ, nấu ăn hoặc yoga","Ein Kurs für dich: Malen, Kochen oder Yoga"],
 ["gift","🍫","Một hộp sô-cô-la thượng hạng","Eine Schachtel feiner Pralinen"],
 ["shop","👜","Một chiếc túi nhỏ hoặc khăn choàng thật xinh","Eine kleine Tasche oder ein schöner Schal"],
 ["well","🛁","Bộ quà thư giãn: bom tắm, nến thơm, tinh dầu","Verwöhn-Set: Badekugeln, Duftkerzen, Öle"],
 ["fun","🌅","Một chuyến đi chơi, em chọn nơi","Ein Ausflug, du suchst das Ziel aus"],
 ["food","🥐","Bữa sáng thật ngon ở quán cà phê em thích","Frühstück in deinem Lieblingscafé"],
 ["beauty","✨","Nối mi hoặc làm lông mày","Wimpern oder Augenbrauen machen lassen"],
 ["shop","👠","Một đôi giày hoặc dép thật xinh","Ein schönes Paar Schuhe oder Sandalen"],
 ["cafe","🍦","Kem và bánh ngọt ở tiệm sang nhất","Eis und Kuchen im schönsten Café"],
];
const FLOWERS=["extra","💐","Vì em học rất giỏi, anh tặng thêm một bó hoa thật đẹp!","Für deine tolle Leistung gibt es einen Blumenstrauß obendrauf!"];
function pickVoucher(){if(demo)return POOL[Math.floor(Math.random()*POOL.length)];let used=store.get("tien.love.used",[]);const last=store.get("tien.love.lastcat","");
  let free=POOL.map((p,i)=>i).filter(i=>!used.includes(i));if(!free.length){used=[];free=POOL.map((p,i)=>i)}
  let c=free.filter(i=>POOL[i][0]!==last);if(!c.length)c=free;const i=c[Math.floor(Math.random()*c.length)];
  used.push(i);store.set("tien.love.used",used);store.set("tien.love.lastcat",POOL[i][0]);return POOL[i]}
function earn(why,p){const V=store.get("tien.love.vouchers",[]);const n=(store.get("tien.love.nr",0)||0)+1;if(!demo)store.set("tien.love.nr",n);
  const v={lid:Date.now().toString(36)+Math.random().toString(36).slice(2,6),nr:n,e:p[1],vi:p[2],de:p[3],why,d:dkey(new Date()),st:"new",x:p[0]==="extra"?1:0,big:p[0]==="goal"?1:0};
  if(demo){v.st="demo";return v}
  V.unshift(v);store.set("tien.love.vouchers",V.slice(0,200));
  if(!isS()&&!demo)queue({lid:v.lid,body:{a:"put",kind:"gift",sender:"tien",meta:{nr:n,e:v.e,vi:v.vi,de:v.de,why,d:v.d,st:"new",x:v.x,big:v.big}}});
  return v}
// Gutschein als Bild (zum Schicken an Sascha)
function wrap(ctx,t,x,y,maxW,lh){const w=String(t).split(" ");let line="",yy=y;for(const word of w){const test=line?line+" "+word:word;if(ctx.measureText(test).width>maxW&&line){ctx.fillText(line,x,yy);line=word;yy+=lh}else line=test}if(line)ctx.fillText(line,x,yy);return yy+lh}
function voucherCanvas(v){const W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
  const g=x.createLinearGradient(0,0,W,H);if(v.big){g.addColorStop(0,"#3a2a08");g.addColorStop(1,"#120c05")}else{g.addColorStop(0,"#5a1420");g.addColorStop(1,"#1a0d0a")}x.fillStyle=g;x.fillRect(0,0,W,H);
  x.strokeStyle="#D9A646";x.lineWidth=10;x.strokeRect(36,36,W-72,H-72);x.lineWidth=3;x.setLineDash([18,12]);x.strokeRect(62,62,W-124,H-124);x.setLineDash([]);
  x.textAlign="center";x.fillStyle="#D9A646";x.font="700 44px Georgia,serif";x.fillText(v.big?"✦ PHẦN THƯỞNG LỚN · GROSSES ZIEL ✦":v.x?"✦ QUÀ TẶNG THÊM · EXTRA ✦":"✦ PHIẾU QUÀ · GUTSCHEIN ✦",W/2,160);
  x.font="200px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif";x.fillText(v.e,W/2,400);
  x.fillStyle="#F4EADA";x.font="700 60px Georgia,serif";let y=wrap(x,v.vi,W/2,530,W-200,74);
  x.fillStyle="#BFAE98";x.font="italic 40px Georgia,serif";y=wrap(x,v.de,W/2,y+10,W-200,52);
  x.fillStyle="#D9A646";x.font="700 40px sans-serif";if(!v.big)x.fillText("Tối đa 200 AED · bis 200 AED",W/2,y+30);
  x.fillStyle="#F4EADA";x.font="36px sans-serif";wrap(x,v.why||"",W/2,y+110,W-200,46);
  x.fillStyle="rgba(217,166,70,.16)";x.fillRect(90,H-430,W-180,250);x.fillStyle="#FFD98A";x.font="700 42px sans-serif";
  let yy=wrap(x,"📸 Gửi ảnh phiếu quà này cho anh Sascha để đổi quà nhé! 💗",W/2,H-360,W-240,54);
  x.fillStyle="#F4EADA";x.font="32px sans-serif";wrap(x,"Schick Sascha ein Bild dieses Gutscheins, um ihn einzulösen.",W/2,yy+4,W-240,40);
  x.fillStyle="#D9A646";x.font="italic 40px Georgia,serif";x.fillText("— Anh Sascha ❤️",W/2,H-100);x.font="28px sans-serif";x.fillStyle="#BFAE98";x.fillText("Nr. "+v.nr+" · "+v.d,W/2,H-60);
  return c}
const toFile=v=>new Promise(ok=>voucherCanvas(v).toBlob(ok,"image/png"));
async function shareVoucher(v,bl){if(!bl)bl=await toFile(v);
  const file=new File([bl],"phieu-qua-"+v.nr+".png",{type:"image/png"});let shared=false;
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:"Phiếu quà · Gutschein",text:"Anh ơi, em muốn đổi phiếu quà này 💗 "+v.de});shared=true}}
  catch(e){if(e&&e.name==="AbortError")return false}
  if(!shared){const a=document.createElement("a");a.href=URL.createObjectURL(bl);a.download=file.name;document.body.append(a);a.click();a.remove();shared=true}
  if(shared&&v.st==="new"){v.st="sent";const V=store.get("tien.love.vouchers",[]);const w=V.find(y=>y.lid===v.lid);if(w)w.st="sent";store.set("tien.love.vouchers",V);
    if(!demo){if(w&&w.sid)api("",{a:"meta",id:w.sid,patch:{st:"sent"},from:"tien",title:v.de}).catch(()=>{});else queue({body:{a:"put",kind:"gift",sender:"tien",meta:{nr:v.nr,e:v.e,vi:v.vi,de:v.de,why:v.why,d:v.d,st:"sent"}}})}homeCards()}
  return shared}
let pop=null,popQ=[];
function popShow(fn){popQ.push(fn);if(!pop||pop.hidden)popNext()}
function popNext(){const f=popQ.shift();if(!f){if(pop){pop.hidden=true;pop.replaceChildren();document.body.style.overflow=ov&&!ov.hidden?"hidden":""}return}
  if(!pop){pop=el("div","lv-pop");document.body.append(pop)}pop.hidden=false;document.body.style.overflow="hidden";pop.replaceChildren();f(pop)}
function voucherPop(v,title){popShow(p=>{const c=el("div","lv-pc");c.append(el("h2",null,title||"🎁 Em được một phiếu quà!"));
  const im=el("img","vou");im.alt=v.de;const cv=voucherCanvas(v);im.src=cv.toDataURL("image/jpeg",.85);c.append(im);let bl=null;cv.toBlob(x=>{bl=x},"image/png");
  c.append(el("p","lv-note","Gửi ảnh phiếu quà này cho anh Sascha để đổi quà nhé! · Schick Sascha ein Bild davon, um ihn einzulösen."));
  const r=el("div","lv-row");r.style.justifyContent="center";const s=el("button","lv-btn gold","📤 Gửi cho anh · An Sascha senden");const l=el("button","lv-btn alt","Để sau · Später");
  s.onclick=async()=>{s.disabled=true;const ok=await shareVoucher(v,bl);s.disabled=false;if(ok)popNext()};l.onclick=()=>popNext();r.append(s,l);c.append(r);p.append(c);
  confetti(70,v.x?["💐","🌸","🌷"]:["🎁","💗","✨"]);try{navigator.vibrate&&navigator.vibrate([30,60,30])}catch(e){}})}
function challengeDone(type){if(isS()&&!demo)return;
  const why=type==="week"?"🏅 Vì em đã hoàn thành thử thách tuần · Für die geschaffte Wochen-Challenge":"🎯 Vì em đã hoàn thành thử thách hôm nay · Für die geschaffte Tages-Challenge";
  const v=earn(why,pickVoucher());voucherPop(v);
  const n=(store.get("tien.love.chal",0)||0)+1;if(!demo)store.set("tien.love.chal",n);
  if(n%2===0){const f=earn("💐 Vì em học rất giỏi · Wegen deiner tollen Leistung",FLOWERS);voucherPop(f,"💐 Thêm một bó hoa cho em!")}
  homeCards()}
function tGift(b){const S=isS();b.append(goalsBox());
  if(S){const box=el("div","lv-box");box.append(el("h3",null,"🎁 Tiens Gutscheine"));
    box.append(el("p","lv-note","Nach jeder geschafften Tages- oder Wochen-Challenge bekommt Tien einen Gutschein (bis 200 AED, nur für sie, immer abwechselnd). Nach jeder 2. Challenge gibt es zusätzlich einen Blumenstrauß. Sie schickt dir ein Bild davon. Hier siehst du alle und kannst sie als eingelöst abhaken."));
    const G=of("gift");if(!G.length)box.append(el("p","lv-note","Noch keine Gutscheine."));
    G.forEach(x=>{const m=x.meta||{},r=el("div","lv-v"+(m.st==="done"?" done":""));r.innerHTML='<span class="lv-ve"></span><span class="lv-vt"><b></b><small></small></span>';
      r.querySelector(".lv-ve").textContent=m.e||"🎁";r.querySelector("b").textContent=m.de||"";r.querySelector("small").textContent=`Nr. ${m.nr||"?"} · ${m.d||""} · `+(m.st==="done"?"✓ eingelöst":m.st==="sent"?"📤 von Tien geschickt":"noch nicht geschickt");
      if(m.st!=="done"){const ok=el("button","lv-btn","✓ Eingelöst");ok.onclick=async()=>{ok.disabled=true;await api("",{a:"meta",id:x.id,patch:{st:"done"}}).catch(()=>{});await refresh();renderTab()};r.append(ok)}
      box.append(r)});b.append(box);
    const ideas=el("div","lv-box");ideas.append(el("h3",null,"💡 Mögliche Gutscheine"));POOL.forEach(p=>ideas.append(el("div","lv-note",p[1]+" "+p[3])));ideas.append(el("div","lv-note",FLOWERS[1]+" "+FLOWERS[3]));b.append(ideas);
    const demoB=el("button","lv-btn alt","👀 Vorschau: so sieht Tien einen Gutschein");demoB.onclick=()=>{const v={nr:1,e:"💅",vi:POOL[1][2],de:POOL[1][3],why:"🎯 Vì em đã hoàn thành thử thách hôm nay · Für die geschaffte Tages-Challenge",d:dkey(new Date()),st:"demo",lid:"demo"};voucherPop(v);voucherPop({...v,e:FLOWERS[1],vi:FLOWERS[2],de:FLOWERS[3],x:1},"💐 Thêm một bó hoa cho em!")};b.append(demoB);return}
  const box=el("div","lv-box");box.append(el("h3",null,"🎁 Phiếu quà của em · Deine Gutscheine"));
  box.append(el("p","lv-note","Mỗi lần em hoàn thành thử thách (hôm nay hoặc tuần), em được một phiếu quà. Cứ 2 thử thách, anh tặng thêm một bó hoa 💐 · Für jede geschaffte Challenge ein Gutschein, nach jeder 2. ein Blumenstrauß dazu."));
  const V=store.get("tien.love.vouchers",[]),srv={};of("gift").forEach(x=>{if(x.meta&&x.meta.nr)srv[x.meta.nr]=x.meta.st});
  if(!V.length)box.append(el("p","lv-note","Chưa có phiếu nào. Làm thử thách hôm nay nhé! · Noch keine. Mach die Tages-Challenge!"));
  V.forEach(v=>{const st=srv[v.nr]==="done"?"done":v.st;const r=el("div","lv-v"+(st==="done"?" done":""));r.innerHTML='<span class="lv-ve"></span><span class="lv-vt"><b></b><small></small></span>';
    r.querySelector(".lv-ve").textContent=v.e;r.querySelector("b").textContent=v.vi;r.querySelector("small").textContent=v.de+" · "+(st==="done"?"✓ Đã đổi · eingelöst":st==="sent"?"📤 Đã gửi · geschickt":"Chưa gửi · noch nicht geschickt");
    if(st!=="done"){const s=el("button","lv-btn"+(st==="new"?" gold":" alt"),"📤");s.setAttribute("aria-label","Senden");s.onclick=()=>voucherPop(v,v.x?"💐 Bó hoa cho em":"🎁 Phiếu quà");r.append(s)}box.append(r)});
  b.append(box)}

// ---------- 4. Lieder (YouTube-Link teilen, abspielen in der App, Text optional) ----------
function ytId(u){u=String(u||"").trim();const m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|music\.youtube\.com\/watch\?(?:.*&)?v=)([A-Za-z0-9_-]{11})/);return m?m[1]:""}
const ytThumb=id=>"https://i.ytimg.com/vi/"+id+"/mqdefault.jpg";
function tSong(b){const S=isS();const L=of("song");
  const add=el("div","lv-box");add.append(el("h3",null,S?"🎵 Lied für Tien hinzufügen":"🎵 Thêm bài hát · Lied hinzufügen"));
  add.append(el("p","lv-note",S?"In YouTube beim Lied auf „Teilen“ → „Link kopieren“ tippen, dann hier „Link einfügen“. Text ist freiwillig. Nur für euch zwei.":"Trong YouTube bấm „Chia sẻ“ → „Sao chép liên kết“, rồi bấm „Dán link“ ở đây. Chỉ cho hai đứa mình."));
  const u=el("input","lv-f");u.placeholder="https://youtu.be/…";u.type="url";u.autocomplete="off";
  const paste=el("button","lv-btn gold","📋 "+(S?"Link einfügen":"Dán link · Einfügen"));
  const pv=el("div","lv-row");const t=el("input","lv-f");t.placeholder=S?"Titel (kommt automatisch)":"Tên bài (tự điền)";
  const note=el("input","lv-f");note.placeholder=S?"Ein Satz dazu (optional, wird übersetzt)":"Vài lời (không bắt buộc)";
  const more=el("button","lv-btn alt","📝 "+(S?"Liedtext dazu (optional)":"Thêm lời bài hát (không bắt buộc)"));
  const lg=el("select","lv-f");[["de","Deutsch"],["vi","Tiếng Việt"],["en","English"]].forEach(([k,n])=>{const o=el("option",null,n);o.value=k;lg.append(o)});lg.value=S?"de":"vi";
  const tx=el("textarea","lv-f");tx.placeholder=S?"Liedtext (eine Zeile pro Zeile)":"Lời bài hát";lg.style.display=tx.style.display="none";
  more.onclick=()=>{more.remove();lg.style.display=tx.style.display=""};
  const msg=el("p","lv-note","");const sv=el("button","lv-btn","💾 "+(S?"Für Tien speichern":"Lưu · Speichern"));
  add.append(u,paste,pv,t,note,more,lg,tx,msg,sv);b.append(add);
  let lastId="";
  const look=async()=>{const id=ytId(u.value);pv.replaceChildren();if(!id){if(u.value.trim())msg.textContent=S?"Das ist kein YouTube-Link.":"Đây không phải link YouTube.";return}
    msg.textContent="";const im=el("img");im.src=ytThumb(id);im.alt="";im.style.width="100%";im.style.borderRadius="12px";pv.append(im);
    if(id!==lastId){lastId=id;try{const d=await api("",{a:"yt",url:"https://www.youtube.com/watch?v="+id});if(d.title&&!t.value)t.value=d.title}catch(e){}}};
  u.oninput=u.onchange=look;
  paste.onclick=async()=>{try{const c=await navigator.clipboard.readText();if(c){u.value=c.trim();look();return}}catch(e){}u.focus();msg.textContent=S?"Bitte lange ins Feld tippen → Einsetzen.":"Nhấn giữ vào ô → Dán."};
  sv.onclick=async()=>{const id=ytId(u.value),lines=tx.value.split(/\r?\n/).map(s=>s.trim()).slice(0,120);while(lines.length&&!lines[lines.length-1])lines.pop();
    if(!id&&!lines.length){msg.textContent=S?"Bitte einen YouTube-Link einfügen.":"Hãy dán link YouTube.";return}
    sv.disabled=true;busy=true;msg.textContent=S?"Wird gespeichert …":"Đang lưu …";
    try{const from=S?"de":"vi",to=S?"vi":"de";let ntr="";if(note.value.trim()){try{ntr=await tr(note.value.trim(),from,to)}catch(e){}}
      let trl=[];const lto=lg.value==="vi"?"de":"vi";if(lines.length){try{trl=(await api("",{a:"lyrics",lines,to:lto})).lines||[]}catch(e){}}
      await api("",{a:"put",kind:"song",sender:me(),meta:{t:(t.value.trim()||"YouTube").slice(0,120),yt:id,u:id?"https://www.youtube.com/watch?v="+id:"",n:note.value.trim().slice(0,200),ntr,lang:lg.value,to:lto,l:lines,tr:trl}});
      toast("🎵 ✓");busy=false;await refresh();renderTab()}catch(e){msg.textContent=errT(e);sv.disabled=false;busy=false}};
  if(!L.length)b.append(el("p","lv-note",S?"Noch keine Lieder.":"Chưa có bài hát nào · Noch keine Lieder."));
  L.forEach(x=>{const m=x.meta||{},r=el("button","lv-card");r.innerHTML='<span class="lv-ic">🎵</span><span><b></b><small></small></span>';
    if(m.yt){const ic=r.querySelector(".lv-ic");ic.textContent="";const im=el("img");im.src=ytThumb(m.yt);im.alt="";im.style.cssText="width:58px;height:44px;object-fit:cover;border-radius:8px";ic.append(im)}
    r.querySelector("b").textContent=m.t||"";
    r.querySelector("small").textContent=(x.sender==="sascha"?(S?"von dir":"Anh gửi em"):(S?"von Tien":"Em gửi anh"))+((m.l||[]).filter(Boolean).length?" · 📝 "+(S?"mit Text":"có lời"):"");
    r.onclick=()=>showSong(b,x);r.style.paddingRight="64px";const w=el("div","lv-th");const tr=trashBtn(x.id);tr.style.top="50%";tr.style.right="10px";tr.style.transform="translateY(-50%)";w.append(r,tr);b.append(w)})}
function showSong(b,x){b.replaceChildren();const S=isS(),m=x.meta||{};const back=el("button","lv-btn alt","← "+(S?"Lieder":"Bài hát"));back.onclick=()=>{stopAll();renderTab()};b.append(back);
  const del0=el("button","lv-btn","🗑 "+(S?"Lied löschen":"Xoá bài"));del0.onclick=async()=>{if(!confirmIn(del0))return;del0.disabled=true;
    try{await api("",{a:"del",id:x.id});toast(S?"🗑 Gelöscht":"🗑 Đã xoá");stopAll();await refresh();renderTab()}catch(e){del0.disabled=false;toast(errT(e))}};
  const top=el("div","lv-row");back.remove();top.append(back,del0);b.append(top);
  const box=el("div","lv-box");box.append(el("h3",null,"🎵 "+(m.t||"")));
  if(m.yt){const fr=el("iframe");fr.src="https://www.youtube-nocookie.com/embed/"+m.yt+"?playsinline=1&rel=0";fr.title=m.t||"YouTube";fr.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";fr.allowFullscreen=true;
    fr.style.cssText="width:100%;aspect-ratio:16/9;border:0;border-radius:12px;background:#000";box.append(fr)}
  const myLang=S?"de":"vi";if(m.n){const mine=(x.sender==="sascha")===S;box.append(el("p","lv-de",mine||!m.ntr?m.n:m.ntr));if(!mine&&m.ntr)box.append(el("p","lv-note",m.n))}
  const r=el("div","lv-row");
  if(m.u&&/^https:\/\//.test(m.u)){const a=el("a","lv-btn alt","▶ YouTube");a.href=m.u;a.target="_blank";a.rel="noopener";a.style.textDecoration="none";r.append(a)}
  const hasL=(m.l||[]).some(Boolean);const k=el("button","lv-btn","🎤 "+(S?"Mitsingen":"Hát theo"));if(hasL)r.append(k);
  box.append(r);
  const rows=[];if(hasL){box.append(el("p","lv-note",S?"Zeile antippen = vorlesen.":"Chạm vào dòng để nghe."));
    (m.l||[]).forEach((l,i)=>{const d=el("div","lv-song");if(!l){d.style.height="8px";box.append(d);rows.push(d);return}
      d.append(el("span","lv-so",l));if(m.tr&&m.tr[i])d.append(el("span","lv-st",m.tr[i]));d.onclick=()=>{try{TT.speak(l,m.lang||"de")}catch(e){}};box.append(d);rows.push(d)})}
  b.append(box);
  let cur=-1;const nx=el("button","lv-btn gold","Tiếp · Weiter ➜");nx.style.position="sticky";nx.style.bottom="14px";nx.style.display="none";b.append(nx);
  const go=()=>{rows.forEach(r=>r.classList.remove("cur"));do{cur++}while(cur<rows.length&&!(m.l||[])[cur]);if(cur>=rows.length){nx.style.display="none";confetti(40,["🎵","🎶","💗"]);cur=-1;return}
    rows[cur].classList.add("cur");rows[cur].scrollIntoView({block:"center",behavior:"smooth"});try{TT.speak(m.l[cur],m.lang||"de")}catch(e){}};
  k.onclick=()=>{nx.style.display="";cur=-1;go()};nx.onclick=go}

// ---------- 5. Treffen ----------
let tick=0;
function tMeet(b){const S=isS();const m=meet(),mi=meetInfo(m);clearInterval(tick);
  const box=el("div","lv-box");
  if(mi&&mi.ms>-864e5){const big=el("div","lv-big");const sz=(3+mi.prog*5).toFixed(1);
    big.innerHTML=`<span class="h lv-heart" style="font-size:${sz}rem">${mi.days<=0?"💞":"❤️"}</span><div class="n"></div><div class="lv-note"></div><div class="lv-vi"></div>`;
    const n=big.querySelector(".n"),s=big.querySelector(".lv-note");
    const upd=()=>{const ms=new Date(m.meta.d).getTime()-Date.now();if(ms<=0){n.textContent="💞";s.textContent="Hôm nay mình gặp nhau! · Heute sehen wir uns!";return}
      const d=Math.floor(ms/864e5),h=Math.floor(ms/36e5)%24,mm=Math.floor(ms/6e4)%60,ss=Math.floor(ms/1e3)%60;
      n.textContent=d>0?`${d} ${S?"Tage":"ngày"}`:`${pad(h)}:${pad(mm)}:${pad(ss)}`;s.textContent=(d>0?`${h} giờ ${mm} phút · ${h} Std. ${mm} Min. · `:"")+(S?"bis zum Wiedersehen":"nữa là mình gặp nhau · bis zum Wiedersehen")};
    upd();tick=setInterval(()=>{if(!ov||ov.hidden||tab!=="meet"){clearInterval(tick);return}upd()},1000);
    const when=new Date(m.meta.d);big.querySelector(".lv-vi").textContent="📅 "+when.toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long"})+(m.meta.t?" · "+m.meta.t:"")+(mi.place?" · 📍 "+mi.place:"");
    box.append(big);if(mi.noteVi||mi.note)box.append(el("p","lv-de",S?mi.note:(mi.noteVi||mi.note)));
    box.append(el("p","lv-note",S?"Das Herz wird jeden Tag größer, je näher euer Treffen kommt.":"Trái tim lớn dần mỗi ngày khi mình sắp gặp nhau 💗 · Das Herz wächst jeden Tag."));
    if(mi.days<=0)setTimeout(()=>confetti(60,["💞","💗"]),300)}
  else box.append(el("p","lv-note",S?"Noch kein Treffen eingetragen.":"Anh chưa đặt ngày gặp · Noch kein Datum."));
  b.append(box);
  if(S){const f=el("div","lv-box");f.append(el("h3",null,"📅 Nächstes Treffen eintragen"));
    const d=el("input","lv-f");d.type="date";const t=el("input","lv-f");t.type="time";const p=el("input","lv-f");p.placeholder="Ort (optional)";const nt=el("input","lv-f");nt.placeholder="Ein Satz für Tien (optional, wird übersetzt)";
    if(m){d.value=String(m.meta.d).slice(0,10);t.value=m.meta.t||"";p.value=m.meta.place||"";nt.value=m.meta.note||""}
    const msg=el("p","lv-note","");const sv=el("button","lv-btn","💾 Speichern");f.append(d,t,p,nt,msg,sv);
    sv.onclick=async()=>{if(!d.value){msg.textContent="Bitte ein Datum wählen.";return}sv.disabled=true;
      try{let vi="";if(nt.value.trim()){try{vi=await tr(nt.value.trim(),"de","vi")}catch(e){}}
        await api("",{a:"put",kind:"meet",sender:"sascha",meta:{d:d.value+"T"+(t.value||"12:00")+":00",t:t.value,place:p.value.trim().slice(0,80),note:nt.value.trim().slice(0,200),vi,set:new Date().toISOString()}});
        toast("✓ Gespeichert");await refresh();renderTab()}catch(e){msg.textContent=errT(e);sv.disabled=false}};
    b.append(f)}}

// ---------- 6. Stufen-Feier mit 3D-Sascha ----------
let ava=null,avaReady=false;
const can3d=()=>{try{const c=document.createElement("canvas");return !!(c.getContext("webgl2")||c.getContext("webgl"))}catch(e){return false}};
function avaPost(m){try{if(ava&&avaReady)ava.contentWindow.postMessage(m,location.origin)}catch(e){}}
try{const Hr=TT.hero;if(Hr&&Hr.talk){const o=Hr.talk;Hr.talk=(on,t)=>{o(on,t);if(pop&&!pop.hidden&&ava)avaPost({type:"avatar-talk",on,text:String(t||"")})}}}catch(e){}
addEventListener("message",e=>{if(e.origin!==location.origin||!ava||e.source!==ava.contentWindow||!e.data)return;
  if(e.data.type==="avatar-ready"){avaReady=true;ava.parentNode&&ava.parentNode.classList.add("on3d")}
  if(e.data.type==="avatar-fail"){ava.remove();ava=null}});
function celebrate(lvl,lang){const goal=GOALS.find(g=>g.n===lvl.done);
  popShow(p=>{const c=el("div","lv-pc");const a=el("div","lv-ava");a.innerHTML='<img src="icons/sascha.jpg" alt="Sascha">';ava=null;avaReady=false;
    try{if(localStorage.getItem("tien.hero3d")!=="false"&&can3d()){ava=el("iframe");ava.title="Sascha 3D";ava.setAttribute("aria-hidden","true");ava.tabIndex=-1;ava.src="avatar.html?hero=1";a.append(ava)}}catch(e){}
    c.append(a,el("h2",null,"🎓 Chúc mừng em!"));
    const vi=`Chúc mừng em đã vượt qua cấp ${lvl.done}${lvl.next?" và lên cấp "+lvl.next:""}! Anh rất tự hào về em.`;
    c.append(el("p","lv-de",vi),el("p","lv-note",`Glückwunsch! Du hast ${lvl.done} (${lang==="en"?"Englisch":"Deutsch"}) geschafft${lvl.next?", neue Stufe: "+lvl.next:""}. Ich bin so stolz auf dich!`));
    const r=el("div","lv-row");r.style.justifyContent="center";const s=el("button","lv-btn alt","🔊 Nghe anh nói");s.onclick=()=>say(vi);const ok=el("button","lv-btn gold","Cảm ơn anh 💗");
    ok.onclick=()=>{try{speechSynthesis.cancel()}catch(e){}avaPost({type:"avatar-talk",on:false});ava=null;popNext()};r.append(s,ok);c.append(r);p.append(c);
    confetti(140,["🎉","⭐","💗","🎓"]);setTimeout(()=>confetti(100),1600);try{navigator.vibrate&&navigator.vibrate([40,80,40,80,60])}catch(e){}
    setTimeout(()=>say(vi),ava?2200:600)});
  if(goal){const v=earn(`🏆 Em đã đạt cấp ${goal.n}! · Stufe ${goal.n} geschafft!`,["goal","🏆",`${fmt(goal.aed)} AED cho bố mẹ em!`,`${fmt(goal.aed)} AED für deine Eltern!`]);voucherPop(v,"❗👆 Phần thưởng lớn!")}
  homeCards()}
function say(t){try{TT.speakQueue([{t,lang:"vi"}])}catch(e){try{TT.speak(t,"vi")}catch(x){}}}

// ---------- Ereignisse aus Challenges und Stufentest ----------
addEventListener("tt-challenge",e=>{try{challengeDone((e.detail||{}).type)}catch(x){window.diag&&window.diag("love-chal",String(x&&x.message||x))}});
addEventListener("tt-levelup",e=>{try{const d=e.detail||{};celebrate({done:d.level,next:d.next},d.lang)}catch(x){window.diag&&window.diag("love-lvl",String(x&&x.message||x))}});

// ---------- Start ----------
const demo=/#(feierdemo|gutscheindemo|wirzwei)/.test(location.hash);
homeCards();refresh();
document.addEventListener("visibilitychange",()=>{if(!document.hidden){refresh();homeCards()}});
setInterval(()=>{if(!document.hidden)refresh()},120000);
addEventListener("online",flushQ);
window.LOVE={open:openHub,refresh,celebrate,challengeDone};
if(location.hash==="#feierdemo")setTimeout(()=>celebrate({done:"A1.2",next:"A2.1"},"de"),1200);
if(location.hash==="#gutscheindemo")setTimeout(()=>{challengeDone("day");challengeDone("week")},1200);
if(location.hash==="#wirzwei")setTimeout(()=>openHub(),800);
})();
