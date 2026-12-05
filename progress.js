// 16. Tiens Lernzeit für Sascha (v89). Gemessen wird in study.js auf Tiens Handy (auch offline), gespeichert über /api/study.
// Hier: die Ansicht „📈 Tiens Lernzeit“ (Startseite-Karte auf Saschas Handy, Knopf in den Einstellungen) mit Tag, Bereichen und 14 Tagen.
(function(){
if(!window.TT) return;
const {$,store}=TT;
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const pad=n=>String(n).padStart(2,"0");
const dk=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const today=()=>dk(new Date());
const isSascha=()=>{const p=store.get("tien.pair",null);return store.get("tien.notme",false)===true||!!(p&&p.me==="sascha")};
const mins=sec=>{const m=Math.round((sec||0)/60);return m<60?m+" Min.":Math.floor(m/60)+" Std. "+(m%60)+" Min."};
const NAMES={learn:"Lehrer",vocab:"Vokabeln",levels:"Lernstufen & Kartei",daily:"Tages-Challenge",grammar:"Grammatik",write:"Schreiben",story:"Erzählungen",duel:"Duell",phrases:"Sätze","3d":"3D-Sascha",home:"Startseite",
  translate:"Übersetzer",convo:"Gespräch",photo:"Foto",pair:"Chat",letters:"Liebesbriefe",explore:"Entdecken",care:"Anweisungen",old:"Lernen (alte Messung)"};
const LEARN=new Set(["learn","vocab","levels","daily","grammar","write","story","duel","phrases","3d","home","old"]);
const fmtDay=k=>{if(k===today())return "Heute";const y=new Date(Date.now()-864e5);if(k===dk(y))return "Gestern";return new Date(k+"T12:00").toLocaleDateString("de-DE",{weekday:"short",day:"numeric",month:"numeric"})};
const fmtTs=ts=>{const d=new Date(ts);return fmtDay(dk(d))+" "+d.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})};

let data=store.get("tien.study.view",null), loading=false, err="", sel=today();
async function load(){if(loading)return;const code=TT.appCode();if(!code){err="Kein App-Code in den Einstellungen.";return}
  loading=true;err="";
  try{const r=await fetch("/api/study?days=14",{headers:{"x-app-code":code}});const j=await r.json().catch(()=>({}));
    if(j&&j.ok){data={days:j.days,at:Date.now()};store.set("tien.study.view",data)}else err=r.status===401?"App-Code stimmt nicht.":"Server gerade nicht erreichbar."}
  catch(e){err="Kein Internet, zeige den letzten Stand."}
  loading=false}

// Karte oben auf der Startseite (nur auf Saschas Handy)
function renderCard(){const c=$("h-tien");if(!c)return;if(!isSascha()){c.hidden=true;return}c.hidden=false;
  const D=(data&&data.days)||[],t=D.find(d=>d.d===today()),last=D.find(d=>d.l);
  c.innerHTML=`<div class="dch-row"><span class="dch-ic">📈</span><div class="dch-tx"><b></b><small></small></div><span class="tp-lv"></span></div>`;
  c.querySelector("b").textContent="Tiens Lernzeit heute: "+(t?mins(t.learn):"0 Min.");
  c.querySelector("small").textContent=last?("Zuletzt aktiv: "+fmtTs(last.l)+(t&&t.a?" · "+t.a+" Antworten":"")):"Noch keine Daten. Sobald Tien lernt, steht es hier.";
  c.querySelector(".tp-lv").textContent=last&&last.st?"🔥 "+last.st:"";
  c.onclick=open}

function show(){const v=document.getElementById("view-tprog");if(!v)return;document.querySelectorAll(".tabbar button").forEach(x=>x.setAttribute("aria-selected","false"));document.querySelectorAll(".view").forEach(x=>x.hidden=x!==v);window.scrollTo(0,0)}
async function open(){const s=$("settings");if(s)s.hidden=true;show();sel=today();render();await load();render();renderCard()}

function render(){const b=$("tp-box");if(!b)return;b.replaceChildren();
  b.append(el("h2","gtitle","📈 Tiens Lernzeit"));
  const D=(data&&data.days)||[];
  const st=el("p","note",loading?"Lade…":err?err:(data?"Stand: "+fmtTs(data.at):""));st.style.margin="0";b.append(st);
  // gewählter Tag
  const t=D.find(d=>d.d===sel)||{d:sel,s:{},learn:0,other:0,a:0,k:0};
  const card=el("div","tpday");
  card.append(el("small",null,fmtDay(sel)+" gelernt"),el("b","tpbig",mins(t.learn)));
  const facts=[];if(t.a)facts.push("✍️ "+t.a+" Antworten"+(t.p!=null?" · Schnitt "+t.p+" %":""));if(t.k)facts.push("🗂 "+t.k+" Karteikarten");if(t.ch)facts.push("🏆 Challenge "+t.ch+"/5");if(t.lt)facts.push("🎓 Stufentest");
  if(t.f&&t.l)facts.push("🕒 "+new Date(t.f).toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})+" bis "+new Date(t.l).toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})+" Uhr");
  if(facts.length)card.append(el("small","tpfacts",facts.join("  ·  ")));
  const secs=Object.entries(t.s||{}).filter(([,v])=>v>=10).sort((a,b)=>b[1]-a[1]);
  const lmax=Math.max(60,...secs.map(x=>x[1]));
  secs.filter(([k])=>LEARN.has(k)).forEach(([k,v])=>card.append(bar(NAMES[k]||k,v,lmax,false)));
  const oth=secs.filter(([k])=>!LEARN.has(k));
  if(oth.length){card.append(el("small","tpsub","Sonst in der App (zählt nicht als Lernen): "+mins(t.other)));oth.forEach(([k,v])=>card.append(bar(NAMES[k]||k,v,lmax,true)))}
  if(!secs.length)card.append(el("small","tpfacts",sel===today()?"Heute noch nichts. Die Zahlen kommen, sobald Tiens Handy online ist.":"An diesem Tag nichts gemessen."));
  b.append(card);
  // 14 Tage
  const days=[];for(let i=0;i<14;i++)days.push(dk(new Date(Date.now()-i*864e5)));
  const max=Math.max(600,...D.map(r=>r.learn||0));
  const wk=D.filter(r=>days.slice(0,7).includes(r.d)),wsum=wk.reduce((a,r)=>a+(r.learn||0),0),wd=wk.filter(r=>r.learn>=60).length;
  b.append(el("p","note","Letzte 7 Tage: "+mins(wsum)+" an "+wd+(wd===1?" Tag.":" Tagen.")+" Tippe auf einen Tag für Details."));
  days.forEach(dd=>{const r=D.find(x=>x.d===dd),row=el("button","tprow"+(dd===sel?" on":""));
    row.append(el("span","tpd",fmtDay(dd)));
    const br=el("div","tpbar");const i=el("i");i.style.width=(r&&r.learn?Math.max(3,Math.round(100*r.learn/max)):0)+"%";br.append(i);row.append(br);
    row.append(el("span","tpv",r?mins(r.learn)+(r.a?" · "+r.a+" Antw.":"")+(r.p!=null?" · "+r.p+" %":""):"–"));
    row.onclick=()=>{sel=dd;render()};b.append(row)});
  // Stand
  const last=D.find(d=>d.xp!=null);
  if(last){const k=el("div","tpkpi");[["🏆","Level",last.lvl],["⭐","XP",last.xp],["🔥","Tage am Stück",last.st],["🎓","Deutsch",last.de||"–"],["🎓","Englisch",last.en||"–"]].forEach(([e,l,v])=>{const d=el("div");d.append(el("small",null,e+" "+l),el("b",null,String(v==null?"–":v)));k.append(d)});b.append(k)}
  // Dieses Handy
  const me=el("div","tpme");const lab=el("label","row");lab.style.gap="10px";lab.style.alignItems="center";
  const cb=el("input");cb.type="checkbox";cb.checked=store.get("tien.notme",false)===true;cb.style.width="22px";cb.style.height="22px";
  cb.onchange=()=>{window.STUDY&&STUDY.flush();store.set("tien.notme",cb.checked);renderCard()};
  const sp=el("span",null,"Das ist Saschas Handy (hier nicht mitzählen)");lab.append(cb,sp);me.append(lab);b.append(me);
  const tg=el("button","chip","📨 Tagesbericht jetzt per Telegram schicken");tg.style.alignSelf="flex-start";const tgm=el("p","note","");tgm.style.margin="0";
  tg.onclick=async()=>{tgm.textContent="Sende…";try{const r=await fetch("/api/study?report=1",{headers:{"x-app-code":TT.appCode()||""}});const j=await r.json().catch(()=>({}));
    tgm.textContent=j.ok?"✓ Geschickt. Jeden Abend kommt der Bericht automatisch.":j.error==="no_token"?"Telegram ist noch nicht eingerichtet (Schlüssel fehlt bei Vercel).":j.error==="no_chat"?"Bitte im Telegram-Bot einmal „Start“ drücken, dann nochmal.":"Hat nicht geklappt, später nochmal."}catch(e){tgm.textContent="Kein Internet."}};
  b.append(tg,tgm);
  b.append(el("p","note","Gezählt wird nur, wenn die App offen ist und Tien in den letzten 90 Sekunden etwas getippt hat, auch ohne Internet. Die Zahlen kommen nach, sobald ihr Handy wieder online ist. Es werden nur Zeiten und Zahlen geschickt, keine Texte."));
  const bk=el("button","chip","‹ Start");bk.onclick=()=>{const x=document.querySelector('.tabbar button[data-view="home"]');if(x)x.click()};b.append(bk)}
function bar(name,v,max,dim){const r=el("div","tpsec"+(dim?" dim":""));r.append(el("span",null,name));const br=el("div","tpbar");const i=el("i");i.style.width=Math.max(3,Math.round(100*v/max))+"%";br.append(i);r.append(br,el("span","tpv",mins(v)));return r}

async function pull(){if(!isSascha())return renderCard();await load();renderCard()}
document.getElementById("tab-home")?.addEventListener("click",()=>setTimeout(pull,50));
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&isSascha())pull()});
setInterval(()=>{if(document.visibilityState==="visible"&&isSascha()&&!$("view-home").hidden)pull()},180000);
$("tp-open")?.addEventListener("click",open);
renderCard();setTimeout(pull,1500);
window.TTP={open,load,pull};
})();
