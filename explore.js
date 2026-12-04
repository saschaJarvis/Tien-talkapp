// 12. Reiter "Khám phá · Entdecken": Reise-Modus, Rezepte, Live-Untertitel, Orte-Karte, Fotoalben, Gute-Nacht-Nachricht
(function(){
if(!window.TT) return;
const {$,store,speak,translate,errText,showBig}=TT;
const box=()=>$("x-box");
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const back=()=>{const b=el("button","chip","‹ Khám phá · Entdecken");b.onclick=renderHub;return b};
let sub=store.get("tien.xsub","");

// ---------- Inhalte: Reise ----------
// [Satz in Landessprache, Lautschrift, Vietnamesisch, Deutsch]
const TRIPS={
dubai:{em:"🇦🇪",vi:"Dubai",de:"Dubai",lang:"en",tip:"Ở Dubai mọi người nói tiếng Anh. Ở nhà thờ Hồi giáo nhớ che vai và đầu gối. · In Dubai spricht man Englisch. In Moscheen Schultern und Knie bedecken.",rows:[
["Hello!","hê-lâu","Xin chào!","Hallo!"],
["Thank you very much.","xanh kiu ve-ri mất-ch","Cảm ơn rất nhiều.","Vielen Dank."],
["Where is the taxi stand?","que i-dơ đơ thék-xi xtend?","Chỗ đón taxi ở đâu?","Wo ist der Taxistand?"],
["Please take me to this hotel.","pli-dơ thêik mi tu địt-x hâu-ten","Làm ơn chở tôi đến khách sạn này.","Bitte bringen Sie mich zu diesem Hotel."],
["I have a reservation.","ai hép ơ re-dơ-vêi-sần","Tôi đã đặt phòng.","Ich habe eine Reservierung."],
["How much is it?","hao mất i-dit?","Cái này bao nhiêu tiền?","Was kostet das?"],
["Can I pay by card?","ken ai pây bai cát?","Tôi trả bằng thẻ được không?","Kann ich mit Karte zahlen?"],
["Where is the toilet?","que i-dơ đơ thoi-lợt?","Nhà vệ sinh ở đâu?","Wo ist die Toilette?"],
["Water, please.","quo-tơ, pli-dơ","Cho tôi nước.","Wasser, bitte."],
["Is this spicy?","i-dơ địt-x xpai-xi?","Món này có cay không?","Ist das scharf?"],
["Can we take a photo here?","ken uy thêik ơ phâu-tâu hia?","Chúng tôi chụp ảnh ở đây được không?","Dürfen wir hier ein Foto machen?"],
["Where is gate B12?","que i-dơ gêi-t bi thoeo-v?","Cổng B12 ở đâu?","Wo ist Gate B12?"],
["I need help.","ai nít hen-p","Tôi cần giúp đỡ.","Ich brauche Hilfe."],
["Please call the police.","pli-dơ côn đơ pơ-lít-x","Làm ơn gọi cảnh sát.","Bitte rufen Sie die Polizei."],
["Marhaba!","mác-ha-ba","Xin chào! (tiếng Ả Rập)","Hallo! (Arabisch)"],
["Shukran!","súc-ran","Cảm ơn! (tiếng Ả Rập)","Danke! (Arabisch)"]]},
de:{em:"🇩🇪",vi:"Nước Đức",de:"Deutschland",lang:"de",tip:"Chủ nhật hầu hết cửa hàng đóng cửa. Cấp cứu: 112. · Sonntags haben fast alle Geschäfte zu. Notruf: 112.",rows:[
["Guten Tag!","gú-tần tách","Xin chào!","Guten Tag!"],
["Ich verstehe nur ein bisschen Deutsch.","ích phe-stê-ơ nua ain bít-xchần đoi-ch","Tôi chỉ hiểu một chút tiếng Đức.","Ich verstehe nur ein bisschen Deutsch."],
["Können Sie bitte langsamer sprechen?","cớ-nần di bít-tơ lang-da-mơ sprế-chần?","Làm ơn nói chậm hơn được không?","Können Sie bitte langsamer sprechen?"],
["Wo ist der Bahnhof?","vô ít-x đe ban-hốp?","Nhà ga ở đâu?","Wo ist der Bahnhof?"],
["Eine Fahrkarte nach München, bitte.","ai-nơ pha-ca-tơ nác-h muyn-chần, bít-tơ","Cho tôi một vé đi München.","Eine Fahrkarte nach München, bitte."],
["Fährt dieser Zug nach Berlin?","phe-t đi-dơ xúc nác-h Bẹc-lin?","Tàu này có đi Berlin không?","Fährt dieser Zug nach Berlin?"],
["Ein Tisch für zwei, bitte.","ain tít-sơ phuy xvai, bít-tơ","Cho một bàn hai người.","Ein Tisch für zwei, bitte."],
["Ich möchte bezahlen.","ích mớc-h-tơ bơ-xa-lần","Tôi muốn thanh toán.","Ich möchte bezahlen."],
["Kann ich mit Karte zahlen?","can ích mít ca-tơ xa-lần?","Tôi trả bằng thẻ được không?","Kann ich mit Karte zahlen?"],
["Wo ist die Toilette?","vô ít-x đi toa-lét-tơ?","Nhà vệ sinh ở đâu?","Wo ist die Toilette?"],
["Haben Sie WLAN?","há-bần di vê-lan?","Ở đây có wifi không?","Haben Sie WLAN?"],
["Ich habe mich verlaufen.","ích há-bơ mích phe-lau-phần","Tôi bị lạc đường.","Ich habe mich verlaufen."],
["Ich brauche einen Arzt.","ích brau-khơ ai-nần a-xt","Tôi cần bác sĩ.","Ich brauche einen Arzt."],
["Das ist mein Freund Sascha.","đát ít-x main phroi-n-t Sa-sa","Đây là bạn trai tôi, Sascha.","Das ist mein Freund Sascha."],
["Bitte rufen Sie einen Krankenwagen!","bít-tơ rú-phần di ai-nần cran-cần-va-gần","Làm ơn gọi xe cứu thương!","Bitte rufen Sie einen Krankenwagen!"]]},
vn:{em:"🇻🇳",vi:"Việt Nam",de:"Vietnam",lang:"vi",tip:"Für Sascha: Lautschrift in deutscher Schreibweise. Beim Bezahlen auf dem Markt ruhig freundlich handeln. · Cho Sascha.",rows:[
["Xin chào!","sin tschau","Xin chào!","Hallo!"],
["Cảm ơn nhiều.","gam ön njeu","Cảm ơn nhiều.","Vielen Dank."],
["Chào bác! / Chào cô!","tschau bak / tschau ko","Chào bác! / Chào cô!","Hallo! (zu Älteren)"],
["Tôi là người Đức.","toi la nguoi Duk","Tôi là người Đức.","Ich bin Deutscher."],
["Tôi không hiểu.","toi khong hieu","Tôi không hiểu.","Ich verstehe nicht."],
["Bao nhiêu tiền?","bau njeu tien?","Bao nhiêu tiền?","Was kostet das?"],
["Đắt quá! Bớt đi được không?","dat kwa! böt di duok khong?","Đắt quá! Bớt đi được không?","Zu teuer! Geht es billiger?"],
["Cho tôi một ly cà phê sữa đá.","tscho toi mot li ka fe sua da","Cho tôi một ly cà phê sữa đá.","Einen Eiskaffee mit Milch, bitte."],
["Không cay nhé.","khong kai njä","Không cay nhé.","Bitte nicht scharf."],
["Ngon quá!","ngon kwa","Ngon quá!","Sehr lecker!"],
["Tính tiền!","tinj tien","Tính tiền!","Die Rechnung, bitte!"],
["Nhà vệ sinh ở đâu?","nja ve sinj ö dau?","Nhà vệ sinh ở đâu?","Wo ist die Toilette?"],
["Làm ơn đi chậm thôi.","lam ön di tscham thoi","Làm ơn đi chậm thôi.","Bitte langsamer fahren."],
["Dừng ở đây.","jung ö dai","Dừng ở đây.","Hier anhalten."],
["Một, hai, ba, dô!","mot, hai, ba, jo","Một, hai, ba, dô!","Eins, zwei, drei, Prost!"],
["Cứu với!","kuu vöi","Cứu với!","Hilfe!"]]}};

function renderTrip(){
  const b=box(); b.innerHTML=""; b.append(back());
  b.append(el("h2","section-title","✈️ Du lịch · Reise-Modus"),el("p","note","Hoạt động không cần mạng · Funktioniert ohne Internet. Tippen = vorlesen, ⤢ = groß zeigen."));
  const k=store.get("tien.trip","dubai"), tabs=el("div","vgroups");
  Object.entries(TRIPS).forEach(([id,t])=>{const c=el("button","chip"+(k===id?" on":""),t.em+" "+t.vi+" · "+t.de);c.onclick=()=>{store.set("tien.trip",id);renderTrip()};tabs.append(c)});
  b.append(tabs);
  const t=TRIPS[k]; b.append(el("p","note xtip","💡 "+t.tip));
  t.rows.forEach(r=>{const row=el("div","xrow");
    const tx=el("div","xtx");tx.append(el("b","",r[0]),el("i","","🗣 "+r[1]),el("span","",t.lang==="vi"?r[3]:r[2]+(t.lang==="en"?" · "+r[3]:"")));
    tx.onclick=()=>speak(r[0],t.lang);
    const big=el("button","chip xbig","⤢");big.title="Groß zeigen";big.onclick=()=>showBig(r[0],t.lang==="vi"?r[3]:r[2],t.lang);
    row.append(tx,big);b.append(row)});
}

// ---------- Inhalte: Rezepte ----------
// Zutaten: [Deutsch, Laut DE, Englisch, Laut EN, Vietnamesisch, Laut VI]
const RECIPES=[
{id:"pho",em:"🍜",vi:"Phở bò",de:"Phở mit Rindfleisch",min:"3 Std.",ing:[
["das Rindfleisch","đát rin-t-phlai-sơ","beef","bíp","thịt bò","thit bo"],
["die Reisnudeln","đi rai-x-nu-đồn","rice noodles","rai-x nu-đồ-x","bánh phở","bain fö"],
["die Zwiebel","đi xvi-bồ","onion","ă-ni-ần","hành tây","hainj tai"],
["der Ingwer","đe inh-vơ","ginger","gin-giơ","gừng","gung"],
["der Sternanis","đe xtéc-a-nít-x","star anise","xta e-nít-x","hoa hồi","hwa hoi"],
["der Zimt","đe xim-t","cinnamon","xí-nơ-mần","quế","kwe"],
["die Fischsoße","đi phít-sơ-dô-xơ","fish sauce","phít-s xo-x","nước mắm","nuok mam"],
["die Frühlingszwiebeln","đi phruy-linh-x-xvi-bồn","spring onions","xprinh ă-ni-ần-x","hành lá","hainj la"],
["die Limette","đi li-mét-tơ","lime","lai-m","chanh","tschainj"]],
steps:[["Ninh xương bò với nước khoảng 3 tiếng.","Rinderknochen etwa 3 Stunden in Wasser köcheln."],
["Nướng hành tây và gừng cho thơm rồi cho vào nồi.","Zwiebel und Ingwer anrösten und in den Topf geben."],
["Thêm hoa hồi và quế, nêm nước mắm.","Sternanis und Zimt dazu, mit Fischsoße abschmecken."],
["Trụng bánh phở, xếp thịt bò thái mỏng lên trên.","Reisnudeln kurz kochen, dünnes Rindfleisch darauflegen."],
["Chan nước dùng thật nóng, thêm hành lá và chanh.","Mit heißer Brühe übergießen, Frühlingszwiebeln und Limette dazu."]]},
{id:"goi",em:"🥢",vi:"Gỏi cuốn",de:"Sommerrollen",min:"30 Min.",ing:[
["das Reispapier","đát rai-x-pa-pia","rice paper","rai-x pêi-pơ","bánh tráng","bain tschang"],
["die Garnelen","đi ga-nê-lần","shrimp","srim-p","tôm","tom"],
["der Salat","đe da-lát","lettuce","lét-tít-x","rau xà lách","rau sa laik"],
["die Minze","đi min-xơ","mint","min-t","rau húng","rau hung"],
["die Gurke","đi gua-cơ","cucumber","kiu-cầm-bơ","dưa leo","jua leo"],
["die Reisnudeln","đi rai-x-nu-đồn","rice noodles","rai-x nu-đồ-x","bún","bun"],
["die Erdnusssoße","đi ét-nút-x-dô-xơ","peanut sauce","pi-nát xo-x","tương đậu phộng","tuong dau fong"]],
steps:[["Luộc tôm và bún.","Garnelen und Reisnudeln kochen."],
["Nhúng bánh tráng vào nước ấm vài giây.","Reispapier ein paar Sekunden in warmes Wasser tauchen."],
["Xếp rau, bún, tôm lên bánh tráng.","Salat, Nudeln und Garnelen auf das Reispapier legen."],
["Cuộn chặt tay như cuốn chả giò.","Fest einrollen wie eine Frühlingsrolle."],
["Chấm với tương đậu phộng.","Mit Erdnusssoße dippen."]]},
{id:"banhmi",em:"🥖",vi:"Bánh mì",de:"Vietnamesisches Sandwich",min:"20 Min.",ing:[
["das Baguette","đát ba-ghét","baguette","be-ghét","bánh mì","bain mi"],
["das Schweinefleisch","đát svai-nơ-phlai-sơ","pork","pót","thịt heo","thit häo"],
["die Karotte","đi ca-rót-tơ","carrot","ké-rợt","cà rốt","ka rot"],
["der Koriander","đe cô-ri-an-đơ","coriander","co-ri-én-đơ","ngò","ngo"],
["die Chili","đi chi-li","chili","chí-li","ớt","öt"],
["die Mayonnaise","đi ma-dô-nê-dơ","mayonnaise","mêi-ơ-nêi-x","xốt mayonnaise","sot majonäs"]],
steps:[["Ngâm cà rốt thái sợi với giấm và đường.","Karottenstreifen in Essig und Zucker einlegen."],
["Nướng bánh mì cho giòn.","Baguette knusprig aufbacken."],
["Phết xốt mayonnaise, cho thịt vào.","Mayonnaise aufstreichen, Fleisch hineinlegen."],
["Thêm cà rốt, dưa leo, ngò và ớt.","Karotten, Gurke, Koriander und Chili dazu."]]},
{id:"kartoffel",em:"🥔",vi:"Salad khoai tây Đức",de:"Kartoffelsalat",min:"40 Min.",ing:[
["die Kartoffeln","đi ca-tóp-phồn","potatoes","pơ-thêi-tâu-x","khoai tây","khwai tai"],
["der Essig","đe ét-xích","vinegar","ví-nơ-gơ","giấm","jam"],
["das Öl","đát ơn","oil","oi-l","dầu ăn","jau an"],
["der Senf","đe den-f","mustard","mát-xtợt","mù tạt","mu tat"],
["die Brühe","đi bruy-ơ","broth","brót-th","nước dùng","nuok jung"],
["das Salz","đát dan-x","salt","xon-t","muối","muoi"],
["der Pfeffer","đe phép-phơ","pepper","pé-pơ","tiêu","tieu"]],
steps:[["Luộc khoai tây chín, bóc vỏ, thái lát.","Kartoffeln kochen, schälen, in Scheiben schneiden."],
["Đun nước dùng với giấm, muối, tiêu, mù tạt.","Brühe mit Essig, Salz, Pfeffer und Senf erwärmen."],
["Rưới lên khoai còn ấm, để thấm 30 phút.","Über die warmen Kartoffeln gießen, 30 Minuten ziehen lassen."],
["Cuối cùng thêm dầu ăn và hành.","Zum Schluss Öl und Zwiebeln dazu."]]},
{id:"pfann",em:"🥞",vi:"Bánh kếp",de:"Pfannkuchen",min:"20 Min.",ing:[
["das Mehl","đát mên","flour","phlao-ơ","bột mì","bot mi"],
["die Eier","đi ai-ơ","eggs","ét-g-x","trứng","tschung"],
["die Milch","đi min-ch","milk","min-k","sữa","sua"],
["die Butter","đi bút-tơ","butter","bát-tơ","bơ","bö"],
["der Zucker","đe xúc-cơ","sugar","sú-gơ","đường","duong"],
["die Pfanne","đi phan-nơ","pan","pen","chảo","tschau"]],
steps:[["Trộn bột mì, trứng, sữa và một chút đường.","Mehl, Eier, Milch und etwas Zucker verrühren."],
["Để bột nghỉ 10 phút.","Teig 10 Minuten ruhen lassen."],
["Làm nóng chảo với một ít bơ.","Pfanne mit etwas Butter erhitzen."],
["Đổ một lớp bột mỏng, chiên hai mặt vàng.","Dünn Teig hineingießen, beide Seiten goldbraun braten."]]},
{id:"schnitzel",em:"🍖",vi:"Thịt chiên xù kiểu Đức",de:"Schnitzel",min:"30 Min.",ing:[
["das Schnitzel","đát snít-xồ","cutlet","cát-lợt","miếng thịt lát","mieng thit lat"],
["das Mehl","đát mên","flour","phlao-ơ","bột mì","bot mi"],
["das Ei","đát ai","egg","ét-g","trứng","tschung"],
["das Paniermehl","đát pa-nia-mên","breadcrumbs","bréc-crăm-x","bột chiên xù","bot tschien su"],
["die Zitrone","đi xi-trô-nơ","lemon","lé-mần","chanh vàng","tschainj vang"],
["braten","bra-tần","to fry","tu phrai","chiên","tschien"]],
steps:[["Đập thịt cho mỏng.","Fleisch dünn klopfen."],
["Lăn qua bột mì, trứng, rồi bột chiên xù.","In Mehl, Ei und dann Paniermehl wenden."],
["Chiên trong nhiều dầu đến khi vàng giòn.","In viel Öl goldbraun und knusprig braten."],
["Ăn với chanh vàng và salad khoai tây.","Mit Zitrone und Kartoffelsalat essen."]]}];
if(typeof VOCAB_GROUPS!=="undefined") VOCAB_GROUPS.cook={em:"🍲",vi:"Nấu ăn",de:"Kochen"};

function renderRecipes(){
  const b=box(); b.innerHTML=""; b.append(back());
  b.append(el("h2","section-title","🍲 Nấu ăn · Rezepte"),el("p","note","Món Việt và món Đức, kèm từ vựng · Vietnamesisch und deutsch kochen, mit Vokabeln."));
  const grid=el("div","xgrid");
  RECIPES.forEach(r=>{const c=el("button","xtile");c.append(el("span","xem",r.em),el("b","",r.vi),el("small","",r.de+" · "+r.min));c.onclick=()=>renderRecipe(r);grid.append(c)});
  b.append(grid);
}
function renderRecipe(r){
  const b=box(); b.innerHTML="";
  const bk=el("button","chip","‹ Rezepte");bk.onclick=renderRecipes;b.append(bk);
  b.append(el("h2","section-title",r.em+" "+r.vi+" · "+r.de),el("p","note","⏱ "+r.min));
  const L=store.get("tien.lang.learn","de");
  const ing=el("div","card");ing.append(el("div","label","Nguyên liệu · Zutaten"));
  r.ing.forEach(x=>{const row=el("div","xrow");const tx=el("div","xtx");tx.append(el("b","",x[4]+" · "+x[0]),el("i","","🗣 "+x[1]+"  ·  🇬🇧 "+x[2]));tx.onclick=()=>speak(x[0],"de");row.append(tx);ing.append(row)});
  const add=el("button","cta","➕ Thêm vào từ vựng · Zu den Vokabeln");
  add.onclick=()=>{const n=TT.addWords("de",r.ing.map(x=>({w:x[0],p:x[1],m:x[4]})),"cook")+TT.addWords("en",r.ing.map(x=>({w:x[2],p:x[3],m:x[4]})),"cook")+TT.addWords("vi",r.ing.map(x=>({w:x[4],p:x[5],m:x[0]})),"cook");
    add.textContent=n?"✓ Đã thêm · Hinzugefügt":"✓ Đã có rồi · Schon drin";add.disabled=true};
  ing.append(add);b.append(ing);
  const st=el("div","card");st.append(el("div","label","Cách làm · Zubereitung"));
  r.steps.forEach((s,i)=>{const row=el("div","xstep");row.append(el("span","xn",String(i+1)));const tx=el("div","xtx");tx.append(el("b","",s[0]),el("span","",s[1]));tx.onclick=()=>speak(s[1],"de");row.append(tx);st.append(row)});
  b.append(st);
  b.append(el("p","note","Tippen = auf Deutsch vorlesen · Chạm để nghe tiếng Đức"));
}

// ---------- Live-Untertitel ----------
const SPEECH={vi:"vi-VN",de:"de-DE",en:"en-US"}, FLAG={vi:"🇻🇳",de:"🇩🇪",en:"🇬🇧"};
let sr=null, srOn=false, subs=[];
function stopSubs(){srOn=false;try{sr&&sr.stop()}catch(e){};sr=null}
function renderSubs(){
  const b=box(); b.innerHTML=""; b.append(back());
  b.append(el("h2","section-title","💬 Phụ đề trực tiếp · Live-Untertitel"));
  b.append(el("p","note","Đặt điện thoại giữa hai người. Ai nói thì bấm cờ của mình. · Handy zwischen euch legen. Wer spricht, tippt seine Flagge. Beim Telefonieren: Anruf auf Lautsprecher an einem zweiten Gerät."));
  const other=store.get("tien.xsubo","de"), cur=store.get("tien.xsubl","vi");
  const o=el("div","vgroups");[["de","🇩🇪 Deutsch"],["en","🇬🇧 English"]].forEach(([k,l])=>{const c=el("button","chip"+(other===k?" on":""),"Mit · Với "+l);c.onclick=()=>{store.set("tien.xsubo",k);if(cur!=="vi")store.set("tien.xsubl",k);restart()};o.append(c)});b.append(o);
  const who=el("div","xwho");
  [["vi","🇻🇳 Tiên nói"],[other,FLAG[other]+(other==="de"?" Deutsch spricht":" English speaks")]].forEach(([k,l])=>{const c=el("button","xspk"+(cur===k&&srOn?" on":""),l);c.onclick=()=>{store.set("tien.xsubl",k);srOn=true;restart()};who.append(c)});
  b.append(who);
  const stp=el("button","chip",srOn?"⏹ Dừng · Stopp":"Bấm cờ để bắt đầu · Flagge tippen zum Starten");stp.disabled=!srOn;stp.onclick=()=>{stopSubs();renderSubs()};b.append(stp);
  const live=el("div","xlive");live.id="x-live";b.append(live);
  const list=el("div","xsubs");list.id="x-subs";b.append(list);paintSubs();
  if(!(window.SpeechRecognition||window.webkitSpeechRecognition))b.append(el("p","note","Mikrofon-Erkennung geht in diesem Browser nicht. Bitte Safari nutzen."));
}
function paintSubs(){const l=$("x-subs");if(!l)return;l.innerHTML="";
  subs.slice(-30).reverse().forEach(s=>{const d=el("div","xsub "+(s.from==="vi"?"me":"them"));d.append(el("b","",s.tr||"…"),el("small","",FLAG[s.from]+" "+s.t));d.onclick=()=>speak(s.tr,s.to);l.append(d)})}
function restart(){try{sr&&sr.stop()}catch(e){};sr=null;renderSubs();if(srOn)startSubs()}
function startSubs(){
  const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SRC)return;
  const from=store.get("tien.xsubl","vi"), to=from==="vi"?store.get("tien.xsubo","de"):"vi";
  const r=new SRC();sr=r;r.lang=SPEECH[from];r.continuous=true;r.interimResults=true;
  let done=0;
  r.onresult=e=>{let interim="";
    for(let i=done;i<e.results.length;i++){const x=e.results[i];if(x.isFinal){done=i+1;const t=x[0].transcript.trim();if(t)push(t,from,to)}else interim+=x[0].transcript}
    const lv=$("x-live");if(lv)lv.textContent=interim?FLAG[from]+" "+interim:""};
  r.onerror=e=>{if(["not-allowed","service-not-allowed","audio-capture"].includes(e.error)){srOn=false;const lv=$("x-live");if(lv)lv.textContent="Bitte Mikrofon erlauben · Hãy cho phép micro"}};
  r.onend=()=>{if(srOn&&sr===r){try{startSubs()}catch(e){}}};
  try{r.start()}catch(e){}
}
async function push(t,from,to){const s={t,from,to,tr:""};subs.push(s);subs=subs.slice(-60);paintSubs();
  try{s.tr=await translate(t,from,to)}catch(e){s.tr="⚠️ "+errText(e)}paintSubs()}

// ---------- Übersicht ----------
const ITEMS=[
 ["trip","✈️","Du lịch","Reise-Modus","Dubai · Deutschland · Vietnam, offline",renderTrip],
 ["cook","🍲","Nấu ăn","Rezepte","Phở, Bánh mì, Schnitzel … mit Vokabeln",renderRecipes],
 ["subs","💬","Phụ đề","Live-Untertitel","Reden und sofort übersetzt lesen",renderSubs]];
function renderHub(){
  stopSubs(); sub=""; store.set("tien.xsub","");
  const b=box(); b.innerHTML="";
  b.append(el("h2","section-title","Khám phá · Entdecken"),el("p","note","Những điều mới cho hai đứa mình · Neues für euch zwei"));
  const grid=el("div","xgrid");
  ITEMS.concat(window.TTX||[]).forEach(([id,em,vi,de,info,fn])=>{const c=el("button","xtile");c.dataset.x=id;c.append(el("span","xem",em),el("b","",vi),el("small","",de+" · "+info));c.onclick=()=>{sub=id;store.set("tien.xsub",id);fn()};grid.append(c)});
  b.append(grid);
}
window.TTXP={box,el,back,renderHub};
function open(){const all=ITEMS.concat(window.TTX||[]);const it=all.find(x=>x[0]===sub);if(it&&it[0]!=="subs")it[5]();else renderHub()}
$("tab-explore").addEventListener("click",()=>requestAnimationFrame(open));
document.querySelectorAll(".tabbar button").forEach(t=>{if(t.id!=="tab-explore")t.addEventListener("click",stopSubs)});
if(!$("view-explore").hidden) open();
})();
