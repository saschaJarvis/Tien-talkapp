// Kalender-Termine wie beim iPhone (v103)
// Titel, Ort, ganztägig oder mit Uhrzeit (Beginn/Ende), Wiederholung, Farbe, Notiz.
// Tagesansicht mit Stunden-Leiste, Tippen auf eine leere Stunde = neuer Termin dort.
// Gespeichert auf dem Handy (localStorage "tien.cal2"), alte Einträge aus "tien.cal" werden übernommen.
(function(){
const KEY="tien.cal2";
const COLORS=[["#E2675A","Đỏ · Rot"],["#D9A646","Vàng · Gelb"],["#6FD39B","Xanh lá · Grün"],["#5AA9E6","Xanh dương · Blau"],["#B784E8","Tím · Lila"],["#F29BC2","Hồng · Rosa"]];
const REP=[["none","Không · Nie"],["daily","Mỗi ngày · Täglich"],["weekly","Mỗi tuần · Wöchentlich"],["monthly","Mỗi tháng · Monatlich"],["yearly","Mỗi năm · Jährlich"]];
const $=id=>document.getElementById(id);
const store=TT.store;
const pad=n=>String(n).padStart(2,"0");
const iso=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const fromKey=k=>{const [y,m,d]=k.split("-").map(Number);return new Date(y,m-1,d)}; // "2026-12-7" oder "2026-12-07"
const mins=t=>{if(!t)return 0;const [h,m]=t.split(":").map(Number);return h*60+(m||0)};
const hhmm=n=>pad(Math.floor(n/60)%24)+":"+pad(n%60);
function load(){
  let a=store.get(KEY,null);
  if(!a){ // alte Einträge (nur Text pro Tag) übernehmen
    a=[];const old=store.get("tien.cal",{});
    Object.entries(old).forEach(([k,list])=>(list||[]).forEach(t=>a.push({id:uid(),title:String(t),date:iso(fromKey(k)),allDay:true,start:"",end:"",place:"",note:"",repeat:"none",color:COLORS[0][0]})));
    store.set(KEY,a);
  }
  return a;
}
function save(a){store.set(KEY,a)}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
// Findet der Termin an diesem Tag statt (inkl. Wiederholung)?
function occurs(e,day){
  const s=fromKey(e.date), d=fromKey(day);
  if(d<s) return false;
  if(e.until && day>e.until) return false;
  switch(e.repeat){
    case "daily": return true;
    case "weekly": return d.getDay()===s.getDay();
    case "monthly": return d.getDate()===s.getDate();
    case "yearly": return d.getDate()===s.getDate()&&d.getMonth()===s.getMonth();
    default: return iso(d)===e.date;
  }
}
function onDay(day){
  const k=iso(fromKey(day));
  return load().filter(e=>occurs(e,k)).sort((a,b)=>(b.allDay-a.allDay)||mins(a.start)-mins(b.start)||a.title.localeCompare(b.title));
}
function timeText(e){return e.allDay?"Cả ngày · ganztägig":e.start+(e.end?"–"+e.end:"")}

// ---------- Tagesansicht ----------
function renderDay(box,dayKey){
  const day=iso(fromKey(dayKey)), list=onDay(day);
  const wrap=document.createElement("div");wrap.className="cv-day";
  const head=document.createElement("div");head.className="cv-dhead";
  const t=document.createElement("b");t.textContent=list.length?`📅 ${list.length} lịch hẹn · ${list.length} Termin${list.length>1?"e":""}`:"Chưa có lịch hẹn · Keine Termine";
  head.append(t);wrap.append(head);
  // Ganztägige oben
  list.filter(e=>e.allDay).forEach(e=>wrap.append(pill(e,day)));
  // Stunden-Leiste
  const timed=list.filter(e=>!e.allDay);
  const from=0,to=24; // ganzer Tag, Leiste scrollt (wie beim iPhone)
  const isToday=day===iso(new Date()), nowM=new Date().getHours()*60+new Date().getMinutes();
  const H=52; // Pixel pro Stunde
  const tl=document.createElement("div");tl.className="cv-tl";tl.style.height=(to-from)*H+"px";
  for(let h=from;h<to;h++){
    const r=document.createElement("button");r.className="cv-hour";r.style.top=(h-from)*H+"px";r.style.height=H+"px";
    r.setAttribute("aria-label","Neuer Termin um "+pad(h)+":00");
    const lab=document.createElement("span");lab.textContent=pad(h)+":00";r.append(lab);
    r.onclick=()=>openEdit(null,day,pad(h)+":00");tl.append(r);
  }
  // Überschneidungen nebeneinander
  const items=timed.map(e=>({e,s:mins(e.start),x:endMin(e)}));
  let cluster=[],cEnd=-1;const flush=()=>{const cols=[];cluster.forEach(it=>{let c=cols.findIndex(end=>end<=it.s);if(c<0){c=cols.length;cols.push(0)}cols[c]=it.x;it.col=c});cluster.forEach(it=>it.n=cols.length);cluster=[]};
  items.forEach(it=>{if(it.s>=cEnd&&cluster.length)flush();cluster.push(it);cEnd=Math.max(cEnd,it.x)});flush();
  items.forEach(it=>{
    const b=document.createElement("button");b.className="cv-ev";
    b.style.top=((it.s/60-from)*H)+"px";b.style.height=Math.max(24,(it.x-it.s)/60*H-2)+"px";
    b.style.left=`calc(54px + (100% - 58px) * ${it.col/it.n})`;b.style.width=`calc((100% - 58px) / ${it.n} - 3px)`;
    b.style.setProperty("--c",it.e.color||COLORS[0][0]);
    const tt=document.createElement("b");tt.textContent=it.e.title;
    const sm=document.createElement("small");sm.textContent=timeText(it.e)+(it.e.place?" · 📍"+it.e.place:"");
    b.append(tt,sm);b.onclick=()=>openEdit(it.e.id,day);tl.append(b);
  });
  if(isToday){const n=document.createElement("i");n.className="cv-now";n.style.top=((nowM/60-from)*H)+"px";tl.append(n)}
  const sc=document.createElement("div");sc.className="cv-scroll";sc.append(tl);wrap.append(sc);
  box.append(wrap);
  // zum ersten Termin bzw. zur aktuellen Uhrzeit scrollen (sonst 8 Uhr)
  let first=timed.length?Math.min(...items.map(i=>i.s)):(isToday?nowM:8*60);
  if(isToday&&!timed.length)first=nowM; else if(isToday)first=Math.min(first,nowM);
  requestAnimationFrame(()=>{sc.scrollTop=Math.max(0,(first/60-from)*H-20)});
}
function endMin(e){const s=mins(e.start);let x=e.end?mins(e.end):s+60;if(x<=s)x=s+60;return Math.min(x,24*60)}
function pill(e,day){
  const p=document.createElement("button");p.className="cv-pill";p.style.setProperty("--c",e.color||COLORS[0][0]);
  const b=document.createElement("b");b.textContent=e.title;const s=document.createElement("small");s.textContent="Cả ngày · ganztägig"+(e.place?" · 📍"+e.place:"")+(e.repeat!=="none"?" · 🔁":"");
  p.append(b,s);p.onclick=()=>openEdit(e.id,day);return p;
}

// ---------- Eintrag anlegen / bearbeiten ----------
let editId=null,editColor=COLORS[0][0];
function openEdit(id,day,startTime){
  editId=id;const e=id?load().find(x=>x.id===id):null;
  $("ce-title").textContent=e?"Sửa lịch hẹn · Termin bearbeiten":"Lịch hẹn mới · Neuer Termin";
  $("ce-t").value=e?e.title:"";$("ce-p").value=e?e.place:"";
  $("ce-all").checked=e?e.allDay:false;
  $("ce-d").value=e?e.date:iso(fromKey(day));
  let s=e?e.start:(startTime||null);
  if(!s){const now=new Date();s=pad(Math.min(23,now.getHours()+1))+":00"}
  $("ce-s").value=s||"09:00";$("ce-e").value=e&&e.end?e.end:hhmm(Math.min(mins(s)+60,23*60+59));
  $("ce-r").value=e?e.repeat:"none";$("ce-n").value=e?e.note:"";
  editColor=e&&e.color||COLORS[0][0];paintColors();
  $("ce-del").hidden=!e;$("ce-del").textContent="🗑 Xoá · Termin löschen";$("ce-del").dataset.sure="";
  $("ce-hint").textContent="";syncAll();
  $("cal-edit").hidden=false;
  if(!e) setTimeout(()=>$("ce-t").focus(),60);
}
function syncAll(){$("ce-times").hidden=$("ce-all").checked}
function paintColors(){
  const box=$("ce-c");box.replaceChildren();
  COLORS.forEach(([c,n])=>{const b=document.createElement("button");b.type="button";b.className="cv-col"+(c===editColor?" on":"");b.style.background=c;b.title=n;b.setAttribute("aria-label",n);b.onclick=()=>{editColor=c;paintColors()};box.append(b)});
}
function closeEdit(){$("cal-edit").hidden=true}
function saveEdit(){
  const title=$("ce-t").value.trim();
  if(!title){$("ce-hint").textContent="Nhập tiêu đề · Bitte einen Titel eingeben";$("ce-t").focus();return}
  const allDay=$("ce-all").checked, start=$("ce-s").value||"09:00";
  let end=$("ce-e").value; if(!allDay&&end&&mins(end)<=mins(start)){$("ce-hint").textContent="Giờ kết thúc phải sau giờ bắt đầu · Das Ende muss nach dem Beginn liegen";return}
  const date=$("ce-d").value; if(!date){$("ce-hint").textContent="Chọn ngày · Bitte ein Datum wählen";return}
  const a=load(), obj={id:editId||uid(),title:title.slice(0,120),place:$("ce-p").value.trim().slice(0,120),allDay,start:allDay?"":start,end:allDay?"":end,date,repeat:$("ce-r").value,note:$("ce-n").value.trim().slice(0,2000),color:editColor};
  const i=a.findIndex(x=>x.id===obj.id); if(i>=0)a[i]=obj; else a.push(obj);
  save(a);closeEdit();
  // zum Tag des Termins springen
  TTcal.go(fromKey(date));
}
function delEdit(){
  const b=$("ce-del");
  if(!b.dataset.sure){b.dataset.sure="1";b.textContent="Chắc chắn? · Wirklich löschen? Nochmal tippen";return}
  save(load().filter(x=>x.id!==editId));closeEdit();TTcal.render();
}
// Formular füllen
(function build(){
  const r=$("ce-r");REP.forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;r.append(o)});
  $("ce-all").onchange=syncAll;
  $("ce-s").onchange=()=>{const s=mins($("ce-s").value),e=mins($("ce-e").value);if(!$("ce-e").value||e<=s)$("ce-e").value=hhmm(Math.min(s+60,23*60+59))};
  $("ce-save").onclick=saveEdit;$("ce-cancel").onclick=closeEdit;$("ce-del").onclick=delEdit;
  $("cal-edit").onclick=e=>{if(e.target.id==="cal-edit")closeEdit()};
  $("ce-t").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();$("ce-p").focus()}};
  $("cal-today").onclick=()=>TTcal.go(new Date());
  $("cal-plus").onclick=()=>openEdit(null,TTcal.sel());
})();

// Für den Monat: Farben der Termine an einem Tag
function colorsOn(dayKey){return onDay(dayKey).map(e=>e.color||COLORS[0][0])}
window.CalEv={renderDay,colorsOn,openEdit,onDay,timeText};
})();
