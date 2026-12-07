// 14. Tages- und Wochen-Challenge: oben auf der Startseite, 5 kleine Aufgaben pro Tag, 3 Ziele pro Woche
(function(){
if(!window.TT) return;
const {$,store,speak,listen,matchPct}=TT;
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const dk=d=>d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
const today=()=>dk(new Date());
const wkStart=ts=>{const d=new Date(ts);d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d};
const wkKey=()=>dk(wkStart(Date.now()));
const FL={de:"🇩🇪",en:"🇬🇧"};
// gleicher Tag = gleiche Aufgaben (Zufall mit dem Datum als Startwert)
function rng(seed){let h=2166136261;for(const c of seed)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);h^=h>>>16;return(h>>>0)/4294967296}}
const pick=(L,n,r)=>{const a=L.slice(),o=[];while(a.length&&o.length<n)o.push(a.splice(Math.floor(r()*a.length),1)[0]);return o};

const TASKS=[
 ["speak","🗣","Nói","Sprechen","Đọc to 1 câu","1 Satz laut sagen"],
 ["write","✍️","Viết","Schreiben","Viết 3 từ","3 Wörter schreiben"],
 ["hear","👂","Nghe","Hören","Nghe và chọn 3 từ","3 Wörter hören und wählen"],
 ["build","🧱","Ghép câu","Satz bauen","Xếp từ thành câu","Wörter in die richtige Reihenfolge"],
 ["talk","💬","Nói chuyện","Mit Thầy Sascha","Trả lời Thầy 3 lần","3 Antworten beim Lehrer"]];
const XP_TASK=10, XP_DAY=30, XP_WEEK=150;

function state(){let s=store.get("tien.chal",null);if(!s||s.d!==today())s={d:today(),done:{}};return s}
const lang=()=>store.get("tien.chal.lang","de");
function talkToday(){const sc=store.get("tien.scores",{}),t0=new Date();t0.setHours(0,0,0,0);return[...(sc.de||[]),...(sc.en||[])].filter(x=>x.ts>=t0.getTime()).length}
function week(){const w0=wkStart(Date.now()).getTime(),sc=store.get("tien.scores",{});
  const days=store.get("tien.chal.days",[]).filter(k=>{const[y,m,d]=k.split("-").map(Number);return new Date(y,m-1,d).getTime()>=w0}).length;
  const talk=[...(sc.de||[]),...(sc.en||[])].filter(x=>x.ts>=w0).length;
  const learn=store.get("tien.days",[]).filter(k=>{const[y,m,d]=k.split("-").map(Number);return new Date(y,m-1,d).getTime()>=w0}).length;
  return [["🎯","Thử thách ngày","Tages-Challenges",days,5],["💬","Câu với Thầy","Sätze mit dem Lehrer",talk,30],["🔥","Ngày học","Lerntage",learn,6]]}
function addXp(n){store.set("tien.chal.xp",store.get("tien.chal.xp",0)+n)}
function finish(id){const s=state();if(s.done[id])return;s.done[id]=1;store.set("tien.chal",s);addXp(XP_TASK);TT.markDay();
  TT.toast("✅ +"+XP_TASK+" XP · "+TASKS.find(t=>t[0]===id)[3]);
  if(TASKS.every(t=>s.done[t[0]])){const D=store.get("tien.chal.days",[]);if(!D.includes(today())){D.push(today());store.set("tien.chal.days",D.slice(-400));addXp(XP_DAY);TT.toast("🎉 Thử thách hôm nay xong! +"+XP_DAY+" XP · Tages-Challenge geschafft!");confetti();dispatchEvent(new CustomEvent("tt-challenge",{detail:{type:"day",key:today()}}))}}
  checkWeek();TT.checkBadges();renderCard()}
function checkWeek(){const W=store.get("tien.chal.weeks",[]);if(W.includes(wkKey()))return;
  if(week().every(g=>g[3]>=g[4])){W.push(wkKey());store.set("tien.chal.weeks",W.slice(-100));addXp(XP_WEEK);TT.toast("🏅 Thử thách tuần xong! +"+XP_WEEK+" XP · Wochen-Challenge geschafft!");confetti();dispatchEvent(new CustomEvent("tt-challenge",{detail:{type:"week",key:wkKey()}}))}}
function syncTalk(){const s=state();if(!s.done.talk&&talkToday()>=3)finish("talk");else checkWeek()}

function confetti(){const c=el("div","dconf");for(let i=0;i<40;i++){const p=el("i");p.style.left=Math.random()*100+"%";p.style.animationDelay=Math.random()*.6+"s";p.style.background=["#D9A646","#E2675A","#6FD39B","#F4EADA"][i%4];c.append(p)}document.body.append(c);setTimeout(()=>c.remove(),2600)}

// ---------- Karte oben auf der Startseite ----------
function renderCard(){const c=$("h-chal");if(!c)return;const s=state(),n=TASKS.filter(t=>s.done[t[0]]).length,W=week(),wn=W.filter(g=>g[3]>=g[4]).length,wdone=store.get("tien.chal.weeks",[]).includes(wkKey());
  const left=7-((new Date().getDay()+6)%7);
  c.innerHTML=`<div class="dch-row"><span class="dch-ic">🎯</span><div class="dch-tx"><b>Thử thách hôm nay</b><small>Tages-Challenge · ${n}/5</small></div><div class="dch-dots">${TASKS.map(t=>`<i class="${s.done[t[0]]?"on":""}">${t[1]}</i>`).join("")}</div></div>
  <div class="dch-bar"><i style="width:${n*20}%"></i></div>
  <div class="dch-row"><span class="dch-ic">🏅</span><div class="dch-tx"><b>Thử thách tuần</b><small>Wochen-Challenge · ${wdone?"✓ geschafft":wn+"/3 Ziele · "+(left===1?"heute letzter Tag":"noch "+left+" Tage")}</small></div></div>
  <div class="dch-bar wk"><i style="width:${wdone?100:Math.round(100*W.reduce((a,g)=>a+Math.min(1,g[3]/g[4]),0)/3)}%"></i></div>`;
  c.classList.toggle("all",n===5)}

// ---------- Challenge-Seite ----------
const box=()=>$("dc-box");
function render(){syncTalk();const b=box();b.replaceChildren();const s=state(),L=lang();
  const top=el("div","dtop");const h=el("h2","gtitle","🎯 Thử thách · Challenges");top.append(h);b.append(top);
  const lg=el("div","row");lg.style.gap="8px";[["de","🇩🇪 Đức · Deutsch"],["en","🇬🇧 Anh · Englisch"]].forEach(([k,t])=>{const x=el("button","chip"+(L===k?" on":""),t);x.onclick=()=>{store.set("tien.chal.lang",k);render()};lg.append(x)});b.append(lg);
  b.append(el("div","dsec","☀️ Hôm nay · Heute"));
  TASKS.forEach(t=>{const done=!!s.done[t[0]],r=el("button","dtask"+(done?" ok":""));
    r.innerHTML=`<span class="em">${t[1]}</span><span class="tx"><b></b><small></small></span><span class="st">${done?"✓":"+"+XP_TASK}</span>`;
    r.querySelector("b").textContent=t[2]+" · "+t[3];r.querySelector("small").textContent=t[4]+" · "+t[5];
    r.onclick=()=>run(t[0]);b.append(r)});
  const n=TASKS.filter(t=>s.done[t[0]]).length;
  b.append(el("p","note",n===5?"🎉 Xong hết rồi! Mai có thử thách mới. · Alles geschafft! Morgen gibt es neue Aufgaben.":"Làm hết 5 việc được thêm +"+XP_DAY+" XP · Alle 5 geschafft: +"+XP_DAY+" XP extra"));
  b.append(el("div","dsec","📅 Tuần này · Diese Woche"));
  const wdone=store.get("tien.chal.weeks",[]).includes(wkKey());
  week().forEach(([em,vi,de,v,g])=>{const r=el("div","dgoal"+(v>=g?" ok":""));r.innerHTML=`<div class="dgt"><span>${em}</span><b></b><em>${Math.min(v,g)}/${g}</em></div><div class="dch-bar wk"><i style="width:${Math.min(100,Math.round(100*v/g))}%"></i></div>`;r.querySelector("b").textContent=vi+" · "+de;b.append(r)});
  b.append(el("p","note",wdone?"🏅 Tuần này em đã xong! · Wochen-Challenge geschafft!":"Đạt cả 3 mục tiêu được +"+XP_WEEK+" XP và huy hiệu 🏅 · Alle 3 Ziele: +"+XP_WEEK+" XP und ein Abzeichen"));
  const bk=el("button","chip","‹ Trang chủ · Start");bk.onclick=goHome;b.append(bk);renderCard()}
function goHome(){const t=document.querySelector('.tabbar button[data-view="home"]');if(t)t.click()}
function head(t){const b=box();b.replaceChildren();const bk=el("button","chip","‹ Thử thách · Challenges");bk.onclick=render;const h=el("h2","gtitle",t[1]+" "+t[2]+" · "+t[3]);b.append(bk,h);return b}
const src=withEx=>{const P=window.TTL?TTL.pool(lang(),withEx):[];return P.length>=4?P:TT.vocab(lang())};
function words(n,withEx){const L=src(withEx).filter(x=>x.w&&x.m&&(!withEx||(x.ex&&x.ex.split(/\s+/).length>=3&&x.ex.split(/\s+/).length<=9)));
  return pick(L,n,rng(today()+lang()+(withEx?"x":"w")))}
function doneBox(b,id){const d=el("div","ddone");d.innerHTML=`<b>🎉 Giỏi lắm! · Super!</b><small>+${XP_TASK} XP</small>`;const n=el("button","cta","Tiếp · Weiter ➜");n.onclick=render;d.append(n);b.append(d);finish(id)}
function run(id){const t=TASKS.find(x=>x[0]===id);if(id==="talk"){if(state().done.talk){render();return}TT.startLesson(lang());return}
  ({speak:runSpeak,write:runWrite,hear:runHear,build:runBuild})[id](t)}

// Sprechen: einen Beispielsatz laut sagen, ab 80 % geschafft
function runSpeak(t){const b=head(t),w=words(1,true)[0];if(!w){b.append(el("p","note","Keine Sätze da."));return}
  const c=el("div","dcard");const q=el("q","dbig",w.ex);c.append(q);if(w.exp)c.append(el("i","dpron","🗣 "+w.exp));c.append(el("small","dmean",w.exm||""));
  const hb=el("button","chip","🔊 Nghe · Anhören");hb.onclick=()=>speak(w.ex,lang());c.append(hb);b.append(c);
  const row=el("div","dmic"),mic=el("button","micdot");mic.innerHTML='<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  const f=el("input","field");f.placeholder="Nói hoặc viết… · Sprechen oder tippen…";const ck=el("button","cta","✓");row.append(mic,f,ck);b.append(row);
  const msg=el("p","note","Nhấn micro và đọc câu · Mikrofon antippen und den Satz sagen"),res=el("div","dres");b.append(msg,res);let ok=false;
  const check=()=>{if(ok)return;const p=matchPct(f.value,w.ex);res.textContent=(p>=80?"✅ ":"🔁 ")+p+"%";res.className="dres "+(p>=80?"good":"bad");if(p>=80){ok=true;doneBox(b,"speak")}else msg.textContent="Gần được rồi, thử lại nhé · Fast! Nochmal (ab 80 %)"};
  mic.onclick=()=>{f.value="";listen(lang(),mic,f,check,x=>{msg.textContent=x},v=>{if(v==null)return;const p=matchPct(v,w.ex);res.textContent=p+"%";return p>=80},{target:w.ex})};
  ck.onclick=check;f.onkeydown=e=>{if(e.key==="Enter")check()};setTimeout(()=>speak(w.ex,lang()),300)}

// Schreiben: vietnamesische Bedeutung → Wort tippen, 3 Wörter
function runWrite(t){const b=head(t),W=words(3,false);let i=0;const c=el("div","dcard");b.append(c);
  const step=()=>{c.replaceChildren();if(i>=W.length){doneBox(b,"write");return}const w=W[i];
    c.append(el("small","dmean",(i+1)+"/3 · Viết bằng tiếng "+(lang()==="de"?"Đức":"Anh")+" · "+FL[lang()]),el("b","dbig",w.m));
    const f=el("input","field");f.autocapitalize="off";f.autocomplete="off";f.spellcheck=false;f.placeholder="Viết ở đây… · Hier schreiben…";
    const row=el("div","row");row.style.gap="8px";const hi=el("button","chip","💡 Gợi ý · Tipp"),hr=el("button","chip","🔊"),ck=el("button","cta","✓");row.append(hi,hr,ck);
    const res=el("div","dres");c.append(f,row,res);let tips=0;
    hi.onclick=()=>{tips++;res.className="dres";res.textContent=w.w.slice(0,Math.min(w.w.length,tips*2))+"…"};hr.onclick=()=>speak(w.w,lang());
    const check=()=>{const p=matchPct(f.value,w.w);if(p>=85){res.className="dres good";res.textContent="✅ "+w.w+(w.p?"  ·  🗣 "+w.p:"");speak(w.w,lang());ck.disabled=true;i++;setTimeout(step,1300)}else{res.className="dres bad";res.textContent="🔁 "+p+"% · Thử lại · Nochmal"}};
    ck.onclick=check;f.onkeydown=e=>{if(e.key==="Enter")check()};setTimeout(()=>f.focus(),50)};step()}

// Hören: Wort hören, aus 4 Wörtern das richtige wählen, 3 richtige
function runHear(t){const b=head(t),L=src(false).filter(x=>x.w&&x.m),r=rng(today()+lang()+"h"),Q=pick(L,12,r);let i=0,ok=0;const c=el("div","dcard");b.append(c);
  const step=()=>{c.replaceChildren();if(ok>=3||i>=Q.length){doneBox(b,"hear");return}const w=Q[i++];
    const opts=pick(L.filter(x=>x.w!==w.w),3,r).concat([w]).sort(()=>r()-.5);
    c.append(el("small","dmean","✓ "+ok+"/3 · Nghe và chọn · Hören und wählen"));
    const pl=el("button","dplay","🔊");pl.onclick=()=>speak(w.w,lang());c.append(pl);
    const g=el("div","dopts");opts.forEach(o=>{const x=el("button","chip");x.innerHTML="<b></b><small></small>";x.querySelector("b").textContent=o.w;x.querySelector("small").textContent=o.m;
      x.onclick=()=>{g.querySelectorAll("button").forEach(y=>y.disabled=true);if(o===w){x.classList.add("good");ok++}else{x.classList.add("bad");[...g.children][opts.indexOf(w)].classList.add("good")}setTimeout(step,1100)};g.append(x)});
    c.append(g);setTimeout(()=>speak(w.w,lang()),250)};step()}

// Satz bauen: Wörter antippen in der richtigen Reihenfolge, 2 Sätze
function runBuild(t){const b=head(t),S=words(2,true);let i=0;const c=el("div","dcard");b.append(c);
  if(!S.length){c.append(el("p","note","Keine Sätze da."));return}
  const step=()=>{c.replaceChildren();if(i>=S.length){doneBox(b,"build");return}const w=S[i],tok=w.ex.split(/\s+/),r=rng(today()+w.ex);
    let mix=tok.map((x,k)=>({x,k}));for(let n=0;n<5&&mix.every((m,k)=>m.k===k);n++)mix.sort(()=>r()-.5);
    c.append(el("small","dmean",(i+1)+"/2 · "+(w.exm||"")));
    const out=el("div","dline");const pool=el("div","dpool");let at=0;
    mix.forEach(m=>{const x=el("button","chip",m.x);x.onclick=()=>{if(tok[at]===m.x){x.disabled=true;x.classList.add("used");out.append(el("span","dw",m.x));at++;
        if(at===tok.length){speak(w.ex,lang());i++;setTimeout(step,1400)}}else{x.classList.remove("shake");void x.offsetWidth;x.classList.add("shake")}};pool.append(x)});
    const hr=el("button","chip","🔊 Nghe · Anhören");hr.onclick=()=>speak(w.ex,lang());
    c.append(out,pool,hr)};step()}

const card=$("h-chal");if(card)card.onclick=()=>{const v=document.getElementById("view-daily");if(!v)return;document.querySelectorAll(".tabbar button").forEach(x=>x.setAttribute("aria-selected","false"));document.querySelectorAll(".view").forEach(x=>x.hidden=x!==v);window.scrollTo(0,0);render()};
document.getElementById("tab-home")?.addEventListener("click",()=>setTimeout(()=>{syncTalk();renderCard()},50));
document.addEventListener("visibilitychange",()=>{if(!document.hidden){syncTalk();renderCard()}});
syncTalk();renderCard();
window.TTD={render,renderCard,tick:id=>{if(TASKS.some(t=>t[0]===id))finish(id)}};
})();
