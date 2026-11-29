// Entdecken, Teil 2: Orte-Karte, Fotoalben mit Vokabel-Karten, Gute-Nacht-Nachricht.
// Gemeinsame Daten liegen im Supabase-Projekt "tien-talkapp-chat" (Tabelle pair_items), Zugriff nur über RPC + geheimen Raum-Code.
(function(){
if(!window.TT) return;
const {$,store,speak,translate,errText}=TT;
const X=()=>window.TTXP;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const today=()=>new Date().toISOString().slice(0,10);
if(typeof VOCAB_GROUPS!=="undefined") VOCAB_GROUPS.album={em:"📸",vi:"Album ảnh",de:"Fotoalbum"};

// ---------- gemeinsamer Speicher ----------
const P=()=>TT.getPair();
async function iList(kind){const p=P();if(!p)return [];
  try{const L=await TT.sbRpc("item_list",{p_room:p.room,p_kind:kind,p_after:0});const live=L.filter(x=>!x.deleted);store.set("tien.items."+kind,live);return live}
  catch(e){return store.get("tien.items."+kind,[])}}
async function iPut(kind,meta,blob){const p=P();return TT.sbRpc("item_put",{p_room:p.room,p_kind:kind,p_sender:p.me,p_meta:meta,p_blob:blob||null})}
const blobs={};
async function iBlob(id){if(blobs[id])return blobs[id];const p=P();const b=await TT.sbRpc("item_blob",{p_room:p.room,p_id:id});blobs[id]=b;return b}
async function iDel(id){const p=P();return TT.sbRpc("item_del",{p_room:p.room,p_id:id})}
function needPair(b){const c=el("div","card");c.append(el("p","note","Phần này dùng chung với Sascha. Hãy kết nối trước ở mục \"Nhắn tin\". · Das teilt ihr zu zweit. Bitte zuerst im Reiter „Wir zwei“ koppeln."));
  const go=el("button","cta","💞 Zu „Wir zwei“");go.onclick=()=>$("tab-pair").click();c.append(go);b.append(c)}
function head(b,title,info){b.innerHTML="";b.append(X().back(),el("h2","section-title",title));if(info)b.append(el("p","note",info))}
const msg=t=>{const m=$("x-msg");if(m)m.textContent=t||""};

function resize(file,max,q){return new Promise((ok,no)=>{const img=new Image();img.onload=()=>{const k=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
  const c=document.createElement("canvas");c.width=Math.round(img.naturalWidth*k);c.height=Math.round(img.naturalHeight*k);c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(img.src);ok(c.toDataURL("image/jpeg",q))};
  img.onerror=no;img.src=URL.createObjectURL(file)})}

const VMAX=1150000;
function vFrame(file,max,q){return new Promise(ok=>{const v=document.createElement("video");v.muted=true;v.playsInline=true;v.setAttribute("playsinline","");v.preload="auto";
  const u=URL.createObjectURL(file),done=x=>{URL.revokeObjectURL(u);ok(x)};const t=setTimeout(()=>done(""),8000);
  v.onloadeddata=()=>{try{v.currentTime=Math.min(.5,(v.duration||1)/2)}catch(e){}};
  v.onseeked=()=>{clearTimeout(t);try{const k=Math.min(1,max/Math.max(v.videoWidth,v.videoHeight));const c=document.createElement("canvas");c.width=Math.round(v.videoWidth*k);c.height=Math.round(v.videoHeight*k);c.getContext("2d").drawImage(v,0,0,c.width,c.height);done(c.toDataURL("image/jpeg",q))}catch(e){done("")}};
  v.onerror=()=>{clearTimeout(t);done("")};v.src=u})}

// ---------- Orte-Karte ----------
let map=null, layer=null, pick=null;
function loadLeaflet(){if(window.L&&window.L.map)return Promise.resolve();return new Promise((ok,no)=>{
  const css=document.createElement("link");css.rel="stylesheet";css.href="vendor/leaflet/leaflet.css";document.head.append(css);
  const s=document.createElement("script");s.src="vendor/leaflet/leaflet.js";s.onload=ok;s.onerror=no;document.head.append(s)})}
async function renderMap(){
  const b=X().box();head(b,"🗺️ Kỷ niệm · Unsere Orte","Những nơi hai đứa mình đã đến · Orte, an denen ihr zusammen wart.");
  if(!P()){needPair(b);return}
  const mp=el("div","xmap");mp.id="x-map";b.append(mp);
  const tools=el("div","xtools");
  const here=el("button","chip","📍 Hier bin ich · Tôi ở đây"), q=el("input","xin");q.placeholder="Ort suchen · Tìm địa điểm";q.enterKeyHint="search";
  tools.append(q,here);b.append(tools);
  const form=el("div","card xform");form.hidden=true;form.id="x-form";
  const n=el("input","xin");n.placeholder="Name · Tên (z. B. Erstes Date)";const note=el("textarea","xin");note.placeholder="Erinnerung · Kỷ niệm";note.rows=2;
  const d=el("input","xin");d.type="date";d.value=today();
  const save=el("button","cta","💾 Lưu · Speichern");form.append(el("div","label","Ort speichern · Lưu nơi này"),n,d,note,save);b.append(form);
  const mm=el("p","note");mm.id="x-msg";b.append(mm);
  const list=el("div","xsubs");list.id="x-places";b.append(list);
  const setPick=(lat,lng)=>{pick={lat,lng};form.hidden=false;if(map){if(map._pick)map.removeLayer(map._pick);map._pick=L.circleMarker([lat,lng],{radius:9,color:"#E2675A",fillOpacity:.8}).addTo(map);map.setView([lat,lng],Math.max(map.getZoom(),14))}n.focus()};
  here.onclick=()=>{if(!navigator.geolocation){msg("Kein GPS");return}msg("Suche Standort… · Đang tìm…");navigator.geolocation.getCurrentPosition(p=>{msg("");setPick(p.coords.latitude,p.coords.longitude)},()=>msg("Standort nicht erlaubt · Hãy cho phép vị trí"),{enableHighAccuracy:true,timeout:15000})};
  q.onkeydown=async e=>{if(e.key!=="Enter"||!q.value.trim())return;msg("Suche… · Đang tìm…");
    try{const r=await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&q="+encodeURIComponent(q.value.trim()));const j=await r.json();
      if(!j.length){msg("Nicht gefunden · Không tìm thấy");return}msg("");if(!n.value)n.value=q.value.trim();setPick(+j[0].lat,+j[0].lon)}catch(e){msg("Kein Internet · Không có mạng")}};
  save.onclick=async()=>{if(!pick||!n.value.trim()){msg("Bitte Ort und Name · Hãy chọn nơi và đặt tên");return}save.disabled=true;
    try{await iPut("place",{n:n.value.trim().slice(0,80),t:note.value.trim().slice(0,500),d:d.value,lat:+pick.lat.toFixed(6),lng:+pick.lng.toFixed(6)});
      form.hidden=true;n.value="";note.value="";pick=null;if(map&&map._pick)map.removeLayer(map._pick);msg("✓ Gespeichert · Đã lưu");paintPlaces()}
    catch(e){msg("⚠️ "+errText(e))}save.disabled=false};
  try{await loadLeaflet()}catch(e){mp.textContent="Karte braucht Internet · Bản đồ cần mạng";mp.classList.add("off")}
  if(window.L&&$("x-map")===mp){L.Icon.Default.imagePath="vendor/leaflet/images/";map=L.map(mp,{zoomControl:true,attributionControl:true}).setView([25,60],2);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap"}).addTo(map);
    layer=L.layerGroup().addTo(map);map.on("click",e=>setPick(e.latlng.lat,e.latlng.lng))}
  b.append(el("p","note","Tippe auf die Karte, um einen Ort zu setzen · Chạm vào bản đồ để chọn nơi"));
  paintPlaces();
}
async function paintPlaces(){const L0=await iList("place"),list=$("x-places");if(!list)return;list.innerHTML="";
  if(layer)layer.clearLayers();const pts=[];
  L0.slice().reverse().forEach(x=>{const m=x.meta||{};if(typeof m.lat!=="number")return;pts.push([m.lat,m.lng]);
    if(layer){const mk=L.marker([m.lat,m.lng]).addTo(layer);mk.bindPopup("<b></b><br><small></small><p></p>");mk.on("popupopen",ev=>{const c=ev.popup.getElement();c.querySelector("b").textContent=m.n;c.querySelector("small").textContent=m.d||"";c.querySelector("p").textContent=m.t||""})}
    const r=el("div","xrow"),tx=el("div","xtx");tx.append(el("b","","📍 "+m.n),el("i","",(m.d||"")+(x.sender?" · "+(x.sender==="sascha"?"Sascha":"Tiên"):"")),el("span","",m.t||""));
    tx.onclick=()=>{if(map){map.setView([m.lat,m.lng],15);window.scrollTo({top:0,behavior:"smooth"})}};
    const del=el("button","chip xbig","🗑");del.title="Löschen";del.onclick=async()=>{if(del.dataset.ok){await iDel(x.id).catch(()=>{});paintPlaces()}else{del.dataset.ok=1;del.textContent="Sicher?"}};
    r.append(tx,del);list.append(r)});
  if(!pts.length)list.append(el("p","note","Noch keine Orte · Chưa có nơi nào"));
  if(map&&pts.length&&!map._fit){map._fit=1;map.fitBounds(pts,{padding:[30,30],maxZoom:13})}
}

// ---------- Fotoalben ----------
let album=store.get("tien.album","");
async function renderAlbums(){
  const b=X().box();head(b,"📸 Album ảnh · Fotoalben","Ảnh chung, mỗi ảnh thành thẻ từ vựng · Gemeinsame Fotos, aus jedem Foto werden Vokabel-Karten.");
  if(!P()){needPair(b);return}
  const L0=await iList("photo"), names=[...new Set(L0.map(x=>(x.meta||{}).a||"Chung · Allgemein"))];
  if(!album||!names.includes(album))album=names[0]||"Chung · Allgemein";
  const chips=el("div","vgroups");names.concat(names.includes(album)?[]:[album]).forEach(a=>{const c=el("button","chip"+(a===album?" on":""),a);c.onclick=()=>{album=a;store.set("tien.album",a);renderAlbums()};chips.append(c)});
  const nw=el("button","chip","➕ Album");chips.append(nw);b.append(chips);
  const na=el("div","xtools");na.hidden=true;const ni=el("input","xin");ni.placeholder="Tên album · Name des Albums";const nok=el("button","chip","OK");na.append(ni,nok);b.append(na);
  nw.onclick=()=>{na.hidden=false;ni.focus()};
  nok.onclick=()=>{const v=ni.value.trim();if(v){album=v.slice(0,40);store.set("tien.album",album);renderAlbums()}};ni.onkeydown=e=>{if(e.key==="Enter")nok.click()};
  const up=el("label","cta xup","📷 Thêm ảnh / video · Foto oder Video");const fi=el("input");fi.type="file";fi.accept="image/*,video/*";fi.hidden=true;up.append(fi);b.append(up);
  const m=el("p","note");m.id="x-msg";b.append(m);
  fi.onchange=async()=>{const f=fi.files&&fi.files[0];if(!f)return;fi.value="";
    const isVid=/^video\//.test(f.type);
    if(isVid&&f.size>VMAX){msg("⚠️ Video zu groß ("+(f.size/1048576).toFixed(1)+" MB). Höchstens ca. 1,1 MB, also ein paar Sekunden. · Video quá dài, chỉ vài giây thôi.");return}
    try{msg(isVid?"Video wird vorbereitet… · Đang xử lý video…":"Bild wird vorbereitet… · Đang xử lý ảnh…");
      let big,th,poster;
      if(isVid){big=await toB64(f);poster=await vFrame(f,1280,.78);th=await vFrame(f,240,.7)}else{big=await resize(f,1280,.78);th=await resize(f,240,.7);poster=big}
      let info={vi:"",de:"",words:[]};
      if(poster&&TT.appCode()&&navigator.onLine!==false){msg("✨ Sascha sucht Vokabeln im Bild… · Đang tìm từ vựng…");
        try{const r=await fetch("/api/words",{method:"POST",headers:{"Content-Type":"application/json","x-app-code":TT.appCode()},body:JSON.stringify({image:poster.split(",")[1]})});const d=await r.json().catch(()=>({}));if(r.ok)info=d}catch(e){}}
      msg("Speichern… · Đang lưu…");
      await iPut("photo",{a:album,th:th||"",d:today(),vi:info.vi||"",de:info.de||"",w:info.words||[],vid:isVid?1:0},big);msg("✓ Gespeichert · Đã lưu");renderAlbums()}
    catch(e){msg("⚠️ "+errText(e))}};
  const grid=el("div","xphotos");
  L0.filter(x=>((x.meta||{}).a||"Chung · Allgemein")===album).reverse().forEach(x=>{const t=el("button","xph"+((x.meta||{}).vid?" vid":""));const i=el("img");i.src=(x.meta||{}).th||"";i.alt="";t.append(i);t.onclick=()=>renderPhoto(x);grid.append(t)});
  if(!grid.children.length)b.append(el("p","note","Album trống · Noch keine Fotos in diesem Album"));
  b.append(grid);
}
async function renderPhoto(x){
  const b=X().box(),m=x.meta||{};b.innerHTML="";const bk=el("button","chip","‹ "+(m.a||"Album"));bk.onclick=renderAlbums;b.append(bk);
  if(m.vid){const v=el("video","xbigimg");v.controls=true;v.playsInline=true;v.setAttribute("playsinline","");if(m.th)v.poster=m.th;b.append(v);
    iBlob(x.id).then(s=>{if(s)v.src=s}).catch(()=>{})}
  else{const img=el("img","xbigimg");img.src=m.th||"";img.alt="";b.append(img);
    iBlob(x.id).then(s=>{if(s)img.src=s}).catch(()=>{})}
  if(m.vi||m.de)b.append(el("p","xcap",(m.vi||"")+(m.de?" · "+m.de:"")));
  b.append(el("p","note",(m.d||"")+(x.sender?" · "+(x.sender==="sascha"?"Sascha":"Tiên"):"")));
  const W=m.w||[];
  if(W.length){const c=el("div","card");c.append(el("div","label","Thẻ từ vựng · Vokabel-Karten"));
    W.forEach(w=>{const r=el("div","xrow"),tx=el("div","xtx");tx.append(el("b","",w[4]+" · "+w[0]),el("i","","🗣 "+w[1]+"  ·  🇬🇧 "+w[2]),el("span","","🇻🇳 "+w[5]));tx.onclick=()=>speak(w[0],"de");r.append(tx);c.append(r)});
    const add=el("button","cta","➕ Thêm vào từ vựng · Zu den Vokabeln");
    add.onclick=()=>{const n=TT.addWords("de",W.map(w=>({w:w[0],p:w[1],m:w[4]})),"album")+TT.addWords("en",W.map(w=>({w:w[2],p:w[3],m:w[4]})),"album")+TT.addWords("vi",W.map(w=>({w:w[4],p:w[5],m:w[0]})),"album");add.textContent=n?"✓ Đã thêm · Hinzugefügt":"✓ Đã có rồi · Schon drin";add.disabled=true};
    c.append(add);b.append(c)}
  const del=el("button","chip","🗑 Foto löschen · Xóa ảnh");del.onclick=async()=>{if(!del.dataset.ok){del.dataset.ok=1;del.textContent="Wirklich löschen? · Chắc chưa?";return}await iDel(x.id).catch(()=>{});renderAlbums()};b.append(del);
}

// ---------- Gute-Nacht-Nachricht ----------
let rec=null, chunks=[], recUrl="", recData="", recMime="";
const toB64=blob=>new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(r.result);r.readAsDataURL(blob)});
async function renderNight(){
  const b=X().box();head(b,"🌙 Chúc ngủ ngon · Gute-Nacht-Nachricht");
  if(!P()){needPair(b);return}
  const me=P().me;
  if(me==="sascha"){
    b.append(el("p","note","Sprich Tien abends eine kurze Nachricht auf Vietnamesisch auf. Sie hört sie und übt den Satz auf Deutsch."));
    const c=el("div","card");
    const de=el("textarea","xin");de.rows=2;de.placeholder="Was willst du sagen? (Deutsch) z. B. Schlaf gut, mein Schatz.";
    const tr=el("button","chip","🇻🇳 Auf Vietnamesisch übersetzen");
    const vi=el("textarea","xin");vi.rows=2;vi.placeholder="Vietnamesisch (zum Vorlesen beim Aufnehmen)";
    tr.onclick=async()=>{if(!de.value.trim())return;tr.disabled=true;try{vi.value=await translate(de.value.trim(),"de","vi")}catch(e){msg("⚠️ "+errText(e))}tr.disabled=false};
    const hear=el("button","chip","🔊 Aussprache anhören");hear.onclick=()=>speak(vi.value,"vi");
    const rb=el("button","cta","🎙️ Aufnehmen");const pl=el("audio");pl.controls=true;pl.hidden=true;pl.className="xaudio";
    rb.onclick=async()=>{
      if(rec&&rec.state==="recording"){rec.stop();return}
      if(!navigator.mediaDevices||!window.MediaRecorder){msg("Aufnahme geht hier nicht. Ohne Aufnahme liest die App den Text vor.");return}
      try{const s=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];
        rec=new MediaRecorder(s);rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
        rec.onstop=async()=>{s.getTracks().forEach(t=>t.stop());const bl=new Blob(chunks,{type:rec.mimeType||"audio/mp4"});recMime=bl.type;recData=await toB64(bl);
          if(recUrl)URL.revokeObjectURL(recUrl);recUrl=URL.createObjectURL(bl);pl.src=recUrl;pl.hidden=false;rb.textContent="🎙️ Neu aufnehmen";rb.classList.remove("live");msg(recData.length>1500000?"Zu lang, bitte kürzer (max. ca. 1 Minute)":"")};
        rec.start();rb.textContent="⏹ Stopp";rb.classList.add("live");setTimeout(()=>{if(rec&&rec.state==="recording")rec.stop()},60000)}
      catch(e){msg("Bitte Mikrofon erlauben")}};
    const send=el("button","cta","💌 An Tien senden");
    send.onclick=async()=>{if(!vi.value.trim()&&!recData){msg("Bitte Text oder Aufnahme");return}if(recData.length>1500000){msg("Aufnahme zu lang");return}send.disabled=true;
      try{let d=de.value.trim();if(!d&&vi.value.trim())d=await translate(vi.value.trim(),"vi","de").catch(()=>"");
        await iPut("night",{vi:vi.value.trim().slice(0,400),de:d.slice(0,400),mime:recMime||"",d:today()},recData||null);
        msg("✓ Gesendet. Tien sieht sie im Reiter Entdecken.");de.value="";vi.value="";recData="";pl.hidden=true;paintNights()}catch(e){msg("⚠️ "+errText(e))}send.disabled=false};
    c.append(de,tr,vi,hear,rb,pl,send);b.append(c);
  }else b.append(el("p","note","Tin nhắn chúc ngủ ngon của Sascha. Nghe, rồi tập nói câu tiếng Đức. · Saschas Gute-Nacht-Nachrichten: anhören und den deutschen Satz üben."));
  const m=el("p","note");m.id="x-msg";b.append(m);
  const list=el("div","xsubs");list.id="x-nights";b.append(list);paintNights();
}
async function paintNights(){const L0=await iList("night"),list=$("x-nights");if(!list)return;list.innerHTML="";
  store.set("tien.nightseen",L0.length?L0[L0.length-1].id:0);nDot();
  if(!L0.length){list.append(el("p","note","Chưa có tin nhắn · Noch keine Nachricht"));return}
  L0.slice().reverse().slice(0,20).forEach((x,i)=>{const m=x.meta||{},c=el("div","card xnight"+(i===0?" new":""));
    c.append(el("div","label","🌙 "+(m.d||"")));
    if(m.vi)c.append(el("b","xnvi",m.vi));if(m.de)c.append(el("span","xnde","🇩🇪 "+m.de));
    const row=el("div","xtools");
    const play=el("button","chip","▶️ Nghe · Anhören");play.onclick=async()=>{if(x.has_blob){play.disabled=true;try{const s=await iBlob(x.id);const a=new Audio(s);a.play().catch(()=>speak(m.vi,"vi"))}catch(e){speak(m.vi,"vi")}play.disabled=false}else speak(m.vi,"vi")};
    row.append(play);
    if(m.de){const pr=el("button","chip","🎤 Tập nói · Nachsprechen"),f=el("input");f.hidden=true;const res=el("span","xres");
      pr.onclick=()=>{speak(m.de,"de");setTimeout(()=>TT.listen("de",pr,f,()=>{const p=TT.matchPct(f.value,m.de);res.textContent=(p>=85?"🌟 ":"💪 ")+p+" % · "+f.value;f.value=""},t=>{res.textContent=t},null,{target:m.de}),1800)};
      row.append(pr);c.append(row,res)}else c.append(row);
    if(P().me===x.sender){const del=el("button","chip","🗑");del.onclick=async()=>{await iDel(x.id).catch(()=>{});paintNights()};row.append(del)}
    list.append(c)});
}
function nDot(){const t=$("tab-explore");if(!t)return;const L0=store.get("tien.items.night",[]);const last=L0.length?L0[L0.length-1]:null;
  t.classList.toggle("dot",!!(last&&last.sender!==(P()||{}).me&&last.id>store.get("tien.nightseen",0)))}
setTimeout(async()=>{if(P()){await iList("night");nDot()}},4000);

window.TTS={iList,iPut,iBlob,iDel,resize,needPair};
window.TTX=[
 ["map","🗺️","Kỷ niệm","Unsere Orte","Karte mit gemeinsamen Erinnerungen",renderMap],
 ["album","📸","Album ảnh","Fotoalben","Fotos werden Vokabel-Karten",renderAlbums],
 ["night","🌙","Chúc ngủ ngon","Gute Nacht","Saschas Sprachnachricht zum Üben",renderNight]];
})();
