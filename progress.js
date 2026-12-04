// 16. Lernfortschritt für Sascha: Tiens Handy misst die Lernzeit und schickt einmal pro Tag eine kleine Zusammenfassung
// über den gekoppelten Raum („Wir zwei“, pair_items kind 'study'). Saschas Handy zeigt oben: „Tien zuletzt gelernt: …“.
// Es werden nur Zahlen geschickt (Minuten, Antworten, Level), keine Texte.
(function(){
if(!window.TT||!window.TTS) return;
const {$,store}=TT;
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const P=()=>store.get("tien.pair",null);
const dk=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const today=()=>dk(new Date());
const STUDY=["learn","write","grammar","story","duel","levels","daily"];

// ---------- Tiens Seite: Lernzeit messen ----------
function studying(){if(document.visibilityState!=="visible")return false;const v=STUDY.find(id=>{const e=document.getElementById("view-"+id);return e&&!e.hidden});
  return !!v&&!(v==="learn"&&TT.lMode()==="vi")}
let buf=0;
function flush(){if(!buf)return;const S=store.get("tien.study",{}),k=today(),x=S[k]||{sec:0,first:Date.now(),last:0};x.sec+=buf;x.last=Date.now();S[k]=x;
  const keys=Object.keys(S).sort();keys.slice(0,-60).forEach(z=>delete S[z]);store.set("tien.study",S);buf=0}
setInterval(()=>{if(studying()){buf++;if(buf>=15)flush()}},1000);

function summary(){flush();const S=store.get("tien.study",{})[today()]||{sec:0,last:0},sc=store.get("tien.scores",{}),t0=new Date();t0.setHours(0,0,0,0);
  const A=[...(sc.de||[]),...(sc.en||[])].filter(x=>x.ts>=t0.getTime()),st=TT.tStats(),ch=store.get("tien.chal",{});
  return {d:today(),sec:S.sec,last:Math.max(S.last||0,A.length?A[A.length-1].ts:0),ans:A.length,avg:A.length?Math.round(A.reduce((a,x)=>a+x.p,0)/A.length):null,
    xp:st.xp,lvl:st.lvl,streak:st.streak,chal:ch.d===today()?Object.keys(ch.done||{}).length:0,
    de:window.TTL?TTL.label("de"):"",en:window.TTL?TTL.label("en"):""}}
let sending=false;
async function send(force){const p=P();if(!p||p.me!=="tien"||sending||navigator.onLine===false)return;
  const s=summary();if(!s.sec&&!s.ans)return;
  const prev=store.get("tien.study.sent",{});
  if(!force&&prev.d===s.d&&s.sec-prev.sec<60&&s.ans===prev.ans&&s.chal===prev.chal)return;
  if(!force&&prev.d===s.d&&Date.now()-(prev.at||0)<120000)return;
  sending=true;
  try{const id=await TTS.iPut("study",s);
    if(prev.id&&prev.d===s.d)TTS.iDel(prev.id).catch(()=>{});   // pro Tag nur eine Zeile behalten
    store.set("tien.study.sent",{...s,id,at:Date.now()})}catch(e){}
  sending=false}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState!=="visible")send(true)});
addEventListener("pagehide",()=>send(true));
setInterval(()=>send(false),180000);
setTimeout(()=>send(false),6000);

// ---------- Saschas Seite: Karte oben auf der Startseite ----------
const fmtT=ts=>{const d=new Date(ts),td=today(),y=new Date(Date.now()-864e5),k=dk(d),hm=d.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"});
  return (k===td?"heute":k===dk(y)?"gestern":d.toLocaleDateString("de-DE",{weekday:"short",day:"numeric",month:"numeric"}))+" "+hm};
const mins=sec=>{const m=Math.round((sec||0)/60);return m<60?m+" Min.":Math.floor(m/60)+" Std. "+(m%60)+" Min."};
function rows(){const L=store.get("tien.items.study",[]).filter(x=>x.sender==="tien"&&x.meta&&x.meta.d),by={};
  L.forEach(x=>{const m=x.meta;if(!by[m.d]||x.id>by[m.d].id)by[m.d]={...m,id:x.id}});return Object.values(by).sort((a,b)=>a.d<b.d?1:-1)}
function renderCard(){const c=$("h-tien");if(!c)return;const p=P();if(!p||p.me!=="sascha"){c.hidden=true;return}c.hidden=false;
  const R=rows(),last=R[0];
  if(!last){c.innerHTML=`<div class="dch-row"><span class="dch-ic">📈</span><div class="dch-tx"><b>Tiens Lernen</b><small>Noch keine Daten. Sobald Tien lernt, steht es hier.</small></div></div>`;return}
  const t=R.find(r=>r.d===today());
  c.innerHTML=`<div class="dch-row"><span class="dch-ic">📈</span><div class="dch-tx"><b></b><small></small></div><span class="tp-lv"></span></div>`;
  c.querySelector("b").textContent="Tien zuletzt gelernt: "+(last.last?fmtT(last.last):last.d);
  c.querySelector("small").textContent=t?("Heute "+mins(t.sec)+" · "+t.ans+" Antworten"+(t.avg!=null?" ("+t.avg+" %)":"")+" · Challenge "+t.chal+"/5"):"Heute noch nicht gelernt";
  c.querySelector(".tp-lv").textContent="🔥 "+(last.streak||0);
  c.onclick=openList}
function openList(){const v=document.getElementById("view-tprog");if(!v)return;document.querySelectorAll(".tabbar button").forEach(x=>x.setAttribute("aria-selected","false"));document.querySelectorAll(".view").forEach(x=>x.hidden=x!==v);window.scrollTo(0,0);
  const b=$("tp-box");b.replaceChildren();b.append(el("h2","gtitle","📈 Tiens Lernen"));const R=rows(),last=R[0];
  if(last){const k=el("div","tpkpi");[["🏆","Level",last.lvl],["⭐","XP",last.xp],["🔥","Tage am Stück",last.streak],["🎓","Deutsch",last.de||"–"],["🎓","Englisch",last.en||"–"]].forEach(([e,l,v])=>{const d=el("div");d.append(el("small",null,e+" "+l),el("b",null,String(v)));k.append(d)});b.append(k)}
  const max=Math.max(60,...R.slice(0,14).map(r=>r.sec||0));
  const days=[];for(let i=0;i<14;i++){const d=new Date(Date.now()-i*864e5);days.push(dk(d))}
  days.forEach(dd=>{const r=R.find(x=>x.d===dd),row=el("div","tprow");const d=new Date(dd+"T12:00");
    row.append(el("span","tpd",d.toLocaleDateString("de-DE",{weekday:"short",day:"numeric",month:"numeric"})));
    const bar=el("div","tpbar");const i=el("i");i.style.width=(r?Math.max(3,Math.round(100*(r.sec||0)/max)):0)+"%";bar.append(i);row.append(bar);
    row.append(el("span","tpv",r?mins(r.sec)+" · "+r.ans+" Antw."+(r.avg!=null?" · "+r.avg+" %":""):"–"));b.append(row)});
  b.append(el("p","note","Gezählt wird die Zeit in Lehrer, Schreiben, Grammatik, Erzählen, Duell, Lernstufen und Challenges. Tiens Handy schickt nur Zahlen, keine Texte."));
  const bk=el("button","chip","‹ Start");bk.onclick=()=>{const t=document.querySelector('.tabbar button[data-view="home"]');if(t)t.click()};b.append(bk)}
async function pull(){const p=P();if(!p||p.me!=="sascha")return renderCard();await TTS.iList("study").catch(()=>{});renderCard()}
document.getElementById("tab-home")?.addEventListener("click",()=>setTimeout(pull,50));
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")pull()});
setInterval(()=>{if(document.visibilityState==="visible"&&!$("view-home").hidden)pull()},120000);
renderCard();setTimeout(pull,1500);
window.TTP={send,summary,pull};
})();
