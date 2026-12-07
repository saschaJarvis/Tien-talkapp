// 15. Lernstufen nach dem Gemeinsamen Europäischen Referenzrahmen (GER: Pre-A1, A1, A2, B1, B2, C1, C2)
// Wie beim Goethe-Institut und bei Cambridge: Tien startet ganz unten und steigt erst nach einem bestandenen Stufentest (ab 60 %) auf.
// Vokabeln mit Lernkartei nach Leitner: richtig = ein Fach höher (später wieder), falsch = zurück in Fach 1.
// Alle Inhalte sind selbst geschrieben, keine Texte aus echten Prüfungen.
// Zeilen: [Deutsch, Lautschrift DE, Englisch, Lautschrift EN, Vietnamesisch]
(function(){
if(!window.TT) return;
const {$,store,speak,listen,matchPct}=TT;
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};

const LV=[
{id:"pre",n:"Pre-A1",vi:"Khởi đầu",de:"Starter",em:"🌱",
 can:[["Chào hỏi và tạm biệt","Grüßen und sich verabschieden"],["Nói tên mình","Sagen, wie man heißt"],["Đếm từ 1 đến 10","Zählen von 1 bis 10"],["Nói có, không, cảm ơn","Ja, nein und danke sagen"]],
 w:[
["Hallo","ha-lô","Hello","hê-lâu","Xin chào"],
["Tschüss","chuýt","Bye","bai","Tạm biệt"],
["Danke","đăng-cơ","Thank you","xanh kiu","Cảm ơn"],
["Bitte","bít-tơ","Please","pli-dơ","Làm ơn"],
["ja","da","yes","dét","có / vâng"],
["nein","nai-n","no","nâu","không"],
["ich","ích","I","ai","tôi / em"],
["du","đu","you","diu","bạn / anh"],
["eins","ai-nx","one","oan","một"],
["zwei","xvai","two","thu","hai"],
["drei","đrai","three","thơ-ri","ba"],
["vier","phia","four","pho","bốn"],
["fünf","phuyn-ph","five","phai-v","năm"],
["sechs","dếch-x","six","xích-x","sáu"],
["sieben","di-bần","seven","xe-vần","bảy"],
["acht","ác-t","eight","êi-t","tám"],
["neun","noi-n","nine","nai-n","chín"],
["zehn","xên","ten","ten","mười"],
["das Wasser","đát vát-xơ","water","quo-tơ","nước"],
["der Mann","đe man","man","men","người đàn ông"],
["die Frau","đi phrao","woman","quú-mần","người phụ nữ"],
["gut","gút","good","gút","tốt"],
["Entschuldigung","en-xun-đi-gung","Sorry","xo-ri","Xin lỗi"],
["Guten Morgen","gú-tần mó-gần","Good morning","gút mo-ninh","Chào buổi sáng"]],
 s:[
["Ich heiße Tien.","ích hai-xơ Tien","My name is Tien.","mai nêm i-dơ Tien","Tôi tên là Tien."],
["Wie heißt du?","vi hai-xt đu?","What is your name?","quát i-dơ dio nêm?","Bạn tên là gì?"],
["Wie geht's?","vi ghết-x?","How are you?","hao a diu?","Bạn khỏe không?"],
["Mir geht es gut.","mia ghết ét gút","I am fine.","ai em phai-n","Tôi khỏe."],
["Ich komme aus Vietnam.","ích cóm-mơ ao-x Vi-ết-nam","I am from Vietnam.","ai em phrom Vi-ết-nam","Tôi đến từ Việt Nam."],
["Danke, gut.","đăng-cơ, gút","Thanks, good.","thenh-x, gút","Cảm ơn, tốt."],
["Wasser, bitte.","vát-xơ, bít-tơ","Water, please.","quo-tơ, pli-dơ","Cho tôi nước."],
["Das ist Sascha.","đát ít Sa-sa","This is Sascha.","địt-x i-dơ Sa-sa","Đây là Sascha."]]},
{id:"a11",n:"A1.1",vi:"Sơ cấp 1",de:"Anfänger 1",em:"🌿",
 can:[["Nói về gia đình","Über die Familie sprechen"],["Gọi đồ ăn, đồ uống","Essen und Trinken bestellen"],["Nói các ngày trong tuần","Die Wochentage nennen"],["Hỏi giờ","Nach der Uhrzeit fragen"]],
 w:[
["die Mutter","đi mút-tơ","mother","má-đờ","mẹ"],
["der Vater","đe pha-tơ","father","pha-đờ","bố"],
["das Kind","đát kin-t","child","chai-l","đứa trẻ"],
["die Schwester","đi xvét-xtơ","sister","xít-xtờ","chị / em gái"],
["der Bruder","đe brú-đơ","brother","brá-đờ","anh / em trai"],
["essen","ét-xần","to eat","tu ít","ăn"],
["trinken","trinh-cần","to drink","tu đrinh-k","uống"],
["das Brot","đát brốt","bread","bret","bánh mì"],
["der Kaffee","đe ca-phê","coffee","có-phi","cà phê"],
["der Tee","đe tê","tea","ti","trà"],
["die Milch","đi mil-ch","milk","miu-k","sữa"],
["der Reis","đe rai-x","rice","rai-x","cơm / gạo"],
["Montag","môn-tác","Monday","măn-đây","thứ Hai"],
["Dienstag","đin-xtác","Tuesday","chiu-đây","thứ Ba"],
["Mittwoch","mít-vốc","Wednesday","quen-đây","thứ Tư"],
["Donnerstag","đó-nơ-xtác","Thursday","thơ-đây","thứ Năm"],
["Freitag","phrai-tác","Friday","phrai-đây","thứ Sáu"],
["Samstag","dam-xtác","Saturday","xe-tơ-đây","thứ Bảy"],
["Sonntag","dôn-tác","Sunday","xăn-đây","Chủ nhật"],
["heute","hoi-tơ","today","tu-đây","hôm nay"],
["morgen","mó-gần","tomorrow","tu-mo-râu","ngày mai"],
["die Uhr","đi u-a","clock / o'clock","clóc","đồng hồ / giờ"],
["haben","ha-bần","to have","tu hev","có"],
["sein","dai-n","to be","tu bi","là / thì"]],
 s:[
["Ich habe eine Schwester.","ích ha-bơ ai-nơ xvét-xtơ","I have a sister.","ai hev ơ xít-xtờ","Tôi có một chị gái."],
["Meine Mutter heißt Lan.","mai-nơ mút-tơ hai-xt Lan","My mother's name is Lan.","mai má-đờ-x nêm i-dơ Lan","Mẹ tôi tên là Lan."],
["Ich trinke gern Kaffee.","ích trinh-cơ ghen ca-phê","I like drinking coffee.","ai lai-k đrinh-kinh có-phi","Tôi thích uống cà phê."],
["Ich möchte einen Tee.","ích mớc-tơ ai-nần tê","I would like a tea.","ai út lai-k ơ ti","Tôi muốn một ly trà."],
["Heute ist Montag.","hoi-tơ ít môn-tác","Today is Monday.","tu-đây i-dơ măn-đây","Hôm nay là thứ Hai."],
["Wie spät ist es?","vi xpết ít ét?","What time is it?","quát thai-m i-dit?","Mấy giờ rồi?"],
["Es ist drei Uhr.","ét ít đrai u-a","It is three o'clock.","ít i-dơ thơ-ri ơ-clóc","Bây giờ là ba giờ."],
["Morgen habe ich Zeit.","mó-gần ha-bơ ích xai-t","I have time tomorrow.","ai hev thai-m tu-mo-râu","Ngày mai tôi rảnh."]]},
{id:"a12",n:"A1.2",vi:"Sơ cấp 2",de:"Anfänger 2",em:"🍀",
 can:[["Mua sắm và hỏi giá","Einkaufen und nach dem Preis fragen"],["Nói về nhà ở","Über die Wohnung sprechen"],["Nói chỗ nào đau","Sagen, wo es wehtut"],["Nói về thời tiết","Über das Wetter sprechen"]],
 w:[
["kaufen","cao-phần","to buy","tu bai","mua"],
["kosten","cót-xtần","to cost","tu cót-xt","giá / tốn"],
["teuer","toi-ơ","expensive","ích-xpen-xiv","đắt"],
["billig","bí-lích","cheap","chíp","rẻ"],
["das Geld","đát ghen-t","money","má-ni","tiền"],
["der Supermarkt","đe xu-pơ-mác-t","supermarket","xu-pơ-ma-kịt","siêu thị"],
["die Wohnung","đi vô-nung","flat / apartment","ơ-pát-mần","căn hộ"],
["das Zimmer","đát xim-mơ","room","rum","phòng"],
["die Küche","đi kuy-chơ","kitchen","kít-chần","nhà bếp"],
["das Bad","đát bát","bathroom","bát-rum","phòng tắm"],
["das Bett","đát bét","bed","bét","giường"],
["der Kopf","đe cóp-ph","head","hét","đầu"],
["der Bauch","đe bao-kh","stomach","xtá-mấc","bụng"],
["der Arzt","đe a-xt","doctor","đóc-tờ","bác sĩ"],
["krank","crăng-k","sick","xích","ốm"],
["die Schmerzen","đi xme-xần","pain","pêin","đau"],
["das Wetter","đát vét-tơ","weather","que-đờ","thời tiết"],
["die Sonne","đi dôn-nơ","sun","xăn","mặt trời"],
["der Regen","đe rê-gần","rain","rêin","mưa"],
["kalt","can-t","cold","câu-l","lạnh"],
["warm","vam","warm","quom","ấm"],
["groß","grốt-x","big","bích","to / lớn"],
["klein","clai-n","small","xmon","nhỏ"],
["brauchen","brao-khần","to need","tu nít","cần"]],
 s:[
["Was kostet das?","vát cót-xtất đát?","How much is this?","hao mất i-dơ địt-x?","Cái này bao nhiêu tiền?"],
["Das ist zu teuer.","đát ít xu toi-ơ","That is too expensive.","đét i-dơ thu ích-xpen-xiv","Cái đó đắt quá."],
["Ich brauche Milch und Brot.","ích brao-khơ mil-ch un-t brốt","I need milk and bread.","ai nít miu-k en bret","Tôi cần sữa và bánh mì."],
["Meine Wohnung hat drei Zimmer.","mai-nơ vô-nung hát đrai xim-mơ","My flat has three rooms.","mai phlét he-x thơ-ri rum-x","Căn hộ của tôi có ba phòng."],
["Ich habe Kopfschmerzen.","ích ha-bơ cóp-ph-xme-xần","I have a headache.","ai hev ơ hét-êik","Tôi bị đau đầu."],
["Ich bin krank.","ích bin crăng-k","I am sick.","ai em xích","Tôi bị ốm."],
["Heute regnet es.","hoi-tơ rếch-nết ét","It is raining today.","ít i-dơ rêi-ninh tu-đây","Hôm nay trời mưa."],
["Es ist sehr kalt.","ét ít de can-t","It is very cold.","ít i-dơ ve-ri câu-l","Trời rất lạnh."]]},
{id:"a21",n:"A2.1",vi:"Sơ trung cấp 1",de:"Grundstufe 1",em:"🌳",
 can:[["Kể chuyện đã xảy ra hôm qua","Erzählen, was gestern war"],["Đi lại bằng tàu, xe buýt","Mit Bahn und Bus unterwegs sein"],["Nói về công việc","Über die Arbeit sprechen"],["Hẹn gặp","Einen Termin ausmachen"]],
 w:[
["gestern","ghét-xtơn","yesterday","dét-xtơ-đây","hôm qua"],
["letzte Woche","lét-xtơ vó-khơ","last week","lát-xt quíc","tuần trước"],
["der Zug","đe xúc","train","trêin","tàu hỏa"],
["der Bus","đe bút-x","bus","bát-x","xe buýt"],
["die Fahrkarte","đi pha-ca-tơ","ticket","thí-kịt","vé"],
["der Bahnhof","đe ban-hốp","station","xtêi-sần","nhà ga"],
["abfahren","áp-pha-rần","to depart","tu đi-pát","khởi hành"],
["ankommen","an-cóm-mần","to arrive","tu ơ-rai-v","đến nơi"],
["umsteigen","um-xtai-gần","to change (trains)","tu chên-dờ","đổi tàu / xe"],
["die Arbeit","đi a-bai-t","work","quớc","công việc"],
["arbeiten","a-bai-tần","to work","tu quớc","làm việc"],
["der Kollege","đe cô-lê-gơ","colleague","có-lích","đồng nghiệp"],
["der Chef","đe sép","boss","bót-x","sếp"],
["der Termin","đe te-min","appointment","ơ-poi-n-mần","cuộc hẹn"],
["Zeit haben","xai-t ha-bần","to have time","tu hev thai-m","có thời gian"],
["vorher","pho-he","before","bi-pho","trước đó"],
["danach","đa-nác","after that","áp-tờ đét","sau đó"],
["schon","sôn","already","on-re-đi","đã / rồi"],
["noch nicht","nóc ních-t","not yet","nót dét","chưa"],
["die Reise","đi rai-dơ","trip","tríp","chuyến đi"],
["der Urlaub","đe u-lao-p","holiday","hó-li-đây","kỳ nghỉ"],
["besuchen","bơ-dú-khần","to visit","tu ví-dít","thăm"],
["vergessen","phe-ghét-xần","to forget","tu phơ-ghét","quên"],
["verstehen","phe-xtê-ần","to understand","tu ăn-đơ-xtend","hiểu"]],
 s:[
["Gestern war ich im Kino.","ghét-xtơn va ích im ki-nô","Yesterday I was at the cinema.","dét-xtơ-đây ai quơ-dơ ét đơ xi-nơ-mơ","Hôm qua tôi đi xem phim."],
["Ich habe Pho gekocht.","ích ha-bơ phở gơ-cốc-t","I cooked pho.","ai cúc-t phở","Tôi đã nấu phở."],
["Wann fährt der Zug ab?","van phe-t đe xúc áp?","When does the train leave?","quen đa-dơ đơ trêin liv?","Khi nào tàu chạy?"],
["Ich muss in Köln umsteigen.","ích mút-x in cơn um-xtai-gần","I have to change in Cologne.","ai hép tu chên-dờ in cơ-lôn","Tôi phải đổi tàu ở Köln."],
["Ich arbeite in einem Restaurant.","ích a-bai-tơ in ai-nầm rét-xtô-răng","I work in a restaurant.","ai quớc in ơ rét-xtơ-ron","Tôi làm việc ở một nhà hàng."],
["Hast du morgen Zeit?","hát-xt đu mó-gần xai-t?","Do you have time tomorrow?","đu diu hev thai-m tu-mo-râu?","Ngày mai bạn rảnh không?"],
["Ich habe einen Termin beim Arzt.","ích ha-bơ ai-nần te-min bai-m a-xt","I have a doctor's appointment.","ai hev ơ đóc-tờ-x ơ-poi-n-mần","Tôi có hẹn với bác sĩ."],
["Wir haben meine Familie besucht.","vi-a ha-bần mai-nơ pha-mi-li-ơ bơ-dúc-t","We visited my family.","uy ví-dít-tịt mai phe-mơ-li","Chúng tôi đã thăm gia đình tôi."]]},
{id:"a22",n:"A2.2",vi:"Sơ trung cấp 2",de:"Grundstufe 2",em:"🌲",
 can:[["Nói kế hoạch","Pläne machen"],["Nói cảm xúc và ý kiến","Gefühle und Meinung sagen"],["So sánh","Dinge vergleichen"],["Viết tin nhắn ngắn","Eine kurze Nachricht schreiben"]],
 w:[
["planen","pla-nần","to plan","tu plen","lên kế hoạch"],
["vielleicht","phi-lai-ch-t","maybe","mêi-bi","có lẽ"],
["bestimmt","bơ-xtim-t","definitely","đé-phi-nít-li","chắc chắn"],
["glücklich","gluýc-lích","happy","hé-pi","hạnh phúc"],
["traurig","trao-rích","sad","xét","buồn"],
["müde","muy-đơ","tired","thai-ợt","mệt"],
["Angst haben","ăng-xt ha-bần","to be afraid","tu bi ơ-phrêi-t","sợ"],
["finden (meinen)","phin-đần","to think (opinion)","tu thinh-k","thấy / nghĩ"],
["die Meinung","đi mai-nung","opinion","ơ-pi-ni-ần","ý kiến"],
["besser","bét-xơ","better","bé-tờ","tốt hơn"],
["am besten","am bét-xtần","best","bét-xt","tốt nhất"],
["mehr","me-a","more","mo","nhiều hơn"],
["weniger","vê-ni-gơ","less","lét-x","ít hơn"],
["als","an-x","than","đen","hơn (so sánh)"],
["die Nachricht","đi nác-rích-t","message","mét-xịt","tin nhắn"],
["schreiben","xrai-bần","to write","tu rai-t","viết"],
["antworten","an-t-vo-tần","to answer","tu an-xờ","trả lời"],
["einladen","ai-n-la-đần","to invite","tu in-vai-t","mời"],
["die Party","đi pa-ti","party","pa-ti","bữa tiệc"],
["der Geburtstag","đe gơ-bua-x-tác","birthday","bớt-đây","sinh nhật"],
["das Geschenk","đát gơ-sen-k","present","pré-dần","quà"],
["sich freuen","dích phroi-ần","to be glad","tu bi glét","vui mừng"],
["leider","lai-đơ","unfortunately","ăn-pho-chơ-nợt-li","tiếc là"],
["weil","vai-l","because","bi-cót-x","vì"]],
 s:[
["Am Wochenende will ich nach Berlin fahren.","am vó-khần-en-đơ vin ích nác be-lin pha-rần","At the weekend I want to go to Berlin.","ét đơ quíc-en ai quon tu gâu tu bơ-lin","Cuối tuần tôi muốn đi Berlin."],
["Ich bin müde, weil ich viel gearbeitet habe.","ích bin muy-đơ, vai-l ích phin gơ-a-bai-tất ha-bơ","I am tired because I worked a lot.","ai em thai-ợt bi-cót-x ai quớc-t ơ lót","Tôi mệt vì tôi đã làm việc nhiều."],
["Ich finde Deutsch schwer, aber schön.","ích phin-đơ đoi-ch xve, a-bơ sơn","I think German is hard but beautiful.","ai thinh-k giơ-mần i-dơ hát bất biu-ti-phun","Tôi thấy tiếng Đức khó nhưng hay."],
["Der Zug ist schneller als der Bus.","đe xúc ít xnél-lơ an-x đe bút-x","The train is faster than the bus.","đơ trêin i-dơ phát-xtờ đen đơ bát-x","Tàu nhanh hơn xe buýt."],
["Ich freue mich auf deinen Geburtstag.","ích phroi-ơ mích ao-ph đai-nần gơ-bua-x-tác","I am looking forward to your birthday.","ai em lúc-kinh pho-quợt tu dio bớt-đây","Tôi mong đến sinh nhật của bạn."],
["Leider kann ich nicht kommen.","lai-đơ can ích ních-t cóm-mần","Unfortunately I cannot come.","ăn-pho-chơ-nợt-li ai ken-nót cam","Tiếc là tôi không đến được."],
["Vielleicht gehen wir ins Kino.","phi-lai-ch-t ghê-ần vi-a in-x ki-nô","Maybe we will go to the cinema.","mêi-bi uy uyn gâu tu đơ xi-nơ-mơ","Có lẽ chúng ta sẽ đi xem phim."],
["Danke für das schöne Geschenk!","đăng-cơ phuya đát sơ-nơ gơ-sen-k!","Thank you for the lovely present!","xanh kiu pho đơ lắp-vli pré-dần!","Cảm ơn món quà đẹp!"]]},
{id:"b1",n:"B1",vi:"Trung cấp",de:"Mittelstufe",em:"⛰️",soon:1,can:[["Nói chuyện về hầu hết chủ đề hằng ngày","Über fast alle Alltagsthemen sprechen"],["Kể chuyện và lý do","Erzählen und begründen"]]},
{id:"b2",n:"B2",vi:"Trung cao cấp",de:"Gute Mittelstufe",em:"🏔️",soon:1,can:[["Nói trôi chảy với người bản xứ","Fließend mit Muttersprachlern sprechen"]]},
{id:"c1",n:"C1",vi:"Cao cấp",de:"Fortgeschritten",em:"🌄",soon:1,can:[["Hiểu văn bản khó, nói tự nhiên","Schwierige Texte verstehen, spontan sprechen"]]},
{id:"c2",n:"C2",vi:"Thành thạo",de:"Fast wie Muttersprache",em:"👑",soon:1,can:[["Hiểu gần như mọi thứ","Praktisch alles verstehen"]]}];
const READY=LV.filter(l=>!l.soon).length;
const FL={de:"🇩🇪",en:"🇬🇧"}, LN={de:["Đức","Deutsch"],en:["Anh","Englisch"]};

// ---------- Stand ----------
const st=lang=>store.get("tien.cefr."+lang,{lv:0,tests:[]});
const setSt=(lang,s)=>store.set("tien.cefr."+lang,s);
const lvOf=lang=>Math.min(st(lang).lv,READY-1);
const label=lang=>LV[st(lang).lv]?LV[st(lang).lv].n:"Pre-A1";
const row2item=(r,lang)=>lang==="de"?{w:r[0],p:r[1],m:r[4]}:{w:r[2],p:r[3],m:r[4]};
const sent2item=(r,lang)=>lang==="de"?{ex:r[0],exp:r[1],exm:r[4]}:{ex:r[2],exp:r[3],exm:r[4]};
function words(lang,upto){const k=upto==null?lvOf(lang):upto;return LV[k].w.map(r=>row2item(r,lang))}
function sents(lang,upto){const k=upto==null?lvOf(lang):upto;return LV[k].s.map(r=>sent2item(r,lang))}
// für die Tages-Challenge: Wörter und Sätze der aktuellen Stufe, Sätze mit Beispiel für Sprechen und Satz bauen
function pool(lang,withEx){const k=lvOf(lang);if(withEx)return sents(lang,k).map(x=>({w:x.ex,m:x.exm,...x}));
  const L=words(lang,k);if(k>0)L.push(...words(lang,k-1).slice(0,8));return L}

// ---------- Lernkartei (Leitner) ----------
const BOX=[0,1,2,4,8,16];  // Fach 1 bis 5: nach so vielen Tagen wieder fragen
const DAY=864e5;
const lk=lang=>"tien.leit."+lang;
const keyW=x=>x.w.toLowerCase();
function cards(lang){return store.get(lk(lang),{})}
function known(lang,k){const C=cards(lang);return words(lang,k).filter(x=>(C[keyW(x)]||{}).b>=3).length}
function due(lang){const C=cards(lang),now=Date.now(),L=[];
  for(let k=0;k<=lvOf(lang);k++)words(lang,k).forEach(x=>{const c=C[keyW(x)];if(c&&c.due<=now)L.push(x)});
  return L}
function fresh(lang){const C=cards(lang);return words(lang).filter(x=>!C[keyW(x)])}
function grade(lang,x,ok){const C=cards(lang),c=C[keyW(x)]||{b:0},b=ok?Math.min(5,c.b+1):1;C[keyW(x)]={b,due:Date.now()+BOX[b]*DAY-36e5};store.set(lk(lang),C);window.STUDY&&STUDY.act("card")}

// ---------- Ansicht ----------
let lang=store.get("tien.cefr.view","de");
const box=()=>$("lv-box");
function show(){const v=document.getElementById("view-levels");if(!v)return;document.querySelectorAll(".tabbar button").forEach(x=>x.setAttribute("aria-selected","false"));document.querySelectorAll(".view").forEach(x=>x.hidden=x!==v);window.scrollTo(0,0);render()}
function goHome(){const t=document.querySelector('.tabbar button[data-view="home"]');if(t)t.click()}
function back(){const b=el("button","chip","‹ Cấp độ · Stufen");b.onclick=render;return b}
function render(){const b=box();b.replaceChildren();const S=st(lang),cur=Math.min(S.lv,LV.length-1);
  b.append(el("h2","gtitle","🎓 Cấp độ · Lernstufen"));
  b.append(el("p","note","Theo khung châu Âu (như Viện Goethe, Cambridge). Em bắt đầu từ đầu, thi đạt 60 % là lên cấp. · Nach dem Europäischen Referenzrahmen (wie Goethe-Institut und Cambridge). Ab 60 % im Stufentest geht es eine Stufe höher."));
  const lg=el("div","row");lg.style.gap="8px";["de","en"].forEach(k=>{const x=el("button","chip"+(lang===k?" on":""),FL[k]+" "+LN[k][0]+" · "+LN[k][1]+" · "+label(k));x.onclick=()=>{lang=k;store.set("tien.cefr.view",k);render()};lg.append(x)});b.append(lg);
  // Leiter
  const lad=el("div","lvlad");LV.forEach((l,i)=>{const s=i<S.lv?"done":i===cur?"now":"lock";const r=el("div","lvstep "+s);
    r.innerHTML=`<span class="em">${s==="done"?"✅":s==="lock"?"🔒":l.em}</span><b>${l.n}</b><small></small>`;r.querySelector("small").textContent=l.vi+" · "+l.de;lad.prepend(r)});
  b.append(lad);
  const L=LV[cur];
  if(L.soon){b.append(el("p","note","🎉 Em đã qua tất cả các cấp hiện có! Cấp "+L.n+" sẽ được thêm sau. · Alle bisherigen Stufen geschafft! "+L.n+" kommt bald dazu."));b.append(home());return}
  const c=el("div","lvcard");c.append(el("b","lvh",L.em+" "+L.n+" · "+L.vi+" · "+L.de));
  c.append(el("small","dmean","Mục tiêu · Das kannst du danach:"));
  const ul=el("ul","lvcan");L.can.forEach(([v,d])=>{const li=el("li");li.append(el("span",null,v),el("small",null,d));ul.append(li)});c.append(ul);
  const kn=known(lang,cur),tot=L.w.length;
  const pb=el("div","dch-bar wk");pb.innerHTML=`<i style="width:${Math.round(100*kn/tot)}%"></i>`;
  c.append(el("small","dmean","🗂 Từ đã thuộc · Wörter sicher: "+kn+"/"+tot),pb);
  const d=due(lang).length,f=Math.min(8,fresh(lang).length);
  const go=el("button","cta","🗂 Ôn từ · Lernkartei"+(d+f?" ("+(d+f)+")":" ✓"));go.onclick=()=>review();
  const t=el("button","cta lvtest","📝 Thi lên cấp · Stufentest "+L.n);t.onclick=()=>test(cur);
  c.append(go,t);
  const last=S.tests.filter(x=>x.lv===cur).slice(-1)[0];
  c.append(el("small","dmean",(kn<tot*.7?"💡 Nên thuộc ~70 % từ trước khi thi · Tipp: erst ~70 % der Wörter lernen. ":"")+(last?"Lần trước · Letztes Mal: "+last.p+"%":"")));
  b.append(c);
  const sl=el("details","lvlist");sl.append(el("summary",null,"📖 Từ và câu của cấp này · Wörter und Sätze dieser Stufe"));
  words(lang,cur).forEach(x=>{const r=el("button","lvw");r.innerHTML="<b></b><i></i><small></small>";r.querySelector("b").textContent=x.w;r.querySelector("i").textContent=x.p;r.querySelector("small").textContent=x.m;r.onclick=()=>speak(x.w,lang);sl.append(r)});
  sents(lang,cur).forEach(x=>{const r=el("button","lvw s");r.innerHTML="<b></b><i></i><small></small>";r.querySelector("b").textContent=x.ex;r.querySelector("i").textContent=x.exp;r.querySelector("small").textContent=x.exm;r.onclick=()=>speak(x.ex,lang);sl.append(r)});
  b.append(sl,home())}
function home(){const h=el("button","chip","‹ Trang chủ · Start");h.onclick=goHome;return h}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

// Lernkartei: Bedeutung sehen, Wort hören, aus 4 wählen
function review(){const b=box();b.replaceChildren();b.append(back(),el("h2","gtitle","🗂 Ôn từ · Lernkartei"));
  const Q=shuffle(due(lang)).concat(shuffle(fresh(lang)).slice(0,8));const all=words(lang).concat(lvOf(lang)?words(lang,lvOf(lang)-1):[]);
  const c=el("div","dcard");b.append(c);let i=0,ok=0;
  const boxes=el("div","lvboxes");b.append(boxes);
  const drawBoxes=()=>{const C=cards(lang),n=[0,0,0,0,0,0];words(lang).forEach(x=>{n[(C[keyW(x)]||{b:0}).b]++});boxes.innerHTML=n.map((v,k)=>`<span><b>${v}</b><small>${k?"Ngăn "+k:"Mới"}</small></span>`).join("")};drawBoxes();
  const step=()=>{c.replaceChildren();if(i>=Q.length){c.append(el("b","dbig",Q.length?"🎉 Xong! "+ok+"/"+Q.length+" đúng":"✓ Hôm nay không còn từ nào"),el("small","dmean",Q.length?"Fertig! Die Kartei fragt jedes Wort wieder, wenn es Zeit ist.":"Heute ist nichts mehr fällig. Morgen geht es weiter."));c.append(back());return}
    const x=Q[i++];c.append(el("small","dmean",i+"/"+Q.length+" · Chọn từ đúng · Das richtige Wort wählen"),el("b","dbig",x.m));
    const opts=shuffle(shuffle(all.filter(y=>y.w!==x.w)).slice(0,3).concat([x]));const g=el("div","dopts");
    opts.forEach(o=>{const bt=el("button","chip");bt.innerHTML="<b></b><small></small>";bt.querySelector("b").textContent=o.w;bt.querySelector("small").textContent=o.p||"";
      bt.onclick=()=>{g.querySelectorAll("button").forEach(y=>y.disabled=true);const r=o===x;grade(lang,x,r);if(r){ok++;bt.classList.add("good")}else{bt.classList.add("bad");g.children[opts.indexOf(x)].classList.add("good")}speak(x.w,lang);drawBoxes();setTimeout(step,r?1000:1900)};g.append(bt)});
    c.append(g)};step()}

// ---------- Stufentest (eigene Aufgaben im Stil von Goethe A1 / Cambridge Starters) ----------
function test(k){const W=words(lang,k),S=sents(lang,k),lvl=LV[k];
  const items=[];
  shuffle(S).slice(0,4).forEach(x=>items.push({part:"hear",x}));
  shuffle(W).slice(0,4).forEach(x=>items.push({part:"read",x}));
  shuffle(W).slice(0,3).forEach(x=>items.push({part:"write",x}));
  shuffle(S).slice(0,2).forEach(x=>items.push({part:"speak",x}));
  const PART={hear:["👂","Nghe","Hören"],read:["📖","Đọc","Lesen"],write:["✍️","Viết","Schreiben"],speak:["🗣","Nói","Sprechen"]};
  const res=[];let i=0;const b=box();
  const step=()=>{b.replaceChildren();if(i>=items.length){finish();return}const it=items[i],P=PART[it.part];
    b.append(el("h2","gtitle","📝 "+lvl.n+" · "+P[0]+" "+P[1]+" · "+P[2]));
    const bar=el("div","dch-bar");bar.innerHTML=`<i style="width:${Math.round(100*i/items.length)}%"></i>`;b.append(bar,el("small","dmean","Câu · Aufgabe "+(i+1)+"/"+items.length));
    const c=el("div","dcard");b.append(c);const next=v=>{res.push({part:it.part,v});i++;setTimeout(step,v>=1?700:1500)};
    if(it.part==="hear"){c.append(el("small","dmean","Nghe và chọn nghĩa đúng · Hören und die richtige Bedeutung wählen"));
      const pl=el("button","dplay","🔊");pl.onclick=()=>speak(it.x.ex,lang);c.append(pl);
      const opts=shuffle(shuffle(S.filter(y=>y!==it.x)).slice(0,2).concat([it.x]));const g=el("div","dopts one");
      opts.forEach(o=>{const bt=el("button","chip",o.exm);bt.onclick=()=>{g.querySelectorAll("button").forEach(y=>y.disabled=true);const r=o===it.x;bt.classList.add(r?"good":"bad");if(!r)g.children[opts.indexOf(it.x)].classList.add("good");next(r?1:0)};g.append(bt)});
      c.append(g);setTimeout(()=>speak(it.x.ex,lang),300)}
    if(it.part==="read"){c.append(el("small","dmean","Đọc từ và chọn nghĩa · Lesen und die Bedeutung wählen"),el("b","dbig",it.x.w));
      const opts=shuffle(shuffle(W.filter(y=>y!==it.x)).slice(0,3).concat([it.x]));const g=el("div","dopts");
      opts.forEach(o=>{const bt=el("button","chip",o.m);bt.onclick=()=>{g.querySelectorAll("button").forEach(y=>y.disabled=true);const r=o===it.x;bt.classList.add(r?"good":"bad");if(!r)g.children[opts.indexOf(it.x)].classList.add("good");next(r?1:0)};g.append(bt)});c.append(g)}
    if(it.part==="write"){c.append(el("small","dmean","Viết bằng tiếng "+LN[lang][0]+" · Auf "+LN[lang][1]+" schreiben"),el("b","dbig",it.x.m));
      const f=el("input","field");f.autocapitalize="off";f.autocomplete="off";f.spellcheck=false;const ck=el("button","cta","✓");const r=el("div","dres");c.append(f,ck,r);
      const go=()=>{ck.disabled=true;const p=matchPct(f.value,it.x.w),v=p>=85?1:p>=50?.5:0;r.className="dres "+(v>=1?"good":"bad");r.textContent=(v>=1?"✅ ":"➜ ")+it.x.w;next(v)};
      ck.onclick=go;f.onkeydown=e=>{if(e.key==="Enter")go()};setTimeout(()=>f.focus(),50)}
    if(it.part==="speak"){c.append(el("small","dmean","Đọc to câu này · Diesen Satz laut sagen"),el("q","dbig",it.x.ex),el("small","dmean",it.x.exm));
      const row=el("div","dmic"),mic=el("button","micdot");mic.innerHTML='<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
      const f=el("input","field");f.placeholder="Nói hoặc viết… · Sprechen oder tippen…";const ck=el("button","cta","✓");row.append(mic,f,ck);const msg=el("p","note","");const r=el("div","dres");c.append(row,msg,r);let done=false;
      const go=()=>{if(done||!f.value.trim())return;done=true;const p=matchPct(f.value,it.x.ex),v=p>=80?1:p>=50?.5:0;r.className="dres "+(v>=1?"good":"bad");r.textContent=p+"%";next(v)};
      mic.onclick=()=>{f.value="";listen(lang,mic,f,go,t=>{msg.textContent=t},v=>{if(v==null)return;r.textContent=matchPct(v,it.x.ex)+"%";return matchPct(v,it.x.ex)>=80},{target:it.x.ex})};
      ck.onclick=go;f.onkeydown=e=>{if(e.key==="Enter")go()}}};
  const finish=()=>{const tot=res.reduce((a,r)=>a+r.v,0),p=Math.round(100*tot/res.length),pass=p>=60,S0=st(lang);
    S0.tests.push({lv:k,p,ts:Date.now()});dispatchEvent(new CustomEvent("tt-test",{detail:{lang,lv:k,p,pass}}));window.STUDY&&STUDY.act("test");S0.tests=S0.tests.slice(-50);let up=false;if(pass&&S0.lv===k){S0.lv=k+1;up=true;store.set("tien.cefr.xp",store.get("tien.cefr.xp",0)+200)}setSt(lang,S0);
    b.replaceChildren();const c=el("div","ddone");c.append(el("b","dbig",pass?"🎉 Đạt! "+p+"% · Bestanden!":"💪 "+p+"% · Noch nicht ganz"));
    const parts=el("div","lvparts");Object.entries(PART).forEach(([k2,P])=>{const r=res.filter(x=>x.part===k2);if(!r.length)return;const q=Math.round(100*r.reduce((a,x)=>a+x.v,0)/r.length);parts.append(el("span",null,P[0]+" "+P[2]+" "+q+"%"))});c.append(parts);
    c.append(el("small",null,up?"Em lên cấp "+LV[k+1].n+"! +200 XP · Neue Stufe: "+LV[k+1].n:pass?"Giỏi lắm! · Super!":"Cần 60 %. Ôn từ rồi thi lại nhé ❤ · 60 % braucht es. Erst üben, dann nochmal."));
    const bk=el("button","cta","Tiếp · Weiter ➜");bk.onclick=render;c.append(bk);b.append(c);
    if(pass){notify({kind:"pass",lang,level:lvl.n,next:up?LV[k+1].n:"",p})}
    if(up){TT.toast("🎓 "+LV[k+1].n+" · Cấp mới! Neue Stufe!");TT.markDay();dispatchEvent(new CustomEvent("tt-levelup",{detail:{lang,level:lvl.n,next:LV[k+1]?LV[k+1].n:""}}))}TT.checkBadges();renderChip()};
  step()}

// ---------- Telegram an Sascha (über /api/notify); ohne Netz wird es später nachgeschickt ----------
async function flush(){const Q=store.get("tien.notifyq",[]);if(!Q.length||!TT.appCode()||navigator.onLine===false)return;const rest=[];
  for(const m of Q){try{const r=await fetch("/api/notify",{method:"POST",headers:{"Content-Type":"application/json","x-app-code":TT.appCode()},body:JSON.stringify(m)});if(r.status>=500)rest.push(m)}catch(e){rest.push(m)}}
  store.set("tien.notifyq",rest.slice(-10))}
function notify(m){const Q=store.get("tien.notifyq",[]);Q.push(m);store.set("tien.notifyq",Q.slice(-10));flush()}
setTimeout(flush,4000);window.addEventListener("online",flush);
const tb=$("tg-test");if(tb)tb.onclick=async()=>{const n=$("tg-msg");n.textContent="…";
  try{const r=await fetch("/api/notify",{method:"POST",headers:{"Content-Type":"application/json","x-app-code":TT.appCode()||""},body:JSON.stringify({kind:"test"})});const d=await r.json().catch(()=>({}));
    n.textContent=d.ok?"✅ Gesendet. Schau in Telegram.":d.error==="no_token"?"Noch kein Bot eingerichtet (TELEGRAM_BOT_TOKEN fehlt).":d.error==="no_chat"?"Bitte erst in Telegram beim Bot auf „Start“ drücken, dann nochmal.":d.error==="wrong_code"?"App-Code fehlt oder ist falsch.":"Hat nicht geklappt, bitte später nochmal."}
  catch(e){n.textContent="Kein Internet."}};

// ---------- Anzeige auf der Startseite ----------
function renderChip(){const c=$("h-cefr");if(!c)return;c.textContent="🎓 "+FL.de+" "+label("de")+" · "+FL.en+" "+label("en")}
const chip=$("h-cefr");if(chip)chip.onclick=show;
renderChip();
function openTest(l){lang=l;store.set("tien.cefr.view",l);show();test(lvOf(l))}
window.TTL={label,pool,show,LV,lv:lang=>st(lang).lv,lvOf,words,sents,grade,cards,openTest};
})();
