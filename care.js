// 13. Reiter "Hướng dẫn · Anweisungen": Waschanleitung für Saschas Kleidung (VI/DE).
// Saschas eigene Kleidungsstücke liegen gemeinsam in Supabase (pair_items, kind "care").
(function(){
if(!window.TT||!window.TTS) return;
const {$,store,speak,translate,errText}=TT, S=window.TTS;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const box=()=>$("c-box");
let tab=store.get("tien.ctab","items");

// ---------- Pflegesymbole (einfach gezeichnet) ----------
const TUB='<path d="M4 10h24l-3 16H7z"/><path d="M4 10c2.5 2 5.5-2 8 0s5.5-2 8 0 5.5-2 8 0"/>';
const X='<path d="M5 6l22 22M27 6L5 28" stroke="#E2675A"/>';
const svg=(inner)=>`<svg viewBox="0 0 32 32" class="csym" aria-hidden="true">${inner}</svg>`;
const txt=(t,y=22,s=9)=>`<text x="16" y="${y}" text-anchor="middle" font-size="${s}" fill="currentColor" stroke="none" font-weight="700">${t}</text>`;
const SYM={
 "30":svg(TUB+txt("30")),"40":svg(TUB+txt("40")),"60":svg(TUB+txt("60")),
 fein:svg('<g transform="translate(2.5 -2) scale(.85)">'+TUB+txt("30")+'</g><path d="M7 26.5h18M9 30h14"/>'),
 wolle:svg('<g transform="translate(2.5 -2) scale(.85)">'+TUB+txt("🧶",22,8)+'</g><path d="M7 26.5h18M9 30h14"/>'),
 hand:svg(TUB+txt("✋",23,10)),
 nowash:svg(TUB+X),
 notrockner:svg('<rect x="5" y="5" width="22" height="22" rx="2"/><circle cx="16" cy="16" r="7"/>'+X),
 trockner:svg('<rect x="5" y="5" width="22" height="22" rx="2"/><circle cx="16" cy="16" r="7"/><circle cx="16" cy="16" r="1.2" fill="currentColor"/>'),
 links:svg('<path d="M9 6l-4 4 3 2v14h16V12l3-2-4-4h-4c0 2-2 3-3 3s-3-1-3-3z"/><path d="M12 18h8M17 15l3 3-3 3"/>'),
 nobuegeln:svg('<path d="M4 23h22l-2-9c-1-3-3-4-6-4H9"/><path d="M4 23c0-5 3-8 7-8h14"/>'+X),
 buegeln1:svg('<path d="M4 23h22l-2-9c-1-3-3-4-6-4H9"/><path d="M4 23c0-5 3-8 7-8h14"/><circle cx="16" cy="19.5" r="1.3" fill="currentColor"/>'),
 buegeln2:svg('<path d="M4 23h22l-2-9c-1-3-3-4-6-4H9"/><path d="M4 23c0-5 3-8 7-8h14"/><circle cx="13" cy="19.5" r="1.3" fill="currentColor"/><circle cx="18" cy="19.5" r="1.3" fill="currentColor"/>'),
 reinigung:svg('<circle cx="16" cy="16" r="11"/>'+txt("P",20,10)),
 nobleach:svg('<path d="M16 5L28 26H4z"/>'+X),
 liegend:svg('<rect x="5" y="5" width="22" height="22" rx="2"/><path d="M9 16h14"/>'),
 allein:svg('<circle cx="11" cy="16" r="6"/><circle cx="21" cy="16" r="6" stroke="#E2675A"/>'),
 netz:svg('<path d="M8 8h16v18H8z"/><path d="M8 13h16M8 18h16M8 23h16M13 8v18M19 8v18" stroke-width="1"/>')};
const TAGS={
 "30":["Tối đa 30°C","max. 30 °C"],"40":["Tối đa 40°C","max. 40 °C"],"60":["Tối đa 60°C","max. 60 °C"],
 fein:["Chế độ giặt nhẹ (Feinwäsche)","Feinwäsche"],wolle:["Chế độ len (Wolle)","Wollprogramm"],hand:["Giặt tay","Handwäsche"],
 nowash:["KHÔNG giặt","Nicht waschen"],notrockner:["KHÔNG sấy máy","Nicht in den Trockner"],trockner:["Sấy máy được (nhẹ)","Trockner erlaubt (schonend)"],
 links:["Lộn trái trước khi giặt","Auf links drehen"],nobuegeln:["KHÔNG ủi","Nicht bügeln"],buegeln1:["Ủi nhiệt thấp","Bügeln niedrig"],buegeln2:["Ủi nhiệt vừa","Bügeln mittel"],
 reinigung:["Mang đi giặt khô","Chemische Reinigung"],nobleach:["KHÔNG tẩy","Nicht bleichen"],liegend:["Phơi nằm, không treo","Liegend trocknen"],
 allein:["Giặt riêng (có thể ra màu)","Separat waschen (färbt ab)"],netz:["Cho vào túi giặt","Im Wäschenetz waschen"]};
const chip=(k,sm)=>{const c=el("span","ctag"+(/^no|reinigung/.test(k)?" warn":""));c.innerHTML=SYM[k]||"";c.append(el("span","",sm?TAGS[k][0]:TAGS[k][0]+" · "+TAGS[k][1]));return c};

// ---------- feste Inhalte ----------
const CHECK=[
 ["Đọc nhãn mác trong áo trước","Zuerst das Etikett innen lesen"],
 ["Kiểm tra túi quần áo, lấy hết đồ ra","Taschen leeren"],
 ["Kéo khóa, cài nút","Reißverschlüsse zu, Knöpfe zu"],
 ["Lộn trái áo in hình, quần jean, đồ tối màu","Bedrucktes, Jeans und Dunkles auf links drehen"],
 ["Chia riêng: trắng, màu sáng, màu tối","Sortieren: Weiß, Hell, Dunkel"],
 ["Đồ mới màu tối: giặt riêng lần đầu","Neue dunkle Sachen beim ersten Mal allein waschen"],
 ["Không cho quá đầy: còn nhét vừa một bàn tay","Nicht überladen: eine Hand muss noch reinpassen"],
 ["Đồ màu: dùng nước giặt màu (Color)","Farbiges: Colorwaschmittel"],
 ["Không chắc chắn: 30°C, chế độ nhẹ, vắt 800","Im Zweifel: 30 °C, Feinwäsche, 800 Umdrehungen"],
 ["Đồ đắt tiền: không sấy máy, phơi trên móc","Teure Sachen: kein Trockner, auf den Bügel hängen"],
 ["Không chắc? Hỏi anh Sascha trước!","Unsicher? Erst Sascha fragen!"]];
const RULES=[
 ["🧥","Len, cashmere: chỉ chế độ len hoặc giặt tay nước lạnh. Không vắt mạnh, phơi nằm.","Wolle, Kaschmir: nur Wollprogramm oder Hand, kalt. Nicht auswringen, liegend trocknen."],
 ["👖","Quần jean: lộn trái, 30°C, ít giặt thôi.","Jeans: auf links, 30 °C, selten waschen."],
 ["👔","Áo sơ mi: 30–40°C, phơi trên móc, ủi khi còn hơi ẩm.","Hemden: 30–40 °C, auf dem Bügel trocknen, leicht feucht bügeln."],
 ["🏃","Đồ thể thao: không dùng nước xả vải, không sấy.","Sportsachen: kein Weichspüler, kein Trockner."],
 ["🧴","Vết bẩn: không chà mạnh, thấm bằng nước lạnh.","Flecken: nicht reiben, mit kaltem Wasser tupfen."],
 ["👟","Giày da, áo da, vest: KHÔNG cho vào máy giặt.","Lederschuhe, Leder, Sakkos: NICHT in die Waschmaschine."]];
const PROGS=[
 ["Baumwolle","Cotton / Đồ cotton","Khăn, ga giường, áo thun trắng. 40–60°C.","Handtücher, Bettwäsche, weiße Shirts."],
 ["Pflegeleicht / Synthetik","Đồ tổng hợp","Áo sơ mi, đồ thể thao. 30–40°C.","Hemden, Sportsachen."],
 ["Feinwäsche","Giặt nhẹ","Đồ mỏng, đồ đắt tiền. 30°C, vắt nhẹ.","Feines und Teures. 30 °C, wenig Schleudern."],
 ["Wolle / Handwäsche","Len / giặt tay","Len, cashmere, lụa. Nước lạnh.","Wolle, Kaschmir, Seide. Kalt."],
 ["Jeans","Quần jean","Lộn trái, 30–40°C.","Auf links, 30–40 °C."],
 ["Kurz / Schnell 15'","Nhanh","Đồ hơi bẩn, ít đồ. Không dùng cho đồ đắt.","Leicht verschmutzt, wenig Wäsche."],
 ["Eco 40-60","Tiết kiệm","Lâu nhưng tiết kiệm điện. Đồ bình thường.","Dauert lange, spart Strom."],
 ["Schleudern","Vắt","Số càng cao vắt càng mạnh. Đồ đắt: 800 hoặc ít hơn.","Höher = stärker. Teures: 800 oder weniger."],
 ["Spülen","Xả","Chỉ xả lại bằng nước.","Nur nochmal spülen."],
 ["Start / Pause","Bắt đầu / Tạm dừng","Bấm để chạy hoặc dừng.","Starten oder anhalten."]];

// ---------- Ansichten ----------
function tabs(b){const t=el("div","vgroups");[["items","👕 Đồ của anh · Saschas Sachen"],["check","📋 Trước khi giặt · Vorher"],["sym","🏷️ Ký hiệu · Symbole"],["prog","🧺 Chương trình · Programme"]].forEach(([k,l])=>{const c=el("button","chip"+(tab===k?" on":""),l);c.onclick=()=>{tab=k;store.set("tien.ctab",k);render()};t.append(c)});b.append(t)}
function render(){const b=box();if(!b)return;b.innerHTML="";
  b.append(el("h2","section-title","🧺 Hướng dẫn · Anweisungen"),el("p","note","Giặt đồ đúng cách, không làm hỏng đồ đắt tiền · Richtig waschen, damit nichts kaputt geht."));
  tabs(b);({items:rItems,check:rCheck,sym:rSym,prog:rProg}[tab]||rItems)(b)}
function rCheck(b){const st=store.get("tien.ccheck",[]);const c=el("div","card");c.append(el("div","label","Trước mỗi lần giặt · Vor jeder Wäsche"));
  CHECK.forEach((x,i)=>{const r=el("label","ccheck"+(st[i]?" ok":""));const cb=el("input");cb.type="checkbox";cb.checked=!!st[i];cb.onchange=()=>{st[i]=cb.checked;store.set("tien.ccheck",st);r.classList.toggle("ok",cb.checked);done()};
    const tx=el("span","");tx.append(el("b","",x[0]),el("small","",x[1]));r.append(cb,tx);c.append(r)});
  const res=el("p","cdone");const done=()=>{res.textContent=CHECK.every((_,i)=>st[i])?"🎉 Xong rồi, em giỏi quá! Bấm Start nhé. · Alles erledigt, Start drücken.":""};done();
  const rs=el("button","chip","↺ Làm lại · Zurücksetzen");rs.onclick=()=>{store.set("tien.ccheck",[]);render()};
  c.append(res,rs);b.append(c);
  const r2=el("div","card");r2.append(el("div","label","Quy tắc vàng · Goldene Regeln"));RULES.forEach(x=>{const r=el("div","xrow"),t=el("div","xtx");t.append(el("b","",x[0]+" "+x[1]),el("span","",x[2]));t.onclick=()=>speak(x[1],"vi");r.append(t);r2.append(r)});b.append(r2)}
function rSym(b){const c=el("div","card");c.append(el("div","label","Ký hiệu trên nhãn mác · Pflegesymbole"));
  Object.keys(TAGS).forEach(k=>{const r=el("div","csymrow");const i=el("span","csymbig");i.innerHTML=SYM[k];const t=el("div","xtx");t.append(el("b","",TAGS[k][0]),el("span","",TAGS[k][1]));r.append(i,t);c.append(r)});
  b.append(c,el("p","note","Gạch chéo đỏ = KHÔNG được. Vạch dưới chậu = giặt nhẹ. Chấm = nhiệt độ (càng nhiều chấm càng nóng). · Rotes Kreuz = verboten, Balken = schonend, Punkte = Temperatur."))}
function rProg(b){const c=el("div","card");c.append(el("div","label","Chữ trên máy giặt Đức · Was auf der Maschine steht"));
  PROGS.forEach(x=>{const r=el("div","xrow"),t=el("div","xtx");t.append(el("b","",x[0]+" → "+x[1]),el("i","",x[2]),el("span","",x[3]));t.onclick=()=>speak(x[0],"de");r.append(t);c.append(r)});b.append(c)}

async function rItems(b){
  if(!TT.getPair()){S.needPair(b);b.append(el("p","note","Die Regeln, Symbole und Programme oben gehen auch ohne Kopplung."));return}
  const me=TT.getPair().me;
  const add=el("button","cta",me==="sascha"?"➕ Kleidungsstück hinzufügen":"➕ Thêm đồ · Hinzufügen");b.append(add);
  const form=el("div","card");form.hidden=true;b.append(form);add.onclick=()=>{form.hidden=!form.hidden};
  const m=el("p","note");m.id="c-msg";b.append(m);const msg=t=>m.textContent=t||"";
  // Formular
  let photo="",th="",tags=new Set();
  const pv=el("img","cprev");pv.hidden=true;
  const ph=el("label","chip cfile","📷 Foto vom Teil · Ảnh");const fi=el("input");fi.type="file";fi.accept="image/*";fi.hidden=true;ph.append(fi);
  const lb=el("label","chip cfile","🏷️ Etikett lesen lassen ✨");const fl=el("input");fl.type="file";fl.accept="image/*";fl.hidden=true;lb.append(fl);
  const nde=el("input","xin");nde.placeholder="Name (z. B. Cargo-Shorts oliv)";
  const tg=el("div","ctags");const paintTags=()=>{tg.innerHTML="";Object.keys(TAGS).forEach(k=>{const c=el("button","chip ctagbtn"+(tags.has(k)?" on":""));c.innerHTML=SYM[k];c.append(el("span","",TAGS[k][1]));c.onclick=()=>{tags.has(k)?tags.delete(k):tags.add(k);paintTags()};tg.append(c)})};paintTags();
  const de=el("textarea","xin");de.rows=3;de.placeholder="Hinweise auf Deutsch (z. B. Nur 30 Grad, nie in den Trockner, auf dem Bügel trocknen)";
  const vi=el("textarea","xin");vi.rows=3;vi.placeholder="Tiếng Việt (wird automatisch übersetzt, wenn leer)";
  const save=el("button","cta","💾 Lưu · Speichern");
  const tools=el("div","xtools");tools.append(ph,lb);
  form.append(el("div","label","Neues Teil · Đồ mới"),tools,pv,nde,el("div","label","Waschregeln antippen · Chọn quy tắc"),tg,de,vi,save);
  fi.onchange=async()=>{const f=fi.files&&fi.files[0];if(!f)return;fi.value="";try{photo=await S.resize(f,1024,.78);th=await S.resize(f,240,.7);pv.src=th;pv.hidden=false}catch(e){msg("Foto ging nicht")}};
  fl.onchange=async()=>{const f=fl.files&&fl.files[0];if(!f)return;fl.value="";
    if(!TT.appCode()){msg(errText({code:"no_code"}));return}
    try{msg("✨ Etikett wird gelesen… · Đang đọc nhãn…");const img=await S.resize(f,1280,.8);if(!photo){th=await S.resize(f,240,.7);pv.src=th;pv.hidden=false}
      const r=await fetch("/api/care",{method:"POST",headers:{"Content-Type":"application/json","x-app-code":TT.appCode()},body:JSON.stringify({image:img.split(",")[1]})});
      const d=await r.json().catch(()=>({}));if(!r.ok)throw {code:d.error||"upstream"};
      (d.tags||[]).forEach(t=>tags.add(t));paintTags();if(!nde.value&&d.name_de)nde.value=d.name_de;if(!de.value)de.value=d.de||"";if(!vi.value)vi.value=d.vi||"";nde.dataset.vi=d.name_vi||"";
      msg(d.label?"✓ Etikett gelesen, bitte kurz prüfen.":"Kein Etikett erkannt, Vorschlag nach dem Stoff. Bitte prüfen.")}catch(e){msg("⚠️ "+errText(e))}};
  save.onclick=async()=>{if(!nde.value.trim()){msg("Bitte einen Namen eingeben · Hãy đặt tên");return}save.disabled=true;msg("Speichern… · Đang lưu…");
    try{let v=vi.value.trim(),nv=nde.dataset.vi||"";
      if(!v&&de.value.trim())v=await translate(de.value.trim(),"de","vi").catch(()=>"");
      if(!nv)nv=await translate(nde.value.trim(),"de","vi").catch(()=>"");
      await S.iPut("care",{n:nde.value.trim().slice(0,60),nv:nv.slice(0,60),tags:[...tags],de:de.value.trim().slice(0,600),vi:v.slice(0,600),th},photo||null);
      msg("✓ Gespeichert · Đã lưu");tab="items";render()}catch(e){msg("⚠️ "+errText(e))}save.disabled=false};
  // Liste
  const list=el("div","xsubs");b.append(list);
  const L=await S.iList("care");
  if(!L.length){list.append(el("p","note",me==="sascha"?"Noch keine Teile. Füge deine teuren Sachen hinzu, am besten mit Foto vom Etikett.":"Anh Sascha chưa thêm đồ nào · Noch keine Sachen."));return}
  L.slice().reverse().forEach(x=>{const mt=x.meta||{},c=el("div","card citem");
    const h=el("div","chead");if(mt.th){const i=el("img","cthumb");i.src=mt.th;i.alt="";i.onclick=async()=>{if(x.has_blob){try{const s=await S.iBlob(x.id);if(s)i.src=s;i.classList.toggle("zoom")}catch(e){}}else i.classList.toggle("zoom")};h.append(i)}
    const nm=el("div","xtx");nm.append(el("b","",(mt.nv||mt.n)+(mt.nv?" · "+mt.n:"")));h.append(nm);c.append(h);
    const tw=el("div","ctagl");(mt.tags||[]).forEach(k=>{if(TAGS[k])tw.append(chip(k))});c.append(tw);
    if(mt.vi)c.append(el("p","cvi",mt.vi));if(mt.de)c.append(el("p","cde","🇩🇪 "+mt.de));
    const row=el("div","xtools");const sp=el("button","chip","🔊 Nghe · Vorlesen");sp.onclick=()=>TT.speakQueue([{t:(mt.nv||"")+". "+(mt.tags||[]).map(k=>TAGS[k]?TAGS[k][0]:"").join(". ")+". "+(mt.vi||""),lang:"vi"}]);row.append(sp);
    if(x.sender===me){const d=el("button","chip","🗑");d.onclick=async()=>{if(!d.dataset.ok){d.dataset.ok=1;d.textContent="Sicher? · Chắc chưa?";return}await S.iDel(x.id).catch(()=>{});render()};row.append(d)}
    c.append(row);list.append(c)});
}
$("tab-care").addEventListener("click",()=>requestAnimationFrame(render));
if(!$("view-care").hidden) render();
})();
