// 18. Tagesplan (v112): oben auf der Startseite. Jeden Tag 3 kleine Schritte (ca. 10-15 Min.), aufbauend ab Pre-A1.
// Didaktik: 1) Wörter (neu oder wiederholen, Lernkartei nach Leitner)  2) Fertigkeit des Tages, im Wechsel:
// Hören -> Sprechen -> Lesen -> Schreiben -> Grammatik -> Sätze bauen (erste Hälfte der Stufe),
// Hören -> Sprechen -> Lesen -> Schreiben -> Gespräch mit dem Lehrer -> Stufentest (zweite Hälfte)  3) Satz des Tages laut sagen.
// Erst verstehen (hören, lesen), dann selbst machen (sprechen, schreiben), dann Regeln und freies Sprechen.
// Der Plan zählt Lerntage, nicht Kalendertage: fällt ein Tag aus, wartet der Plan. Pro Sprache eigener Stand (Standard Englisch).
// Verbindet sich mit der Tages-Challenge (daily.js): Hören/Sprechen/Schreiben/Sätze bauen haken dort die gleiche Aufgabe mit ab.
(function(){
if(!window.TT||!window.TTL) return;
const {$,store,speak,listen,matchPct}=TT;
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const dk=d=>d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
const today=()=>dk(new Date());
function rng(seed){let h=2166136261;for(const c of seed)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);h^=h>>>16;return(h>>>0)/4294967296}}
const shuffle=(a,r=Math.random)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const FL={de:"🇩🇪",en:"🇬🇧"}, LN={de:["Đức","Deutsch"],en:["Anh","Englisch"]};
const MIC='<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';

// Fertigkeiten: [Emoji, Vietnamesisch, Deutsch, Aufgabe VI, Aufgabe DE]
const FOC={
 hear:["👂","Nghe","Hören","Nghe từ và chọn nghĩa đúng","Wörter hören und die Bedeutung wählen"],
 speak:["🗣","Nói","Sprechen","Nghe rồi nói theo từng từ","Wörter anhören und nachsprechen"],
 read:["📖","Đọc","Lesen","Đọc câu và chọn nghĩa đúng","Sätze lesen und die Bedeutung wählen"],
 write:["✍️","Viết","Schreiben","Chép lại, rồi tự viết từ trí nhớ","Abschreiben, dann aus dem Kopf schreiben"],
 gram:["🧩","Ngữ pháp","Grammatik","Một bài ngữ pháp nhỏ","Eine kleine Grammatik-Lektion"],
 build:["🧱","Ghép câu","Sätze bauen","Xếp từ thành câu đúng","Wörter in die richtige Reihenfolge bringen"],
 talk:["💬","Nói chuyện","Mit Thầy Sascha","Trả lời Thầy Sascha 3 lần","3 Antworten beim Lehrer"],
 test:["📝","Thi lên cấp","Stufentest","Thi để lên cấp mới (cần 60 %)","Stufentest, ab 60 % nächste Stufe"]};
const CYCLE=["hear","speak","read","write","gram","build","hear","speak","read","write","talk","test"];
const CH={hear:"hear",speak:"speak",write:"write",build:"build"};   // gleiche Aufgabe in der Tages-Challenge
const GR={en:["be","art","pres","do","neg"],de:["sein","art","verb","pos2","nicht"]};
const XP_DAY=30;

// ---------- Stand ----------
const isSascha=()=>{const p=store.get("tien.pair",null);return store.get("tien.notme",false)===true||!!(p&&p.me==="sascha")};
let lang=store.get("tien.plan.lang","en");
function st(l){const lv=TTL.lvOf(l);let s=store.get("tien.plan."+l,null);
  if(!s||s.lv!==lv){const up=s&&s.lv<lv;s={lv,n:0,d:"",cur:{n:0,done:{}}};store.set("tien.plan."+l,s);if(up)TT.toast("🎓 "+TTL.LV[lv].n+" · Kế hoạch mới bắt đầu · Neuer Plan beginnt")}
  if(!s.cur||s.cur.n!==s.n)s.cur={n:s.n,done:{}};return s}
const save=(l,s)=>store.set("tien.plan."+l,s);
const doneToday=s=>s.d===today();
// welcher Plantag gezeigt wird: heute schon fertig -> der fertige Tag, sonst der nächste
function dayInfo(l){const s=st(l),fin=doneToday(s)&&!s.extra,n=fin?s.n-1:s.n,i=((n%12)+12)%12,h=i<6?0:1,k=i%6,lv=s.lv,L=TTL.LV[lv];
  const W=TTL.words(l,lv),S=TTL.sents(l,lv);
  const fw=k===0?W.slice(h*12,h*12+6):k===1?W.slice(h*12+6,h*12+12):W.slice(h*12,h*12+12);
  const known=W.slice(0,h*12+(k===0?6:12));
  return {s,fin,n,i,h,k,lv,L,focus:CYCLE[i],round:Math.floor(n/12)+1,isNew:k<2,fw,known,W,
    sents:S.slice(h*4,h*4+4),allS:S,sent:S[h*4+(k%4)]||S[0],gram:(GR[l]||[])[Math.min(lv,4)]}}
function steps(D){const f=FOC[D.focus];return [
  {id:"vocab",em:"🗂",vi:D.isNew?"Học 6 từ mới":"Ôn từ",de:D.isNew?"6 neue Wörter":"Wörter wiederholen",tv:D.isNew?"Nghe, nhìn và nhớ":"Lặp lại để nhớ lâu",td:D.isNew?"Anhören, ansehen, merken":"Wiederholen, damit es hängen bleibt"},
  {id:"focus",em:f[0],vi:f[1],de:f[2],tv:f[3],td:f[4]},
  {id:"sent",em:"⭐",vi:"Câu của ngày",de:"Satz des Tages",tv:"Nói to một câu",td:"Einen Satz laut sagen"}]}

function tick(l,id){const s=st(l);if(doneToday(s)&&!s.extra)return;if(s.cur.done[id])return;s.cur.done[id]=1;save(l,s);TT.markDay();
  const D=dayInfo(l),all=steps(D).every(x=>s.cur.done[x.id]);
  if(all){s.n++;s.d=today();s.extra=0;s.cur={n:s.n,done:{}};save(l,s);store.set("tien.plan.total",store.get("tien.plan.total",0)+1);
    store.set("tien.chal.xp",store.get("tien.chal.xp",0)+XP_DAY);
    TT.toast("🎉 Xong kế hoạch hôm nay! +"+XP_DAY+" XP · Tagesplan geschafft!");confetti();
    dispatchEvent(new CustomEvent("tt-plan",{detail:{lang:l,day:s.n,level:D.L.n}}))}
  else TT.toast("✅ "+steps(D).find(x=>x.id===id).vi+" · geschafft");
  TT.checkBadges&&TT.checkBadges();renderCard()}
const chal=id=>{try{window.TTD&&TTD.tick&&TTD.tick(id)}catch(e){}};

function confetti(){const c=el("div","dconf");for(let i=0;i<40;i++){const p=el("i");p.style.left=Math.random()*100+"%";p.style.animationDelay=Math.random()*.6+"s";p.style.background=["#D9A646","#E2675A","#6FD39B","#F4EADA"][i%4];c.append(p)}document.body.append(c);setTimeout(()=>c.remove(),2600)}

// ---------- Karte oben auf der Startseite ----------
function renderCard(){const c=$("h-plan");if(!c)return;const sx=$("h-stats");if(sx&&sx.parentNode===c.parentNode&&sx.nextElementSibling!==c)sx.after(c);const D=dayInfo(lang),S=steps(D),done=D.fin?S.map(()=>1):S.map(x=>D.s.cur.done[x.id]?1:0),n=done.filter(Boolean).length,f=FOC[D.focus];
  c.innerHTML=`<div class="dch-row"><span class="dch-ic">📅</span><div class="dch-tx"><b>Kế hoạch hôm nay · Tagesplan</b><small>${FL[lang]} ${D.L.n} · Ngày ${D.i+1}/12 · Tag ${D.i+1}${D.round>1?" · Vòng "+D.round:""}</small></div><div class="dch-dots">${S.map((x,k)=>`<i class="${done[k]?"on":""}">${x.em}</i>`).join("")}</div></div>
  <div class="pl-focus">${D.fin?"✅ Xong rồi! Mai: "+FOC[CYCLE[(D.i+1)%12]][0]+" "+FOC[CYCLE[(D.i+1)%12]][1]+" · Morgen: "+FOC[CYCLE[(D.i+1)%12]][2]:"Hôm nay: <b>"+f[0]+" "+f[1]+"</b> · Heute: "+f[2]}</div>
  <div class="dch-bar"><i style="width:${Math.round(n*100/3)}%"></i></div>`;
  c.classList.toggle("all",D.fin)}

// ---------- Plan-Seite ----------
const box=()=>$("pl-box");
function show(){const v=document.getElementById("view-plan");if(!v)return;document.querySelectorAll(".tabbar button").forEach(x=>x.setAttribute("aria-selected","false"));document.querySelectorAll(".view").forEach(x=>x.hidden=x!==v);window.scrollTo(0,0);render()}
function goHome(){const t=document.querySelector('.tabbar button[data-view="home"]');if(t)t.click()}
const EXPL_VI="Đây là kế hoạch học của em. Mỗi ngày chỉ có ba bước nhỏ, khoảng mười lăm phút. Bước một: từ vựng. Bước hai: kỹ năng của ngày. Mỗi ngày một kỹ năng khác: nghe, nói, đọc, viết, ngữ pháp và ghép câu. Bước ba: em nói to một câu của ngày. Sau mười hai ngày học, em thi lên cấp mới. Nếu em bỏ một ngày cũng không sao, kế hoạch sẽ chờ em. Anh tin em làm được!";
const EXPL_DE="Das ist dein Lernplan. Jeden Tag nur drei kleine Schritte, etwa 15 Minuten. Schritt 1: Wörter. Schritt 2: die Fertigkeit des Tages, jeden Tag eine andere: Hören, Sprechen, Lesen, Schreiben, Grammatik und Sätze bauen. Schritt 3: du sagst den Satz des Tages laut. Nach 12 Lerntagen machst du den Stufentest. Fällt ein Tag aus, ist das nicht schlimm, der Plan wartet auf dich. Ich glaube an dich!";
function render(){syncTalk();const b=box();b.replaceChildren();const D=dayInfo(lang),S=steps(D),s=D.s;
  const top=el("div","pl-top");top.append(el("h2","gtitle","📅 Kế hoạch · Tagesplan"));
  const ex=el("button","chip","🔊 Giải thích");ex.onclick=()=>TT.speakQueue?TT.speakQueue([{t:EXPL_VI,lang:"vi"}]):speak(EXPL_VI,"vi");top.append(ex);b.append(top);
  const lg=el("div","vlang");["en","de"].forEach(k=>{const x=el("button","chip"+(lang===k?" on":""),FL[k]+" Tiếng "+LN[k][0]+" · "+TTL.LV[TTL.lvOf(k)].n);x.onclick=()=>{lang=k;store.set("tien.plan.lang",k);render();renderCard()};lg.append(x)});b.append(lg);
  // Weg durch die Stufe: 12 Lerntage
  const path=el("div","pl-path");CYCLE.forEach((f,i)=>{const cls=i<D.i||(i===D.i&&D.fin)?"done":i===D.i?"now":"";const d=el("div","pl-day "+cls);d.innerHTML=`<span>${cls==="done"?"✓":FOC[f][0]}</span><small>${i+1}</small>`;d.title=FOC[f][2];path.append(d)});
  b.append(el("div","dsec",D.L.em+" Lộ trình "+D.L.n+" · Weg durch "+D.L.n+(D.round>1?" · Vòng "+D.round+" · Runde "+D.round:"")),path);
  // heute
  const f=FOC[D.focus],hd=el("div","pl-today");
  hd.innerHTML=`<span class="pl-big">${f[0]}</span><div><small>Ngày ${D.i+1} · Tag ${D.i+1}${D.fin?" · ✓":""}</small><b></b><em></em></div>`;
  hd.querySelector("b").textContent="Hôm nay: "+f[1]+" · Heute: "+f[2];hd.querySelector("em").textContent=f[3];b.append(hd);
  S.forEach((x,k)=>{const ok=D.fin||!!s.cur.done[x.id],r=el("button","dtask"+(ok?" ok":""));
    r.innerHTML=`<span class="em">${x.em}</span><span class="tx"><b></b><small></small></span><span class="st">${ok?"✓":(k+1)+"/3"}</span>`;
    r.querySelector("b").textContent=(k+1)+". "+x.vi+" · "+x.de;r.querySelector("small").textContent=x.tv+" · "+x.td;
    r.onclick=()=>run(x.id,D);b.append(r)});
  if(D.fin){b.append(el("p","note","🎉 Hôm nay em đã xong! Mai học tiếp nhé. · Heute geschafft! Morgen geht es weiter."));
    const more=el("button","chip","➕ Học trước ngày mai · Den nächsten Tag schon jetzt");more.onclick=()=>{const s2=st(lang);s2.extra=1;save(lang,s2);render();renderCard()};b.append(more)}
  else b.append(el("p","note","Xong cả 3 bước: +"+XP_DAY+" XP · Alle 3 Schritte: +"+XP_DAY+" XP. Bước 2 cũng tính vào thử thách hôm nay 🎯 · Schritt 2 zählt auch für die Tages-Challenge."));
  const det=el("details","lvlist");det.append(el("summary",null,"ℹ️ Kế hoạch là gì? · Wie funktioniert der Plan?"));
  const p1=el("p","note",EXPL_VI),p2=el("p","note",EXPL_DE);p2.style.opacity=".75";det.append(p1,p2);
  const p3=el("p","note","Für Sascha: Aufbau wie im Sprachkurs. Erst verstehen (Hören, Lesen), dann selbst produzieren (Sprechen, Schreiben), dann Regeln (Grammatik) und freies Sprechen mit dem Lehrer. Jede Stufe hat 24 Wörter und 8 Sätze, verteilt auf 12 Lerntage: Tag 1 und 2 sowie 7 und 8 bringen je 6 neue Wörter, die anderen Tage wiederholen (Lernkartei). Tag 12 ist der Stufentest. Wird er nicht bestanden, beginnt eine Wiederholungsrunde.");p3.style.opacity=".75";det.append(p3);
  b.append(det);
  const bk=el("button","chip","‹ Trang chủ · Start");bk.onclick=goHome;b.append(bk)}
function head(t){const b=box();b.replaceChildren();const bk=el("button","chip","‹ Kế hoạch · Tagesplan");bk.onclick=render;b.append(bk,el("h2","gtitle",t));return b}
function doneBox(b,id,D){const d=el("div","ddone");d.innerHTML=`<b>🎉 Giỏi lắm! · Super!</b><small>Bước xong · Schritt geschafft</small>`;const n=el("button","cta","Tiếp · Weiter ➜");n.onclick=render;d.append(n);b.append(d);tick(lang,id)}
function run(id,D){if(id==="vocab")return runVocab(D);if(id==="sent")return runSent(D);
  ({hear:runHear,speak:runSpeak,read:runRead,write:runWrite,gram:runGram,build:runBuild,talk:runTalk,test:runTest})[D.focus](D)}
const opts=(x,pool,key,r)=>shuffle(shuffle(pool.filter(y=>y[key]!==x[key]),r).slice(0,3).concat([x]),r);

// Schritt 1: neue Wörter (Karte für Karte, dann kurzes Quiz) oder Wiederholung mit der Lernkartei
function runVocab(D){const b=head("🗂 "+(D.isNew?"Học từ mới · Neue Wörter":"Ôn từ · Wiederholen"));
  const C=TTL.cards(lang),key=x=>x.w.toLowerCase();
  let Q=D.isNew?D.fw.slice():shuffle(D.known).sort((a,b2)=>((C[key(a)]||{b:0}).b-(C[key(b2)]||{b:0}).b)).slice(0,6);
  const c=el("div","dcard");b.append(c);let i=0;
  const intro=()=>{c.replaceChildren();if(i>=Q.length){i=0;quiz();return}const x=Q[i];
    c.append(el("small","dmean",(i+1)+"/"+Q.length+" · Từ mới · Neues Wort"),el("b","dbig",x.w),el("i","dpron","🗣 "+(x.p||"")),el("b","pl-mean",x.m));
    const row=el("div","row");row.style.gap="8px";const hr=el("button","chip","🔊 Nghe lại · Nochmal"),nx=el("button","cta","Tiếp · Weiter ➜");hr.onclick=()=>speak(x.w,lang);nx.onclick=()=>{i++;intro()};row.append(hr,nx);c.append(row);setTimeout(()=>speak(x.w,lang),250)};
  let wrong=[];
  const quiz=()=>{c.replaceChildren();if(i>=Q.length){if(wrong.length){Q=wrong;wrong=[];i=0;quiz();return}doneBox(b,"vocab",D);return}const x=Q[i];
    c.append(el("small","dmean","Chọn từ đúng · Das richtige Wort wählen · "+(i+1)+"/"+Q.length),el("b","dbig",x.m));
    const O=opts(x,D.W,"w"),g=el("div","dopts");
    O.forEach(o=>{const bt=el("button","chip");bt.innerHTML="<b></b><small></small>";bt.querySelector("b").textContent=o.w;bt.querySelector("small").textContent=o.p||"";
      bt.onclick=()=>{g.querySelectorAll("button").forEach(y=>y.disabled=true);const ok=o===x;TTL.grade(lang,x,ok);if(ok)bt.classList.add("good");else{bt.classList.add("bad");g.children[O.indexOf(x)].classList.add("good");wrong.push(x)}speak(x.w,lang);i++;setTimeout(quiz,ok?1000:1900)};g.append(bt)});
    c.append(g)};
  if(D.isNew)intro();else quiz()}

// Hören: Wort hören (ohne Schrift), Bedeutung wählen
function runHear(D){const b=head("👂 Nghe · Hören"),r=rng(today()+lang+"h");let Q=shuffle(D.fw,r).slice(0,6),i=0,wrong=[];const c=el("div","dcard");b.append(c);
  const step=()=>{c.replaceChildren();if(i>=Q.length){if(wrong.length){Q=wrong;wrong=[];i=0;step();return}chal("hear");doneBox(b,"focus",D);return}const x=Q[i];
    c.append(el("small","dmean","Nghe và chọn nghĩa · Hören und Bedeutung wählen · "+(i+1)+"/"+Q.length));
    const pl=el("button","dplay","🔊");pl.onclick=()=>speak(x.w,lang);c.append(pl);
    const O=opts(x,D.W,"m",r),g=el("div","dopts");
    O.forEach(o=>{const bt=el("button","chip");bt.innerHTML="<b></b>";bt.querySelector("b").textContent=o.m;
      bt.onclick=()=>{g.querySelectorAll("button").forEach(y=>y.disabled=true);const ok=o===x;if(ok)bt.classList.add("good");else{bt.classList.add("bad");g.children[O.indexOf(x)].classList.add("good");wrong.push(x)}
        c.append(el("b","pl-mean",x.w+"  ·  🗣 "+(x.p||"")));i++;setTimeout(step,ok?1300:2200)};g.append(bt)});
    c.append(g);setTimeout(()=>speak(x.w,lang),300)};step()}

// Sprechen: Wort anhören und nachsprechen. Nach 2 Versuchen darf sie weiter (die iPhone-Erkennung ist nicht perfekt).
function sayCard(c,text,pron,mean,onOk){const q=el("q","dbig",text);c.append(q);if(pron)c.append(el("i","dpron","🗣 "+pron));if(mean)c.append(el("b","pl-mean",mean));
  const hb=el("button","chip","🔊 Nghe · Anhören");hb.onclick=()=>speak(text,lang);c.append(hb);
  const row=el("div","dmic"),mic=el("button","micdot");mic.innerHTML=MIC;const f=el("input","field");f.placeholder="Nói hoặc viết… · Sprechen oder tippen…";const ck=el("button","cta","✓");row.append(mic,f,ck);c.append(row);
  const msg=el("p","note","Nhấn micro và nói · Mikrofon antippen und sprechen"),res=el("div","dres");c.append(msg,res);let tries=0,ok=false;
  const pass=()=>{if(ok)return;ok=true;onOk()};
  const check=()=>{if(ok||!f.value.trim())return;const p=matchPct(f.value,text);tries++;res.textContent=(p>=60?"✅ ":"🔁 ")+p+"%";res.className="dres "+(p>=60?"good":"bad");
    if(p>=60){setTimeout(pass,900);return}msg.textContent="Gần được rồi, thử lại nhé · Fast! Nochmal";
    if(tries>=2&&!c.querySelector(".pl-skip")){const sk=el("button","chip pl-skip","Tiếp · Weiter ➜");sk.onclick=pass;c.append(sk)}};
  mic.onclick=()=>{f.value="";listen(lang,mic,f,check,x=>{msg.textContent=x},v=>{if(v==null)return;return matchPct(v,text)>=60},{target:text})};
  ck.onclick=check;f.onkeydown=e=>{if(e.key==="Enter")check()};setTimeout(()=>speak(text,lang),300)}
function runSpeak(D){const b=head("🗣 Nói · Sprechen"),Q=shuffle(D.fw,rng(today()+lang+"s")).slice(0,5);let i=0;const c=el("div","dcard");b.append(c);
  const step=()=>{c.replaceChildren();if(i>=Q.length){chal("speak");doneBox(b,"focus",D);return}const x=Q[i];
    c.append(el("small","dmean","Nói theo · Nachsprechen · "+(i+1)+"/"+Q.length));sayCard(c,x.w,x.p,x.m,()=>{i++;step()})};step()}

// Lesen: Satz lesen (ohne Vorlesen), Bedeutung wählen, danach anhören
function runRead(D){const b=head("📖 Đọc · Lesen"),r=rng(today()+lang+"r");let Q=shuffle(D.sents,r),i=0,wrong=[];const c=el("div","dcard");b.append(c);
  const step=()=>{c.replaceChildren();if(i>=Q.length){if(wrong.length){Q=wrong;wrong=[];i=0;step();return}doneBox(b,"focus",D);return}const x=Q[i];
    c.append(el("small","dmean","Đọc và chọn nghĩa · Lesen und Bedeutung wählen · "+(i+1)+"/"+Q.length),el("q","dbig",x.ex));
    const O=opts(x,D.allS,"exm",r),g=el("div","dopts pl-one");
    O.forEach(o=>{const bt=el("button","chip");bt.innerHTML="<b></b>";bt.querySelector("b").textContent=o.exm;
      bt.onclick=()=>{g.querySelectorAll("button").forEach(y=>y.disabled=true);const ok=o===x;if(ok)bt.classList.add("good");else{bt.classList.add("bad");g.children[O.indexOf(x)].classList.add("good");wrong.push(x)}
        c.append(el("i","dpron","🗣 "+(x.exp||"")));speak(x.ex,lang);i++;setTimeout(step,ok?2200:3200)};g.append(bt)});
    c.append(g)};step()}

// Schreiben: erst abschreiben, dann aus dem Kopf
function runWrite(D){const b=head("✍️ Viết · Schreiben"),W=shuffle(D.fw,rng(today()+lang+"w")).slice(0,4),Q=W.map(x=>({x,copy:1})).concat(shuffle(W).map(x=>({x,copy:0})));let i=0;const c=el("div","dcard");b.append(c);
  const step=()=>{c.replaceChildren();if(i>=Q.length){chal("write");doneBox(b,"focus",D);return}const {x,copy}=Q[i];
    c.append(el("small","dmean",(i+1)+"/"+Q.length+" · "+(copy?"Chép lại từ này · Abschreiben":"Viết từ trí nhớ · Aus dem Kopf schreiben")));
    c.append(el("b","pl-mean",x.m));if(copy)c.append(el("b","dbig",x.w));
    const f=el("input","field");f.autocapitalize="off";f.autocomplete="off";f.spellcheck=false;f.placeholder="Viết ở đây… · Hier schreiben…";
    const row=el("div","row");row.style.gap="8px";const hi=el("button","chip","💡 Gợi ý · Tipp"),hr=el("button","chip","🔊"),ck=el("button","cta","✓");row.append(hi,hr,ck);
    const res=el("div","dres");c.append(f,row,res);let tips=0;if(copy)hi.hidden=true;
    hi.onclick=()=>{tips++;res.className="dres";res.textContent=x.w.slice(0,Math.min(x.w.length,tips*2))+"…"};hr.onclick=()=>speak(x.w,lang);
    const check=()=>{const p=matchPct(f.value,x.w);if(p>=85){res.className="dres good";res.textContent="✅ "+x.w;speak(x.w,lang);ck.disabled=true;i++;setTimeout(step,1200)}else{res.className="dres bad";res.textContent="🔁 "+p+"% · Thử lại · Nochmal"}};
    ck.onclick=check;f.onkeydown=e=>{if(e.key==="Enter")check()};setTimeout(()=>f.focus(),50)};step()}

// Sätze bauen: Wörter antippen in der richtigen Reihenfolge, 3 Sätze
function runBuild(D){const b=head("🧱 Ghép câu · Sätze bauen"),r=rng(today()+lang+"b"),S=shuffle(D.sents,r).slice(0,3);let i=0;const c=el("div","dcard");b.append(c);
  const step=()=>{c.replaceChildren();if(i>=S.length){chal("build");doneBox(b,"focus",D);return}const w=S[i],tok=w.ex.split(/\s+/);
    let mix=tok.map((x,k)=>({x,k}));for(let n=0;n<6&&mix.every((m,k)=>m.k===k);n++)mix=shuffle(mix,r);
    c.append(el("small","dmean",(i+1)+"/"+S.length+" · Xếp từ thành câu · Satz bauen"),el("b","pl-mean",w.exm||""));
    const out=el("div","dline"),pool=el("div","dpool");let at=0;
    mix.forEach(m=>{const x=el("button","chip",m.x);x.onclick=()=>{if(tok[at]===m.x){x.disabled=true;x.classList.add("used");out.append(el("span","dw",m.x));at++;
        if(at===tok.length){speak(w.ex,lang);i++;setTimeout(step,1500)}}else{x.classList.remove("shake");void x.offsetWidth;x.classList.add("shake")}};pool.append(x)});
    const hr=el("button","chip","🔊 Nghe · Anhören");hr.onclick=()=>speak(w.ex,lang);c.append(out,pool,hr)};step()}

// Grammatik: passendes Thema der Stufe öffnen, nach dem Üben automatisch abgehakt
function topic(D){const L=(window.GRAMMAR||(typeof GRAMMAR!=="undefined"?GRAMMAR:{}))[lang]||[];return L.find(g=>g.id===D.gram)||L[0]}
function runGram(D){const b=head("🧩 Ngữ pháp · Grammatik"),g=topic(D),c=el("div","dcard");b.append(c);
  if(!g){c.append(el("p","note","Keine Lektion da."));return}
  c.append(el("small","dmean","Bài hôm nay · Heutige Lektion"),el("b","dbig",g.em+" "+g.t),el("small","dmean",g.d||""));
  c.append(el("p","note","Đọc bài, rồi nhấn 🎯 Luyện tập. Làm xong sẽ tự đánh dấu ✓ · Lektion lesen, dann 🎯 Üben. Danach wird der Schritt automatisch abgehakt."));
  const go=el("button","cta","🧩 Mở bài · Lektion öffnen");go.onclick=()=>{store.set("tien.plan.wait",{k:"gram",lang,id:g.id});TT.openGrammar(lang,g.id)};c.append(go)}
// Lehrer: Gespräch auf ihrer Stufe, 3 Antworten
function talkToday(l){const sc=store.get("tien.scores",{}),t0=new Date();t0.setHours(0,0,0,0);return (sc[l]||[]).filter(x=>x.ts>=t0.getTime()).length}
function syncTalk(){["en","de"].forEach(l=>{const s=st(l);if(doneToday(s)&&!s.extra)return;const D=dayInfo(l);if(D.focus==="talk"&&!s.cur.done.focus&&talkToday(l)>=3)tick(l,"focus")})}
function runTalk(D){const b=head("💬 Nói chuyện · Mit Thầy Sascha"),c=el("div","dcard");b.append(c);
  c.append(el("b","dbig","👨‍🏫 Thầy Sascha"),el("p","note","Chọn một chủ đề và trả lời Thầy 3 lần (nói hoặc viết). Thầy nói đúng cấp "+D.L.n+" của em. · Ein Thema wählen und 3-mal antworten. Der Lehrer spricht genau auf deiner Stufe."),
    el("small","dmean","Hôm nay đã trả lời · Heute geantwortet: "+Math.min(3,talkToday(lang))+"/3"));
  const go=el("button","cta","💬 Bắt đầu · Starten");go.onclick=()=>TT.startLesson(lang);c.append(go)}
// Stufentest
function runTest(D){const b=head("📝 Thi lên cấp · Stufentest"),c=el("div","dcard");b.append(c);
  c.append(el("b","dbig",D.L.em+" "+D.L.n),el("p","note","Em đã học 12 ngày! Bây giờ thi thử. Đạt 60 % là lên cấp mới. Không đạt cũng không sao: kế hoạch ôn lại cho em. · 12 Lerntage geschafft! Jetzt der Stufentest. Ab 60 % geht es eine Stufe höher. Sonst wiederholt der Plan die Stufe."));
  const go=el("button","cta","📝 Bắt đầu thi · Test starten");go.onclick=()=>{store.set("tien.plan.wait",{k:"test",lang});TTL.openTest(lang)};c.append(go)}

// Schritt 3: Satz des Tages
function runSent(D){const b=head("⭐ Câu của ngày · Satz des Tages"),c=el("div","dcard"),x=D.sent;b.append(c);
  if(!x){c.append(el("p","note","Keine Sätze da."));return}
  c.append(el("small","dmean","Nghe, rồi nói to câu này · Anhören, dann laut sagen"));
  sayCard(c,x.ex,x.exp,x.exm,()=>{chal("speak");doneBox(b,"sent",D)})}

// Rückmeldungen aus Grammatik und Stufentest
addEventListener("tt-grammar",e=>{const w=store.get("tien.plan.wait",null),d=e.detail||{};if(!w||w.k!=="gram"||d.lang!==w.lang)return;store.set("tien.plan.wait",null);tick(w.lang,"focus")});
addEventListener("tt-test",e=>{const w=store.get("tien.plan.wait",null),d=e.detail||{};if(!w||w.k!=="test"||d.lang!==w.lang)return;store.set("tien.plan.wait",null);
  const raw=store.get("tien.plan."+w.lang,null);if(!raw||raw.lv!==TTL.lvOf(w.lang)){st(w.lang);renderCard();return}   // neue Stufe: neuer Plan ab Tag 1
  tick(w.lang,"focus")});

const card=$("h-plan");if(card)card.onclick=show;
document.getElementById("tab-home")?.addEventListener("click",()=>setTimeout(()=>{syncTalk();renderCard()},60));
document.addEventListener("visibilitychange",()=>{if(!document.hidden){syncTalk();renderCard()}});
syncTalk();renderCard();
window.TTPL={show,render,renderCard,dayInfo};
})();
