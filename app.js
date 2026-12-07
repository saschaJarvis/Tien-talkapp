
(function(){
const NAMES={vi:"Tiếng Việt",de:"Deutsch",en:"English"};
const VI_NAMES={de:"Tiếng Đức",en:"Tiếng Anh"};
const API_NAMES={vi:"Vietnamese",de:"German",en:"English"};
const SPEECH={vi:"vi-VN",de:"de-DE",en:"en-US"};

const BUILTIN=[
 {c:"Chào hỏi · Begrüßung",vi:"Xin chào",de:"Hallo",en:"Hello"},
 {c:"Chào hỏi · Begrüßung",vi:"Chào buổi sáng",de:"Guten Morgen",en:"Good morning"},
 {c:"Chào hỏi · Begrüßung",vi:"Bạn có khỏe không?",de:"Wie geht es dir?",en:"How are you?"},
 {c:"Chào hỏi · Begrüßung",vi:"Tôi khỏe, cảm ơn.",de:"Mir geht es gut, danke.",en:"I'm fine, thank you."},
 {c:"Chào hỏi · Begrüßung",vi:"Tôi tên là Tien.",de:"Ich heiße Tien.",en:"My name is Tien."},
 {c:"Chào hỏi · Begrüßung",vi:"Rất vui được gặp bạn.",de:"Freut mich, dich kennenzulernen.",en:"Nice to meet you."},
 {c:"Chào hỏi · Begrüßung",vi:"Cảm ơn",de:"Danke",en:"Thank you"},
 {c:"Chào hỏi · Begrüßung",vi:"Không có gì",de:"Gern geschehen",en:"You're welcome"},
 {c:"Chào hỏi · Begrüßung",vi:"Xin lỗi",de:"Entschuldigung",en:"Excuse me"},
 {c:"Chào hỏi · Begrüßung",vi:"Tạm biệt",de:"Auf Wiedersehen",en:"Goodbye"},
 {c:"Chào hỏi · Begrüßung",vi:"Chúc ngủ ngon",de:"Gute Nacht",en:"Good night"},
 {c:"Hiểu nhau · Verstehen",vi:"Vâng",de:"Ja",en:"Yes"},
 {c:"Hiểu nhau · Verstehen",vi:"Không",de:"Nein",en:"No"},
 {c:"Hiểu nhau · Verstehen",vi:"Tôi không hiểu.",de:"Ich verstehe nicht.",en:"I don't understand."},
 {c:"Hiểu nhau · Verstehen",vi:"Xin hãy nói chậm hơn.",de:"Bitte sprich langsamer.",en:"Please speak more slowly."},
 {c:"Hiểu nhau · Verstehen",vi:"Bạn có thể nhắc lại không?",de:"Kannst du das wiederholen?",en:"Can you repeat that?"},
 {c:"Hiểu nhau · Verstehen",vi:"Tôi mệt.",de:"Ich bin müde.",en:"I am tired."},
 {c:"Hiểu nhau · Verstehen",vi:"Tôi đói.",de:"Ich habe Hunger.",en:"I am hungry."},
 {c:"Mua sắm · Einkaufen",vi:"Cái này bao nhiêu tiền?",de:"Wie viel kostet das?",en:"How much is this?"},
 {c:"Mua sắm · Einkaufen",vi:"Tôi muốn mua cái này.",de:"Ich möchte das kaufen.",en:"I would like to buy this."},
 {c:"Mua sắm · Einkaufen",vi:"Tôi có thể trả bằng thẻ không?",de:"Kann ich mit Karte bezahlen?",en:"Can I pay by card?"},
 {c:"Mua sắm · Einkaufen",vi:"Cho tôi một chai nước.",de:"Eine Flasche Wasser, bitte.",en:"A bottle of water, please."},
 {c:"Mua sắm · Einkaufen",vi:"Làm ơn tính tiền.",de:"Die Rechnung, bitte.",en:"The bill, please."},
 {c:"Đi lại · Unterwegs",vi:"Nhà vệ sinh ở đâu?",de:"Wo ist die Toilette?",en:"Where is the toilet?"},
 {c:"Đi lại · Unterwegs",vi:"Ga tàu ở đâu?",de:"Wo ist der Bahnhof?",en:"Where is the train station?"},
 {c:"Đi lại · Unterwegs",vi:"Tôi bị lạc đường.",de:"Ich habe mich verlaufen.",en:"I am lost."},
 {c:"Đi lại · Unterwegs",vi:"Làm ơn đưa tôi đến địa chỉ này.",de:"Bitte bring mich zu dieser Adresse.",en:"Please take me to this address."},
 {c:"Khẩn cấp · Notfall",vi:"Cứu tôi với!",de:"Hilfe!",en:"Help!"},
 {c:"Khẩn cấp · Notfall",vi:"Tôi cần bác sĩ.",de:"Ich brauche einen Arzt.",en:"I need a doctor."},
 {c:"Khẩn cấp · Notfall",vi:"Làm ơn gọi xe cấp cứu.",de:"Bitte rufen Sie einen Krankenwagen.",en:"Please call an ambulance."},
 {c:"Khẩn cấp · Notfall",vi:"Tôi bị đau ở đây.",de:"Ich habe hier Schmerzen.",en:"It hurts here."},
 {c:"Khẩn cấp · Notfall",vi:"Số khẩn cấp ở Đức là 112.",de:"Der Notruf in Deutschland ist 112.",en:"The emergency number in Germany is 112."}
];

let PHRASES=BUILTIN.slice(), WORDS=[];
const $=id=>document.getElementById(id);
// Server-Anfragen nicht ewig warten lassen (sonst dreht sich der Kreis endlos, wenn das Netz hängt)
if(!window.__ttFetch){window.__ttFetch=window.fetch.bind(window);window.fetch=(u,o)=>{o=o||{};
  if(typeof u==="string"&&u.startsWith("/api/")&&!o.signal&&window.AbortController){const c=new AbortController();o={...o,signal:c.signal};const t=setTimeout(()=>c.abort(),60000);
    return window.__ttFetch(u,o).finally(()=>clearTimeout(t))}
  return window.__ttFetch(u,o)}}
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},
             set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const DOTS='<span class="dots"><i></i><i></i><i></i></span>';

let other=store.get("tien.other","de");
let dir=store.get("tien.dir","vi2x");
let appCode=store.get("tien.code",""), recog=null;
let lastOut={text:"",lang:"de",src:""};

function setStatus(){
  const s=$("status");
  const online=navigator.onLine!==false && !!appCode;
  s.className="status "+(online?"on":"off");
  s.textContent=navigator.onLine===false?"Offline":(appCode?"Online":"Kein Code");
}
window.addEventListener("online",setStatus);window.addEventListener("offline",setStatus);

function srcLang(){return dir==="vi2x"?"vi":other}
function tgtLang(){return dir==="vi2x"?other:"vi"}
function renderPair(){
  $("app").classList.toggle("order-x2vi",dir==="x2vi");
  $("other-name").textContent=NAMES[other];
  $("other-sub").textContent=VI_NAMES[other];
  $("src-label").textContent=NAMES[srcLang()];
  $("tgt-label").textContent=NAMES[tgtLang()];
  $("go").firstChild.textContent=srcLang()==="vi"?"Dịch":(other==="de"?"Übersetzen":"Translate");
  $("c-other-label").textContent=NAMES[other];
  $("c-other-send").textContent=other==="de"?"Senden":"Send";
  renderHist();
  renderPhrases();
}
function renderWho(){const w=store.get("tien.who","partner");document.querySelectorAll("#who .chip").forEach(b=>b.setAttribute("aria-pressed",b.dataset.who===w))}
document.querySelectorAll("#who .chip").forEach(b=>b.onclick=()=>{store.set("tien.who",b.dataset.who);renderWho()});
renderWho();
$("other-pill").onclick=()=>{other=other==="de"?"en":"de";store.set("tien.other",other);renderPair();clearOut()};
$("swap").onclick=()=>{dir=dir==="vi2x"?"x2vi":"vi2x";store.set("tien.dir",dir);
  $("swap").classList.toggle("turn");
  if(lastOut.text){$("src").value=lastOut.text;} renderPair(); clearOut();};

document.querySelectorAll(".tabbar button").forEach(b=>b.onclick=()=>{
  document.querySelectorAll(".tabbar button").forEach(x=>x.setAttribute("aria-selected",x===b));
  document.querySelectorAll(".view").forEach(v=>{const on=v.id==="view-"+b.dataset.view;v.hidden=!on;if(on){v.classList.remove("fade");void v.offsetWidth;v.classList.add("fade")}});
  store.set("tien.view",b.dataset.view); window.scrollTo(0,0);
  b.scrollIntoView({block:"nearest",inline:"nearest",behavior:"smooth"});
});

function norm(s){return (s||"").toLowerCase().replace(/đ/g,"d").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9äöüß\s]/g," ").replace(/\s+/g," ").trim()}
function wordMatch(text,from){const q=norm(text);if(!q||q.split(' ').length>2)return null;return WORDS.find(w=>norm(w[from]).split(' / ').includes(q)||norm(w[from])===q)||null}
function offlineMatch(text,from){
  const q=norm(text); if(!q) return [];
  const qt=new Set(q.split(" "));
  return PHRASES.map(p=>{
    const t=norm(p[from]); const tt=new Set(t.split(" "));
    let inter=0; qt.forEach(w=>{if(tt.has(w))inter++});
    let score=inter/Math.max(qt.size,tt.size);
    if(t===q) score=2; else if(t.includes(q)||q.includes(t)) score=Math.max(score,.8);
    return {p,score};
  }).filter(x=>x.score>=.5).sort((a,b)=>b.score-a.score).slice(0,3);
}

async function translate(text,from,to){
  if(navigator.onLine===false) throw {code:"offline"};
  if(!appCode) throw {code:"no_code"};
  let r;
  try{
    r=await fetch("/api/translate",{method:"POST",headers:{"Content-Type":"application/json","x-app-code":appCode},body:JSON.stringify({text,from,to,who:store.get("tien.who","partner"),context:(typeof hist!=="undefined"?hist:[]).slice(0,4).reverse().map(h=>({src:h.src,t:h.t}))})});
  }catch(e){throw {code:"offline"}}
  const data=await r.json().catch(()=>({}));
  if(!r.ok){window.diag&&window.diag("api-translate",r.status+" "+(data.error||""));throw {code:data.error||"upstream"}}
  return String(data.translation||"").trim();
}
function errText(e){
  switch(e&&e.code){
    case "no_code": return "Thiếu mã ứng dụng (bánh răng ở trên) · Für die Online-Übersetzung fehlt der App-Code (Zahnrad oben).";
    case "wrong_code": return "Mã ứng dụng không đúng · Der App-Code stimmt nicht. Bitte im Zahnrad oben prüfen.";
    case "rate_limited": return "Đang quá nhiều yêu cầu, chờ chút rồi thử lại nhé · Gerade zu viele Anfragen, kurz warten und nochmal tippen.";
    case "refused": return "Không dịch được câu này · Diesen Text kann Claude nicht übersetzen. Bitte anders formulieren.";
    case "server_key": return "Máy chủ đang lỗi, nhờ Sascha kiểm tra · Der Claude-Schlüssel auf dem Server fehlt oder ist ungültig. Sascha muss ihn bei Vercel prüfen.";
    case "no_credit": return "Hết lượt dùng Claude, nhờ Sascha nạp thêm · Das Claude-Guthaben ist leer. Sascha muss bei Anthropic aufladen.";
    case "not_configured": return "Nhận dạng giọng nói chưa được cài · Die Spracherkennung ist auf dem Server noch nicht eingerichtet.";
    case "too_long": return "Câu quá dài · Der Text ist zu lang. Bitte kürzer.";
    case "offline": return "Không có mạng · Kein Internet.";
    default: return "Mất kết nối, bấm lại nhé · Verbindung unterbrochen. Bitte noch einmal tippen.";
  }
}
function clearOut(){setFavBtn(false);const o=$("out");o.textContent="Bản dịch sẽ hiện ở đây · Die Übersetzung erscheint hier";o.className="out empty";$("note").hidden=true;$("matches").hidden=true;lastOut={text:"",lang:tgtLang(),src:""}}
function showMatches(text,from,to){
  const m=offlineMatch(text,from), box=$("matches"); box.replaceChildren();
  if(!m.length){box.hidden=true;return m}
  m.forEach(({p})=>{const d=document.createElement("div");d.className="match";
    const b=document.createElement("b");b.textContent=p[to];d.append(b,document.createTextNode("  ·  "+p[from]));box.append(d)});
  box.hidden=false; return m;
}
$("clear").onclick=()=>{$("src").value="";clearOut();$("src").focus()};
$("go").onclick=async()=>{
  const text=$("src").value.trim(); if(!text){$("src").focus();return}
  const from=srcLang(),to=tgtLang(), o=$("out"), note=$("note"), go=$("go");
  go.disabled=true; note.hidden=true; $("matches").hidden=true;
  o.className="out"; o.innerHTML=DOTS;
  try{
    const t=await translate(text,from,to);
    o.className="out fade"; o.textContent=t; lastOut={text:t,lang:to,src:text}; addHist(text,t,from,to);
  }catch(e){
    note.textContent=errText(e); note.className="note warn"; note.hidden=false;
    const m=showMatches(text,from,to); const w=wordMatch(text,from);
    if(w&&(!m.length||m[0].score<2)){o.className="out";o.textContent=w[to];lastOut={text:w[to],lang:to,src:text}}
    else if(m.length){o.className="out";o.textContent=m[0].p[to];lastOut={text:m[0].p[to],lang:to,src:text}}
    else{o.className="out empty";o.textContent=e&&e.code==="offline"?"Kein passender Offline-Satz gefunden.":"…";}
  }finally{go.disabled=false}
};

function speak(text,lang,onDone){
  if(!text){onDone&&onDone();return}
  speakQueue([{t:text,lang}],onDone);
}
$("speak").onclick=()=>speak(lastOut.text,lastOut.lang);

let bigLang="vi";
function showBig(t,s,lang){$("big-t").textContent=t;$("big-s").textContent=s||"";bigLang=lang;$("big").hidden=false}
$("big-btn").onclick=()=>{if(lastOut.text)showBig(lastOut.text,lastOut.src,lastOut.lang)};
$("big-close").onclick=()=>{$("big").hidden=true};
$("big-speak").onclick=()=>speak($("big-t").textContent,bigLang);


// ---------- Verlauf und Favoriten ----------
let hist=store.get("tien.hist",[]), favs=store.get("tien.fav",[]), hMode="all";
const hKey=h=>h.src+"→"+h.t;
function isFav(h){return favs.some(f=>hKey(f)===hKey(h))}
function setFavBtn(on){const b=$("fav");b.classList.toggle("on",on);b.textContent=on?"★":"☆"}
function addHist(src,t,from,to){
  const h={src,t,from,to,ts:Date.now()};
  hist=[h].concat(hist.filter(x=>hKey(x)!==hKey(h))).slice(0,60); store.set("tien.hist",hist);
  setFavBtn(isFav(h)); renderHist();
}
function toggleFav(h){
  favs=isFav(h)?favs.filter(f=>hKey(f)!==hKey(h)):[h].concat(favs); store.set("tien.fav",favs); renderHist();
  if(lastOut.text===h.t&&lastOut.src===h.src) setFavBtn(isFav(h));
}
function renderHist(){
  const list=$("hlist"); if(!list) return; list.replaceChildren();
  document.querySelectorAll("#hist .seg .chip").forEach(b=>b.setAttribute("aria-pressed",b.dataset.h===hMode));
  const items=(hMode==="fav"?favs:hist).slice(0,25);
  if(!items.length){const p=document.createElement("div");p.className="none";
    p.textContent=hMode==="fav"?"Noch keine Favoriten. Tippe beim Ergebnis auf ☆. · Chưa có mục yêu thích.":"Noch nichts übersetzt. · Chưa có gì.";list.append(p);return}
  items.forEach(h=>{
    const row=document.createElement("div");row.className="hitem";
    const tx=document.createElement("div");tx.className="tx";
    const b=document.createElement("b");b.textContent=h.t;const sm=document.createElement("small");sm.textContent=h.src;tx.append(b,sm);
    const st=document.createElement("button");st.className="star"+(isFav(h)?" on":"");st.textContent=isFav(h)?"★":"☆";st.setAttribute("aria-label","Favorit");
    st.onclick=e=>{e.stopPropagation();toggleFav(h)};
    row.onclick=()=>showBig(h.t,h.src,h.to);
    row.append(tx,st);list.append(row);
  });
}
document.querySelectorAll("#hist .seg .chip").forEach(b=>b.onclick=()=>{hMode=b.dataset.h;renderHist()});
$("fav").onclick=()=>{if(!lastOut.text)return;const h=hist.find(x=>x.t===lastOut.text&&x.src===lastOut.src)||{src:lastOut.src,t:lastOut.text,from:srcLang(),to:lastOut.lang,ts:Date.now()};toggleFav(h)};

// ---------- Zuhören (für das Gespräch) ----------
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;
let lis=null;
function listen(lang,btn,field,done,msg,onText,opts){
  opts=opts||{};
  msg=msg||note2;
  if(lis){lis.stop();return}
  const fallback=t=>{msg(t);try{field.focus()}catch(e){}};
  if(!SRC){fallback("Mikrofon geht hier nicht. Bitte im Textfeld das Mikrofon der Tastatur nutzen. · Hãy dùng micro trên bàn phím.");return}
  let want=true, base=field.value.trim(), timer=null, heard=false, fails=0, lastErr="", lastTxt="";
  const SILENCE=opts.silence||1800;
  const fin=()=>{want=false;clearTimeout(timer);try{r&&r.stop()}catch(e){}};
  let r=null;
  const off=()=>{TTS.micDone();if(onText)onText(null);lis=null;btn.classList.remove("live");btn.closest(".side")?.classList.remove("live");clearTimeout(timer)};
  const run=()=>{
    r=new SRC(); r.lang=SPEECH[lang]; r.interimResults=true; r.continuous=true; r.maxAlternatives=opts.target?5:1;
    r.onstart=()=>msg("Anh đang nghe… · Ich höre zu…");
    // Stille-Erkennung: nur neue Wörter verlängern die Aufnahme (iPhone wiederholt sonst denselben Text endlos)
    r.onresult=e=>{let t="";
      // Mehrere Erkennungs-Varianten: beim Lernen die nehmen, die dem Zielsatz am nächsten ist
      for(const x of e.results){let best=x[0];if(opts.target&&x.length>1){let bp=-1;for(let a=0;a<x.length;a++){const q=matchPct(x[a].transcript,opts.target);if(q>bp){bp=q;best=x[a]}}}t+=best.transcript}
      // Gesprächsmodus: nach einem Neustart schickt das iPhone manchmal den schon gehörten Satz noch einmal, den nicht doppelt nehmen
      if(opts.keep&&base){const tt=t.trim().toLowerCase();if(!tt||base.toLowerCase().endsWith(tt))return}
      const v=((base?base+" ":"")+t).trim();
      if(v===lastTxt)return; lastTxt=v; heard=true; field.value=v; clearTimeout(timer);
      if(onText&&onText(v)===true){fin();return}
      timer=setTimeout(fin,SILENCE)};
    r.onerror=e=>{lastErr=e.error||"";if(!(opts.keep&&(lastErr==="no-speech"||lastErr==="aborted")))fails++;window.diag&&window.diag("mic-error",lastErr+" lang="+lang);if(["not-allowed","service-not-allowed","audio-capture"].includes(lastErr)||fails>3)want=false};
    r.onend=()=>{base=field.value.trim();if(heard&&base&&!opts.keep)want=false;if(want){try{run();return}catch(e){}}
      off();
      if(field.value.trim()){msg("");done();return}
      if(lastErr==="not-allowed"||lastErr==="audio-capture") fallback("Bitte Mikrofon erlauben: Einstellungen → Safari → Mikrofon. · Hãy cho phép micro.");
      else if(lastErr==="service-not-allowed") fallback("Die Spracherkennung ist hier gesperrt. Bitte im Textfeld das Mikrofon der Tastatur nutzen. · Hãy dùng micro trên bàn phím.");
      else if(!heard) msg("Anh chưa nghe thấy gì. Em nói lại nhé! · Nichts gehört, bitte noch einmal.");
    };
    r.start();
  };
  TTS.micStart();
  lis={stop:fin}; btn.classList.add("live"); btn.closest(".side")?.classList.add("live");
  try{run()}catch(e){off();fallback("Mikrofon konnte nicht starten. Bitte das Tastatur-Mikrofon nutzen.");return}
  timer=setTimeout(fin,opts.wait||10000);
  if(opts.max) setTimeout(fin,opts.max);
}
function note2(t){const c=$("chat-empty");if(c){c.hidden=false;c.textContent=t}}

// ---------- Gespräch als Chat ----------
let chat=store.get("tien.chat",[]);
const SAY='<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>';
function bubble(m){
  const d=document.createElement("div");d.className="bub "+(m.side==="vi"?"me":"you");
  const who=document.createElement("div");who.className="who";who.textContent=m.side==="vi"?"Tien":(NAMES[m.from]||"");
  const tr=document.createElement("div");tr.className="tr";
  const or=document.createElement("div");or.className="orig";or.textContent=m.src;
  const say=document.createElement("button");say.className="say";say.innerHTML=SAY;say.setAttribute("aria-label","Vorlesen");
  say.onclick=()=>speak(m.t,m.to);
  if(m.t==null)tr.innerHTML=DOTS;else tr.textContent=m.t;
  d.append(who,tr,or,say);return d;
}
function renderChat(){
  const box=$("chat"); box.querySelectorAll(".bub").forEach(b=>b.remove());
  $("chat-empty").hidden=chat.length>0;
  chat.forEach(m=>box.append(bubble(m)));
}
// Gesprächsmodus "abwechselnd": einer spricht 1-3 Sätze, nach ca. 2 s Pause wird übersetzt und vorgelesen,
// danach hört die App automatisch dem anderen zu (Deutsch -> Vietnamesisch -> Deutsch ...).
const Convo={on:false,turn:null};
const convoAuto=()=>store.get("tien.convo.auto",true);
const convoVisible=()=>{const v=$("view-convo");return v&&!v.hidden&&document.visibilityState==="visible"};
function convoTurn(side){
  Convo.turn=side;
  document.querySelectorAll("#view-convo .side").forEach(s=>s.classList.toggle("turn",!!side&&s.querySelector("[data-cmic]").dataset.cmic===side));
  const t=$("c-turn"); if(!t) return;
  if(!Convo.on||!side){t.hidden=true;return}
  t.hidden=false;
  t.textContent=side==="vi"?"👉 Tien, em nói đi (tiếng Việt) · Tien ist dran":(other==="de"?"👉 Sascha ist dran (Deutsch) · Anh nói":"👉 Sascha's turn (English) · Anh nói");
}
function convoStop(){Convo.on=false;if(lis)lis.stop();convoTurn(null);$("c-stop").hidden=true;$("c-status").textContent=""}
function convoListen(side,auto){
  const b=document.querySelector(`[data-cmic="${side}"]`); if(!b) return;
  if(lis){lis.stop();return}
  if(convoAuto()){Convo.on=true;$("c-stop").hidden=false}
  convoTurn(side);
  if(!auto) $("c-in").value="";
  let got=false;
  listen(side==="vi"?"vi":other,b,$("c-in"),()=>{got=true;chatSend(side)},t=>{$("c-status").textContent=t||""},null,
    {keep:true,silence:2000,wait:auto?25000:12000,max:90000});
  // Hat in der Wartezeit niemand gesprochen, bleibt der Knopf des Dran-Seienden markiert: einmal tippen genügt
  const chk=setInterval(()=>{if(lis)return;clearInterval(chk);if(!got&&Convo.on){$("c-status").textContent="Tippe aufs Mikrofon zum Weitersprechen · Nhấn micro để nói tiếp"}},500);
}
async function chatSend(side){
  const f=$("c-in"), text=f.value.trim(); if(!text){f.focus();return}
  const from=side==="vi"?"vi":other, to=side==="vi"?other:"vi";
  const m={side,from,to,src:text,t:null}; f.value="";
  $("chat-empty").hidden=true; const el=bubble(m); $("chat").append(el); el.scrollIntoView({behavior:"smooth",block:"end"});
  try{m.t=await translate(text,from,to)}
  catch(e){const o=offlineMatch(text,from);m.t=o.length?o[0].p[to]:"⚠ "+errText(e)}
  el.replaceWith(bubble(m)); chat.push(m); chat=chat.slice(-40); store.set("tien.chat",chat);
  const nextSide=side==="vi"?"other":"vi";
  const goOn=()=>{if(Convo.on&&convoAuto()&&convoVisible()&&!lis)convoListen(nextSide,true)};
  if(!m.t.startsWith("⚠")){addHist(text,m.t,from,to);if(Convo.on)convoTurn(nextSide);speak(m.t,to,goOn)}
  else if(Convo.on) convoTurn(side);
  $("chat").lastElementChild.scrollIntoView({behavior:"smooth",block:"end"});
}
document.querySelectorAll("[data-csend]").forEach(b=>b.onclick=()=>chatSend(b.dataset.csend));
document.querySelectorAll("[data-cmic]").forEach(b=>b.onclick=()=>convoListen(b.dataset.cmic,false));
$("chat-new").onclick=()=>{convoStop();chat=[];store.set("tien.chat",chat);renderChat()};
$("c-stop").onclick=convoStop;
$("c-auto").checked=convoAuto();
$("c-auto").onchange=e=>{store.set("tien.convo.auto",e.target.checked);if(!e.target.checked)convoStop()};
// Verlässt man das Gespräch, hört die App auf
new MutationObserver(()=>{if($("view-convo").hidden&&Convo.on)convoStop()}).observe($("view-convo"),{attributes:true,attributeFilter:["hidden"]});
document.addEventListener("visibilitychange",()=>{if(document.visibilityState!=="visible"&&Convo.on)convoStop()});



// ---------- Leise Hintergrundmusik (selbst erzeugt, im Stil einer Đàn tranh, pentatonisch, keine Lizenz nötig) ----------
const Music=(()=>{
  let ctx=null, master=null, timer=null, on=false, duck=1;
  const scale=[293.66,329.63,369.99,440,493.88]; // D E F# A H
  function pluck(f,t,vol){
    const o=ctx.createOscillator(), o2=ctx.createOscillator(), g=ctx.createGain(), lp=ctx.createBiquadFilter();
    o.type="triangle"; o2.type="sine"; o.frequency.value=f; o2.frequency.value=f*2.01;
    lp.type="lowpass"; lp.frequency.setValueAtTime(2600,t); lp.frequency.exponentialRampToValueAtTime(700,t+1.2);
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+.012); g.gain.exponentialRampToValueAtTime(.0008,t+2.6);
    // kleines Biegen am Ende, typisch für die Đàn tranh
    o.frequency.setValueAtTime(f,t+.35); o.frequency.linearRampToValueAtTime(f*1.03,t+.55); o.frequency.linearRampToValueAtTime(f,t+.8);
    o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(master); o.start(t); o2.start(t); o.stop(t+2.7); o2.stop(t+2.7);
  }
  function drone(){
    const o=ctx.createOscillator(), g=ctx.createGain(); o.type="sine"; o.frequency.value=73.42;
    g.gain.value=.05; o.connect(g); g.connect(master); o.start(); return o;
  }
  let idx=2, d=null;
  function step(){
    if(!on) return; const t=ctx.currentTime+.05;
    idx=Math.max(0,Math.min(9,idx+[-2,-1,-1,1,1,2,0][Math.floor(Math.random()*7)]));
    const f=scale[idx%5]*(idx>=5?2:1)/ (idx<2?1:1);
    pluck(f,t,.11*duck); if(Math.random()<.3) pluck(f/2,t+.02,.06*duck);
    timer=setTimeout(step,[600,900,900,1200,1800][Math.floor(Math.random()*5)]);
  }
  return {
    start(){ if(on) return; try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();}catch(e){return}
      ctx.resume&&ctx.resume(); master=master||ctx.createGain(); master.gain.value=.55; master.connect(ctx.destination);
      on=true; d=drone(); step(); },
    stop(){ on=false; clearTimeout(timer); if(d){try{d.stop()}catch(e){} d=null} },
    duck(x){ duck=x; if(master) master.gain.setTargetAtTime(.55*x,ctx.currentTime,.3) },
    get running(){return !!ctx&&ctx.state==="running"},
    get on(){return on}
  };
})();

// Saschas Lied für die Begrüßung: Tien wählt die Datei einmal auf ihrem Handy, sie bleibt nur dort gespeichert
const Song=(()=>{
  let audio=null, url=null, on=false;
  async function load(){
    if(url) return url;
    try{const c=await caches.open("tien-packs");const r=await c.match("/private/begruessung.m4a");if(r){url=URL.createObjectURL(await r.blob());return url}}catch(e){}
    return null;
  }
  return {
    async start(){ if(on) return true; audio=audio||new Audio(); audio.loop=true; audio.volume=.6;
      const u=await load(); if(!u) return false; if(audio.src!==u) audio.src=u;
      try{await audio.play(); on=true; return true}catch(e){return false} },
    stop(){ on=false; if(audio) audio.pause() },
    duck(x){ if(audio) audio.volume=.6*x },
    preload(){return load()},
    async save(file){ try{const c=await caches.open("tien-packs");await c.put("/private/begruessung.m4a",new Response(file,{headers:{"Content-Type":file.type||"audio/mp4"}}))}catch(e){}
      if(url)URL.revokeObjectURL(url); url=URL.createObjectURL(file); if(audio){audio.pause();audio.removeAttribute("src")} on=false; return url },
    get on(){return on}
  };
})();

const BG={async start(){ if(await Song.start()) {setMusicBtn();return} Music.start(); await new Promise(r=>setTimeout(r,150)); if(!Music.running) Music.stop(); setMusicBtn() },
  stop(){Song.stop();Music.stop();setMusicBtn()}, duck(x){Song.duck(x);Music.duck(x)}, get on(){return Song.on||Music.on}};
function setMusicBtn(){$("w-music").setAttribute("aria-pressed",BG.on)}
$("w-music").onclick=e=>{e.stopPropagation(); if(BG.on){BG.stop();store.set("tien.music",false)}else{BG.start();store.set("tien.music",true)} setMusicBtn()};
// iPhone erlaubt Ton erst nach einem Antippen: Musik startet beim ersten Tippen auf die Begrüßung
$("welcome").addEventListener("pointerdown",e=>{if(e.target.closest("#w-music"))return;if(!BG.on&&store.get("tien.music",true)){BG.start()}},{once:false});

// ---------- Begrüßung von Sascha ----------
const W_VI="Chào em Tien! Anh làm ứng dụng này chỉ dành riêng cho em. Mỗi ngày hai đứa mình cùng học một chút tiếng Đức và tiếng Anh nhé. Anh sẽ chỉnh mọi thứ trong ứng dụng cho thật hợp với em. Em làm được mà! Anh luôn ở bên em, em yêu của anh.";
const W_DE="Hallo Tien, diese App habe ich nur für dich gebaut. Jeden Tag lernen wir beide zusammen ein bisschen Deutsch und Englisch. Ich passe alles in der App genau auf dich an. Du schaffst das. Ich bin immer an deiner Seite, mein Schatz.";
function showWelcome(){
  const w=$("welcome"), vi=$("w-vi"); vi.replaceChildren();
  W_VI.split(" ").forEach((t,i)=>{const sp=document.createElement("span");sp.textContent=t;sp.style.animationDelay=(0.5+i*0.09)+"s";vi.append(sp,document.createTextNode(" "))});
  const de=$("w-de"); de.textContent=W_DE; de.style.animationDelay=(0.7+W_VI.split(" ").length*0.09)+"s";
  w.hidden=false; Song.preload();
}
function hideWelcome(){BG.stop();$("welcome").hidden=true;store.set("tien.welcomed",true);const a=$("w-audio");try{a.pause()}catch(e){};speechSynthesis&&speechSynthesis.cancel()}
const wTalk=on=>document.querySelectorAll('#welcome .ava-ring').forEach(a=>a.classList.toggle('talking',on));
$("w-play").onclick=()=>{
  const a=$("w-audio");
  a.onplay=()=>wTalk(true); a.onended=a.onpause=()=>wTalk(false);
  BG.duck(.35); a.onended=()=>{wTalk(false);BG.duck(1)};
  a.play().catch(()=>{speak(W_VI,"vi");setTimeout(()=>BG.duck(1),15000)});
};
$("w-go").onclick=()=>{hideWelcome();goView("home");hSay("Chào em! Hôm nay em muốn làm gì? Học tiếng Đức, tiếng Anh, hay chụp ảnh?","Hallo! Was möchtest du heute machen? Deutsch, Englisch oder ein Foto?")};
$("song-pick").onclick=()=>$("song-file").click();
$("song-file").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;await Song.save(f);$("song-pick").textContent="🎵 Bài hát đã lưu · Lied gespeichert";$("settings").hidden=true;showWelcome();BG.start()};
$("w-again").onclick=()=>{$("settings").hidden=true;showWelcome()};
if(!store.get("tien.welcomed",false)) setTimeout(()=>{const sp=document.getElementById("splash");if(!sp){showWelcome();return}
  sp.addEventListener("splashdone",()=>setTimeout(showWelcome,300),{once:true})},0);


// ---------- Sascha: Startseite mit Sprachsteuerung ----------
// ---------- Vorlesen (iPhone-fest) ----------
// Das iPhone spielt Sprache erst ab, wenn sie einmal direkt bei einem Tippen gestartet wurde. Vorher bleibt alles stumm
// (z. B. die Lehrer-Antwort, die nach dem Laden kommt). Darum wird die Stimme beim ersten Tippen irgendwo still "aufgeweckt".
// Außerdem: Stimmen laden spät, das iPhone bleibt manchmal hängen (spricht nie zu Ende) und vergisst Sätze, die zu früh weggeworfen werden.
// ---------- 3D-Sascha als Hauptfigur auf der Startseite ----------
// Lädt die 3D-Figur (avatar.html?hero=1) in den großen Kreis. Bis sie fertig ist, und immer wenn 3D auf dem Gerät nicht geht,
// bleibt das Comic-Foto. Der Mund bewegt sich, wenn die App spricht. Ist die Startseite nicht sichtbar, pausiert die 3D-Grafik.
const Hero=(()=>{
  let fr=null, ready=false, failed=false, tmr=null;
  const box=()=>document.getElementById("h-hero");
  const can3d=()=>{try{const c=document.createElement("canvas");return !!(window.WebGLRenderingContext&&(c.getContext("webgl2")||c.getContext("webgl")))}catch(e){return false}};
  const send=m=>{try{fr&&fr.contentWindow&&fr.contentWindow.postMessage(m,location.origin)}catch(e){}};
  function fail(why){if(failed)return;failed=true;ready=false;window.diag&&window.diag("hero-fail",why);const b=box();if(b)b.classList.remove("on3d");if(fr){fr.remove();fr=null}clearTimeout(tmr)}
  function load(){
    const b=box(); if(!b||fr||failed) return;
    if(store.get("tien.hero3d",true)===false){return}
    if(!can3d()){fail("no-webgl");return}
    fr=document.createElement("iframe"); fr.className="hero-fr"; fr.title="Sascha 3D"; fr.setAttribute("aria-hidden","true"); fr.tabIndex=-1;
    fr.src="avatar.html?hero=1"; b.append(fr);
    tmr=setTimeout(()=>{if(!ready)fail("timeout")},25000);
  }
  addEventListener("message",e=>{if(e.origin!==location.origin||!e.data||!fr||e.source!==fr.contentWindow)return;
    if(e.data.type==="avatar-ready"){ready=true;clearTimeout(tmr);const b=box();if(b)b.classList.add("on3d");vis()}
    if(e.data.type==="avatar-fail")fail("inner")});
  function vis(){const v=document.getElementById("view-home");send({type:"avatar-pause",on:!(v&&!v.hidden&&document.visibilityState==="visible")})}
  document.addEventListener("visibilitychange",vis);
  // Startseite sichtbar? Dann laden (erst nach dem Start, damit die App schnell bleibt) bzw. weiterlaufen lassen
  const watch=()=>{const v=document.getElementById("view-home");if(!v)return;new MutationObserver(()=>{if(!v.hidden)setTimeout(load,300);vis()}).observe(v,{attributes:true,attributeFilter:["hidden"]});if(!v.hidden)setTimeout(load,1200)};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",watch);else setTimeout(watch,0);
  return {talk:(on,t)=>{if(ready)send({type:"avatar-talk",on,text:String(t||"")})},reload:()=>{failed=false;ready=false;const b=box();if(b)b.classList.remove("on3d");if(fr){fr.remove();fr=null}load()}};
})();
// Männerstimmen der Handys (iPhone, Android/Google, Windows). Vietnamesisch hat auf dem iPhone nur eine Frauenstimme (Linh).
const MALE_VOICE=/\b(aaron|daniel|arthur|alex|tom|evan|nathan|oliver|gordon|rishi|lee|aditya|markus|martin|yannick|viktor|helmut|klaus|google uk english male|david|mark|guy|stefan|conrad|killian|ryan|christopher|eric)\b/i;
const TTS=(()=>{
  const ok="speechSynthesis" in window&&"SpeechSynthesisUtterance" in window;
  let voices=[], unlocked=false, keep=[], micEnd=0, warned=false;
  const loadVoices=()=>{try{const v=speechSynthesis.getVoices();if(v&&v.length)voices=v}catch(e){}};
  if(ok){loadVoices();try{speechSynthesis.addEventListener("voiceschanged",loadVoices)}catch(e){}}
  function voiceFor(lang){
    if(!voices.length)loadVoices();
    const want=(SPEECH[lang]||lang).toLowerCase(), norm=v=>(v.lang||"").toLowerCase().replace("_","-");
    const all=voices.filter(v=>norm(v)===want), loose=voices.filter(v=>norm(v).startsWith(lang));
    const list=all.length?all:loose;
    // lieber eine bessere (erweiterte/Premium) Stimme, keine Spaß-Stimmen
    const fun=/bells|bubbles|cellos|zarvox|whisper|trinoids|organ|jester|bahh|boing|wobble|superstar|bad news|good news|albert|fred|junior|ralph|kathy|grandma|grandpa|rocko|shelley|flo|eddy|reed|sandy/i;
    // Sascha ist ein Mann: wenn seine eigene Stimme (Laptop) nicht da ist, lieber eine Männerstimme (auch aus einem anderen Land derselben Sprache)
    const male=v=>MALE_VOICE.test(v.name)&&!fun.test(v.name);
    const m=list.find(male)||loose.find(male); if(m) return m;
    return list.find(v=>v.default&&!fun.test(v.name))||list.find(v=>v.localService!==false&&!/bells|bubbles|cellos|zarvox|whisper|trinoids|organ|jester|bahh|boing|wobble|superstar|bad news|good news/i.test(v.name))||list[0]||null;
  }
  function unlock(e){
    if(e&&e.isTrusted===false) return;
    if(!ok) return;
    try{if(speechSynthesis.paused)speechSynthesis.resume()}catch(e){}
    if(unlocked) return;
    try{const u=new SpeechSynthesisUtterance(" ");u.volume=0;u.rate=2;keep.push(u);speechSynthesis.speak(u);unlocked=true}catch(e){}
  }
  ["pointerdown","touchend","click","keydown"].forEach(t=>document.addEventListener(t,unlock,{capture:true,passive:true}));
  // Nach dem Zurückkommen in die App kann die Stimme pausiert sein
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&ok){try{speechSynthesis.resume()}catch(e){}}});
  // Lange Texte in Sätze teilen: das iPhone bricht sehr lange Ansagen sonst manchmal ab
  function chunks(t){
    t=String(t).replace(/\s+/g," ").trim(); if(t.length<=180) return t?[t]:[];
    const out=[]; let cur="";
    for(const s of t.split(/(?<=[.!?…;:])\s+/)){ if((cur+" "+s).trim().length>180&&cur){out.push(cur.trim());cur=s} else cur=(cur+" "+s).trim() }
    if(cur) out.push(cur.trim()); return out;
  }
  function hint(){
    if(warned) return; warned=true;
    try{toast("🔈 Kein Ton? Lautstärke-Taste drücken und Stumm-Modus ausschalten. · Không nghe? Bấm nút âm lượng, tắt chế độ im lặng.")}catch(e){}
  }
  return {ok,voiceFor,chunks,hint,keep:u=>{keep.push(u);if(keep.length>30)keep=keep.slice(-30)},
    micStart:()=>{}, micDone:()=>{micEnd=Date.now()}, micWait:()=>Math.max(0,650-(Date.now()-micEnd)),
    isUnlocked:()=>unlocked};
})();
// Saschas eigene Stimme (Stimm-KI auf seinem Laptop, über /api/voice). Ist sie nicht da (Laptop aus), spricht die iPhone-Stimme.
const SV={off:0,lap:0,slow:0,unlocked:false,cache:new Map(),el:null,SILENT:"data:audio/wav;base64,UklGRsQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"};
function svOn(){return store.get("tien.svoice",true)&&!!appCode&&Date.now()>SV.off}
function svEl(){if(!SV.el){SV.el=new Audio();SV.el.preload="auto"}return SV.el}
// iPhone spielt Ton erst nach einem Tippen: beim ersten Tippen das Audio-Element einmal stumm starten
function svUnlock(e){if(SV.unlocked||(e&&e.isTrusted===false))return;const a=svEl();try{a.src=SV.SILENT;const pr=a.play();if(pr&&pr.then)pr.then(()=>{SV.unlocked=true;try{a.pause()}catch(x){}}).catch(()=>{});else SV.unlocked=true}catch(x){}}
["touchend","click","pointerdown","keydown"].forEach(t=>document.addEventListener(t,svUnlock,{capture:true,passive:true}));
// Saschas Stimme bleibt auf dem Handy gespeichert (auch ohne Internet). Fest aufgenommene Sätze liegen auf dem Server
// und kommen auch, wenn der Laptop aus ist. Nur neue Sätze brauchen den Laptop.
const SVC="tien-voice";
function svKey(t,lang){return "/sv/"+lang+"/"+encodeURIComponent(t)}
function svLocal(t,lang){try{if(!window.caches)return Promise.resolve(null);return caches.open(SVC).then(c=>c.match(svKey(t,lang))).then(r=>r?r.text():null).then(b=>b?"data:audio/mpeg;base64,"+b:null).catch(()=>null)}catch(e){return Promise.resolve(null)}}
function svSave(t,lang,b64){try{window.caches&&caches.open(SVC).then(c=>c.put(svKey(t,lang),new Response(b64,{headers:{"Content-Type":"text/plain"}}))).catch(()=>{})}catch(e){}}
function svFetch(t,lang){
  const k=lang+"|"+t; if(SV.cache.has(k)) return SV.cache.get(k);
  const net=()=>{
    if(navigator.onLine===false||Date.now()<=SV.off) return null;
    // Zeitlimit je nach Satzlänge (der Laptop braucht gut 2 s pro Sekunde Sprache). Ist der Laptop aus, antwortet der Server
    // nur noch aus dem Speicher (schnell), daher dann kurzes Limit.
    const ctl=typeof AbortController!=="undefined"?new AbortController():null, lim=Date.now()<SV.lap?4000:Math.min(25000,6000+t.length*150);
    const tm=setTimeout(()=>{try{ctl&&ctl.abort()}catch(e){}},lim);
    return fetch("/api/voice",{method:"POST",signal:ctl?ctl.signal:undefined,headers:{"Content-Type":"application/json","x-app-code":appCode},body:JSON.stringify({text:t,lang})})
      .then(r=>{if(r.status===503){SV.lap=Date.now()+60000;return {miss:1}}
        if(r.status===501||r.status===401){SV.off=Date.now()+300000;return null}
        if(!r.ok){if(r.status>=500)SV.off=Date.now()+60000;return null}return r.json()})
      .then(j=>{if(j&&j.audio){SV.slow=0;svSave(t,lang,j.audio);return "data:audio/mpeg;base64,"+j.audio}return j&&j.miss?"":null})
      .catch(()=>{if(++SV.slow>=2){SV.off=Date.now()+60000;SV.slow=0}return null})
      .finally(()=>clearTimeout(tm));
  };
  // "" = Satz noch nicht aufgenommen und Laptop aus (kein Fehler), null = Fehler
  const p=svLocal(t,lang).then(u=>u||net()||null);
  SV.cache.set(k,p); p.then(u=>{if(!u)SV.cache.delete(k)}); return p;
}
let sqToken=0;
function speakQueue(parts,onDone){
  const useSV=svOn();
  const doneCb=()=>{if(onDone){const f=onDone;onDone=null;try{f()}catch(e){}}};
  if((!TTS.ok&&!useSV)||!parts||!parts.length){setTimeout(doneCb,0);return}
  const my=++sqToken;
  // iPhone: cancel() direkt vor speak() verschluckt oft den nächsten Satz (Ton kam erst nach 3 s), daher nur wenn wirklich etwas läuft
  try{if(TTS.ok&&(speechSynthesis.speaking||speechSynthesis.pending))speechSynthesis.cancel()}catch(e){}
  try{svEl().pause()}catch(e){}
  const talk=(on,t)=>{document.querySelectorAll('.ava-ring').forEach(a=>a.classList.toggle('talking',on));Hero.talk(on,t)};
  const clean=t=>String(t).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu,"").trim();
  const list=[]; parts.forEach(p=>TTS.chunks(clean(p.t)).forEach(t=>list.push({t,lang:p.lang,slow:p.slow})));
  if(!list.length){setTimeout(doneCb,0);return}
  if(useSV) list.forEach(p=>{p.pr=svFetch(p.t,p.lang)}); // alle Teile gleich anfragen, dann laufen sie ohne Pause nacheinander
  let i=0, startedAny=false, qBad=false;
  const next=(retry)=>{
    if(my!==sqToken) return;
    if(i>=list.length){talk(false);doneCb();return}
    const p=retry||list[i++];
    if(useSV&&!retry&&!p.web&&!qBad&&Date.now()>SV.off&&p.pr){
      p.pr.then(url=>{
        if(my!==sqToken) return;
        const fb=()=>{if(p.web)return;p.web=true;web(p)};
        if(!url){if(url!=="")qBad=true;window.diag&&window.diag(url===""?"sv-miss":"sv-none",p.lang+" off="+(SV.off>Date.now()));return fb()}
        const a=svEl(); let fin=false, stT=null, enT=null;
        const clr=()=>{clearTimeout(stT);clearTimeout(enT);a.onended=a.onerror=a.onplaying=null};
        const end=()=>{if(fin)return;fin=true;clr();setTimeout(()=>next(),200)};
        const bad=()=>{if(fin)return;fin=true;qBad=true;window.diag&&window.diag("sv-play-fail",p.lang+" unlocked="+SV.unlocked);clr();try{a.pause()}catch(e){}if(my===sqToken)fb()};
        a.onended=end; a.onerror=bad;
        // Wächter: startet der Ton nicht oder meldet nie sein Ende, geht es trotzdem weiter
        a.onplaying=()=>{if(!SV.okLog){SV.okLog=1;window.diag&&window.diag("sv-ok",p.lang)}startedAny=true;talk(true,p.t);clearTimeout(stT);
          const d=isFinite(a.duration)&&a.duration>0?a.duration/(p.slow?.8:1):p.t.length*.12;
          enT=setTimeout(()=>{if(my===sqToken&&!fin){try{a.pause()}catch(e){}end()}},d*1000+2500)};
        stT=setTimeout(bad,4000);
        a.src=url; a.playbackRate=p.slow?.8:1; try{a.preservesPitch=true}catch(e){}
        try{const pr=a.play();if(pr&&pr.catch)pr.catch(bad)}catch(e){bad()}
      });
      return;
    }
    web(p,retry);
  };
  const web=(p,retry)=>{
    if(!TTS.ok) return setTimeout(()=>next(),50);
    const u=new SpeechSynthesisUtterance(p.t); u.lang=SPEECH[p.lang]||p.lang; u.rate=p.slow?.8:.95; u.volume=1;
    const v=TTS.voiceFor(p.lang); if(v) u.voice=v;
    TTS.keep(u);
    let done=false, started=false, startT=null, endT=null;
    const go=()=>{if(done)return;done=true;clearTimeout(startT);clearTimeout(endT);setTimeout(()=>next(),200)};
    u.onstart=()=>{if(!window.__ttsOk){window.__ttsOk=1;window.diag&&window.diag("tts-ok",p.lang+" "+(u.voice?u.voice.name:"default"))}started=startedAny=true;talk(true,p.t);clearTimeout(startT);
      // Sicherheitsnetz: falls das iPhone das Ende nie meldet, trotzdem weitermachen
      endT=setTimeout(()=>{if(my===sqToken&&!done){try{speechSynthesis.cancel()}catch(e){};go()}},4000+p.t.length*(p.slow?140:110))};
    u.onend=go;
    u.onerror=e=>{if(e&&(e.error==="interrupted"||e.error==="canceled")&&my!==sqToken)return;window.diag&&window.diag("tts-error",(e&&e.error)+" "+p.lang);go()};
    // Hängt die Stimme (startet nicht), einmal neu anstoßen, sonst Hinweis zeigen
    startT=setTimeout(()=>{if(started||done||my!==sqToken)return;
      try{if(speechSynthesis.speaking||speechSynthesis.pending)speechSynthesis.cancel()}catch(e){}
      if(!retry){window.diag&&window.diag("tts-nostart",p.lang+" voice="+(u.voice?u.voice.name:"none")+" unlocked="+TTS.isUnlocked()+" speaking="+speechSynthesis.speaking+" paused="+speechSynthesis.paused);done=true;setTimeout(()=>next(p),250)} else {window.diag&&window.diag("tts-giveup",p.lang);if(!startedAny)TTS.hint();done=true;setTimeout(()=>next(),100)}},retry?3000:1800);
    try{if(speechSynthesis.paused)speechSynthesis.resume()}catch(e){}
    speechSynthesis.speak(u);
  };
  // Kurz warten (nach "cancel" und nach dem Mikrofon, das iPhone schaltet den Ton sonst zu spät zurück)
  setTimeout(()=>next(),150+TTS.micWait());
}
function goView(v){
  const b=document.querySelector(`.tabbar button[data-view="${v}"]`);
  if(b){b.click();return}
  document.querySelectorAll(".tabbar button").forEach(x=>x.setAttribute("aria-selected","false"));
  document.querySelectorAll(".view").forEach(x=>{const on=x.id==="view-"+v;x.hidden=!on;if(on){x.classList.remove("fade");void x.offsetWidth;x.classList.add("fade")}});
  window.scrollTo(0,0);
}
function hSay(vi,de,speakIt=store.get("tien.autospeak",true)){hParts=null;$("h-say").textContent=vi;$("h-sub").textContent=de;if(speakIt)speakQueue([{t:vi,lang:"vi"}])}

// Lerntage (Flamme)
function today(){const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function renderStreak(){
  // Lerntage am Stück aus dem Kalender (zählt alles: Lernen, Grammatik, Schreiben)
  const days=new Set(store.get("tien.days",[]));let d=new Date(),n=0;if(!days.has(today()))d.setDate(d.getDate()-1);
  while(days.has(d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate())){n++;d.setDate(d.getDate()-1)}
  $("streak").textContent="🔥 "+n+" ngày học · "+n+" Lerntage";
}
function markLearned(){
  if(lMode==="vi") return; markDay();
  const st=store.get("tien.streak",{n:0,last:""}); if(st.last===today())return;
  const y=new Date(Date.now()-864e5), yk=y.getFullYear()+"-"+(y.getMonth()+1)+"-"+y.getDate();
  store.set("tien.streak",{n:st.last===yk?st.n+1:1,last:today()}); renderStreak();
}
function markDay(){const d=store.get("tien.days",[]);if(!d.includes(today())){d.push(today());store.set("tien.days",d.slice(-800))}}

// ---------- Lernkalender ----------
const dkey=d=>d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
let calM=new Date(), calSel=today();
function calData(){
  const days={}; store.get("tien.days",[]).forEach(k=>{days[k]=days[k]||{s:[]}});
  Object.entries(store.get("tien.time",{})).forEach(([k,v])=>{if(v>=30)days[k]=days[k]||{s:[]}});
  const sc=store.get("tien.scores",{}); ["de","en"].forEach(m=>(sc[m]||[]).forEach(x=>{const k=dkey(new Date(x.ts));(days[k]=days[k]||{s:[]}).s.push(x.p)}));
  return days;
}
function renderCal(){
  const days=calData(), ev=store.get("tien.cal",{});
  const y=calM.getFullYear(), m=calM.getMonth();
  const VIM=["Tháng 1","Tháng 2","Tháng 3","Tháng 4","Tháng 5","Tháng 6","Tháng 7","Tháng 8","Tháng 9","Tháng 10","Tháng 11","Tháng 12"];
  $("cal-month").textContent=VIM[m]+" · "+new Date(y,m,1).toLocaleDateString("de-DE",{month:"long",year:"numeric"});
  const g=$("cal-grid"); g.replaceChildren();
  [["T2","Mo"],["T3","Di"],["T4","Mi"],["T5","Do"],["T6","Fr"],["T7","Sa"],["CN","So"]].forEach(([a,b])=>{const w=document.createElement("div");w.className="wd";w.innerHTML=a+"<br>"+b;g.append(w)});
  const off=(new Date(y,m,1).getDay()+6)%7; for(let i=0;i<off;i++) g.append(document.createElement("span"));
  const n=new Date(y,m+1,0).getDate();
  for(let d=1;d<=n;d++){
    const k=y+"-"+(m+1)+"-"+d, b=document.createElement("button"); b.className="d"; b.textContent=d;
    const info=days[k];
    if(info){ if(info.s.length){const a=Math.round(info.s.reduce((x,z)=>x+z,0)/info.s.length); b.classList.add(a>=85?"g":a>=60?"y":"r"); const sm=document.createElement("small");sm.textContent=a+"%";b.append(sm)}
      else {b.classList.add("l");const sm=document.createElement("small");sm.textContent="🔥";b.append(sm)} }
    if((ev[k]||[]).length){const e=document.createElement("i");e.className="ev";b.append(e)}
    if(k===today()) b.classList.add("today"); if(k===calSel) b.classList.add("sel");
    b.onclick=()=>{calSel=k;renderCal()}; g.append(b);
  }
  // gewählter Tag
  const box=$("cal-day"); box.replaceChildren();
  const [sy,sm_,sd]=calSel.split("-").map(Number), sel=new Date(sy,sm_-1,sd), info=days[calSel];
  const h=document.createElement("div"); h.className="note"; h.style.margin="0";
  const datum=sel.toLocaleDateString("vi-VN",{weekday:"long",day:"numeric",month:"numeric"})+" · "+sel.toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long"});
  let lern="Chưa học · Nicht gelernt";
  if(info){ if(info.s.length){const a=Math.round(info.s.reduce((x,z)=>x+z,0)/info.s.length); lern=`Đã học ✓ · Điểm TB ${a}% (${info.s.length} câu) · Gelernt, Schnitt ${a}%`} else lern="Đã học ✓ · Gelernt 🔥" }
  h.textContent=datum+" — "+lern; box.append(h);
  const tm=store.get("tien.time",{}), sumOf=f=>Object.keys(tm).filter(f).reduce((a,k)=>a+tm[k],0);
  const mPre=y+"-"+(m+1)+"-", tt=document.createElement("div"); tt.className="timebox";
  tt.innerHTML=`<div><small>⏱ Hôm đó · Dieser Tag</small><b>${hms(tm[calSel])}</b></div><div><small>Tháng này · Monat</small><b>${hms(sumOf(k=>k.startsWith(mPre)))}</b></div><div><small>Tổng cộng · Gesamt</small><b>${hms(sumOf(()=>true))}</b></div>`;
  box.append(tt);
  (ev[calSel]||[]).forEach((t,i)=>{const r=document.createElement("div");r.className="evr";const s=document.createElement("span");s.textContent="📌 "+t;const x=document.createElement("button");x.textContent="✕";x.setAttribute("aria-label","Löschen");
    x.onclick=()=>{const e=store.get("tien.cal",{});e[calSel].splice(i,1);if(!e[calSel].length)delete e[calSel];store.set("tien.cal",e);renderCal()};r.append(s,x);box.append(r)});
}
// Lernzeit messen: jede Sekunde, in der Tien sichtbar im Lernen ist (nicht Saschas Vietnamesisch)
let tBuf=0;
function flushTime(){if(!tBuf)return;const t=store.get("tien.time",{});t[today()]=(t[today()]||0)+tBuf;tBuf=0;store.set("tien.time",t)}
setInterval(()=>{const v=$("view-learn");if(v&&!v.hidden&&lMode!=="vi"&&document.visibilityState==="visible"){tBuf++;if(tBuf>=10)flushTime()}},1000);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState!=="visible")flushTime()});
addEventListener("pagehide",flushTime);
function hms(sec){sec=Math.round(sec||0);const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),x=sec%60;return `${h} h ${m} min ${x} s`}
function openCal(){flushTime();calM=new Date();calSel=today();renderCal();$("cal").hidden=false}
$("cal-prev").onclick=()=>{calM=new Date(calM.getFullYear(),calM.getMonth()-1,1);renderCal()};
$("cal-next").onclick=()=>{calM=new Date(calM.getFullYear(),calM.getMonth()+1,1);renderCal()};
$("cal-close").onclick=()=>{$("cal").hidden=true};
$("cal").onclick=e=>{if(e.target.id==="cal")$("cal").hidden=true};
$("cal-add").onclick=()=>{const v=$("cal-in").value.trim();if(!v){$("cal-in").focus();return}const e=store.get("tien.cal",{});(e[calSel]=e[calSel]||[]).push(v.slice(0,200));store.set("tien.cal",e);$("cal-in").value="";renderCal()};
$("cal-in").onkeydown=e=>{if(e.key==="Enter")$("cal-add").click()};
$("streak").onclick=openCal;

// Was hat Tien gesagt? (Vietnamesisch, Deutsch oder Englisch)
function intent(raw){
  const t=" "+(raw||"").toLowerCase()+" ";
  if(/tiếng việt|vietnamesisch|vietnamese/.test(t)) return "learn-vi";
  if(/tiếng anh|anh văn|english|englisch/.test(t)) return "learn-en";
  if(/tiếng đức| đức[ .,!?]|deutsch|german/.test(t)) return "learn-de";
  if(/ảnh|hình|chụp|foto|photo|kamera|camera/.test(t)) return "photo";
  if(/lịch|kalender|calendar|termin/.test(t)) return "calendar";
  if(/học|lernen|learn|lehrer|unterricht/.test(t)) return "learn";
  if(/dịch|übersetz|translat/.test(t)) return "translate";
  if(/trò chuyện|nói chuyện|gespräch|unterhalt/.test(t)) return "convo";
  if(/câu mẫu|sätze|phrases/.test(t)) return "phrases";
  return null;
}
let homeChat=[], hParts=null;
// Sascha spricht nur, wenn Tien auf die Sprechblase tippt (Tiens Wunsch: nicht so viel reden)
document.querySelector(".say-bubble").onclick=()=>speakQueue(hParts||[{t:$("h-say").textContent,lang:"vi"}]);
async function homeHandle(text){
  text=(text||"").trim(); if(!text) return;
  $("h-heard").textContent="„"+text+"“";
  const it=intent(text);
  if(it==="learn"){hSay("Em muốn học tiếng Đức hay tiếng Anh?","Möchtest du Deutsch oder Englisch lernen?");return}
  if(it==="learn-de"||it==="learn-en"||it==="learn-vi"){startLesson(it.slice(6));return}
  if(it==="calendar"){hSay("Đây là lịch học của em.","Hier ist dein Lernkalender.");openCal();return}
  if(it){
    const say={photo:["Được rồi, mình chụp ảnh nhé!","Okay, wir machen ein Foto!"],translate:["Được, anh dịch cho em.","Gut, ich übersetze für dich."],
      convo:["Mình nói chuyện với người khác nhé.","Wir unterhalten uns mit jemandem."],phrases:["Đây là những câu mẫu.","Hier sind die Beispielsätze."]}[it];
    hSay(say[0],say[1]); setTimeout(()=>{goView(it); if(it==="photo")$("p-cam").focus()},900); return;
  }
  // sonst: freies Gespräch mit Sascha
  $("h-say").innerHTML=DOTS; $("h-sub").textContent="";
  homeChat.push({role:"user",text}); homeChat=homeChat.slice(-12);
  try{
    const r=await teacherCall("chat",homeChat); homeChat.push({role:"assistant",text:r});
    const parts=parseTagged(r); $("h-say").textContent=parts.map(p=>p.t).join(" "); $("h-sub").textContent="";
    hParts=parts; if(store.get("tien.autospeak",true)) speakQueue(parts);
  }catch(e){hSay("Em nói lại được không? Anh chưa nghe rõ.",errText(e),false)}
}
$("h-mic").onclick=()=>{$("h-in").value="";listen("vi",$("h-mic"),$("h-in"),()=>{const v=$("h-in").value;$("h-in").value="";homeHandle(v)},t=>{$("h-heard").textContent=t})};
$("h-send").onclick=()=>{const v=$("h-in").value;$("h-in").value="";homeHandle(v)};
$("h-in").onkeydown=e=>{if(e.key==="Enter")$("h-send").click()};
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{const g=b.dataset.go;if(g.startsWith("learn-"))startLesson(g.slice(6));else if(g==="calendar")openCal();else goView(g)});
document.getElementById("tab-home").addEventListener("click",()=>{renderStreak()});

// ---------- Lehrer ----------
async function teacherCall(mode,history,scenario){
  if(navigator.onLine===false) throw {code:"offline"};
  if(!appCode) throw {code:"no_code"};
  let r; try{r=await fetch("/api/teacher",{method:"POST",headers:{"Content-Type":"application/json","x-app-code":appCode},body:JSON.stringify({mode,history,scenario:scenario||"",voice:!!(mode!=="chat"&&typeof lVoice!=="undefined"&&lVoice),level:(mode==="de"||mode==="en")&&window.TTL?TTL.label(mode):""})})}catch(e){throw {code:"offline"}}
  const d=await r.json().catch(()=>({})); if(!r.ok){window.diag&&window.diag("api-teacher",r.status+" "+(d.error||""));throw {code:d.error||"upstream"}} return d.text;
}
function parseTagged(text){
  const out=[]; text.split(/\n+/).forEach(l=>{l=l.replace(/\*\*/g,"").replace(/^\s*[-*•>#]+\s*/,"");if(/^\s*(SCORE|GOAL|STEP|DONE|INTRO|PRON|VOCAB)\s*:/i.test(l))return;const m=l.match(/^\s*(VI|DE|EN)\s*:\s*(.*)$/i);
    if(m&&m[2].trim())out.push({lang:m[1].toLowerCase(),t:m[2].trim()}); else if(l.trim())out.push({lang:"vi",t:l.trim()})});
  return out;
}

function scoreOf(text){const m=String(text||"").match(/^\s*SCORE\s*:\s*(\d{1,3})/im);return m?Math.max(0,Math.min(100,+m[1])):null}
function ring(p,size=58,label=""){
  const r=(size-8)/2, c=2*Math.PI*r, col=p>=85?"#6FD39B":p>=60?"#D9A646":"#E2675A";
  const d=document.createElement("div"); d.className="ring"; d.style.width=d.style.height=size+"px";
  d.innerHTML=`<svg viewBox="0 0 ${size} ${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="rgba(244,234,218,.12)" stroke-width="5"/>`+
    `<circle class="arc" cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c}" transform="rotate(-90 ${size/2} ${size/2})"/></svg>`+
    `<b>${p}%</b>${label?`<small>${label}</small>`:""}`;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{d.querySelector(".arc").style.strokeDashoffset=c*(1-p/100)}));
  return d;
}
function praise(p){if(lMode==="vi")return p>=95?"Großartig! 🌸":p>=85?"Sehr gut! 💛 Weiter!":p>=70?"Fast! Nochmal, ab 85 % geht's weiter":"Kein Problem, nochmal ❤ (ab 85 % weiter)";return p>=95?"Tuyệt vời! 🌸":p>=85?"Giỏi lắm em! 💛 Câu tiếp theo!":p>=70?"Gần được rồi! Thử lại nhé · ab 85 % weiter":"Không sao, mình thử lại nhé ❤ · ab 85 % weiter"}
function saveScore(mode,p){const all=store.get("tien.scores",{});(all[mode]=all[mode]||[]).push({p,ts:Date.now()});all[mode]=all[mode].slice(-5000);store.set("tien.scores",all);renderAvg()}
// Gesamtfortschritt seit dem ersten Tag: Schnitt aller Antworten, Trend gegenüber dem Stand vor heute
function renderTotal(){
  const box=$("l-total"); if(!box) return;
  const all=store.get("tien.scores",{})[lMode]||[]; if(!all.length){box.hidden=true;return} box.hidden=false;
  const avg=a=>a.reduce((x,b)=>x+b.p,0)/a.length, now=avg(all);
  const t0=new Date(); t0.setHours(0,0,0,0);
  let before=all.filter(x=>x.ts<t0.getTime()); if(!before.length) before=all.slice(0,-1);
  const d=before.length?Math.round((now-avg(before))*10)/10:0, p=Math.round(now), col=p>=85?"#6FD39B":p>=60?"#D9A646":"#E2675A";
  const tm=lMode==="vi"?null:Object.values(store.get("tien.time",{})).reduce((a,b)=>a+b,0);
  box.innerHTML=`<div class="tt-top"><span>${lMode==="vi"?"Gesamtfortschritt":"Tiến bộ tổng · Gesamtfortschritt"}</span><b style="color:${col}">${p}%</b>`+
    `<span class="trend ${d>0?"up":d<0?"down":"same"}" title="${d>0?"Steigt":d<0?"Fällt":"Gleich"}"><i>${d>0?"▲":d<0?"▼":"●"}</i>${d>0?"+":""}${d}</span></div>`+
    `<div class="track"><i style="background:${col}"></i></div>`+
    `<div class="tt-sub">${all.length} ${lMode==="vi"?"Antworten":"câu · Antworten"} · ${lMode==="vi"?"seit "+new Date(all[0].ts).toLocaleDateString("de-DE"):"⏱ "+hms(tm)}</div>`;
  // Wochen-Statistik: die letzten 6 Wochen als Säulen, diese Woche mit Pfeil gegenüber letzter Woche
  const W=weekStats(), now0=wkStart(Date.now()), wk=[];for(let i=5;i>=0;i--){const k=now0-i*7*864e5+ (i? 0:0);const d=new Date(now0);d.setDate(d.getDate()-7*i);wk.push(wkStart(d.getTime()))}
  const av=k=>W[k]&&W[k].s.length?Math.round(W[k].s.reduce((a,b)=>a+b,0)/W[k].s.length):null;
  const cur=av(wk[5]),prev=av(wk[4]),dd=cur!=null&&prev!=null?cur-prev:null;
  const cols=wk.map((k,i)=>{const a=av(k),c=a==null?"rgba(244,234,218,.12)":a>=85?"#6FD39B":a>=60?"#D9A646":"#E2675A",d=new Date(k);
    return `<div class="wc${i===5?" now":""}"><span>${a==null?"–":a+"%"}</span><div><i style="height:${a||4}%;background:${c}"></i></div><small>${i===5?(lMode==="vi"?"diese":"tuần này"):d.getDate()+"."+(d.getMonth()+1)+"."}</small></div>`}).join("");
  const cw=W[wk[5]]||{s:[],t:0};
  const ws=document.createElement("div"); ws.className="weeks";
  ws.innerHTML=`<div class="wh"><span>${lMode==="vi"?"Wochenstatistik":"Thống kê tuần · Wochenstatistik"}</span>`+
    (dd!=null?`<span class="trend ${dd>0?"up":dd<0?"down":"same"}"><i>${dd>0?"▲":dd<0?"▼":"●"}</i>${dd>0?"+":""}${dd}</span>`:"")+`</div>`+
    `<div class="wcols">${cols}</div><div class="tt-sub">${lMode==="vi"?"Diese Woche":"Tuần này · Diese Woche"}: ${cw.s.length} ${lMode==="vi"?"Antworten":"câu"}${lMode==="vi"?"":" · ⏱ "+hms(cw.t)}</div>`;
  box.append(ws);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{box.querySelector(".track i").style.width=p+"%"}));
}
function renderAvg(){renderTotal();
  const box=$("l-avg"); if(!box) return; box.replaceChildren();
  const all=store.get("tien.scores",{})[lMode]||[]; if(!all.length) return;
  const avg=a=>Math.round(a.reduce((x,b)=>x+b.p,0)/a.length), now=avg(all.slice(-20));
  box.append(ring(now,50));box.title="Durchschnitt · Trung bình";
  if(all.length>1){const d=now-avg(all.slice(-21,-1)), t=document.createElement("div");
    t.className="trend "+(d>0?"up":d<0?"down":"same"); t.innerHTML=`<i>${d>0?"▲":d<0?"▼":"●"}</i>${d>0?"+":""}${d}`;
    t.title=d>0?"Steigt · Đang tăng":d<0?"Fällt · Đang giảm":"Gleich · Không đổi"; box.append(t)}
}
let lMode="de", lHist=[];
function lBubble(m){
  const d=document.createElement("div"); d.className="bub "+(m.role==="assistant"?"teach":"tien");
  const who=document.createElement("div");who.className="who";who.textContent=m.role==="assistant"?(lMode==="vi"?"👩‍🏫 Cô giáo":"👨‍🏫 Thầy Sascha"):(lMode==="vi"?"Sascha":"Tien");d.append(who);
  if(m.text==null){const x=document.createElement("div");x.innerHTML=DOTS;d.append(x);return d}
  const parts=m.role==="assistant"?parseTagged(m.text):[{lang:"vi",t:m.text}];
  const sc=m.role==="assistant"?scoreOf(m.text):null;
  if(m.role==="assistant"){
    const g=k=>{const x=String(m.text).match(new RegExp("^\\s*"+k+"\\s*:\\s*(.+)$","im"));return x?x[1].trim():""};
    const done=g("DONE"), step=g("STEP").match(/(\d+)\s*\/\s*(\d+)/);
    if(done){const c=document.createElement("div");c.className="done";c.innerHTML=`<small>${lMode==="vi"?"🎉 Satz geschafft!":"🎉 Câu hoàn chỉnh! · Satz geschafft!"}</small>`;const b=document.createElement("b");b.textContent=done;c.append(b);d.append(c)}
    const intro=g("INTRO");
    if(intro){const c=document.createElement("div");c.className="intro";const sm=document.createElement("small");sm.textContent=lMode==="vi"?"📜 Die Situation":"📜 Tình huống · Die Situation";const p=document.createElement("p");p.textContent=intro;c.append(sm,p);d.append(c)}
    if(step){const k=+step[1],n=Math.min(+step[2],8),w=document.createElement("div");w.className="steps";
      w.innerHTML=`<span>${lMode==="vi"?"Schritt":"Bước · Schritt"} ${k}/${n}</span>`+Array.from({length:n},(_,i)=>`<i class="${i<k?"on":""}"></i>`).join("");d.append(w)}
  }
  if(sc!=null){const row=document.createElement("div");row.className="score-row";row.append(ring(sc));const t=document.createElement("span");t.className="praise";t.textContent=praise(sc);row.append(t);d.append(row)}
  const pron=m.role==="assistant"?(String(m.text).match(/^\s*PRON\s*:\s*(.+)$/im)||[])[1]:null; let pronDone=false;
  parts.forEach(p=>{const tgt=m.role==="assistant"&&(lMode==="vi"?p.lang==="vi":p.lang!=="vi");const s=document.createElement("span");s.className="ln"+(tgt?" t":"");s.textContent=p.t;d.append(s);
    if(tgt&&pron&&!pronDone){pronDone=true;const pr=document.createElement("span");pr.className="pron";pr.textContent="🗣 "+pron.trim();d.append(pr)}});
  if(m.role==="assistant"){
    // Wiederholen-Knopf: nur der Satz in der Fremdsprache, etwas langsamer
    const tgt=parts.filter(p=>lMode==="vi"?p.lang==="vi":p.lang!=="vi");
    if(tgt.length){const rp=document.createElement("button");rp.className="rep";
      const fl={de:"🇩🇪",en:"🇬🇧",vi:"🇻🇳"}[lMode==="vi"?"vi":tgt[0].lang]||"";
      rp.textContent="🔁 "+fl+(lMode==="vi"?" Nochmal hören":" Nghe lại · Nochmal");
      rp.onclick=()=>speakQueue(tgt.map(p=>({...p,slow:true})));d.append(rp)}
    const say=document.createElement("button");say.className="say";say.innerHTML=SAY;say.setAttribute("aria-label","Vorlesen");say.onclick=()=>speakQueue(lTarget(parts).length?lTarget(parts):parts);d.append(say)}
  return d;
}
// Fortschrittsbalken rechts an Tiens eigener Antwort (Punkte aus der nächsten Lehrer-Nachricht)
function scoreBar(p){const col=p>=85?"#6FD39B":p>=60?"#D9A646":"#E2675A";const w=document.createElement("div");w.className="sbar";
  w.innerHTML=`<div class="track"><i style="background:${col}"></i></div><b style="color:${col}">${p}%</b>`;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{w.querySelector("i").style.width=p+"%"}));return w}
// Beim Lernen nur die Fremdsprache vorlesen, die Erklärung nur anzeigen (Saschas Wunsch)
const lTarget=parts=>parts.filter(p=>lMode==="vi"?p.lang==="vi":p.lang!=="vi");
function renderLesson(){const box=$("lchat");box.replaceChildren();lHist.forEach((m,k)=>{const el=lBubble(m);
  if(m.role==="user"&&lHist[k+1]){const sc=scoreOf(lHist[k+1].text);if(sc!=null)el.append(scoreBar(sc))}box.append(el)})}
async function lessonTurn(){
  const box=$("lchat"), wait=lBubble({role:"assistant",text:null}); box.append(wait); wait.scrollIntoView({behavior:"smooth",block:"end"});
  try{
    const t=await teacherCall(lMode,lHist.length?lHist:[{role:"user",text:START()}],lScen()?SCEN[lScen()].en:"");
    lHist.push({role:"assistant",text:t}); store.set(LKEY(),lHist.slice(-30)); saveVocab(t); {const sc=scoreOf(t); if(sc!=null){saveScore(lMode,sc);vbarLast()}} if(/^\s*DONE\s*:/im.test(t)&&lScen()){const dk="tien.done."+lMode+"."+lScen();store.set(dk,store.get(dk,0)+1)}
    {const sc=scoreOf(t),mine=[...box.querySelectorAll(".bub.tien")].pop(); if(sc!=null&&mine&&!mine.querySelector(".sbar")) mine.append(scoreBar(sc));}
    wait.replaceWith(lBubble(lHist[lHist.length-1])); if(store.get("tien.autospeak",true)) speakQueue(lTarget(parseTagged(t))); markLearned();
  }catch(e){wait.replaceWith(lBubble({role:"assistant",text:"VI: "+errText(e)}))}
  box.lastElementChild.scrollIntoView({behavior:"smooth",block:"end"});
}
// Szenarien: jede Situation baut Schritt für Schritt einen ganzen Satz auf
const SCEN={
  greet:{em:"👋",vi:"Chào hỏi",de:"Begrüßung",en:"meeting someone and introducing yourself"},
  bakery:{em:"🥖",vi:"Tiệm bánh",de:"Bäcker",en:"buying bread at the bakery"},
  super:{em:"🛒",vi:"Siêu thị",de:"Supermarkt",en:"shopping at the supermarket"},
  doctor:{em:"🩺",vi:"Bác sĩ",de:"Arzt",en:"at the doctor, describing symptoms"},
  food:{em:"🍜",vi:"Nhà hàng",de:"Restaurant",en:"ordering food in a restaurant"},
  way:{em:"🗺️",vi:"Hỏi đường",de:"Weg fragen",en:"asking for directions"},
  work:{em:"💼",vi:"Công việc",de:"Arbeit",en:"at work with colleagues"},
  family:{em:"👨‍👩‍👧",vi:"Gia đình",de:"Familie",en:"talking about family"},
  love:{em:"❤️",vi:"Tình yêu",de:"Liebe",en:"sweet words for your partner"}};
const lScen=()=>store.get("tien.scen."+lMode,"");
// ---------- Vokabeln ----------
const VKEY=()=>"tien.vocab."+lMode;
function vocabList(){
  // Grundwortschatz einmal pro Sprache dazulegen; Wörter aus den Situationen kommen weiter dazu
  const VN=typeof VOCAB_BASE!=="undefined"?Object.values(VOCAB_BASE).reduce((n,r)=>n+r.length,0):0;
  const sk="tien.vseed."+lMode+"."+VN; let L=store.get(VKEY(),[]);
  if(!store.get(sk,false)&&typeof VOCAB_BASE!=="undefined"){
    const have=new Set(L.map(x=>normW(x.w).join(" ")));
    const base=[];
    Object.entries(VOCAB_BASE).forEach(([g,rows])=>rows.forEach(r=>{
      const e=lMode==="de"?{w:r[0],p:r[1],m:r[4]}:lMode==="en"?{w:r[2],p:r[3],m:r[4]}:{w:r[4],p:r[5],m:r[0]};
      const kw=normW(e.w).join(" ");if(!have.has(kw)){have.add(kw);base.push({...e,g,n:0,ok:0,ts:0})}}));
    L=base.concat(L);
    store.set(VKEY(),L); store.set(sk,true);
  }
  // feste Beispielsätze für den Grundwortschatz (auch für schon gespeicherte Listen)
  const xk="tien.vexseed."+lMode+"."+VN;
  if(!store.get(xk,false)&&typeof VOCAB_EX!=="undefined"&&typeof VOCAB_BASE!=="undefined"){
    Object.entries(VOCAB_BASE).forEach(([g,rows])=>rows.forEach((r,i)=>{const x=(VOCAB_EX[g]||[])[i];if(!x)return;
      const w=lMode==="de"?r[0]:lMode==="en"?r[2]:r[4], e=lMode==="de"?[x[0],x[1],x[4]]:lMode==="en"?[x[2],x[3],x[4]]:[x[4],x[5],x[0]];
      const t=L.find(y=>normW(y.w).join(" ")===normW(w).join(" "));if(t){t.ex=e[0];t.exp=e[1];t.exm=e[2];delete t.exFail}}));
    store.set(VKEY(),L); store.set(xk,true);
  }
  return L;
}
let vGroup="";
const vFiltered=()=>vocabList().filter(x=>!vGroup||(vGroup==="mine"?!x.g:x.g===vGroup));
function saveVocab(t){
  const add=[...String(t).matchAll(/^\s*VOCAB\s*:\s*(.+)$/gim)].map(m=>m[1].split("|").map(x=>x.trim()));
  if(!add.length) return; const L=vocabList();
  add.forEach(([w,m,p])=>{if(!w||!m)return;if(L.some(x=>normW(x.w).join(" ")===normW(w).join(" ")))return;L.push({w,m,p:p||"",g:lScen()&&SCEN[lScen()]?lScen():"",n:0,ok:0,ts:Date.now(),mine:1})});
  store.set(VKEY(),L.slice(-1000));
}
const VG=()=>Object.assign({},SCEN,typeof VOCAB_GROUPS!=="undefined"?VOCAB_GROUPS:{});
const vLang=()=>lMode;  // Sprache des Wortes = Lernsprache
function renderVocab(box){
  const lg=document.createElement("div"); lg.className="vlang";
  [["de","🇩🇪 Đức · Deutsch"],["en","🇬🇧 Anh · Englisch"],["vi","🇻🇳 Sascha"]].forEach(([k,l])=>{const b=document.createElement("button");b.className="chip"+(lMode===k?" on":"");b.textContent=l;b.onclick=()=>openVocab(k);lg.append(b)});
  box.append(lg);
  const gs=document.createElement("div"); gs.className="vgroups";
  [["","✨ "+(lMode==="vi"?"Alle":"Tất cả · Alle")],...Object.entries(VG()).map(([k,v])=>[k,v.em+" "+(lMode==="vi"?v.de:v.vi)])].forEach(([k,l])=>{
    const b=document.createElement("button");b.className="chip"+(vGroup===k?" on":"");b.textContent=l;b.onclick=()=>{vGroup=k;pickTab="vocab";renderPick()};gs.append(b)});
  box.append(gs);
  const L=vFiltered();
  const head=document.createElement("div"); head.className="vhead";
  const tr=document.createElement("button"); tr.className="cta"; tr.textContent=lMode==="vi"?"🎯 Vokabeln üben":"🎯 Luyện từ · Vokabeln üben"; tr.disabled=!L.length; tr.onclick=()=>vocabTrain(box);
  const info=document.createElement("span"); info.className="note"; info.style.margin="0";
  const known=L.filter(x=>x.n&&x.ok/x.n>=.85).length; info.textContent=`${L.length} ${lMode==="vi"?"Wörter":"từ · Wörter"} · ✓ ${known}`;
  head.append(info,tr); box.append(head);
  if(!L.length){const e=document.createElement("p");e.className="note";e.textContent=lMode==="vi"?"Noch leer. Die Wörter aus deinen Situationen landen automatisch hier.":"Chưa có từ nào. Từ trong các tình huống sẽ tự động vào đây. · Noch leer, Wörter aus den Situationen kommen automatisch.";box.append(e);return}
  const list=document.createElement("div"); list.className="vlist";
  let lastG=null;
  [...L].sort((a,b)=>{const o=k=>{const i=Object.keys(VG()).indexOf(k||"");return i<0?99:i};return o(a.g)-o(b.g)}).forEach(x=>{
    if(!vGroup&&(x.g||"")!==lastG){lastG=x.g||"";const h=document.createElement("div");h.className="vgh";const sc=VG()[lastG];h.textContent=sc?sc.em+" "+(lMode==="vi"?sc.de:sc.vi+" · "+sc.de):(lMode==="vi"?"Aus deinen Stunden":"Từ bài học · Aus deinen Stunden");list.append(h)}
    const r=document.createElement("div");r.className="vrow";
    const pct=x.n?Math.round(100*x.ok/x.n):null, col=pct==null?"":pct>=85?"#6FD39B":pct>=60?"#D9A646":"#E2675A";
    r.innerHTML=`<div class="vw"><b></b><i></i><span></span><div class="vex"><q></q><i></i><span></span><button class="exsay" aria-label="Beispiel vorlesen">🔊</button></div></div><em style="color:${col}">${pct==null?"":pct+"%"}</em><button class="say" aria-label="Vorlesen">${SAY}</button>`;
    r.querySelector("b").textContent=x.w; r.querySelector(".vw>i").textContent=x.p?"🗣 "+x.p:""; r.querySelector(".vw>span").textContent=x.m;
    const ex=r.querySelector(".vex");
    if(x.ex){ex.querySelector("q").textContent=x.ex;ex.querySelector("i").textContent=x.exp?"🗣 "+x.exp:"";ex.querySelector("span").textContent=x.exm||"";ex.querySelector(".exsay").onclick=()=>speakQueue([{t:x.ex,lang:vLang()}])}
    else{ex.querySelector("q").textContent="…";ex.querySelector(".exsay").hidden=true;ex.classList.add("wait")}
    r.querySelector("button").onclick=()=>speakQueue([{t:x.w,lang:vLang()}]); list.append(r)});
  box.append(list);
  fillExamples(L);
}
// Beispielsätze nachladen (einmal je Wort, dann gespeichert)
let exBusy=false;
async function fillExamples(L){
  if(exBusy||!appCode||navigator.onLine===false) return;
  const need=L.filter(x=>!x.ex&&!x.exFail).slice(0,25); if(!need.length) return;
  exBusy=true; const mode=lMode;
  try{
    const r=await fetch("/api/teacher",{method:"POST",headers:{"Content-Type":"application/json","x-app-code":appCode},body:JSON.stringify({mode,history:[{role:"user",text:"examples"}],examples:need.map(x=>x.w)})});
    const d=await r.json().catch(()=>({})); if(!r.ok||!Array.isArray(d.items)) throw 0;
    const all=store.get("tien.vocab."+mode,[]);
    need.forEach((x,i)=>{const it=d.items.find(y=>normW(y.w).join(" ")===normW(x.w).join(" "))||d.items[i];const t=all.find(y=>y.w===x.w);if(!t)return;
      if(it&&it.ex){t.ex=it.ex;t.exp=it.exp||"";t.exm=it.exm||""}else t.exFail=1});
    store.set("tien.vocab."+mode,all);
    exBusy=false;
    if(lMode===mode&&!$("l-pick").hidden&&pickTab==="vocab"&&$("l-pick").querySelector(".vlist")) renderPick();
  }catch(e){exBusy=false}
}
function vocabTrain(box){
  const L=vFiltered(); if(!L.length) return;
  // schwächste und lange nicht geübte Wörter zuerst
  const pick=()=>{const sc=x=>(x.n?x.ok/x.n:0)+Math.random()*.35;return [...L].sort((a,b)=>sc(a)-sc(b))[0]};
  let cur=pick();
  const draw=(res)=>{
    box.replaceChildren();
    const back=document.createElement("button");back.className="chip";back.textContent=lMode==="vi"?"‹ Vokabeln":"‹ Từ vựng · Vokabeln";back.onclick=()=>{pickTab="vocab";renderPick()};
    const c=document.createElement("div");c.className="vcard";
    c.innerHTML=`<small>${lMode==="vi"?"Wie heißt das auf Vietnamesisch?":"Nói bằng tiếng "+(lMode==="de"?"Đức":"Anh")+" · Wie heißt das?"}</small><b class="vm"></b><div class="vres"></div>`;
    c.querySelector(".vm").textContent=cur.m;
    const rb=c.querySelector(".vres");
    if(res){rb.append(ring(res.p,64));const t=document.createElement("div");t.className="vsol";
      t.innerHTML=`<span>${res.p>=85?(lMode==="vi"?"Richtig! 🌸":"Đúng rồi! 🌸"):(lMode==="vi"?"Nochmal – ab 85 % weiter":"Thử lại nhé ❤ · ab 85 % weiter")}</span><b></b><i></i>`;
      t.querySelector("b").textContent=cur.w;t.querySelector("i").textContent=cur.p?"🗣 "+cur.p:"";rb.append(t)}
    const row=document.createElement("div");row.className="lcomp";
    row.innerHTML=`<button class="micdot" aria-label="Sprechen"><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><input class="field" autocomplete="off" placeholder="${lMode==="vi"?"Antwort…":"Trả lời… · Antwort…"}"><button class="cta" style="padding:10px 16px">➤</button>`;
    const [mic,inp,go]=row.children;
    const check=()=>{const v=inp.value.trim();if(!v){inp.focus();return}
      const bare=cur.w.replace(/^(der|die|das|the|a|an|to)\s+/i,"");
      const p=Math.max(matchPct(v,cur.w),matchPct(v,bare));
      const all=vocabList(),x=all.find(y=>y.w===cur.w);if(x){x.n++;if(p>=85)x.ok++;x.last=Date.now();store.set(VKEY(),all)}
      saveScore(lMode,p); markLearned();
      if(p>=85){draw({p});speakQueue([{t:cur.w,lang:vLang()}]);setTimeout(()=>{cur=pick();draw()},1800)} else {draw({p});speakQueue([{t:cur.w,lang:vLang()}])}};
    go.onclick=check; inp.onkeydown=e=>{if(e.key==="Enter")check()};
    mic.onclick=()=>listen(lMode,mic,inp,check,()=>{},v=>{if(v==null)return false;const bare=cur.w.replace(/^(der|die|das|the|a|an|to)\s+/i,"");return Math.max(matchPct(v,cur.w),matchPct(v,bare))>=85},{target:cur.w,silence:1500});
    const say=document.createElement("button");say.className="rep";say.textContent=lMode==="vi"?"💡 Lösung anhören":"💡 Nghe đáp án · Lösung";say.onclick=()=>speakQueue([{t:cur.w,lang:vLang()}]);
    box.append(back,c,row,say);
  };
  draw();
}
const LKEY=()=>"tien.lesson."+lMode+(lScen()?"."+lScen():"");
// Nächste Ebene: Alltagssituationen als Kacheln, dann die Stunde zur gewählten Situation
function showPick(on){$("l-pick").hidden=!on;$("l-vbar").hidden=on;if(!on)vbarLast();["lchat","l-scen"].forEach(id=>$(id).hidden=on);document.querySelector("#view-learn .lcomp").hidden=on;$("l-new").hidden=on;if(on)renderPick()}
let pickTab="scen";
function renderPick(){
  const box=$("l-pick"); box.replaceChildren();
  const tabs=document.createElement("div"); tabs.className="ptabs";
  [["scen",lMode==="vi"?"🗺️ Situationen":"🗺️ Tình huống · Situationen"],["vocab",(lMode==="vi"?"📚 Vokabeln":"📚 Từ vựng · Vokabeln")+" ("+vocabList().length+")"]].forEach(([k,l])=>{
    const b=document.createElement("button");b.className="ptab"+(pickTab===k?" on":"");b.textContent=l;b.onclick=()=>{pickTab=k;renderPick()};tabs.append(b)});
  box.append(tabs);
  if(pickTab==="vocab"){renderVocab(box);return}
  const h=document.createElement("h3"); h.textContent=lMode==="vi"?"Alltagssituationen":"Tình huống hằng ngày · Alltagssituationen"; box.append(h);
  const g=document.createElement("div"); g.className="tiles"; box.append(g);
  [["",{em:"✨",vi:"Tự do",de:"Freies Lernen"}],...Object.entries(SCEN)].forEach(([k,v])=>{
    const b=document.createElement("button"); b.className="tile";
    const n=k?store.get("tien.done."+lMode+"."+k,0):0, started=store.get("tien.lesson."+lMode+(k?"."+k:""),[]).length>0;
    b.innerHTML=`<span class="em">${v.em}</span><b></b><small></small>${n?`<i class="badge">✓ ${n}</i>`:started?`<i class="badge go">…</i>`:""}`;
    b.querySelector("b").textContent=lMode==="vi"?v.de:v.vi; b.querySelector("small").textContent=lMode==="vi"?v.vi:v.de;
    b.onclick=()=>pickScen(k); g.append(b)});
}
function renderScen(){
  const box=$("l-scen"); if(!box) return; box.replaceChildren();
  const back=document.createElement("button"); back.className="chip"; back.textContent=lMode==="vi"?"‹ Situationen":"‹ Tình huống · Situationen"; back.onclick=()=>showPick(true);
  const sc=SCEN[lScen()], cur=document.createElement("span"); cur.className="cur";
  cur.textContent=sc?sc.em+" "+(lMode==="vi"?sc.de:sc.vi+" · "+sc.de):(lMode==="vi"?"✨ Freies Lernen":"✨ Tự do · Frei");
  box.append(back,cur);
}
function pickScen(k){store.set("tien.scen."+lMode,k);lHist=store.get(LKEY(),[]);showPick(false);renderScen();renderLesson();
  if(!lHist.length) lessonTurn(); else $("lchat").lastElementChild&&$("lchat").lastElementChild.scrollIntoView({block:"end"})}
const START=()=>{const sc=lScen()&&SCEN[lScen()];if(lMode==="vi")return sc?"Szenario: "+sc.de+". Los geht's.":"Lass uns mit der heutigen Lektion anfangen.";return sc?"Bắt đầu tình huống: "+sc.vi+" ("+sc.de+").":"Bắt đầu bài học hôm nay nhé."};
function startLesson(lang){
  lMode=lang; lHist=[];
  $("l-title").textContent=lang==="vi"?"👩‍🏫 Cô giáo":"👨‍🏫 Thầy Sascha";
  $("l-sub").textContent=lang==="de"?"Tiếng Đức · Deutsch":lang==="en"?"Tiếng Anh · Englisch":"Tiếng Việt · Vietnamesisch für Sascha";
  $("l-in").placeholder=lang==="vi"?"Antworten… · Trả lời…":"Trả lời… · Antworten…";
  goView("learn"); pickTab="scen"; renderAvg(); showPick(true);
}
function lessonSend(){
  const f=$("l-in"), v=f.value.trim(); if(!v){f.focus();return} f.value="";
  if(!lHist.length) lHist.push({role:"user",text:START()});
  if(lHist[lHist.length-1].role==="user") lHist[lHist.length-1].text+="\n"+v; else lHist.push({role:"user",text:v});
  $("lchat").append(lBubble({role:"user",text:v})); lessonTurn();
}
$("l-send").onclick=lessonSend;
$("l-in").onkeydown=e=>{if(e.key==="Enter")lessonSend()};
// Live-Balken: vergleicht beim Sprechen laufend mit dem Zielsatz, stoppt sofort bei >= 85 %
const normW=t=>String(t||"").toLowerCase().normalize("NFC").replace(/ä/g,"a").replace(/ö/g,"o").replace(/ü/g,"u").replace(/ß/g,"ss").replace(/[.,!?;:"“”„'’()¿¡…-]/g," ").split(/\s+/).filter(Boolean);
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,j)=>j);
  for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
const sameW=(a,b)=>{if(a===b)return true;const n=Math.max(a.length,b.length);return n>3&&lev(a,b)<=(n>6?2:1)};
function matchPct(said,target){
  const a=normW(said),b=normW(target); if(!b.length) return 0;
  const L=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)L[i][j]=sameW(a[i-1],b[j-1])?L[i-1][j-1]+1:Math.max(L[i-1][j],L[i][j-1]);
  const extra=Math.max(0,a.length-b.length);
  return Math.max(0,Math.round(100*L[a.length][b.length]/b.length-extra*5));
}
function lessonTargetNow(){const last=[...lHist].reverse().find(m=>m.role==="assistant");if(!last)return "";const t=lTarget(parseTagged(last.text));return t.length?t[0].t:""}
let liveEl=null, lVoice=false;
// Senkrechter Balken fest am rechten Rand: läuft beim Sprechen live mit, sonst zeigt er die letzte Bewertung
function vbar(p,live){const w=$("l-vbar");if(!w)return;const v=p==null?0:p,col=v>=85?"#6FD39B":v>=60?"#D9A646":"#E2675A";
  const f=w.querySelector("i");f.style.height=v+"%";f.style.background=col;const b=w.querySelector("b");b.textContent=p==null?"–":(v>=85?"✓":"")+v+"%";b.style.color=p==null?"":col;
  w.classList.toggle("live",!!live)}
const wkStart=ts=>{const d=new Date(ts);d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime()};
function weekStats(){const all=store.get("tien.scores",{})[lMode]||[],tm=lMode==="vi"?{}:store.get("tien.time",{}),W={};
  all.forEach(x=>{const k=wkStart(x.ts);(W[k]=W[k]||{s:[],t:0}).s.push(x.p)});
  Object.entries(tm).forEach(([k,v])=>{const [y,m,d]=k.split("-").map(Number);const w=wkStart(new Date(y,m-1,d).getTime());(W[w]=W[w]||{s:[],t:0}).t+=v});
  return W}
// Der dicke Balken rechts sammelt die Woche: Schnitt aller Antworten dieser Woche
function vbarLast(){const w=weekStats()[wkStart(Date.now())];vbar(w&&w.s.length?Math.round(w.s.reduce((a,b)=>a+b,0)/w.s.length):null,false)}
function liveBar(v){
  const target=lessonTargetNow();
  if(v===null){if(liveEl){liveEl.remove();liveEl=null}vbarLast();return false}
  if(!liveEl){liveEl=document.createElement("div");liveEl.className="bub tien live";
    liveEl.innerHTML=`<div class="who">${lMode==="vi"?"Sascha":"Tien"} · 🎙</div><div class="ltx"></div><div class="sbar"><div class="track"><i></i></div><b></b></div>`;
    $("lchat").append(liveEl)}
  const p=target?matchPct(v,target):null;
  vbar(p,true);
  liveEl.querySelector(".ltx").textContent=v;
  const bar=liveEl.querySelector(".sbar"); bar.hidden=p==null;
  if(p!=null){const col=p>=85?"#6FD39B":p>=60?"#D9A646":"#E2675A";const i=bar.querySelector("i");i.style.width=p+"%";i.style.background=col;const b=bar.querySelector("b");b.textContent=p>=85?"✓ "+p+"%":p+"%";b.style.color=col}
  liveEl.scrollIntoView({behavior:"smooth",block:"end"});
  return p!=null&&p>=85;
}
$("l-mic").onclick=()=>{lVoice=true;listen(lMode,$("l-mic"),$("l-in"),lessonSend,t=>{$("l-in").placeholder=t||"Trả lời… · Antworten…"},liveBar,{target:lessonTargetNow(),silence:1500})};
$("l-in").addEventListener("input",()=>{lVoice=false});
$("l-new").onclick=()=>{lHist=[];store.set(LKEY(),[]);renderLesson();lessonTurn()};
renderStreak();

// ---------- Startbildschirm ----------
(function(){
  const sp=$("splash"); if(!sp) return;
  let seen=false; try{seen=sessionStorage.getItem("tien.splash")==="1";sessionStorage.setItem("tien.splash","1")}catch(e){}
  if(seen){sp.remove();return}
  const wantMusic=store.get("tien.music",true);
  const fadeOut=()=>{ if(!BG.on) return; let v=1; const t=setInterval(()=>{v-=.1; BG.duck(Math.max(v,0)); if(v<=0){clearInterval(t); BG.stop(); BG.duck(1)}},120) };
  let done=false;
  const go=()=>{ if(done) return; done=true; sp.classList.add("gone"); sp.dispatchEvent(new Event("splashdone")); setTimeout(()=>sp.remove(),900);
    // Läuft danach die Begrüßung, spielt das Lied weiter; sonst leise ausblenden
    if(store.get("tien.welcomed",false)) fadeOut() };
  // Wie ein Geschenk: erst ein Tippen öffnet den Start. Das iPhone erlaubt Musik nur nach einem Tippen.
  let started=false;
  sp.onclick=e=>{
    if(e.target.closest("#splash-skip")){go();return}
    if(started) return;
    started=true; if(wantMusic) BG.start();
    sp.classList.remove("gate"); $("splash-skip").hidden=false;
    setTimeout(go,10000);
  };
})();

let cat=PHRASES[0].c;
function renderPhrases(){
  const cats=[...new Set(PHRASES.map(p=>p.c))], cb=$("cats"); cb.replaceChildren();
  cats.forEach(c=>{const b=document.createElement("button");b.className="chip";b.textContent=c;b.setAttribute("aria-pressed",c===cat);b.onclick=()=>{cat=c;renderPhrases()};cb.append(b)});
  const list=$("plist"); list.replaceChildren();
  const q=norm($("search").value);
  const items=q?PHRASES.filter(p=>norm(p.vi+" "+p.de+" "+p.en).includes(q)).slice(0,60):PHRASES.filter(p=>p.c===cat);
  cb.hidden=!!q;
  items.forEach(p=>{
    const d=document.createElement("button");d.className="phrase";
    const vi=document.createElement("div");vi.className="vi";vi.textContent=p.vi;
    const ot=document.createElement("div");ot.className="other";ot.textContent=p[other];
    const go=document.createElement("span");go.className="go";go.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
    d.onclick=()=>showBig(p[other],p.vi,other);
    d.append(vi,ot,go); list.append(d);
  });
}

let serverStt=false;
fetch("/api/transcribe").then(r=>r.json()).then(d=>{serverStt=!!d.configured}).catch(()=>{});

function setupMic(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  $("mic").hidden=false; $("kbd-hint").hidden=true;
  const note=(t)=>{const n=$("note");n.className="note warn";n.hidden=!t;n.textContent=t||""};
  const tip=()=>note(srcLang()==="vi"
      ?"Mikrofon geht hier nicht. Bitte auf der Tastatur die Weltkugel antippen (Tiếng Việt) und das Tastatur-Mikrofon nutzen."
      :"Mikrofon geht hier nicht. Bitte das Mikrofon der Tastatur nutzen.");
  const setLive=on=>$("mic").classList.toggle("live",on);
  let rec=null, chunks=[], stream=null;

  async function startRecording(){
    TTS.micStart(); stream=await navigator.mediaDevices.getUserMedia({audio:true});
    const type=["audio/mp4","audio/webm"].find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported(t))||"";
    rec=new MediaRecorder(stream,type?{mimeType:type}:undefined); chunks=[];
    rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
    rec.onstop=async()=>{
      stream.getTracks().forEach(t=>t.stop()); setLive(false); TTS.micDone();
      const blob=new Blob(chunks,{type:rec.mimeType||"audio/mp4"}); rec=null;
      if(blob.size<1500){note("Nichts gehört. Bitte den Knopf antippen, sprechen und dann noch einmal tippen.");return}
      const o=$("out"); o.className="out"; o.innerHTML=DOTS; note("");
      try{
        const r=await fetch("/api/transcribe?lang="+srcLang(),{method:"POST",headers:{"Content-Type":blob.type,"x-app-code":appCode},body:blob});
        const d=await r.json().catch(()=>({}));
        if(!r.ok) throw {code:d.error||"upstream"};
        if(!d.text){clearOut();note("Nichts verstanden. Bitte noch einmal.");return}
        const base=$("src").value.trim(); $("src").value=(base?base+" ":"")+d.text; $("go").click();
      }catch(e){clearOut();note(errText(e))}
    };
    rec.start(); setLive(true);
    setTimeout(()=>{if(rec&&rec.state==="recording")rec.stop()},120000);
  }

  $("mic").onclick=async()=>{
    if(rec){rec.stop();return}
    if(serverStt&&appCode&&navigator.mediaDevices&&window.MediaRecorder){
      try{await startRecording();return}catch(e){setLive(false);note("Bitte den Zugriff aufs Mikrofon erlauben (Einstellungen → Safari → Mikrofon).");return}
    }
    listen(srcLang(),$("mic"),$("src"),()=>$("go").click(),t=>{if(t)note(t);else note("")});
  };
}

// ---------- language pack ----------
const PACK_URL="packs/vi-de-en-v1.json";
function applyPack(p){
  const seen=new Set(BUILTIN.map(x=>x.vi));
  PHRASES=BUILTIN.concat(p.phrases.filter(x=>!seen.has(x.vi)));
  WORDS=p.words||[];
  $("pack-title").textContent="Sprachpaket geladen · Đã tải";
  $("pack-sub").textContent=PHRASES.length+" Sätze und "+WORDS.length+" Wörter, auch ohne Internet";
  $("pack-btn").hidden=true;
  cat=PHRASES[0].c; renderPhrases();
}
async function loadPackFromCache(){
  try{const c=await caches.open("tien-packs");const r=await c.match(PACK_URL);if(r)applyPack(await r.json())}catch(e){}
}
$("pack-btn").onclick=async()=>{
  const b=$("pack-btn"); b.disabled=true; b.textContent="Lädt…";
  try{
    const r=await fetch(PACK_URL,{cache:"reload"}); if(!r.ok) throw 0;
    const copy=r.clone(); const c=await caches.open("tien-packs"); await c.put(PACK_URL,copy);
    applyPack(await r.json());
  }catch(e){b.disabled=false;b.textContent="Nochmal";$("pack-sub").textContent="Laden hat nicht geklappt. Bitte mit Internet erneut versuchen."}
};
$("search").addEventListener("input",renderPhrases);

// ---------- settings ----------
$("open-settings").onclick=()=>{$("code").value=appCode;$("settings").hidden=false};
$("settings-close").onclick=()=>{$("settings").hidden=true};
$("autospeak").checked=store.get("tien.autospeak",true);
$("hero3d").checked=store.get("tien.hero3d",true);$("hero3d").onchange=e=>{store.set("tien.hero3d",e.target.checked);Hero.reload()};
$("svoice").checked=store.get("tien.svoice",true);$("svoice").onchange=e=>{store.set("tien.svoice",e.target.checked);SV.off=0};
// Stimmen testen: liest je einen Satz auf Vietnamesisch, Deutsch und Englisch und zeigt, welche Stimmen das Handy hat
$("tts-test").onclick=()=>{
  const info=$("tts-info"); info.hidden=false;
  if(!TTS.ok){info.textContent="Dieses Gerät kann nicht vorlesen.";return}
  const row=l=>{const v=TTS.voiceFor(l);return ({vi:"🇻🇳",de:"🇩🇪",en:"🇬🇧"})[l]+" "+(v?v.name:"⚠ keine Stimme · không có giọng")};
  info.textContent=["vi","de","en"].map(row).join("   ")+"  ·  Không nghe gì? Bấm nút tăng âm lượng, tắt chế độ im lặng. · Nichts gehört? Lauter stellen, Stumm-Modus aus.";
  speakQueue([{t:"Xin chào em yêu.",lang:"vi"},{t:"Hallo, mein Schatz.",lang:"de"},{t:"Hello, my love.",lang:"en"}]);
};
$("autospeak").onchange=e=>store.set("tien.autospeak",e.target.checked);
$("settings-save").onclick=()=>{appCode=$("code").value.trim();store.set("tien.code",appCode);$("settings").hidden=true;setStatus()};
if(window.navigator.standalone||matchMedia("(display-mode: standalone)").matches) $("install-hint").hidden=true;


// ---- Foto-Übersetzung ----
let pTo=store.get("tien.photoTo","vi"), pLast={text:"",src:""};
const P_NAMES={vi:"Tiếng Việt",de:"Deutsch",en:"English"};
function renderPTo(){
  document.querySelectorAll("#p-to .chip").forEach(b=>b.setAttribute("aria-pressed",b.dataset.to===pTo));
  $("p-tgt").textContent=P_NAMES[pTo];
}
document.querySelectorAll("#p-to .chip").forEach(b=>b.onclick=()=>{pTo=b.dataset.to;store.set("tien.photoTo",pTo);renderPTo()});
renderPTo();
$("p-cam").onclick=()=>$("p-file-cam").click();
$("p-gal").onclick=()=>$("p-file-gal").click();
function shrink(file){
  return new Promise((ok,bad)=>{
    const url=URL.createObjectURL(file), img=new Image();
    img.onload=()=>{
      const max=1600, k=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
      const c=document.createElement("canvas"); c.width=Math.round(img.naturalWidth*k); c.height=Math.round(img.naturalHeight*k);
      c.getContext("2d").drawImage(img,0,0,c.width,c.height); URL.revokeObjectURL(url);
      ok(c.toDataURL("image/jpeg",.82));
    };
    img.onerror=()=>{URL.revokeObjectURL(url);bad()};
    img.src=url;
  });
}
async function photoGo(file){
  if(!file) return;
  const o=$("p-out"), n=$("p-note"); n.hidden=true; $("p-orig-box").hidden=true;
  o.className="out"; o.innerHTML=DOTS; pLast={text:"",src:""};
  try{
    const dataUrl=await shrink(file).catch(()=>{throw {code:"bad_image"}});
    $("p-img").src=dataUrl; $("p-img").hidden=false;
    if(navigator.onLine===false) throw {code:"offline"};
    if(!appCode) throw {code:"no_code"};
    let r;
    try{r=await fetch("/api/photo",{method:"POST",headers:{"Content-Type":"application/json","x-app-code":appCode},
      body:JSON.stringify({image:dataUrl.split(",")[1],mediaType:"image/jpeg",to:pTo})})}catch(e){throw {code:"offline"}}
    const d=await r.json().catch(()=>({}));
    if(!r.ok) throw {code:d.error||"upstream"};
    o.className="out fade"; o.textContent=d.translation; pLast={text:d.translation,src:d.original||""}; addHist((d.original||"📷").slice(0,300),d.translation,"photo",pTo);
    if(d.original){$("p-orig").textContent=d.original;$("p-orig-box").hidden=false}
  }catch(e){
    o.className="out empty"; o.textContent="…";
    n.textContent=e&&e.code==="bad_image"?"Das Foto konnte nicht geöffnet werden. Bitte ein anderes wählen.":errText(e); n.hidden=false;
  }
}
["p-file-cam","p-file-gal"].forEach(id=>$(id).onchange=e=>{photoGo(e.target.files[0]);e.target.value=""});
$("p-speak").onclick=()=>speak(pLast.text,pTo);
$("p-big").onclick=()=>{if(pLast.text)showBig(pLast.text,"",pTo)};

// 6. Reiter: Vokabeln (öffnet die Lernseite direkt im Vokabel-Teil)
function openVocab(lang){
  lang=lang||store.get("tien.vlang","de"); store.set("tien.vlang",lang);
  lMode=lang; lHist=[];
  $("l-title").textContent=lang==="vi"?"👩‍🏫 Cô giáo":"👨‍🏫 Thầy Sascha";
  $("l-sub").textContent=lang==="de"?"Tiếng Đức · Deutsch":lang==="en"?"Tiếng Anh · Englisch":"Tiếng Việt · Vietnamesisch für Sascha";
  document.querySelectorAll(".view").forEach(x=>x.hidden=x.id!=="view-learn");
  pickTab="vocab"; renderAvg(); showPick(true); window.scrollTo(0,0);
}
$("tab-vocab").addEventListener("click",()=>openVocab());

// ---------- 7. Reiter: Grammatik ----------
let gLang=store.get("tien.glang","de"), gOpen=null;
const gBest=id=>store.get("tien.gram."+gLang+"."+id,null);
function renderGrammar(){
  const box=$("g-box"); box.replaceChildren(); if(typeof GRAMMAR==="undefined") return;
  const L=GRAMMAR[gLang]||[];
  if(gOpen){const g=L.find(x=>x.id===gOpen); if(g){gLesson(box,g);return}}
  const h=document.createElement("h2");h.className="gtitle";h.textContent=gLang==="vi"?"Grammatik":"Ngữ pháp · Grammatik";box.append(h);
  const lg=document.createElement("div"); lg.className="vlang";
  [["de","🇩🇪 Đức · Deutsch"],["en","🇬🇧 Anh · Englisch"],["vi","🇻🇳 Sascha"]].forEach(([k,l])=>{const b=document.createElement("button");b.className="chip"+(gLang===k?" on":"");b.textContent=l;b.onclick=()=>{gLang=k;store.set("tien.glang",k);gOpen=null;renderGrammar()};lg.append(b)});
  box.append(lg);
  const t=document.createElement("div");t.className="gtiles";
  L.forEach(g=>{const b=document.createElement("button");b.className="gtile";const best=gBest(g.id),col=best==null?"":best>=85?"#6FD39B":best>=60?"#D9A646":"#E2675A";
    b.innerHTML=`<span class="em">${g.em}</span><div><b></b><small></small></div><em style="color:${col}">${best==null?"":(best>=85?"✓ ":"")+best+"%"}</em>`;
    b.querySelector("b").textContent=g.t; b.querySelector("small").textContent=g.d; b.onclick=()=>{gOpen=g.id;renderGrammar();window.scrollTo(0,0)}; t.append(b)});
  box.append(t);
}
function gLesson(box,g){
  const back=document.createElement("button");back.className="chip";back.style.alignSelf="flex-start";back.textContent=gLang==="vi"?"‹ Alle Themen":"‹ Ngữ pháp · Grammatik";back.onclick=()=>{gOpen=null;renderGrammar()};
  const h=document.createElement("h2");h.className="gtitle";h.textContent=g.em+" "+g.t;
  const x=document.createElement("div");x.className="gexp";x.textContent=g.x;
  box.append(back,h,x);
  g.ex.forEach(([s,p,m])=>{const r=document.createElement("div");r.className="gex";r.innerHTML=`<div><b></b><i></i><span></span></div><button aria-label="Vorlesen">🔊</button>`;
    r.querySelector("b").textContent=s;r.querySelector("i").textContent="🗣 "+p;r.querySelector("span").textContent=m;r.querySelector("button").onclick=()=>speakQueue([{t:s,lang:gLang}]);box.append(r)});
  const go=document.createElement("button");go.className="cta";go.textContent=gLang==="vi"?"🎯 Üben":"🎯 Luyện tập · Üben";go.onclick=()=>gTrain(box,g);box.append(go);
}
function gTrain(box,g){
  let i=0; const res=[];
  const draw=(r)=>{
    box.replaceChildren();
    const back=document.createElement("button");back.className="chip";back.style.alignSelf="flex-start";back.textContent="‹ "+g.t;back.onclick=()=>renderGrammar();
    const [q,a]=g.q[i];
    const c=document.createElement("div");c.className="vcard";
    c.innerHTML=`<small>${gLang==="vi"?"Aufgabe":"Bài"} ${i+1}/${g.q.length}</small><b class="vm"></b><div class="vres"></div>`;
    c.querySelector(".vm").textContent=q;
    if(r){const rb=c.querySelector(".vres");rb.append(ring(r.p,64));const t=document.createElement("div");t.className="vsol";
      t.innerHTML=`<span>${r.p>=85?(gLang==="vi"?"Richtig! 🌸":"Đúng rồi! 🌸"):(gLang==="vi"?"Nochmal – ab 85 % weiter":"Thử lại nhé ❤ · ab 85 % weiter")}</span><b></b>`;t.querySelector("b").textContent=a;rb.append(t)}
    const row=document.createElement("div");row.className="lcomp";
    row.innerHTML=`<button class="micdot" aria-label="Sprechen"><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><input class="field" autocomplete="off" placeholder="${gLang==="vi"?"Antwort…":"Trả lời… · Antwort…"}"><button class="cta" style="padding:10px 16px">➤</button>`;
    const [mic,inp,send]=row.children;
    const check=()=>{const v=inp.value.trim();if(!v){inp.focus();return}
      const p=matchPct(v,a); saveScore(gLang,p); if(gLang!=="vi") markDay();
      speakQueue([{t:a,lang:gLang}]);
      if(p>=85){res.push(p);draw({p});setTimeout(()=>{i++;if(i<g.q.length)draw();else done()},1600)} else draw({p})};
    send.onclick=check; inp.onkeydown=e=>{if(e.key==="Enter")check()};
    mic.onclick=()=>listen(gLang,mic,inp,check,()=>{},v=>v!=null&&matchPct(v,a)>=85,{target:a,silence:1500});
    box.append(back,c,row);
  };
  const done=()=>{const avg=Math.round(res.reduce((x,y)=>x+y,0)/res.length);const k="tien.gram."+gLang+"."+g.id;store.set(k,Math.max(avg,store.get(k,0)));
    box.replaceChildren();const c=document.createElement("div");c.className="vcard";
    c.innerHTML=`<small>${gLang==="vi"?"Geschafft!":"Hoàn thành! · Geschafft!"}</small><b class="vm">🎉 ${g.t}</b>`;c.append(ring(avg,80));
    const b=document.createElement("button");b.className="cta";b.textContent=gLang==="vi"?"Zurück zu den Themen":"Quay lại · Zurück";b.onclick=()=>{gOpen=null;renderGrammar()};
    box.append(c,b)};
  draw();
}
$("tab-grammar").addEventListener("click",()=>{gOpen=null;renderGrammar()});
// ---------- 8. Reiter: Schreiben (Handschrift mit Finger oder Stift) ----------
let wLang=store.get("tien.wlang","de"), wKind=store.get("tien.wkind","w"), wTask=null, wStrokes=[], wStreak=0, wGhost="";
const W_HAND='"Bradley Hand","Noteworthy","Segoe Print","Comic Sans MS",cursive';
function wVocab(){const keep=lMode;lMode=wLang;const L=vocabList();lMode=keep;return L}
function wPool(){const L=wVocab();
  return wKind==="s"?L.filter(x=>x.ex&&x.exm).map(x=>({t:x.ex,p:x.exp||"",m:x.exm,eg:[[x.w,x.p||"",x.m]]})):L.map(x=>({t:x.w,p:x.p||"",m:x.m,eg:x.ex?[[x.ex,x.exp||"",x.exm||""]]:[]}))}
function wNext(){if(wKind==="f"){const K=Object.keys(SCEN).filter(k=>!wTask||k!==wTask.k),k=K[Math.floor(Math.random()*K.length)],v=SCEN[k];
    const E=wVocab().filter(x=>x.g===k&&x.ex).sort(()=>Math.random()-.5).slice(0,2).map(x=>[x.ex,x.exp||"",x.exm||""]);
    wTask={k,eg:E,t:"",p:"",m:(wLang==="vi"?"Schreib 1–2 Sätze: ":"Viết 1–2 câu: ")+v.em+" "+(wLang==="vi"?v.de:v.vi),topic:v.en};return}
  const P=wPool();if(!P.length){wTask=null;return}let n;do{n=P[Math.floor(Math.random()*P.length)]}while(P.length>1&&wTask&&n.t===wTask.t);wTask=n}
const wBare=t=>String(t).replace(/^\s*(der|die|das|the|a|an|to)\s+/i,"");
function renderWrite(){
  const box=$("w-box"); box.replaceChildren(); const vi=wLang==="vi"; wGhost="";
  const h=document.createElement("h2");h.className="gtitle";h.textContent=vi?"Schreiben":"Viết · Schreiben";box.append(h);
  const lg=document.createElement("div");lg.className="vlang";
  [["de","🇩🇪 Đức · Deutsch"],["en","🇬🇧 Anh · Englisch"],["vi","🇻🇳 Sascha"]].forEach(([k,l])=>{const b=document.createElement("button");b.className="chip"+(wLang===k?" on":"");b.textContent=l;b.onclick=()=>{wLang=k;store.set("tien.wlang",k);wTask=null;renderWrite()};lg.append(b)});
  const kd=document.createElement("div");kd.className="vlang";
  [["w",vi?"✏️ Wörter":"✏️ Từ · Wörter"],["s",vi?"📝 Sätze":"📝 Câu · Sätze"],["f",vi?"🖋 Frei":"🖋 Tự do · Frei"]].forEach(([k,l])=>{const b=document.createElement("button");b.className="chip"+(wKind===k?" on":"");b.textContent=l;b.onclick=()=>{wKind=k;store.set("tien.wkind",k);wTask=null;renderWrite()};kd.append(b)});
  box.append(lg,kd);
  if(!wTask) wNext();
  if(!wTask){const n=document.createElement("p");n.className="note";n.textContent=vi?"Noch keine Wörter.":"Chưa có từ nào · Noch keine Wörter";box.append(n);return}
  const c=document.createElement("div");c.className="vcard";
  c.innerHTML=`<small>${vi?"Schreib auf "+"Vietnamesisch":"Viết bằng tiếng "+(wLang==="de"?"Đức":"Anh")+" · Schreib es"}${wStreak?" · 🔥 "+wStreak:""}</small><b class="vm"></b><div class="row" style="gap:8px"${wTask.t?"":" hidden"}><button class="chip" data-a="hear">🔊 ${vi?"Anhören":"Nghe · Anhören"}</button><button class="chip" data-a="hint">💡 ${vi?"Tipp":"Gợi ý · Tipp"}</button></div>${(wTask.eg||[]).length?`<button class="chip" data-a="eg">📖 ${vi?"Beispiel":"Ví dụ · Beispiel"}</button>`:""}<div class="whint" hidden></div><div class="weg" hidden></div><div class="vres wres"></div>`;
  c.querySelector(".vm").textContent=wTask.m;
  c.querySelector('[data-a="hear"]').onclick=()=>speakQueue([{t:wTask.t,lang:wLang}]);
  c.querySelector('[data-a="hint"]').onclick=()=>{const e=c.querySelector(".whint");e.hidden=false;e.textContent=wTask.t.split(/\s+/).map(w=>w[0]+"·".repeat(Math.max(0,w.length-1))).join("  ")+(wTask.p?"   🗣 "+wTask.p:"")};
  const egb=c.querySelector('[data-a="eg"]');
  if(egb) egb.onclick=()=>{const e=c.querySelector(".weg");e.hidden=!e.hidden;if(e.hidden)return;e.replaceChildren();
    wTask.eg.forEach(([s0,p0,m0])=>{const r=document.createElement("div");r.className="gex";r.innerHTML=`<div><b></b><em class="hand"></em><i></i><span></span><button class="chip trace">✍️ ${vi?"Zum Nachschreiben aufs Blatt":"Tô theo trên giấy · Nachschreiben"}</button></div><button aria-label="Vorlesen">🔊</button>`;
      r.querySelector("b").textContent=s0;r.querySelector(".hand").textContent=s0;
      const tb=r.querySelector(".trace");tb.onclick=()=>{wGhost=wGhost===s0?"":s0;e.querySelectorAll(".trace").forEach(x=>x.classList.toggle("on",wGhost&&x===tb));wDraw($("w-canvas"))};r.querySelector("i").textContent=p0?"🗣 "+p0:"";r.querySelector("span").textContent=m0;r.querySelector('[aria-label="Vorlesen"]').onclick=()=>speakQueue([{t:s0,lang:wLang}]);e.append(r)})};
  const pad=document.createElement("div");pad.className="wpad";
  const cv=document.createElement("canvas");cv.id="w-canvas";pad.append(cv);
  const tools=document.createElement("div");tools.className="wtools";
  const pens=document.createElement("div");pens.className="wpens";
  pens.innerHTML=`<small>${vi?"Stift":"Bút · Stift"}</small>`+[[1.6,vi?"fein":"mảnh"],[2.6,vi?"mittel":"vừa"],[4,vi?"dick":"dày"]].map(([v,l])=>`<button class="chip${wPen===v?" on":""}" data-pen="${v}"><i style="width:${v*2.4}px;height:${v*2.4}px"></i>${l}</button>`).join("");
  pens.querySelectorAll("[data-pen]").forEach(b=>b.onclick=()=>{wPen=+b.dataset.pen;store.set("tien.wpen",wPen);pens.querySelectorAll("[data-pen]").forEach(x=>x.classList.toggle("on",x===b))});
  tools.innerHTML=`<button class="chip" data-a="undo">↶ ${vi?"Zurück":"Hoàn tác"}</button><button class="chip" data-a="clear">🗑 ${vi?"Löschen":"Xoá"}</button><button class="cta" data-a="check">✅ ${vi?"Prüfen":"Kiểm tra · Prüfen"}</button>`;
  box.append(c,pens,pad,tools);
  wStrokes=[]; wSetup(cv,wKind==="w"?W_TOP+W_BAND+20:wKind==="s"?W_TOP+W_ROW+W_BAND+20:W_TOP+2*W_ROW+W_BAND+20);
  tools.querySelector('[data-a="undo"]').onclick=()=>{wStrokes.pop();wDraw(cv)};
  tools.querySelector('[data-a="clear"]').onclick=()=>{wStrokes=[];wDraw(cv)};
  tools.querySelector('[data-a="check"]').onclick=e=>wCheck(e.currentTarget,cv,c.querySelector(".vres"));
}
let wPen=store.get("tien.wpen",2.6);
const W_ROW=100, W_TOP=24, W_BAND=84;   // Schulheft-Lineatur: Oberlinie, Mittelband (gestrichelt), Grundlinie (rot), Unterlinie
function wSetup(cv,hgt){
  const dpr=Math.min(3,window.devicePixelRatio||1),w=cv.parentElement.clientWidth||340;
  cv.style.height=hgt+"px";cv.width=Math.round(w*dpr);cv.height=Math.round(hgt*dpr);cv._dpr=dpr;wDraw(cv);
  let cur=null,raf=0;
  const redraw=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;wDraw(cv)})};
  const pt=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top,e.pointerType==="pen"?(e.pressure||.5):-1]};
  cv.onpointerdown=e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);cur=[pt(e)];cur.w=wPen;wStrokes.push(cur);redraw()};
  cv.onpointermove=e=>{if(!cur)return;e.preventDefault();(e.getCoalescedEvents?e.getCoalescedEvents():[e]).forEach(x=>{const q=pt(x),l=cur[cur.length-1];if(Math.hypot(q[0]-l[0],q[1]-l[1])>=.8)cur.push(q)});redraw()};
  cv.onpointerup=cv.onpointercancel=()=>{cur=null;redraw()};
}
function wLines(g,W,H){
  for(let y0=W_TOP;y0+W_BAND<=H-4;y0+=W_ROW){
    const ln=(y,c,dash,lw)=>{g.setLineDash(dash);g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.moveTo(12,y);g.lineTo(W-12,y);g.stroke()};
    ln(y0,"rgba(60,40,30,.16)",[],1);ln(y0+W_BAND/3,"rgba(60,40,30,.22)",[5,5],1);ln(y0+W_BAND*2/3,"rgba(194,57,45,.55)",[],1.4);ln(y0+W_BAND,"rgba(60,40,30,.16)",[],1)}
  g.setLineDash([]);
}
function wDraw(cv,plain){
  const g=cv.getContext("2d"),d=cv._dpr||1,W=cv.width/d,H=cv.height/d;
  g.setTransform(d,0,0,d,0,0);g.fillStyle="#FBF4E6";g.fillRect(0,0,W,H);
  if(!plain){wLines(g,W,H);
    const rows=Math.max(1,Math.floor((H-W_TOP-4)/W_ROW)+((H-W_TOP-4)%W_ROW>=W_BAND?1:0));
    if(wGhost){g.fillStyle="rgba(60,40,30,.34)";g.textAlign="left";g.textBaseline="alphabetic";g.font="100px "+W_HAND;const xh=g.measureText("x").actualBoundingBoxAscent||50;let fs=Math.round(100*(W_BAND/3)/xh);
      const lines=t=>{g.font=fs+"px "+W_HAND;const out=[];let cur="";t.split(/\s+/).forEach(w=>{const n=cur?cur+" "+w:w;if(g.measureText(n).width>W-36&&cur){out.push(cur);cur=w}else cur=n});if(cur)out.push(cur);return out};
      let L=lines(wGhost);while((L.length>rows||L.some(l=>g.measureText(l).width>W-30))&&fs>26){fs-=4;L=lines(wGhost)}
      L.slice(0,rows).forEach((l,i)=>g.fillText(l,18,W_TOP+i*W_ROW+W_BAND*2/3))}
    else if(!wStrokes.length){g.fillStyle="rgba(60,40,30,.3)";g.font="italic 16px Georgia,serif";g.textAlign="center";g.fillText(wLang==="vi"?"Auf die rote Linie schreiben ✍️":"Viết trên dòng đỏ ✍️",W/2,W_TOP+W_BAND*2/3-8)}}
  g.strokeStyle=g.fillStyle="#1A120F";g.lineCap="round";g.lineJoin="round";
  wStrokes.forEach(s=>{const bw=s.w||2.6;
    if(s.length<3){g.beginPath();g.arc(s[0][0],s[0][1],bw/2+.3,0,7);g.fill();if(s.length===2){g.lineWidth=bw;g.beginPath();g.moveTo(s[0][0],s[0][1]);g.lineTo(s[1][0],s[1][1]);g.stroke()}return}
    const pen=s[0][2]>=0;
    if(!pen){g.lineWidth=bw;g.beginPath();g.moveTo(s[0][0],s[0][1]);
      for(let i=1;i<s.length-1;i++){const mx=(s[i][0]+s[i+1][0])/2,my=(s[i][1]+s[i+1][1])/2;g.quadraticCurveTo(s[i][0],s[i][1],mx,my)}
      g.lineTo(s[s.length-1][0],s[s.length-1][1]);g.stroke();return}
    // Apple Pencil: Strichstärke folgt dem Druck
    let px=s[0][0],py=s[0][1];
    for(let i=1;i<s.length-1;i++){const mx=(s[i][0]+s[i+1][0])/2,my=(s[i][1]+s[i+1][1])/2;
      g.lineWidth=bw*(.55+s[i][2]*.9);g.beginPath();g.moveTo(px,py);g.quadraticCurveTo(s[i][0],s[i][1],mx,my);g.stroke();px=mx;py=my}
  });
}
async function wCheck(btn,cv,res){
  const vi=wLang==="vi";
  if(!wStrokes.length){res.textContent=vi?"Erst schreiben ✍️":"Em viết trước nhé ✍️";return}
  if(!appCode){res.textContent=vi?"Zugangscode fehlt (Einstellungen)":"Thiếu mã truy cập · Code in den Einstellungen";return}
  wDraw(cv,true); const out=document.createElement("canvas"),k=Math.min(1,900/cv.width);out.width=Math.round(cv.width*k);out.height=Math.round(cv.height*k);
  out.getContext("2d").drawImage(cv,0,0,out.width,out.height); wDraw(cv);
  const image=out.toDataURL("image/png").split(",")[1];
  btn.disabled=true;const old=btn.textContent;btn.textContent="⏳ "+(vi?"Lese…":"Đang đọc…");
  let text="",gr=null;
  try{const r=await fetch("/api/write",{method:"POST",headers:{"Content-Type":"application/json","x-app-code":appCode},body:JSON.stringify({image,lang:wLang,target:wTask.t,topic:wTask.topic||""})});
    if(!r.ok){const d=await r.json().catch(()=>({}));throw {code:d.error||"upstream"}} const j=await r.json(); text=j.text||""; gr=j.grammar||null}
  catch(e){btn.disabled=false;btn.textContent=old;res.textContent=errText(e&&e.code?e:{code:"offline"});return}
  btn.disabled=false;btn.textContent=old;
  // Aufgabe: Abgleich mit der Lösung UND Grammatik (z. B. Großschreibung) – der schwächere Wert zählt. Frei: nur Grammatik.
  const m=wTask.t?Math.max(matchPct(text,wTask.t),matchPct(wBare(text),wBare(wTask.t))):null;
  const p=!text?0:m==null?(gr?gr.score:0):gr?Math.min(m,gr.score):m;
  saveScore(wLang,p); if(wLang!=="vi") markDay();
  res.replaceChildren(ring(p,64));
  const t=document.createElement("div");t.className="vsol";
  t.innerHTML=`<small></small><span>${p>=85?(vi?"Richtig! 🌸":"Đúng rồi! 🌸"):(vi?"Nochmal – ab 85 % weiter":"Viết lại nhé ❤ · ab 85 % weiter")}</span><b></b><i></i>`;
  t.querySelector("small").textContent=(vi?"Gelesen: ":"Đọc được · Gelesen: ")+(text||"–");
  const sol=wTask.t||(gr&&gr.fixed)||""; t.querySelector("b").textContent=sol; t.querySelector("i").textContent=wTask.p?"🗣 "+wTask.p:""; res.append(t);
  if(gr&&(gr.notes.length||(gr.fixed&&gr.fixed.trim()!==text.trim()))){const g=document.createElement("div");g.className="wgram";
    const hd=document.createElement("b");hd.textContent=(vi?"📐 Grammatik ":"📐 Ngữ pháp · Grammatik ")+gr.score+"%";g.append(hd);
    if(gr.fixed&&gr.fixed.trim()!==text.trim()&&gr.fixed.trim()!==sol.trim()){const f=document.createElement("div");f.className="wfix";f.textContent="✔ "+gr.fixed;g.append(f)}
    gr.notes.forEach(n=>{const d=document.createElement("div");d.textContent="• "+n;g.append(d)});res.append(g)}
  if(sol) speakQueue([{t:sol,lang:wLang}]);
  if(p>=85){wStreak++;store.set("tien.stat.write",store.get("tien.stat.write",0)+1);const n=document.createElement("button");n.className="cta";n.textContent=vi?"Weiter ➜":"Tiếp theo · Weiter ➜";n.onclick=()=>{wNext();renderWrite();window.scrollTo(0,0)};res.append(n)}
  else {wStreak=0;wStrokes=[];wDraw(cv)}
}
$("tab-write").addEventListener("click",()=>{wTask=null;requestAnimationFrame(renderWrite)});
// ---------- 9. Reiter: Erzählungen (lockeres Kennenlernen, ohne Score) ----------
const STORY_TOPICS=[["child","🧒","Tuổi thơ","Kindheit","her childhood"],["home","🏡","Quê hương","Heimat Vietnam","her home town in Vietnam"],["family","👨‍👩‍👧","Gia đình","Familie","her family"],
  ["food","🍜","Món ăn","Essen","her favourite food and cooking"],["tet","🧧","Lễ Tết","Feste","Tết and other festivals"],["dream","🌟","Ước mơ","Träume","her dreams and wishes"],
  ["day","☀️","Hôm nay","Mein Tag","how her day was today"],["love","❤️","Chúng mình","Wir zwei","the two of them as a couple, nice memories together"],["de","🇩🇪","Ở Đức","Leben in DE","her life in Germany, what is new or strange"]];
let sLang=store.get("tien.slang","vi"), sTopic=store.get("tien.stopic",""), sHist=store.get("tien.story",[]), sBusy=false;
function sSave(){store.set("tien.story",sHist.slice(-120))}
function sBubble(m){
  const d=document.createElement("div");d.className="bub "+(m.role==="assistant"?"teach":"tien");
  const who=document.createElement("div");who.className="who";who.textContent=m.role==="assistant"?"💛 Sascha":"🌸 Tien";d.append(who);
  if(m.text==null){const x=document.createElement("div");x.innerHTML=DOTS;d.append(x);return d}
  if(m.role!=="assistant"){const t=document.createElement("div");t.className="tr";t.textContent=m.text;d.append(t);return d}
  const parts=parseTagged(m.text), fg=parts.filter(p=>p.lang!=="vi");
  parts.forEach(p=>{const t=document.createElement("div");t.className=p.lang==="vi"&&fg.length?"orig":"tr";t.textContent=p.t;d.append(t)});
  const say=document.createElement("button");say.className="say";say.setAttribute("aria-label","Vorlesen");
  say.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>';
  say.onclick=()=>speakQueue(fg.length?fg:parts);d.append(say);
  return d;
}
function renderStory(){
  const box=$("s-box");box.replaceChildren();
  const h=document.createElement("h2");h.className="gtitle";h.textContent="Kể chuyện · Erzählungen";
  const n=document.createElement("p");n.className="note";n.style.margin="0";n.textContent="Mình kể cho nhau nghe, không chấm điểm 💛 · Einfach erzählen, ohne Punkte";
  const lg=document.createElement("div");lg.className="vlang";
  [["vi","🇻🇳 Tiếng Việt"],["de","🇩🇪 Deutsch"],["en","🇬🇧 English"]].forEach(([k,l])=>{const b=document.createElement("button");b.className="chip"+(sLang===k?" on":"");b.textContent=l;b.onclick=()=>{sLang=k;store.set("tien.slang",k);renderStory()};lg.append(b)});
  const tiles=document.createElement("div");tiles.className="stiles"+(sHist.length?" mini":"");
  STORY_TOPICS.forEach(([k,em,vi,de,en])=>{const b=document.createElement("button");b.className="stile"+(sTopic===k?" on":"");b.innerHTML=`<span>${em}</span><b></b><small></small>`;
    b.querySelector("b").textContent=vi;b.querySelector("small").textContent=de;b.onclick=()=>sStart(k);tiles.append(b)});
  const chat=document.createElement("div");chat.className="chat";chat.id="s-chat";chat.style.minHeight="120px";
  if(!sHist.length){const e=document.createElement("p");e.className="empty-chat";e.textContent="Chọn một chủ đề ở trên, hoặc cứ viết cho anh 💛 · Thema wählen oder einfach losschreiben";chat.append(e)}
  sHist.forEach(m=>chat.append(sBubble(m)));
  const row=document.createElement("div");row.className="lcomp";
  row.innerHTML=`<button class="micdot" aria-label="Sprechen"><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><input class="field" id="s-in" autocomplete="off" placeholder="Kể cho anh nghe… · Erzähl…"><button class="cta" style="padding:10px 16px">➤</button>`;
  const [mic,inp,send]=row.children;
  send.onclick=()=>sSend(inp.value); inp.onkeydown=e=>{if(e.key==="Enter")sSend(inp.value)};
  mic.onclick=()=>listen(sLang,mic,inp,()=>sSend(inp.value),()=>{},null,{silence:1500});
  const tools=document.createElement("div");tools.className="row";tools.style.justifyContent="flex-end";
  if(sHist.length){const c=document.createElement("button");c.className="chip";c.textContent="🧹 Cuộc trò chuyện mới · Neu";c.onclick=()=>{sHist=[];sTopic="";store.set("tien.stopic","");sSave();renderStory()};tools.append(c)}
  box.append(h,n,lg,tiles,chat,tools,row);
  if(sHist.length) requestAnimationFrame(()=>chat.lastElementChild&&chat.lastElementChild.scrollIntoView({block:"end"}));
}
function sStart(k){sTopic=k;store.set("tien.stopic",k);sHist=[];sSave();renderStory();sAsk()}
function sSend(v){v=String(v||"").trim();if(!v||sBusy)return;sHist.push({role:"user",text:v});sSave();renderStory();sAsk()}
async function sAsk(){
  sBusy=true;const chat=$("s-chat");const e=chat.querySelector(".empty-chat");if(e)e.remove();
  const wait=sBubble({role:"assistant",text:null});chat.append(wait);wait.scrollIntoView({behavior:"smooth",block:"end"});
  const T=STORY_TOPICS.find(x=>x[0]===sTopic);
  const history=sHist.length?sHist.slice(-24):[{role:"user",text:"Xin chào anh"}];
  try{
    if(!appCode) throw {code:"no_code"}; if(navigator.onLine===false) throw {code:"offline"};
    const r=await fetch("/api/teacher",{method:"POST",headers:{"Content-Type":"application/json","x-app-code":appCode},body:JSON.stringify({mode:"story",history,lang:sLang,topic:T?T[4]:""})});
    const d=await r.json().catch(()=>({})); if(!r.ok) throw {code:d.error||"upstream"};
    sHist.push({role:"assistant",text:d.text});sSave();sBusy=false;renderStory();
    if(store.get("tien.autospeak",true)){const P=parseTagged(d.text),fg=P.filter(p=>p.lang!=="vi");speakQueue(fg.length?fg:P)}
  }catch(err){sBusy=false;wait.remove();const n=document.createElement("p");n.className="note warn";n.textContent=errText(err&&err.code?err:{code:"offline"});chat.append(n)}
}
$("tab-story").addEventListener("click",()=>requestAnimationFrame(renderStory));
// ---------- Belohnungen: Level, Abzeichen, Überraschung bei 7 Tagen ----------
const dk2=d=>d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
function tStreak(){const days=new Set(store.get("tien.days",[]));let d=new Date(),n=0;if(!days.has(dk2(d)))d.setDate(d.getDate()-1);while(days.has(dk2(d))){n++;d.setDate(d.getDate()-1)}return n}
function tStats(){const sc=store.get("tien.scores",{}),T=[...(sc.de||[]),...(sc.en||[])];
  const ok=T.filter(x=>x.p>=85).length, days=store.get("tien.days",[]).length;
  const xp=ok*10+(T.length-ok)*3+days*15+store.get("tien.stat.write",0)*5+store.get("tien.story",[]).filter(m=>m.role==="user").length*4+store.get("tien.chal.xp",0)+store.get("tien.cefr.xp",0);
  const lvl=Math.floor(Math.sqrt(xp/60))+1, lo=(lvl-1)**2*60, hi=lvl**2*60;
  let vk=0;["de","en"].forEach(m=>vk+=store.get("tien.vocab."+m,[]).filter(x=>x.n&&x.ok/x.n>=.85).length);
  let gk=0;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^tien\.gram\.(de|en)\./.test(k)&&store.get(k,0)>=85)gk++}
  let sd=0;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^tien\.done\.(de|en)\./.test(k))sd+=store.get(k,0)}
  return {n:T.length,ok,days,xp,lvl,lo,hi,streak:tStreak(),vk,gk,sd,write:store.get("tien.stat.write",0),story:store.get("tien.story",[]).filter(m=>m.role==="user").length,duel:store.get("tien.duels",{t:0,s:0}).t,letter:store.get("tien.letters",[]).some(l=>l.o),dc:store.get("tien.chal.days",[]).length,wc:store.get("tien.chal.weeks",[]).length,cefr:Math.max(store.get("tien.cefr.de",{lv:0}).lv,store.get("tien.cefr.en",{lv:0}).lv)}}
const BADGES=[["first","🌱","Bước đầu tiên","Erste Antwort",s=>s.n>=1],["ok10","⭐","10 câu đúng","10 richtig",s=>s.ok>=10],["ok100","🌟","100 câu đúng","100 richtig",s=>s.ok>=100],
  ["s3","🔥","3 ngày liền","3 Tage am Stück",s=>s.streak>=3],["s7","💎","7 ngày liền","7 Tage am Stück",s=>s.streak>=7],["s30","👑","30 ngày liền","30 Tage am Stück",s=>s.streak>=30],
  ["d30","📅","30 ngày học","30 Lerntage",s=>s.days>=30],["v20","📚","20 từ thuộc","20 Wörter sicher",s=>s.vk>=20],["g1","📐","Ngữ pháp đầu","Erstes Grammatik-Thema",s=>s.gk>=1],
  ["sc1","🎬","Tình huống xong","Erste Situation geschafft",s=>s.sd>=1],["w10","✍️","Viết 10 từ","10 Mal richtig geschrieben",s=>s.write>=10],["st5","💬","Kể chuyện","5 Mal erzählt",s=>s.story>=5],
  ["duel","⚔️","Thắng Sascha","Duell gewonnen",s=>s.duel>=1],["love","💌","Lá thư đầu","Ersten Brief geöffnet",s=>s.letter],
  ["dc1","🎯","Thử thách đầu","Erste Tages-Challenge",s=>s.dc>=1],["dc7","🏹","7 thử thách ngày","7 Tages-Challenges",s=>s.dc>=7],["wc1","🏅","Thử thách tuần","Wochen-Challenge geschafft",s=>s.wc>=1],["wc4","🏆","4 thử thách tuần","4 Wochen-Challenges",s=>s.wc>=4],
  ["l1","🎓","Lên A1","Stufe A1 erreicht",s=>s.cefr>=1],["l3","🎓","Lên A2","Stufe A2 erreicht",s=>s.cefr>=3],["l5","🎓","Lên B1","Stufe B1 erreicht",s=>s.cefr>=5]];
const toastQ=[];let toastOn=false;
function toast(t){toastQ.push(t);if(!toastOn)toastNext()}
function toastNext(){const t=toastQ.shift();if(t==null){toastOn=false;return}toastOn=true;const d=document.createElement("div");d.className="toast";d.textContent=t;document.body.append(d);setTimeout(()=>d.classList.add("out"),2400);setTimeout(()=>{d.remove();toastNext()},2900)}
function checkBadges(){const s=tStats(),have=store.get("tien.badges",[]);
  BADGES.forEach(([id,em,vi,de,f])=>{if(!have.includes(id)&&f(s)){have.push(id);toast(em+" Huy hiệu mới · Neues Abzeichen: "+vi)}});store.set("tien.badges",have);
  const m=Math.floor(s.streak/7)*7; if(m>=7&&m>store.get("tien.surprise",0)){store.set("tien.surprise",m);surprise(m)}
  renderLevel();renderStreak()}
function renderLevel(){const el=$("h-level");if(!el)return;const s=tStats(),have=store.get("tien.badges",[]);
  el.innerHTML=`<div class="lvtop"><b>🏆 Cấp ${s.lvl} · Level ${s.lvl}</b><span>🎖 ${have.length}/${BADGES.length}</span></div><div class="lvbar"><i style="width:${Math.round(100*(s.xp-s.lo)/(s.hi-s.lo))}%"></i></div><small>${s.xp} XP · còn ${s.hi-s.xp} XP tới cấp ${s.lvl+1} · noch ${s.hi-s.xp} XP</small>`}
function openRewards(){const s=tStats(),have=store.get("tien.badges",[]),g=$("rw-grid");g.replaceChildren();
  $("rw-head").textContent=`🏆 Cấp ${s.lvl} · Level ${s.lvl} · 🔥 ${s.streak} ngày liền`;
  BADGES.forEach(([id,em,vi,de])=>{const d=document.createElement("div");d.className="badge"+(have.includes(id)?" on":"");d.innerHTML=`<span>${em}</span><b></b><small></small>`;d.querySelector("b").textContent=vi;d.querySelector("small").textContent=de;g.append(d)});
  const nx=7-(s.streak%7);$("rw-next").textContent=`🎁 Còn ${nx} ngày học nữa là có bất ngờ · Noch ${nx} Lerntage bis zur Überraschung`;
  $("rewards").hidden=false}
function surprise(n){const o=$("surprise");$("sp-n").textContent=n;o.hidden=false;
  const h=o.querySelector(".hearts");h.replaceChildren();for(let i=0;i<26;i++){const x=document.createElement("i");x.textContent=["❤️","🌸","💛","✨","🎉"][i%5];x.style.left=Math.random()*100+"%";x.style.animationDelay=(Math.random()*2.5)+"s";x.style.fontSize=(16+Math.random()*22)+"px";h.append(x)}
  speakQueue([{t:"Em yêu ơi, "+n+" ngày liền rồi! Anh tự hào về em lắm.",lang:"vi"}])}
$("sp-close").onclick=()=>{$("surprise").hidden=true};
$("rw-close").onclick=()=>{$("rewards").hidden=true};
$("h-level").onclick=openRewards;
{const _ss=saveScore;saveScore=function(m,p){_ss(m,p);if(m!=="vi")setTimeout(checkBadges,400)}}
$("tab-home").addEventListener("click",()=>setTimeout(checkBadges,300));

// ---------- 10. Reiter: Liebesbriefe (Sascha schreibt, Briefe öffnen sich am gewählten Tag) ----------
const lPair=()=>store.get("tien.pair",null);
const isoToday=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const fmtD=s=>{const [y,m,d]=s.split("-");return d+"."+m+"."+y};
const lettersReady=()=>{const td=isoToday(),me=(lPair()&&lPair().me)||"tien",op=store.get("tien.lopen",[]);
  return (me==="sascha"?0:store.get("tien.letters",[]).filter(l=>l.d<=td&&!l.o).length)+store.get("tien.items.letter",[]).filter(r=>r.sender!==me&&r.meta&&r.meta.d<=td&&!op.includes("r"+r.id)).length};
function letterDot(){const b=$("tab-letters");if(b)b.classList.toggle("dot",lettersReady()>0)}
const HEARTS=["❤️","💛","💕","💖","💗","💘","💝","🥰","🌹","💌"];
const lEl=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const lMe=()=>(lPair()&&lPair().me)||"tien";
let lHeart=store.get("tien.lheart","❤️"), lRemote=store.get("tien.items.letter",[]);
// Brief des Partners: verschlossen bis zum Datum, dann Umschlag antippen, dann Papier
function letterCard(l,fromName,onOpen){const td=isoToday(),open=l.d<=td,c=lEl("div","letter"+(open?"":" locked")+(l.o?" read":""));
  if(!open){const days=Math.round((new Date(l.d)-new Date(td))/864e5);c.innerHTML=`<span class="env">🔒</span><div><b></b><small>Mở vào ${fmtD(l.d)} · còn ${days} ngày · öffnet am ${fmtD(l.d)}</small></div>`;c.querySelector("b").textContent=l.t||"💌";return c}
  if(!l.o){c.innerHTML=`<span class="env">${l.h||"💌"}</span><div><b></b><small>Thư mới! Chạm để mở · Neuer Brief, antippen</small></div>`;c.querySelector("b").textContent=l.t||"Thư mới · Neuer Brief";
    c.onclick=()=>{onOpen();c.classList.add("opening");setTimeout(()=>{renderLetters();letterDot();checkBadges()},650)};return c}
  c.append(paper(l,fromName));return c}
function paper(l,fromName){const p=lEl("div","paper");p.innerHTML=`<div class="prow"><small></small><span class="pheart"></span></div><b></b><p></p><em></em>`;
  p.querySelector("small").textContent=fmtD(l.d);p.querySelector(".pheart").textContent=l.h||"❤️";p.querySelector("b").textContent=l.t||"";p.querySelector("p").textContent=l.x;p.querySelector("em").textContent="— "+fromName+" "+(l.h||"❤️");if(!l.t)p.querySelector("b").remove();return p}
function renderLetters(){
  const box=$("lt-box");box.replaceChildren();
  const me=lMe(),other=me==="sascha"?"Tien":"Sascha",myName=me==="sascha"?"Sascha":"Tien";
  const h=lEl("h2","gtitle","💌 Thư tình · Liebesbriefe");
  let taps=0,tt=0,lp=0;h.onclick=()=>{taps++;clearTimeout(tt);tt=setTimeout(()=>taps=0,1500);if(taps>=5){taps=0;openSascha()}};
  h.onpointerdown=()=>{lp=setTimeout(openSascha,1200)};h.onpointerup=h.onpointerleave=()=>clearTimeout(lp);
  box.append(h,lEl("p","note",me==="sascha"?"Briefe zwischen dir und Tien. Jeder Brief öffnet sich erst an seinem Tag.":"Thư giữa em và anh. Mỗi lá chỉ mở được vào đúng ngày 💛 · Briefe zwischen dir und Sascha"));
  // Schreiben
  const w=lEl("div","lwrite");w.append(lEl("b",null,"✍️ Viết thư · Brief schreiben"));
  const hs=lEl("div","lhearts");HEARTS.forEach(x=>{const b=lEl("button","lh"+(x===lHeart?" on":""),x);b.setAttribute("aria-label","Herz "+x);b.onclick=()=>{lHeart=x;store.set("tien.lheart",x);hs.querySelectorAll(".lh").forEach(y=>y.classList.toggle("on",y===b))};hs.append(b)});
  const dl=lEl("label","note");dl.style.margin="0";dl.textContent="📅 Ngày · Datum ";const d=lEl("input","field");d.type="date";d.value=isoToday();dl.append(d);
  const t=lEl("input","field");t.placeholder="Tiêu đề · Titel (tuỳ ý · optional)";t.autocomplete="off";t.maxLength=80;
  const x=lEl("textarea","field");x.rows=5;x.maxLength=4000;x.placeholder=me==="sascha"?"Dein Brief an Tien…":"Thư của em gửi anh… · Dein Brief an Sascha…";
  const dr=store.get("tien.ldraft",{t:"",x:""});t.value=dr.t;x.value=dr.x;const keep=()=>store.set("tien.ldraft",{t:t.value,x:x.value});t.oninput=x.oninput=keep;
  const sv=lEl("button","cta","💌 Lưu thư · Brief speichern"),hint=lEl("p","note");hint.style.margin="0";
  sv.onclick=async()=>{const L={id:Date.now().toString(36),d:d.value||isoToday(),t:t.value.trim(),x:x.value.trim(),h:lHeart};if(!L.x){hint.textContent="Viết gì đó đã nhé · Bitte erst etwas schreiben";x.focus();return}
    sv.disabled=true;if(lPair()){try{L.sid=await window.TTS.iPut("letter",{d:L.d,t:L.t,x:L.x,h:L.h})}catch(e){L.sync=0}}
    const M=store.get("tien.myletters",[]);M.push(L);store.set("tien.myletters",M);store.set("tien.ldraft",{t:"",x:""});
    hint.textContent=(L.h)+" Đã lưu · Gespeichert"+(lPair()?(L.sid?" · "+other+" sieht ihn "+(L.d>isoToday()?"am "+fmtD(L.d):"jetzt"):" · Senden später nochmal versuchen"):"");setTimeout(renderLetters,1400)};
  w.append(hs,dl,t,x,sv,hint);box.append(w);
  // Briefe vom Partner: aus dem Sascha-Bereich (auf diesem Handy) und gekoppelt übers Netz
  const opened=store.get("tien.lopen",[]);
  const fromOther=[...(me==="sascha"?[]:store.get("tien.letters",[]).map(l=>({...l,src:"local"}))),
    ...lRemote.filter(r=>r.sender!==me).map(r=>({id:"r"+r.id,...(r.meta||{}),o:opened.includes("r"+r.id),src:"remote"}))].filter(l=>l.d&&l.x).sort((a,b)=>a.d<b.d?1:-1);
  box.append(lEl("div","dsec","💌 Thư của "+(me==="sascha"?"Tien · Von Tien":"anh · Von Sascha")));
  if(!fromOther.length)box.append(lEl("p","empty-chat",me==="sascha"?"Noch keine Briefe von Tien":"Chưa có thư nào… anh đang viết đấy 💛 · Noch keine Briefe"));
  fromOther.forEach(l=>box.append(letterCard(l,other,()=>{if(l.src==="local"){const all=store.get("tien.letters",[]);const y=all.find(z=>z.id===l.id);if(y){y.o=Date.now();store.set("tien.letters",all)}}else{const o=store.get("tien.lopen",[]);o.push(l.id);store.set("tien.lopen",o)}})));
  // eigene Briefe
  const mine=store.get("tien.myletters",[]).slice().sort((a,b)=>a.d<b.d?1:-1);
  if(mine.length){box.append(lEl("div","dsec","📝 Thư em đã viết · Deine Briefe"));
    mine.forEach(l=>{const c=lEl("div","letter read");c.append(paper(l,myName));const del=lEl("button","chip","🗑");del.style.alignSelf="flex-end";
      del.onclick=async()=>{if(!del.dataset.ok){del.dataset.ok=1;del.textContent="Xoá? · Löschen?";return}
        if(l.sid&&lPair())await window.TTS.iDel(l.sid).catch(()=>{});store.set("tien.myletters",store.get("tien.myletters",[]).filter(y=>y.id!==l.id));renderLetters()};
      const wrap=lEl("div");wrap.style.cssText="display:flex;flex-direction:column;gap:6px";wrap.append(c,del);box.append(wrap)})}
}
async function syncLetters(){if(!lPair()||!window.TTS)return;try{const L=await window.TTS.iList("letter");const before=JSON.stringify(lRemote);lRemote=L;if(JSON.stringify(L)!==before&&!$("view-letters").hidden)renderLetters();letterDot()}catch(e){}}
// Versteckter Sascha-Bereich: 5× auf die Überschrift tippen oder lange drücken, dann PIN
function openSascha(){const s=$("sa");s.hidden=false;const pin=store.get("tien.spin","");$("sa-pin").value="";$("sa-edit").hidden=true;$("sa-lock").hidden=false;
  $("sa-msg").textContent=pin?"PIN eingeben":"Neue PIN festlegen (4 Ziffern). Tien kennt sie nicht.";}
$("sa-ok").onclick=()=>{const v=$("sa-pin").value.trim(),pin=store.get("tien.spin","");
  if(!/^\d{4}$/.test(v)){$("sa-msg").textContent="Bitte 4 Ziffern";return}
  if(!pin) store.set("tien.spin",v); else if(v!==pin){$("sa-msg").textContent="Falsche PIN";return}
  $("sa-lock").hidden=true;$("sa-edit").hidden=false;$("sa-d").value=isoToday();saList()};
function saList(){const ul=$("sa-list");ul.replaceChildren();store.get("tien.letters",[]).slice().sort((a,b)=>a.d<b.d?-1:1).forEach(l=>{
  const r=document.createElement("div");r.className="sarow";r.innerHTML=`<span></span><button class="chip">🗑</button>`;r.querySelector("span").textContent=fmtD(l.d)+" · "+(l.t||l.x.slice(0,30))+(l.o?" ✓ gelesen":"");
  r.querySelector("button").onclick=()=>{store.set("tien.letters",store.get("tien.letters",[]).filter(y=>y.id!==l.id));saList();renderLetters();letterDot()};ul.append(r)})}
$("sa-save").onclick=()=>{const d=$("sa-d").value,t=$("sa-t").value.trim(),x=$("sa-x").value.trim();if(!d||!x){$("sa-hint").textContent="Datum und Text fehlen";return}
  const all=store.get("tien.letters",[]);all.push({id:Date.now().toString(36),d,t,x,h:lHeart});store.set("tien.letters",all);$("sa-t").value="";$("sa-x").value="";$("sa-hint").textContent="Gespeichert 💌 Öffnet sich am "+fmtD(d);saList();renderLetters();letterDot()};
$("sa-close").onclick=()=>{$("sa").hidden=true};
$("tab-letters").addEventListener("click",()=>{requestAnimationFrame(renderLetters);syncLetters()});
letterDot();setTimeout(syncLetters,2500);document.addEventListener("visibilitychange",()=>{if(!document.hidden)syncLetters()});

// ---------- Duell: Tien (Deutsch) gegen Sascha (Vietnamesisch) auf einem Handy ----------
const stripVi=t=>String(t||"").toLowerCase().replace(/đ/g,"d").normalize("NFD").replace(/[̀-ͯ]/g,"");
function duelPct(a,t,lang){const p=matchPct(a,t);return lang==="vi"?Math.max(p,Math.round(.8*matchPct(stripVi(a),stripVi(t)))):p}
function wkAvg(m){const all=store.get("tien.scores",{})[m]||[],w=wkStart(Date.now()),x=all.filter(s=>s.ts>=w);return x.length?{a:Math.round(x.reduce((q,s)=>q+s.p,0)/x.length),n:x.length}:{a:0,n:0}}
function renderDuel(){const box=$("du-box");box.replaceChildren();const tot=store.get("tien.duels",{t:0,s:0});
  const de=wkAvg("de"),en=wkAvg("en"),vi=wkAvg("vi"),tn=de.n+en.n,ta=tn?Math.round((de.a*de.n+en.a*en.n)/tn):0;
  box.innerHTML=`<h2 class="gtitle">⚔️ Đấu · Duell</h2><p class="note" style="margin:0">Tien học tiếng Đức, Sascha học tiếng Việt. Ai giỏi hơn? · Wer lernt besser?</p>
  <div class="vs"><div class="pl ${ta>vi.a?"lead":""}"><span>🌸</span><b>Tien</b><em>${ta}%</em><small>Tuần này · ${tn} câu</small></div><i>VS</i><div class="pl ${vi.a>ta?"lead":""}"><span>💪</span><b>Sascha</b><em>${vi.a}%</em><small>Diese Woche · ${vi.n} Sätze</small></div></div>
  <div class="vs small"><div class="pl"><b>🏆 ${tot.t}</b><small>Tien thắng</small></div><i>Duelle</i><div class="pl"><b>🏆 ${tot.s}</b><small>Sascha gewinnt</small></div></div>
  <button class="cta" id="du-go">⚔️ Bắt đầu đấu · Duell starten (5 Runden)</button>`;
  $("du-go").onclick=duelStart}
function duelPick(lang){const keep=lMode;lMode=lang;const L=vocabList();lMode=keep;return L[Math.floor(Math.random()*L.length)]}
function duelStart(){const st={r:1,turn:"t",t:0,s:0,log:[]};duelTurn(st)}
function duelTurn(st){const box=$("du-box");box.replaceChildren();const isT=st.turn==="t",lang=isT?"de":"vi",w=duelPick(lang);
  const c=document.createElement("div");c.className="vcard";
  c.innerHTML=`<small>Runde ${st.r}/5 · 🌸 Tien ${st.t} : ${st.s} Sascha 💪</small><div class="duwho">${isT?"🌸 Lượt của Tien · Tien ist dran":"💪 Sascha ist dran · Lượt của Sascha"}</div><b class="vm"></b><small>${isT?"Nói hoặc viết bằng tiếng Đức · Auf Deutsch":"Auf Vietnamesisch sagen oder schreiben"}</small><div class="vres"></div>`;
  c.querySelector(".vm").textContent=w.m;
  const row=document.createElement("div");row.className="lcomp";
  row.innerHTML=`<button class="micdot" aria-label="Sprechen"><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><input class="field" autocomplete="off" placeholder="${isT?"Antwort…":"Trả lời…"}"><button class="cta" style="padding:10px 16px">➤</button>`;
  const [mic,inp,send]=row.children;let done=false;
  const check=()=>{if(done)return;const v=inp.value.trim();if(!v){inp.focus();return}done=true;const p=duelPct(v,w.w,lang);
    if(isT)st.t+=p;else st.s+=p;saveScore(lang,p);
    const rb=c.querySelector(".vres");rb.append(ring(p,60));const t=document.createElement("div");t.className="vsol";t.innerHTML="<b></b><i></i>";t.querySelector("b").textContent=w.w;t.querySelector("i").textContent=w.p?"🗣 "+w.p:"";rb.append(t);
    speakQueue([{t:w.w,lang}]);
    const nx=document.createElement("button");nx.className="cta";nx.textContent="Weiter ➜";nx.onclick=()=>{if(isT){st.turn="s"}else{st.turn="t";st.r++}if(st.r>5)duelEnd(st);else duelTurn(st)};c.append(nx)};
  send.onclick=check;inp.onkeydown=e=>{if(e.key==="Enter")check()};
  mic.onclick=()=>listen(lang,mic,inp,check,()=>{},null,{target:w.w,silence:1400});
  box.append(c,row)}
function duelEnd(st){const tot=store.get("tien.duels",{t:0,s:0}),tw=st.t>st.s,sw=st.s>st.t;if(tw)tot.t++;if(sw)tot.s++;store.set("tien.duels",tot);
  const box=$("du-box");box.replaceChildren();const c=document.createElement("div");c.className="vcard";
  c.innerHTML=`<small>Kết quả · Ergebnis</small><b class="vm">${tw?"🌸 Tien thắng! 🎉":sw?"💪 Sascha gewinnt!":"🤝 Hòa · Unentschieden"}</b><div class="vs"><div class="pl ${tw?"lead":""}"><b>Tien</b><em>${Math.round(st.t/5)}%</em></div><i>:</i><div class="pl ${sw?"lead":""}"><b>Sascha</b><em>${Math.round(st.s/5)}%</em></div></div>`;
  const a=document.createElement("button");a.className="cta";a.textContent="Nochmal · Đấu lại";a.onclick=duelStart;
  const b=document.createElement("button");b.className="chip";b.textContent="‹ Übersicht";b.onclick=renderDuel;box.append(c,a,b);
  if(tw)speakQueue([{t:"Em thắng rồi! Giỏi quá!",lang:"vi"}]);checkBadges()}
document.querySelectorAll('[data-go="duel"]').forEach(b=>b.addEventListener("click",()=>requestAnimationFrame(renderDuel)));
setTimeout(checkBadges,1500);
// ---------- 11. Reiter: echter Chat Tien <-> Sascha (Supabase, nur mit geheimem Raum-Code) ----------
const SB_URL="https://ornwndjujpkiqihlknmt.supabase.co", SB_KEY="sb_publishable_El7s4sQ-kDB9nJucOn1wrg_YMTX7wzU";
async function sbRpc(fn,args){const r=await fetch(SB_URL+"/rest/v1/rpc/"+fn,{method:"POST",headers:{"Content-Type":"application/json",apikey:SB_KEY,Authorization:"Bearer "+SB_KEY},body:JSON.stringify(args)});
  if(!r.ok) throw {code:r.status===429?"rate_limited":"upstream"}; return r.json()}
let pPending="", pair=store.get("tien.pair",null), pMsgs=store.get("tien.pchat",[]), pTimer=0, pBusy=false;
const pLastId=()=>pMsgs.length?pMsgs[pMsgs.length-1].id:0;
const pRead=()=>pair&&pair.me==="sascha"?"de":"vi";
const pMyLang=()=>store.get("tien.plang",pair&&pair.me==="sascha"?"de":"vi");
function pCode(){const a="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",b=new Uint8Array(24);crypto.getRandomValues(b);return [...b].map(x=>a[x%a.length]).join("").match(/.{4}/g).join("-")}
async function pPoll(){if(!pair||pBusy)return;pBusy=true;
  try{const L=await sbRpc("chat_list",{p_room:pair.room,p_after:pLastId()});
    if(L.length){pMsgs=pMsgs.concat(L).slice(-300);store.set("tien.pchat",pMsgs);
      const v=$("view-pair");if(v&&!v.hidden){pRender();const nw=L.filter(m=>m.sender!==pair.me);if(nw.length&&store.get("tien.autospeak",true))speakQueue(nw.map(m=>({t:m.lang===pRead()?m.body:(m.tr||m.body),lang:m.lang===pRead()?m.lang:(m.tr_lang||m.lang)})))}
      else if(L.some(m=>m.sender!==pair.me)){store.set("tien.punseen",true);pDot()}}
    const st=$("p-status");if(st)st.textContent="🟢 verbunden";
  }catch(e){const st=$("p-status");if(st)st.textContent="⚪ offline – versuche weiter…"}
  pBusy=false}
function pDot(){const b=$("tab-pair");if(b)b.classList.toggle("dot",!!store.get("tien.punseen",false))}
function pSchedule(){clearTimeout(pTimer);if(!pair)return;const v=$("view-pair"),on=v&&!v.hidden;
  pTimer=setTimeout(async()=>{if(document.visibilityState==="visible")await pPoll();pSchedule()},on?3500:20000)}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"){pPoll();pSchedule()}});
function pBubble(m){const mine=m.sender===pair.me,rl=pRead();const d=document.createElement("div");d.className="bub "+(mine?"tien":"teach");
  const main=m.lang===rl?m.body:(m.tr||m.body),mainL=m.lang===rl?m.lang:(m.tr_lang||m.lang),sub=m.lang===rl?(m.tr||""):m.body;
  const who=document.createElement("div");who.className="who";const t=new Date(m.created_at);who.textContent=(m.sender==="tien"?"🌸 Tien":"💪 Sascha")+" · "+t.getHours()+":"+String(t.getMinutes()).padStart(2,"0");
  const a=document.createElement("div");a.className="tr";a.textContent=main;d.append(who,a);
  if(sub&&sub!==main){const b=document.createElement("div");b.className="orig";b.textContent=sub;d.append(b)}
  const say=document.createElement("button");say.className="say";say.setAttribute("aria-label","Vorlesen");say.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>';
  say.onclick=()=>speakQueue([{t:main,lang:mainL}]);d.append(say);return d}
function pRender(){const box=$("p-box");box.replaceChildren();
  const h=document.createElement("h2");h.className="gtitle";h.textContent="💞 Nhắn tin · Wir zwei";box.append(h);
  if(!pair){pSetup(box,pPending);return}
  const top=document.createElement("div");top.className="row";top.style.justifyContent="space-between";
  top.innerHTML=`<span class="note" style="margin:0" id="p-status">…</span>`;
  const ml=document.createElement("div");ml.className="vlang";ml.style.margin="0";
  (pair.me==="tien"?[["vi","🇻🇳 Em viết tiếng Việt"],["de","🇩🇪 Deutsch üben"]]:[["de","🇩🇪 Deutsch"],["vi","🇻🇳 Tiếng Việt üben"]]).forEach(([k,l])=>{const b=document.createElement("button");b.className="chip"+(pMyLang()===k?" on":"");b.textContent=l;b.onclick=()=>{store.set("tien.plang",k);pRender()};ml.append(b)});
  const chat=document.createElement("div");chat.className="chat";chat.id="p-chat";
  if(!pMsgs.length){const e=document.createElement("p");e.className="empty-chat";e.textContent=pair.me==="tien"?"Viết cho anh đi 💛 Tin nhắn sẽ tự dịch sang tiếng Đức.":"Schreib Tien etwas 💛 Es wird automatisch ins Vietnamesische übersetzt.";chat.append(e)}
  pMsgs.forEach(m=>chat.append(pBubble(m)));
  const row=document.createElement("div");row.className="lcomp";
  row.innerHTML=`<button class="micdot" aria-label="Sprechen"><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><input class="field" id="p-in" autocomplete="off" placeholder="${pair.me==="tien"?"Nhắn cho anh…":"Nachricht an Tien…"}"><button class="cta" style="padding:10px 16px">➤</button>`;
  const [mic,inp,send]=row.children;send.onclick=()=>pSend(inp);inp.onkeydown=e=>{if(e.key==="Enter")pSend(inp)};
  mic.onclick=()=>listen(pMyLang(),mic,inp,()=>pSend(inp),()=>{},null,{silence:1500});
  const set=document.createElement("button");set.className="chip";set.style.alignSelf="flex-end";set.textContent="⚙️ Code · Kopplung";set.onclick=()=>{const c=document.createElement("div");c.className="vcard";pCodeCard(c);box.insertBefore(c,chat)};
  box.append(top,ml,chat,set,row);store.set("tien.punseen",false);pDot();
  requestAnimationFrame(()=>chat.lastElementChild&&chat.lastElementChild.scrollIntoView({block:"end"}))}
function pCodeCard(c){c.innerHTML=`<small>Raum-Code · Mã phòng (geheim halten)</small><b class="pcode"></b><div class="row" style="gap:8px;flex-wrap:wrap;justify-content:center"><button class="chip" data-a="copy">📋 Kopieren</button><button class="chip" data-a="share">📤 Link teilen</button><button class="chip" data-a="out">🚪 Trennen</button></div>`;
  c.querySelector(".pcode").textContent=pair.room;
  const link=location.origin+"/#pair="+pair.room;
  c.querySelector('[data-a="copy"]').onclick=()=>{try{navigator.clipboard.writeText(pair.room).then(()=>toast("📋 Kopiert"),()=>toast("Kopieren ging nicht · Bitte Code abschreiben"))}catch(e){}};
  c.querySelector('[data-a="share"]').onclick=()=>{if(navigator.share)navigator.share({title:"Tien TalkApp",text:"Unser Chat 💞",url:link}).catch(()=>{});else{try{navigator.clipboard.writeText(link).then(()=>toast("📋 Link kopiert"),()=>toast("Kopieren ging nicht"))}catch(e){}}};
  c.querySelector('[data-a="out"]').onclick=()=>{pair=null;store.set("tien.pair",null);pMsgs=[];store.set("tien.pchat",[]);pRender()}}
function pSetup(box,code){
  const c=document.createElement("div");c.className="vcard";
  c.innerHTML=`<small>Chat thật giữa Tien và Sascha · Echter Chat zwischen euch</small><b>Ai đang dùng điện thoại này? · Wer benutzt dieses Handy?</b>
  <div class="row" style="gap:8px"><button class="chip on" data-me="tien">🌸 Tien</button><button class="chip" data-me="sascha">💪 Sascha</button></div>
  <button class="cta" data-a="new">✨ Neuen Chat starten · Tạo phòng mới</button>
  <small>oder Code vom anderen Handy eingeben · hoặc nhập mã</small>
  <div class="row" style="gap:8px;width:100%"><input class="field" style="flex:1;min-width:0;text-transform:uppercase" placeholder="XXXX-XXXX-…" autocomplete="off"><button class="cta" data-a="join">OK</button></div><p class="note warn" hidden></p>`;
  let me="tien";c.querySelectorAll("[data-me]").forEach(b=>b.onclick=()=>{me=b.dataset.me;c.querySelectorAll("[data-me]").forEach(x=>x.classList.toggle("on",x===b))});
  const inp=c.querySelector("input");if(code)inp.value=code;
  const go=room=>{pair={room,me};store.set("tien.pair",pair);store.set("tien.plang",me==="sascha"?"de":"vi");pMsgs=[];store.set("tien.pchat",[]);pRender();pPoll();pSchedule()};
  c.querySelector('[data-a="new"]').onclick=()=>{go(pCode());const k=document.createElement("div");k.className="vcard";pCodeCard(k);$("p-box").insertBefore(k,$("p-chat"))};
  c.querySelector('[data-a="join"]').onclick=()=>{const v=inp.value.trim().toUpperCase().replace(/\s+/g,"");if(v.replace(/-/g,"").length<20){const n=c.querySelector(".note");n.hidden=false;n.textContent="Code zu kurz · Mã quá ngắn";return}go(v)};
  box.append(c)}
async function pSend(inp){const v=inp.value.trim();if(!v||!pair)return;inp.value="";const from=pMyLang(),to=from==="vi"?"de":"vi";
  const chat=$("p-chat");const tmp=pBubble({sender:pair.me,body:v,lang:from,tr:"…",created_at:new Date().toISOString()});tmp.style.opacity=".6";chat.append(tmp);tmp.scrollIntoView({block:"end"});
  let tr=null;try{tr=await translate(v,from,to)}catch(e){}
  try{await sbRpc("chat_send",{p_room:pair.room,p_sender:pair.me,p_body:v,p_lang:from,p_tr:tr,p_tr_lang:tr?to:null});tmp.remove();await pPoll();pRender()}
  catch(e){tmp.style.opacity="1";const n=document.createElement("small");n.className="note warn";n.textContent="⚠ "+errText(e);tmp.append(n);inp.value=v}}
$("tab-pair").addEventListener("click",()=>requestAnimationFrame(()=>{pRender();pPoll();pSchedule()}));
{const m=location.hash.match(/^#pair=([A-Z0-9-]{20,80})$/);if(m&&!pair){history.replaceState(null,"",location.pathname);pPending=m[1];setTimeout(()=>goView("pair"),300)}}
pDot();if(pair){pPoll();pSchedule()}
const savedView=["learn","vocab","duel"].includes(store.get("tien.view","home"))?"home":store.get("tien.view","home");
const tb=document.querySelector(`.tabbar button[data-view="${savedView}"]`); if(tb) tb.click();
renderPair(); renderChat(); setStatus(); setupMic(); loadPackFromCache();
if(!appCode) $("settings").hidden=false;
// Updates automatisch holen: beim Öffnen und bei jeder Rückkehr in die App nach neuer Version schauen, dann einmal neu laden.
if("serviceWorker" in navigator){
  const hadCtrl=!!navigator.serviceWorker.controller; let reloaded=false;
  // Neue Version nicht mitten im Lernen laden (das brach Sprechen/Lektionen ab): erst neu laden, wenn die App im Hintergrund ist
  // oder 3 Minuten lang nichts passiert (keine Eingabe, kein Vorlesen, kein Mikrofon).
  let pend=false, lastAct=Date.now();
  ["pointerdown","keydown"].forEach(t=>document.addEventListener(t,()=>{lastAct=Date.now()},{capture:true,passive:true}));
  const busy=()=>(typeof lis!=="undefined"&&lis)||(window.speechSynthesis&&speechSynthesis.speaking)||Date.now()-lastAct<180000;
  const doReload=()=>{if(reloaded)return;reloaded=true;location.reload()};
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!hadCtrl||reloaded)return;pend=true;if(document.visibilityState==="hidden"||!busy())doReload()});
  document.addEventListener("visibilitychange",()=>{if(pend&&document.visibilityState==="hidden")doReload()});
  setInterval(()=>{if(pend&&!busy())doReload()},15000);
  navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(reg=>{
    const check=()=>reg.update().catch(()=>{});
    document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")check()});
    setInterval(check,30*60*1000);
  }).catch(()=>{});
}
// Schnittstelle für explore.js (Entdecken-Reiter)
function addWords(lang,items,g){const keep=lMode;lMode=lang;const L=vocabList();lMode=keep;let n=0;
  items.forEach(x=>{if(!x.w||!x.m)return;if(L.some(y=>normW(y.w).join(" ")===normW(x.w).join(" ")))return;L.push({w:x.w,p:x.p||"",m:x.m,g:g||"",n:0,ok:0,ts:Date.now(),ex:x.ex,exp:x.exp,exm:x.exm});n++});
  store.set("tien.vocab."+lang,L.slice(-1000));return n}
window.TT={hero:Hero,sv:()=>SV,lMode:()=>lMode,tStats,$,store,speak,speakQueue,translate,listen,errText,showBig,matchPct,sbRpc,addWords,getPair:()=>pair,appCode:()=>appCode,checkBadges,markDay,toast,startLesson,renderStreak,
  vocab:l=>{const k=lMode;lMode=l;try{return vocabList()}finally{lMode=k}}};
if("speechSynthesis" in window){speechSynthesis.getVoices();}
})();
