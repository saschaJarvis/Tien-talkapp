// 17. Lernstatistik ganz oben auf der Startseite (v103), auf beiden Handys (Tien und Sascha).
// Balken für Tag (Stunden), Woche, Monat, Jahr. Zeit in Std / Min / Sek. Ziel geschafft = goldener Balken mit Stern und Feuerwerk.
// Daten: Server (/api/study, alle Geräte von Tien zusammen) + auf Tiens Handy die eigenen, live mitlaufenden Sekunden (study.js).
(function(){
if(!window.TT) return;
const {$,store}=TT;
const box=$("h-stats"); if(!box) return;
const pad=n=>String(n).padStart(2,"0");
const dk=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const pd=k=>{const p=k.split("-");return new Date(+p[0],+p[1]-1,+p[2],12)};
const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const LEARNS={learn:1,vocab:1,levels:1,daily:1,grammar:1,write:1,story:1,duel:1,phrases:1,plan:1,"3d":1,home:1,old:1};
const NAMES={learn:"Lehrer",vocab:"Vokabeln",levels:"Lernstufen",daily:"Challenge",grammar:"Grammatik",write:"Schreiben",story:"Erzählungen",duel:"Duell",phrases:"Sätze",plan:"Tagesplan","3d":"3D-Sascha",home:"Startseite",old:"Lernen"};
const WD=["Mo","Di","Mi","Do","Fr","Sa","So"], MO=["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"];
const GOALS=[10,15,20,30,45,60];
const isSascha=()=>{const p=store.get("tien.pair",null);return store.get("tien.notme",false)===true||!!(p&&p.me==="sascha")};
const goalMin=()=>{const g=+store.get("tien.goal.min",20);return GOALS.includes(g)?g:20};
const fmt=s=>{s=Math.max(0,Math.round(s||0));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return{h,m,x}};
const short=s=>{const t=fmt(s);return t.h?t.h+" Std"+(t.m?" "+t.m+" Min":""):t.m?t.m+" Min"+(t.x?" "+t.x+" Sek":""):t.x+" Sek"};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

let srv=store.get("tien.stats.srv",null), loading=false;
let mode=store.get("tien.stats.mode","w"), off=0, sel=-1;

// ---------- Daten ----------
async function load(){const code=TT.appCode();if(!code||loading||navigator.onLine===false)return;loading=true;
  try{const r=await fetch("/api/study?days=400",{headers:{"x-app-code":code}});const j=await r.json().catch(()=>null);
    if(j&&j.ok){const days={};j.days.forEach(d=>{days[d.d]={learn:d.learn||0,h:d.h||null,s:d.s||{},ll:d.ll||0,ss:d.ss||0,l:d.l||0,tz:d.lltz!=null?d.lltz:d.tz}});srv={days,at:Date.now()};store.set("tien.stats.srv",srv)}}
  catch(e){}loading=false}
function local(){if(isSascha())return {};const S=store.get("tien.study2",{}),out={};
  Object.keys(S).forEach(k=>{if(k[0]==="_")return;const x=S[k]||{},s=x.s||{};let l=0;Object.keys(s).forEach(z=>{if(LEARNS[z])l+=s[z]});out[k]={learn:l,h:x.h||null,s,ll:x.ll||0,ss:x.ss||0,l:x.l||0,tz:new Date().getTimezoneOffset()}});
  const t=dk(new Date()),p=window.STUDY&&STUDY.pending?STUDY.pending():0;
  if(p){out[t]=out[t]||{learn:0,h:null,s:{}};out[t]={...out[t],learn:out[t].learn+p,live:p}}
  return out}
let L={};
function day(k){const a=srv&&srv.days[k],b=L[k];if(!a&&!b)return {learn:0,h:null,s:{}};if(!a)return b;if(!b)return a;return b.learn>=a.learn?{...b,h:b.h||a.h}:{...a,h:a.h||b.h}}

// wann zuletzt gelernt (genaue Sekunde). Ältere Tage ohne "ll": letzte Aktivität des Tages.
function lastLearned(){let best=0,ss=0;const take=(o)=>{if(!o||!o.learn)return;const t=o.ll||o.l||0;if(t>best){best=t;ss=o.ll?o.ss||0:0}};
  if(srv)Object.values(srv.days).forEach(take);Object.values(L).forEach(take);
  const ls=!isSascha()&&window.STUDY&&STUDY.lastLearn?STUDY.lastLearn():0;if(ls&&ls>=best){best=ls;ss=STUDY.session()}
  return best?{t:best,ss}:null}
// Live-Status (v111, live.js): nur auf Saschas Handy, wenn Tien die App gerade offen hat
const LNAMES={...NAMES,home:"Startseite",translate:"Übersetzer",convo:"Gespräch",photo:"Foto übersetzen",pair:"Chat mit dir",letters:"Liebesbriefe",explore:"Entdecken",care:"Anweisungen",settings:"Einstellungen",love:"Anh & em",cal:"Kalender",calendar:"Kalender"};
const LACTS={type:"⌨️ tippt",talk:"🎤 spricht",tap:"👆 tippt an",listen:"🔊 hört zu",idle:"💤 nur Bildschirm an"};
function liveText(){if(!isSascha()||!window.LIVE)return "";const x=LIVE.now();if(!x)return "";
  return '<span class="sx-live">🟢 <b>Tien ist gerade da</b>'+(x.sec?" · "+esc(LNAMES[x.sec]||x.sec):"")+(LACTS[x.act]?" · <b>"+LACTS[x.act]+"</b>":"")+"</span><br>"}
function lastText(){return liveText()+lastText0()}
function lastText0(){const x=lastLearned(),who="Tien";if(!x)return "Zuletzt online: "+who+", noch nie";
  const d=new Date(x.t),k=dk(d),td=dk(new Date()),yd=dk(add(new Date(),-1));
  const tm=pad(d.getHours())+":"+pad(d.getMinutes())+":"+pad(d.getSeconds());
  const now=Date.now()-x.t<20000;
  const day=k===td?"":k===yd?"gestern ":WD[(d.getDay()+6)%7]+" "+d.getDate()+". "+MO[d.getMonth()]+" ";
  return (now?"🟢 ":"🕒 ")+"Zuletzt online: "+who+", <b>"+day+tm+"</b>"+(x.ss?"<br>"+(now?"lernt gerade seit ":"gelernt: ")+"<b>"+short(x.ss)+"</b>":"")}

// ---------- Zeitraum ----------
function monday(d){const x=new Date(d.getFullYear(),d.getMonth(),d.getDate(),12);return add(x,-((x.getDay()+6)%7))}
function model(){L=local();const now=new Date(),G=goalMin()*60,today=dk(now);let bars=[],title="",sub="",total=0,goal=G,unitGoal=G,days=0,dlearn=0;
  if(mode==="d"){const d=add(now,off),k=dk(d),x=day(k);total=x.learn;
    title=off===0?"Hôm nay · Heute":off===-1?"Hôm qua · Gestern":WD[(d.getDay()+6)%7]+", "+d.getDate()+". "+MO[d.getMonth()]+" "+d.getFullYear();
    const h=x.h||[],hs=h.reduce((a,v)=>a+(v||0),0);unitGoal=Math.max(600,G/2);
    for(let i=0;i<24;i++)bars.push({v:h[i]||0,lab:i%6===0?String(i):"",tip:pad(i)+":00–"+pad(i)+":59",now:off===0&&i===now.getHours(),hide:true});
    if(x.live&&off===0){bars[now.getHours()].v+=x.live}
    if(!hs&&total)sub="Stunden werden ab Version 103 gemessen";
    return {bars,title,sub,total,goal,unitGoal,key:"d:"+k,secs:x.s,dayMode:true,reached:total>=G,k}}
  if(mode==="w"){const m0=add(monday(now),off*7);for(let i=0;i<7;i++){const d=add(m0,i),k=dk(d),x=day(k),fut=k>today;bars.push({v:x.learn,k,lab:WD[i],tip:WD[i]+" "+d.getDate()+". "+MO[d.getMonth()],now:k===today,fut,goalKey:"d:"+k});total+=x.learn;if(x.learn>=60)days++}
    const e=add(m0,6);title=off===0?"Tuần này · Diese Woche":m0.getDate()+". "+MO[m0.getMonth()]+" – "+e.getDate()+". "+MO[e.getMonth()];goal=5*G;
    return {bars,title,total,goal,unitGoal:G,days,nd:7,key:"w:"+dk(m0),reached:total>=goal}}
  if(mode==="m"){const b=new Date(now.getFullYear(),now.getMonth()+off,1,12),n=new Date(b.getFullYear(),b.getMonth()+1,0).getDate();
    for(let i=1;i<=n;i++){const d=new Date(b.getFullYear(),b.getMonth(),i,12),k=dk(d),x=day(k),fut=k>today;bars.push({v:x.learn,k,lab:(i===1||i%5===0)?String(i):"",tip:WD[(d.getDay()+6)%7]+" "+i+". "+MO[b.getMonth()],now:k===today,fut,goalKey:"d:"+k});total+=x.learn;if(x.learn>=60)days++}
    title=(off===0?"Tháng này · ":"")+["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"][b.getMonth()]+" "+b.getFullYear();goal=20*G;
    return {bars,title,total,goal,unitGoal:G,days,nd:n,key:"m:"+b.getFullYear()+"-"+pad(b.getMonth()+1),reached:total>=goal}}
  const y=now.getFullYear()+off;
  for(let m=0;m<12;m++){const n=new Date(y,m+1,0).getDate();let v=0,dd=0;for(let i=1;i<=n;i++){const x=day(dk(new Date(y,m,i,12)));v+=x.learn;if(x.learn>=60)dd++}days+=dd;
    const cur=y===now.getFullYear()&&m===now.getMonth(),fut=y>now.getFullYear()||(y===now.getFullYear()&&m>now.getMonth());
    bars.push({v,lab:MO[m][0],tip:MO[m]+" "+y+(dd?" · "+dd+" Tage":""),now:cur,fut,m,goalKey:"m:"+y+"-"+pad(m+1)});total+=v}
  title=(off===0?"Năm nay · ":"")+"Jahr "+y;goal=12*20*G;
  return {bars,title,total,goal,unitGoal:20*G,days,nd:0,key:"y:"+y,reached:total>=goal,year:y}}

// ---------- Feiern ----------
// Jeder geschaffte Balken/Zeitraum wird einmal pro Handy gefeiert. Beim allerersten Start werden alte Erfolge still abgehakt.
function wins(){const G=goalMin()*60,now=new Date(),out=[];
  const seen=new Set();const all=Object.assign({},srv?srv.days:{},L);Object.keys(all).forEach(k=>{seen.add(k)});
  seen.forEach(k=>{if(day(k).learn>=G)out.push(["d:"+k,"Tagesziel geschafft · Đạt mục tiêu hôm nay!"])});
  const wk=new Map(),mo=new Map();seen.forEach(k=>{const v=day(k).learn,w="w:"+dk(monday(pd(k))),m="m:"+k.slice(0,7);wk.set(w,(wk.get(w)||0)+v);mo.set(m,(mo.get(m)||0)+v)});
  wk.forEach((v,w)=>{if(v>=5*G)out.push([w,"Wochenziel geschafft · Đạt mục tiêu tuần!"])});
  mo.forEach((v,m)=>{if(v>=20*G)out.push([m,"Monatsziel geschafft · Đạt mục tiêu tháng!"])});
  return out}
function checkWins(){const done=store.get("tien.stats.won",null),w=wins();
  if(!done){store.set("tien.stats.won",w.map(x=>x[0]));return}
  const neu=w.filter(x=>!done.includes(x[0]));if(!neu.length)return;
  store.set("tien.stats.won",done.concat(neu.map(x=>x[0])).slice(-800));
  const big=neu.find(x=>x[0][0]==="m")||neu.find(x=>x[0][0]==="w")||neu[0];
  fireworks(big[0][0]==="d"?5:big[0][0]==="w"?8:12);
  try{TT.toast("🎆 "+big[1])}catch(e){}try{navigator.vibrate&&navigator.vibrate([30,60,30,60,40])}catch(e){}}

let fw=null;
function fireworks(n,fromEl){
  if(matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches){return}
  if(!fw){const c=document.createElement("canvas");c.className="sx-fw";document.body.append(c);fw={c,ctx:c.getContext("2d"),P:[],R:[],run:false}}
  const {c}=fw,dpr=Math.min(2,devicePixelRatio||1);c.width=innerWidth*dpr;c.height=innerHeight*dpr;fw.ctx.setTransform(dpr,0,0,dpr,0,0);
  const r=fromEl?fromEl.getBoundingClientRect():null;
  for(let i=0;i<n;i++)setTimeout(()=>{const x=r?r.left+r.width/2:innerWidth*(.15+.7*Math.random()),ty=r?Math.max(40,r.top-40-Math.random()*80):innerHeight*(.12+.3*Math.random());
    const y0=r?r.bottom:innerHeight;fw.R.push({x,y:y0,ty,vy:-Math.max(6,(y0-ty)/(fromEl?22:38)),col:["#F0C56A","#E2675A","#ff8fb1","#6FD39B","#F4EADA","#6aa8ff"][i%6]});go()},i*(fromEl?120:260));
  function go(){if(fw.run)return;fw.run=true;c.style.display="block";requestAnimationFrame(step)}
  function step(){const x=fw.ctx;x.globalCompositeOperation="destination-out";x.fillStyle="rgba(0,0,0,.22)";x.fillRect(0,0,innerWidth,innerHeight);x.globalCompositeOperation="lighter";
    fw.R=fw.R.filter(o=>{o.y+=o.vy;x.fillStyle=o.col;x.beginPath();x.arc(o.x,o.y,2.4,0,7);x.fill();
      if(o.y<=o.ty){const k=70;for(let j=0;j<k;j++){const a=j/k*6.283,s=1.5+Math.random()*3.8;fw.P.push({x:o.x,y:o.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1,col:Math.random()<.25?"#FFF6DD":o.col})}return false}return true});
    fw.P=fw.P.filter(p=>{p.x+=p.vx;p.y+=p.vy;p.vx*=.97;p.vy=p.vy*.97+.06;p.life-=.012;if(p.life<=0)return false;x.globalAlpha=p.life;x.fillStyle=p.col;x.beginPath();x.arc(p.x,p.y,1.9,0,7);x.fill();x.globalAlpha=1;return true});
    if(fw.R.length||fw.P.length)requestAnimationFrame(step);else{fw.run=false;x.clearRect(0,0,innerWidth,innerHeight);c.style.display="none"}}}

// ---------- Anzeige ----------
function render(){const M=model(),G=goalMin()*60,won=new Set(store.get("tien.stats.won",[])||[]);
  const max=Math.max(M.dayMode?900:M.unitGoal*1.25,...M.bars.map(b=>b.v),1),t=fmt(M.total),pct=Math.min(1,M.total/(M.goal||1));
  const ring=2*Math.PI*30,who=isSascha()?"Tiens Lernzeit":"Thời gian học · Lernzeit";
  const goalY=Math.min(100,100*M.unitGoal/max);
  const sb=sel>=0&&M.bars[sel]?M.bars[sel]:null;
  let info="";
  if(sb){const ok=sb.v>=M.unitGoal&&!M.dayMode;info=`<b>${esc(sb.tip)}</b>: ${short(sb.v)}${ok?" · ⭐ Ziel geschafft":""}${!M.dayMode&&!sb.fut?' <span class="sx-go">Antippen = genauer ›</span>':""}`}
  else if(M.dayMode){const s=Object.entries(M.secs||{}).filter(([k,v])=>LEARNS[k]&&v>=10).sort((a,b)=>b[1]-a[1]).slice(0,4);
    info=s.length?s.map(([k,v])=>`${esc(NAMES[k]||k)} <b>${short(v)}</b>`).join(" · "):(M.sub||"Noch nichts gelernt · Chưa học");if(s.length&&M.sub)info+=`<br><small>${M.sub}</small>`}
  else info=`📅 ${M.days} ${M.days===1?"Tag":"Tage"} gelernt${M.nd?" von "+M.nd:""} · Ø ${short(M.total/Math.max(1,mode==="y"?(M.year===new Date().getFullYear()?(Math.floor((Date.now()-new Date(M.year,0,1))/864e5)+1):365):M.bars.filter(b=>!b.fut).length||1))} pro Tag`;
  box.innerHTML=`
  <div class="sx-top"><span class="sx-t">📊 ${who}</span><button class="sx-goal" aria-label="Tagesziel ändern">🎯 ${goalMin()} Min/Tag</button></div>
  ${isSascha()?"":'<div class="sx-eye" title="Sascha sieht live, dass du lernst">👁 Anh thấy em đang học</div>'}
  <div class="sx-tabs" role="tablist">${[["d","Ngày","Tag"],["w","Tuần","Woche"],["m","Tháng","Monat"],["y","Năm","Jahr"]].map(([k,v,d])=>`<button role="tab" data-m="${k}" aria-selected="${k===mode}">${v}<small>${d}</small></button>`).join("")}</div>
  <div class="sx-head">
    <button class="sx-nav" data-o="-1" aria-label="Zurück">‹</button>
    <div class="sx-mid"><small>${esc(M.title)}</small><span class="sx-last">${lastText()}</span>
      <div class="sx-time"><b>${t.h}</b><u>Std</u><b>${pad(t.m)}</b><u>Min</u><b>${pad(t.x)}</b><u>Sek</u></div></div>
    <div class="sx-ring${M.reached?" ok":""}" title="Ziel"><svg viewBox="0 0 72 72"><circle cx="36" cy="36" r="30" class="bg"/><circle cx="36" cy="36" r="30" class="fg" stroke-dasharray="${ring}" stroke-dashoffset="${ring*(1-pct)}"/></svg><span>${M.reached?"🏆":Math.round(pct*100)+"%"}</span></div>
    <button class="sx-nav" data-o="1" aria-label="Weiter" ${off>=0?"disabled":""}>›</button>
  </div>
  <div class="sx-chart ${mode}"><div class="sx-plot"><div class="sx-gl" style="bottom:${goalY}%${M.dayMode?";display:none":""}"><span>🎯 ${short(M.unitGoal)}</span></div>
    ${M.bars.map((b,i)=>{const h=b.v?Math.max(2.5,100*b.v/max):0,ok=!M.dayMode&&b.v>=M.unitGoal;
      return `<button class="sx-b${ok?" ok":""}${b.now?" now":""}${b.fut?" fut":""}${i===sel?" sel":""}" data-i="${i}" aria-label="${esc(b.tip)}: ${short(b.v)}"><i style="height:${h}%">${ok&&mode!=="m"?"<em>⭐</em>":""}</i><span>${b.lab}</span></button>`}).join("")}
  </div></div>
  <div class="sx-info">${info}</div>
  <div class="sx-bar"><i style="width:${Math.round(pct*100)}%"></i></div>
  <div class="sx-foot">${M.reached?"🎆 Ziel geschafft! · Đã đạt mục tiêu!":"Ziel"+(mode==="d"?"":mode==="w"?" (5 Tage)":mode==="m"?" (20 Tage)":" (12 Monate)")+": "+short(M.total)+" von "+short(M.goal)}</div>`;
  box.querySelectorAll(".sx-tabs button").forEach(b=>b.onclick=()=>{mode=b.dataset.m;store.set("tien.stats.mode",mode);off=0;sel=-1;render()});
  box.querySelectorAll(".sx-nav").forEach(b=>b.onclick=()=>{off=Math.min(0,off+ +b.dataset.o);sel=-1;render()});
  box.querySelector(".sx-goal").onclick=()=>{const g=GOALS[(GOALS.indexOf(goalMin())+1)%GOALS.length];store.set("tien.goal.min",g);render();checkWins()};
  box.querySelectorAll(".sx-b").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,x=M.bars[i];
    if(i===sel&&!x.fut){ // zweites Antippen: eine Ebene genauer
      if(mode==="w"||mode==="m"){off=Math.round((pd(x.k)-pd(dk(new Date())))/864e5);mode="d";sel=-1;render();return}
      if(mode==="y"){const n=new Date();off=(M.year-n.getFullYear())*12+x.m-n.getMonth();mode="m";sel=-1;render();return}}
    sel=i===sel?-1:i;render();
    if(!M.dayMode&&x.v>=M.unitGoal){const el=box.querySelector(`.sx-b[data-i="${i}"] i`);fireworks(2,el)}});
  lastKey=struct(M)}
// nur Zahlen und Balkenhöhen auffrischen (DOM bleibt, damit Antippen nicht verloren geht)
function paint(M){const max=Math.max(M.dayMode?900:M.unitGoal*1.25,...M.bars.map(b=>b.v),1),t=fmt(M.total),pct=Math.min(1,M.total/(M.goal||1)),ring=2*Math.PI*30;
  const la=box.querySelector(".sx-last");if(la){const v=lastText();if(la.innerHTML!==v)la.innerHTML=v}
  const tm=box.querySelector(".sx-time");if(tm)tm.innerHTML=`<b>${t.h}</b><u>Std</u><b>${pad(t.m)}</b><u>Min</u><b>${pad(t.x)}</b><u>Sek</u>`;
  const fg=box.querySelector(".sx-ring .fg");if(fg)fg.setAttribute("stroke-dashoffset",ring*(1-pct));
  const rs=box.querySelector(".sx-ring span");if(rs)rs.textContent=M.reached?"🏆":Math.round(pct*100)+"%";
  const gl=box.querySelector(".sx-gl");if(gl)gl.style.bottom=Math.min(100,100*M.unitGoal/max)+"%";
  const bi=box.querySelector(".sx-bar i");if(bi)bi.style.width=Math.round(pct*100)+"%";
  box.querySelectorAll(".sx-b").forEach((b,i)=>{const x=M.bars[i];if(x)b.firstChild.style.height=(x.v?Math.max(2.5,100*x.v/max):0)+"%"})}
// was sich ändern muss, damit neu aufgebaut wird (Ziel-Stern, Tag gewechselt, Daten vom Server …)
function struct(M){return mode+"|"+off+"|"+sel+"|"+goalMin()+"|"+(srv?srv.at:0)+"|"+dk(new Date())+"|"+M.reached+"|"+M.bars.map(b=>b.v>=M.unitGoal?1:0).join("")}
let lastKey="";
// live: auf Tiens Handy läuft die Uhr jede Sekunde mit
// ganz oben auf der Startseite halten (andere Karten wie Morgen-Herz setzen sich sonst davor)
function top(){const h=box.parentNode;if(h&&h.firstElementChild!==box)h.prepend(box)}
function tick(){top();if($("view-home").hidden||document.visibilityState!=="visible")return;
  const M=model();if(struct(M)!==lastKey){render();checkWins()}else paint(M)}
async function pull(){if(isSascha()&&window.LIVE)LIVE.pull();await load();lastKey="";tick()}
setInterval(tick,1000);
setInterval(()=>{if(!$("view-home").hidden&&document.visibilityState==="visible")pull()},180000);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")pull()});
document.getElementById("tab-home")?.addEventListener("click",()=>setTimeout(pull,50));
render();setTimeout(pull,1200);
window.TTS={render,pull,fireworks};
})();
