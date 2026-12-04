// Mehr Grundwortschatz (v66). Eine Zeile pro Wort:
// Deutsch | Lautschrift DE | Englisch | Lautschrift EN | Vietnamesisch | Lautschrift VI || Satz DE | Laut DE | Satz EN | Laut EN | Satz VI | Laut VI
// Lautschrift DE/EN locker in vietnamesischen Buchstaben (für Tien), VI in deutscher Schreibweise (für Sascha).
const VOCAB_GROUPS={
  home:{em:"🏠",vi:"Nhà cửa",de:"Zuhause"},
  time:{em:"🕐",vi:"Thời gian & số",de:"Zeit & Zahlen"},
  feel:{em:"😊",vi:"Cảm xúc",de:"Gefühle"},
  weather:{em:"☀️",vi:"Thời tiết",de:"Wetter"},
  clothes:{em:"👗",vi:"Quần áo",de:"Kleidung"},
  travel:{em:"🚆",vi:"Đi lại",de:"Unterwegs"},
  verbs:{em:"🔁",vi:"Động từ",de:"Wichtige Verben"}};
(function(){
const RAW=`
#greet
Guten Abend|gú-tần á-bần-t|Good evening|gút í-vờ-ninh|chào buổi tối|tschau buoi toi||Guten Abend, wie war dein Tag?|gú-tần á-bần-t, vi va đain tách?|Good evening, how was your day?|gút í-vờ-ninh, hao quơ dio đây?|Chào buổi tối, hôm nay của anh thế nào?|tschau buoi toi, hom nai kua ain the nau?
Ja|da|Yes|dét|vâng|vang||Ja, gerne!|da, ghéc-nơ|Yes, gladly!|dét, glát-li|Vâng, rất sẵn lòng!|vang, sat san long
Nein|nain|No|nâu|không|khong||Nein, danke.|nain, đăng-cơ|No, thank you.|nâu, xanh kiu|Không, cảm ơn.|khong, gam ön
Freut mich|phroi-t mích|Nice to meet you|nai-x tu mít diu|rất vui được gặp bạn|sat vui duok gap ban||Freut mich, dich kennenzulernen.|phroi-t mích, đích ken-nần-xu-le-nần|Nice to meet you, Anna.|nai-x tu mít diu, A-na|Rất vui được gặp chị, Anna.|sat vui duok gap tschi, Anna
Bis später|bít spê-tơ|See you later|xi diu lây-tơ|hẹn gặp lại|hen gap lai||Bis später, ich rufe dich an.|bít spê-tơ, ích rú-phơ đích an|See you later, I will call you.|xi diu lây-tơ, ai quiu côn diu|Hẹn gặp lại, anh sẽ gọi cho em.|hen gap lai, ain sä goi tscho em
Willkommen|vin-cóm-mần|Welcome|queo-cầm|chào mừng|tschau mung||Willkommen bei uns!|vin-cóm-mần bai un-x|Welcome to our home!|queo-cầm tu ao-ơ hôm|Chào mừng đến nhà chúng tôi!|tschau mung den nja tschung toi
#bakery
das Croissant|đát croa-xăng|croissant|cro-xăng|bánh sừng bò|bain sung bo||Ein Croissant mit Butter, bitte.|ain croa-xăng mít bút-tơ, bít-tơ|A croissant with butter, please.|ơ cro-xăng uýt bát-tơ, pli-dơ|Cho tôi một bánh sừng bò với bơ.|tscho toi mot bain sung bo vöi bö
der Tee|đe tê|tea|ti|trà|tscha||Ich trinke gern grünen Tee.|ích trinh-cơ ghen grúy-nần tê|I like to drink green tea.|ai lai-c tu đrinh-k grin ti|Tôi thích uống trà xanh.|toi thik uong tscha sain
der Zucker|đe xúc-cơ|sugar|sú-gơ|đường|duong||Kaffee ohne Zucker, bitte.|ca-phê ô-nơ xúc-cơ, bít-tơ|Coffee without sugar, please.|có-phi uýt-đao sú-gơ, pli-dơ|Cà phê không đường nhé.|ka fe khong duong njä
frisch|phrít-sơ|fresh|phrét|tươi|tuoi||Ist der Kuchen frisch?|ít-x đe cú-khần phrít-sơ?|Is the cake fresh?|i-dơ đơ kêk phrét?|Bánh ngọt có tươi không?|bain ngot ko tuoi khong?
warm|vam|warm|quom|ấm|am||Das Brötchen ist noch warm.|đát brớt-chần ít-x nóc-h vam|The roll is still warm.|đơ rôn i-dơ xtiu quom|Bánh mì nhỏ vẫn còn ấm.|bain mi njo vän kon am
zum Mitnehmen|xum mít-nê-mần|takeaway|thêik-ơ-quêi|mang đi|mang di||Einen Kaffee zum Mitnehmen, bitte.|ai-nần ca-phê xum mít-nê-mần, bít-tơ|A takeaway coffee, please.|ơ thêik-ơ-quêi có-phi, pli-dơ|Cho tôi một cà phê mang đi.|tscho toi mot ka fe mang di
#super
das Ei|đát ai|egg|ét-g|trứng|tschung||Ich brauche sechs Eier.|ích brau-khơ dếch-x ai-ơ|I need six eggs.|ai nít xích-x ét-g-x|Tôi cần sáu quả trứng.|toi kan schau kwa tschung
das Obst|đát ốp-xt|fruit|phrút|trái cây|tschai kai||Das Obst ist sehr süß.|đát ốp-xt ít-x de duýt-x|The fruit is very sweet.|đơ phrút i-dơ ve-ri xuýt|Trái cây rất ngọt.|tschai kai sat ngot
das Fleisch|đát phlai-sơ|meat|mít|thịt|thit||Ich kaufe kein Fleisch.|ích cau-phơ cain phlai-sơ|I don't buy meat.|ai đôn bai mít|Tôi không mua thịt.|toi khong mua thit
der Reis|đe rai-x|rice|rai-x|gạo|gau||Wir brauchen Reis.|via brau-khần rai-x|We need rice.|uy nít rai-x|Chúng ta cần gạo.|tschung ta kan gau
das Angebot|đát an-gơ-bốt|special offer|spé-sồ ó-phơ|khuyến mãi|khuyen mai||Die Äpfel sind im Angebot.|đi ép-phồ din-t im an-gơ-bốt|The apples are on special offer.|đi ép-bồ-x a on spé-sồ ó-phơ|Táo đang khuyến mãi.|tau dang khuyen mai
der Einkaufswagen|đe ain-cauf-x-va-gần|shopping cart|sóp-pinh cát|xe đẩy|sä däi||Ich hole einen Einkaufswagen.|ích hô-lơ ai-nần ain-cauf-x-va-gần|I'll get a shopping cart.|ai-l ghét ơ sóp-pinh cát|Tôi đi lấy xe đẩy.|toi di lai sä däi
#doctor
der Husten|đe hú-xtần|cough|cóp|ho|ho||Ich habe starken Husten.|ích há-bơ xtác-cần hú-xtần|I have a bad cough.|ai hép ơ bét cóp|Tôi bị ho nặng.|toi bi ho nang
die Apotheke|đi a-pô-thê-cơ|pharmacy|pha-mơ-xi|nhà thuốc|nja thuok||Wo ist die Apotheke?|vô ít-x đi a-pô-thê-cơ?|Where is the pharmacy?|que i-dơ đơ pha-mơ-xi?|Nhà thuốc ở đâu?|nja thuok ö dau?
der Zahn|đe xan|tooth|thút|răng|rang||Mein Zahn tut weh.|main xan tút vê|My tooth hurts.|mai thút hớt-x|Tôi bị đau răng.|toi bi dau rang
das Rezept|đát rê-xép-t|prescription|prơ-x-críp-sần|đơn thuốc|dön thuok||Ich brauche ein Rezept.|ích brau-khơ ain rê-xép-t|I need a prescription.|ai nít ơ prơ-x-críp-sần|Tôi cần đơn thuốc.|toi kan dön thuok
müde|muý-đơ|tired|tai-ơt|mệt|met||Ich bin sehr müde.|ích bin de muý-đơ|I am very tired.|ai em ve-ri tai-ơt|Tôi mệt lắm.|toi met lam
Hilfe!|híu-phơ|Help me!|hen-p mi|cứu với!|kuu vöi||Hilfe, bitte rufen Sie einen Arzt!|híu-phơ, bít-tơ rú-phần di ai-nần a-xt|Help, please call a doctor!|hen-p, pli-dơ côn ơ đóc-tơ|Cứu với, làm ơn gọi bác sĩ!|kuu vöi, lam ön goi bak si
#food
das Frühstück|đát phruy-stuých|breakfast|bréc-phợt|bữa sáng|bua schang||Das Frühstück ist fertig.|đát phruy-stuých ít-x phéc-tích|Breakfast is ready.|bréc-phợt i-dơ ré-đi|Bữa sáng xong rồi.|bua schang song roi
das Abendessen|đát á-bần-t-ét-xần|dinner|đí-nơ|bữa tối|bua toi||Was gibt es zum Abendessen?|vát gíp-t ét-x xum á-bần-t-ét-xần?|What is for dinner?|quốt i-dơ pho đí-nơ?|Tối nay ăn gì?|toi nai an ji?
süß|duýt-x|sweet|xuýt|ngọt|ngot||Der Kuchen ist zu süß.|đe cú-khần ít-x xu duýt-x|The cake is too sweet.|đơ kêk i-dơ thu xuýt|Bánh này ngọt quá.|bain nai ngot kwa
satt|dát|full|phun|no|no||Danke, ich bin satt.|đăng-cơ, ích bin dát|Thanks, I am full.|thanh-x, ai em phun|Cảm ơn, tôi no rồi.|gam ön, toi no roi
die Suppe|đi xúp-pơ|soup|xúp|canh|kain||Die Suppe ist heiß.|đi xúp-pơ ít-x hai-x|The soup is hot.|đơ xúp i-dơ hót|Canh nóng lắm.|kain nong lam
der Tisch|đe tít-sơ|table|thêi-bồ|bàn|ban||Einen Tisch für zwei, bitte.|ai-nần tít-sơ phuy xvai, bít-tơ|A table for two, please.|ơ thêi-bồ pho thu, pli-dơ|Cho một bàn hai người.|tscho mot ban hai nguoi
#way
die Straße|đi xtra-xơ|street|xtrít|đường phố|duong fo||Die Straße ist lang.|đi xtra-xơ ít-x lang|The street is long.|đơ xtrít i-dơ long|Con đường này dài.|kon duong nai jai
die Ampel|đi am-pồ|traffic light|trá-phích lai|đèn giao thông|dän jau thong||An der Ampel links.|an đe am-pồ linh-x|Turn left at the traffic light.|thơn lép ét đơ trá-phích lai|Đến đèn giao thông thì rẽ trái.|den dän jau thong thi rä tschai
hier|hia|here|hia|ở đây|ö dai||Ich bin hier.|ích bin hia|I am here.|ai em hia|Tôi ở đây.|toi ö dai
dort|đọt|there|đe|ở đó|ö do||Der Bahnhof ist dort.|đe ban-hốp ít-x đọt|The station is over there.|đơ xtêi-sần i-dơ âu-vơ đe|Nhà ga ở đằng kia.|nja ga ö dang kia
der Bus|đe bút-x|bus|bát-x|xe buýt|sä buit||Der Bus kommt gleich.|đe bút-x cóm-t glai-ch|The bus is coming soon.|đơ bát-x i-dơ cá-minh xun|Xe buýt sắp đến rồi.|sä buit schap den roi
die Ecke|đi éc-cơ|corner|co-nơ|góc đường|gok duong||Das Café ist an der Ecke.|đát ca-phê ít-x an đe éc-cơ|The café is on the corner.|đơ ca-phê i-dơ on đơ co-nơ|Quán cà phê ở góc đường.|kwan ka fe ö gok duong
#work
der Chef|đe sép|boss|bót-x|sếp|schep||Mein Chef ist nett.|main sép ít-x nét|My boss is nice.|mai bót-x i-dơ nai-x|Sếp tôi rất tốt.|schep toi sat tot
fertig|phéc-tích|finished|phí-nít-st|xong|song||Ich bin gleich fertig.|ích bin glai-ch phéc-tích|I'm almost finished.|ai-m ol-mâu-xt phí-nít-st|Tôi sắp xong rồi.|toi schap song roi
die Schicht|đi sích-t|shift|síp-t|ca làm|ka lam||Meine Schicht beginnt um acht.|mai-nơ sích-t bơ-ghin-t um át-h|My shift starts at eight.|mai síp-t xtát-x ét ây-t|Ca làm của tôi bắt đầu lúc tám giờ.|ka lam kua toi bat dau luk tam jö
das Geld|đát ghen-t|money|má-ni|tiền|tien||Ich spare Geld.|ích spa-rơ ghen-t|I am saving money.|ai em xêi-vinh má-ni|Tôi đang tiết kiệm tiền.|toi dang tiet kiem tien
früh|phruy|early|ơ-li|sớm|schöm||Ich stehe früh auf.|ích stê-ơ phruy auf|I get up early.|ai ghét áp ơ-li|Tôi dậy sớm.|toi jai schöm
spät|spết|late|lêi-t|muộn|muon||Es ist schon spät.|ét-x ít-x sôn spết|It is already late.|ít-x ol-ré-đi lêi-t|Đã muộn rồi.|da muon roi
#family
die Oma|đi ô-ma|grandma|gren-ma|bà|ba||Meine Oma kocht gut.|mai-nơ ô-ma cóc-h-t gút|My grandma cooks well.|mai gren-ma cúc-x quen|Bà tôi nấu ăn ngon.|ba toi nau an ngon
der Opa|đe ô-pa|grandpa|gren-pa|ông|ong||Mein Opa ist achtzig.|main ô-pa ít-x át-h-xích|My grandpa is eighty.|mai gren-pa i-dơ ây-ti|Ông tôi tám mươi tuổi.|ong toi tam muoi tuoi
die Tochter|đi tóc-h-tơ|daughter|đo-tơ|con gái|kon gai||Ihre Tochter ist süß.|i-rơ tóc-h-tơ ít-x duýt-x|Her daughter is cute.|hơ đo-tơ i-dơ kiu-t|Con gái chị ấy dễ thương.|kon gai tschi ai je thuong
der Sohn|đe dôn|son|xăn|con trai|kon tschai||Sein Sohn geht zur Schule.|dain dôn ghết xua sú-lơ|His son goes to school.|hít-x xăn gâu-x tu xcun|Con trai anh ấy đi học.|kon tschai ain ai di hok
die Eltern|đi en-tơn|parents|pe-rần-x|bố mẹ|bo mä||Meine Eltern besuchen uns.|mai-nơ en-tơn bơ-dú-khần un-x|My parents are visiting us.|mai pe-rần-x a ví-di-tinh át-x|Bố mẹ tôi đến thăm chúng tôi.|bo mä toi den tham tschung toi
der Freund|đe phroi-n-t|friend|phren|bạn|ban||Das ist mein Freund Minh.|đát ít-x main phroi-n-t Minh|This is my friend Minh.|địt-x i-dơ mai phren Minh|Đây là bạn tôi, Minh.|dai la ban toi, Minh
#love
Ich denke an dich|ích đen-cơ an đích|I'm thinking of you|ai-m thinh-kinh ơp diu|anh nghĩ về em|ain ngi ve em||Ich denke den ganzen Tag an dich.|ích đen-cơ đên gan-xần tách an đích|I think of you all day.|ai thinh-k ơp diu ol đây|Anh nghĩ về em cả ngày.|ain ngi ve em ka ngai
das Herz|đát hec-x|heart|hát|trái tim|tschai tim||Du hast mein Herz.|đu hát-xt main hec-x|You have my heart.|diu hép mai hát|Em giữ trái tim anh.|em jü tschai tim ain
für immer|phuy ím-mơ|forever|pho-ré-vơ|mãi mãi|mai mai||Ich bleibe für immer bei dir.|ích blai-bơ phuy ím-mơ bai đia|I'll stay with you forever.|ai-l xtêi uýt diu pho-ré-vơ|Anh sẽ ở bên em mãi mãi.|ain sä ö ben em mai mai
die Umarmung|đi um-a-mung|hug|hấc|cái ôm|kai om||Ich brauche eine Umarmung.|ích brau-khơ ai-nơ um-a-mung|I need a hug.|ai nít ơ hấc|Em cần một cái ôm.|em kan mot kai om
Ich bin stolz auf dich|ích bin xtôn-x auf đích|I'm proud of you|ai-m prao-đ ơp diu|anh tự hào về em|ain tu hau ve em||Du lernst so gut, ich bin stolz auf dich.|đu le-n-xt dô gút, ích bin xtôn-x auf đích|You learn so well, I'm proud of you.|diu lơn xâu quen, ai-m prao-đ ơp diu|Em học giỏi quá, anh tự hào về em.|em hok joi kwa, ain tu hau ve em
heiraten|hai-ra-tần|to marry|tu me-ri|cưới|kuoi||Wir wollen heiraten.|via vó-lần hai-ra-tần|We want to get married.|uy quon tu ghét me-rít|Chúng mình muốn cưới nhau.|tschung minj muon kuoi njau
#home
das Haus|đát hau-x|house|hao-x|ngôi nhà|ngoi nja||Unser Haus ist klein.|un-dơ hau-x ít-x clain|Our house is small.|ao-ơ hao-x i-dơ xmon|Nhà chúng tôi nhỏ.|nja tschung toi njo
die Küche|đi cuy-chơ|kitchen|kít-chần|nhà bếp|nja bep||Ich bin in der Küche.|ích bin in đe cuy-chơ|I am in the kitchen.|ai em in đơ kít-chần|Em đang ở trong bếp.|em dang ö tschong bep
das Bett|đát bét|bed|bét|giường|juong||Ich gehe ins Bett.|ích ghê-ơ in-x bét|I am going to bed.|ai em gâu-inh tu bét|Em đi ngủ đây.|em di ngu dai
das Bad|đát bát|bathroom|bát-rum|phòng tắm|fong tam||Das Bad ist frei.|đát bát ít-x phrai|The bathroom is free.|đơ bát-rum i-dơ phri|Phòng tắm trống rồi.|fong tam tschong roi
die Tür|đi tuya|door|đo|cửa|kua||Mach bitte die Tür zu.|mác-h bít-tơ đi tuya xu|Please close the door.|pli-dơ clâu-x đơ đo|Làm ơn đóng cửa lại.|lam ön dong kua lai
das Fenster|đát phen-xtơ|window|uyn-đâu|cửa sổ|kua scho||Das Fenster ist offen.|đát phen-xtơ ít-x óp-phần|The window is open.|đơ uyn-đâu i-dơ âu-pần|Cửa sổ đang mở.|kua scho dang mö
der Schlüssel|đe sluý-xồ|key|ki|chìa khóa|tschia khwa||Wo ist mein Schlüssel?|vô ít-x main sluý-xồ?|Where is my key?|que i-dơ mai ki?|Chìa khóa của em đâu rồi?|tschia khwa kua em dau roi?
kochen|cóc-hần|to cook|tu cúc|nấu ăn|nau an||Heute koche ich Phở.|hoi-tơ cóc-hơ ích Phở|Today I am cooking pho.|tu-đây ai em cúc-kinh phở|Hôm nay em nấu phở.|hom nai em nau fö
putzen|pút-xần|to clean|tu clin|dọn dẹp|jon jäp||Am Samstag putzen wir.|am dam-x-tách pút-xần via|We clean on Saturday.|uy clin ón xé-tơ-đây|Thứ bảy chúng mình dọn dẹp.|thu bai tschung minj jon jäp
schlafen|slá-phần|to sleep|tu xlíp|ngủ|ngu||Ich schlafe acht Stunden.|ích slá-phơ át-h stun-đần|I sleep eight hours.|ai xlíp ây-t ao-ơ-x|Em ngủ tám tiếng.|em ngu tam tieng
das Licht|đát lích-t|light|lai-t|đèn|dän||Mach das Licht aus.|mác-h đát lích-t ao-x|Turn off the light.|thơn óp đơ lai-t|Tắt đèn đi.|tat dän di
der Müll|đe muyn|trash|trét-s|rác|rak||Ich bringe den Müll raus.|ích brinh-ơ đên muyn rao-x|I'll take out the trash.|ai-l thêk ao-t đơ trét-s|Anh đi đổ rác.|ain di do rak
#time
eins|ain-x|one|quan|một|mot||Ich habe eine Schwester.|ích há-bơ ai-nơ svét-xtơ|I have one sister.|ai hép quan xít-xtơ|Tôi có một chị gái.|toi ko mot tschi gai
drei|đrai|three|thri|ba|ba||Wir haben drei Katzen.|via há-bần đrai cát-xần|We have three cats.|uy hép thri két-x|Chúng tôi có ba con mèo.|tschung toi ko ba kon mäo
zehn|xên|ten|then|mười|muoi||Der Bus kommt in zehn Minuten.|đe bút-x cóm-t in xên mi-nú-tần|The bus comes in ten minutes.|đơ bát-x cấm-x in then mí-nít-x|Mười phút nữa xe buýt đến.|muoi fut nua sä buit den
hundert|hún-đợt|hundred|hán-đrợt|một trăm|mot tscham||Das kostet hundert Euro.|đát cót-xtất hún-đợt oi-rô|That costs one hundred euros.|đét cót-x ơ hán-đrợt diu-râu-x|Cái này giá một trăm euro.|kai nai ja mot tscham euro
die Uhr|đi u-a|clock|clóc|đồng hồ|dong ho||Es ist drei Uhr.|ét-x ít-x đrai u-a|It is three o'clock.|ít-x i-dơ thri ơ-clóc|Bây giờ là ba giờ.|bai jö la ba jö
die Stunde|đi stun-đơ|hour|ao-ơ|tiếng|tieng||Ich warte eine Stunde.|ích va-tơ ai-nơ stun-đơ|I am waiting one hour.|ai em quây-tinh quan ao-ơ|Tôi chờ một tiếng.|toi tschö mot tieng
die Woche|đi vóc-hơ|week|quýc|tuần|tuan||Nächste Woche fliegen wir.|néch-xtơ vóc-hơ phli-gần via|We fly next week.|uy phlai néc-xt quýc|Tuần sau chúng mình bay.|tuan schau tschung minj bai
das Jahr|đát da|year|dia|năm|nam||Ich lerne seit einem Jahr Deutsch.|ích le-nơ dait ai-nầm da đoi-ch|I've been learning German for a year.|ai-v bin lơ-ninh giơ-mần pho ơ dia|Em học tiếng Đức được một năm rồi.|em hok tieng Duk duok mot nam roi
gestern|ghét-xtơn|yesterday|dét-xtơ-đây|hôm qua|hom kwa||Gestern war es kalt.|ghét-xtơn va ét-x can-t|Yesterday it was cold.|dét-xtơ-đây ít quơ câu-đ|Hôm qua trời lạnh.|hom kwa tschöi lainj
jetzt|dét-xt|now|nao|bây giờ|bai jö||Ich komme jetzt.|ích cóm-mơ dét-xt|I'm coming now.|ai-m cá-minh nao|Em đến ngay bây giờ.|em den ngai bai jö
der Montag|đe môn-tách|Monday|mân-đây|thứ hai|thu hai||Am Montag arbeite ich.|am môn-tách a-bai-tơ ích|I work on Monday.|ai uớc ón mân-đây|Thứ hai em đi làm.|thu hai em di lam
das Wochenende|đát vóc-hần-en-đơ|weekend|quýc-en|cuối tuần|kuoi tuan||Schönes Wochenende!|sớ-nớt-x vóc-hần-en-đơ|Have a nice weekend!|hép ơ nai-x quýc-en|Cuối tuần vui vẻ nhé!|kuoi tuan vui vä njä
der Geburtstag|đe gơ-búa-x-tách|birthday|bớt-đây|sinh nhật|sinj njat||Alles Gute zum Geburtstag!|á-lợt-x gú-tơ xum gơ-búa-x-tách|Happy birthday!|hé-pi bớt-đây|Chúc mừng sinh nhật!|tschuk mung sinj njat
#feel
froh|phrô|glad|glét|vui|vui||Ich bin froh, dass du da bist.|ích bin phrô, đát-x đu đa bít-xt|I'm glad you're here.|ai-m glét diu a hia|Em vui vì anh ở đây.|em vui vi ain ö dai
traurig|trau-rích|sad|xét|buồn|buon||Warum bist du traurig?|va-rum bít-xt đu trau-rích?|Why are you sad?|quai a diu xét?|Sao em buồn?|schau em buon?
nervös|ne-vớt-x|nervous|nơ-vợt-x|lo lắng|lo lang||Vor der Prüfung bin ich nervös.|pho đe pruy-phung bin ích ne-vớt-x|I'm nervous before the exam.|ai-m nơ-vợt-x bi-pho đi ích-dem|Em lo lắng trước kỳ thi.|em lo lang tschuok ki thi
wütend|vuý-tần-t|angry|eng-gri|tức giận|tuk jan||Bist du wütend auf mich?|bít-xt đu vuý-tần-t auf mích?|Are you angry with me?|a diu eng-gri uýt mi?|Anh giận em à?|ain jan em a?
Angst haben|angst há-bần|to be afraid|tu bi ơ-phrêi-đ|sợ|schö||Ich habe Angst vor Hunden.|ích há-bơ angst pho hun-đần|I'm afraid of dogs.|ai-m ơ-phrêi-đ ơp đóc-x|Em sợ chó.|em schö tscho
aufgeregt|auf-gơ-rếch-t|excited|ích-xai-tịt|hồi hộp|hoi hop||Ich bin so aufgeregt!|ích bin dô auf-gơ-rếch-t|I'm so excited!|ai-m xâu ích-xai-tịt|Em hồi hộp quá!|em hoi hop kwa
ruhig|ru-ích|calm|cam|bình tĩnh|binj tinj||Bleib ruhig.|blaip ru-ích|Stay calm.|xtêi cam|Bình tĩnh nào.|binj tinj nau
gut|gút|good|gút|tốt|tot||Mir geht es gut.|mia ghết ét-x gút|I'm doing well.|ai-m đu-inh quen|Em khỏe.|em khwä
schlecht|slếch-t|bad|bét|tệ|te||Heute geht es mir schlecht.|hoi-tơ ghết ét-x mia slếch-t|I feel bad today.|ai phiu bét tu-đây|Hôm nay em thấy không khỏe.|hom nai em thai khong khwä
Heimweh|haim-vê|homesickness|hôm-xích-nợt-x|nhớ nhà|njö nja||Ich habe Heimweh nach Vietnam.|ích há-bơ haim-vê nác-h Việt-nam|I'm homesick for Vietnam.|ai-m hôm-xích pho Việt-nam|Em nhớ nhà ở Việt Nam.|em njö nja ö Viet Nam
lachen|lá-khần|to laugh|tu láp|cười|kuoi||Du bringst mich zum Lachen.|đu brinh-xt mích xum lá-khần|You make me laugh.|diu mêik mi láp|Anh làm em cười.|ain lam em kuoi
weinen|vai-nần|to cry|tu crai|khóc|khok||Bitte wein nicht.|bít-tơ vain ních-t|Please don't cry.|pli-dơ đôn crai|Đừng khóc nhé.|dung khok njä
#weather
das Wetter|đát vét-tơ|weather|que-đơ|thời tiết|thöi tiet||Wie ist das Wetter heute?|vi ít-x đát vét-tơ hoi-tơ?|How is the weather today?|hao i-dơ đơ que-đơ tu-đây?|Hôm nay thời tiết thế nào?|hom nai thöi tiet the nau?
die Sonne|đi dón-nơ|sun|xăn|mặt trời|mat tschöi||Die Sonne scheint.|đi dón-nơ sain-t|The sun is shining.|đơ xăn i-dơ sai-ninh|Trời nắng.|tschöi nang
der Regen|đe rê-gần|rain|rên|mưa|mua||Morgen kommt Regen.|mó-gần cóm-t rê-gần|It will rain tomorrow.|ít uyn rên tu-mó-râu|Ngày mai trời mưa.|ngai mai tschöi mua
der Schnee|đe snê|snow|xnâu|tuyết|tuiet||Schau, es schneit!|sao, ét-x snai-t|Look, it's snowing!|lúc, ít-x xnâu-inh|Nhìn kìa, tuyết rơi!|njin kia, tuiet röi
kalt|can-t|cold|câu-đ|lạnh|lainj||Mir ist kalt.|mia ít-x can-t|I'm cold.|ai-m câu-đ|Em lạnh.|em lainj
heiß|hai-x|hot|hót|nóng|nong||Im Sommer ist es heiß.|im dóm-mơ ít-x ét-x hai-x|It is hot in summer.|ít-x hót in xá-mơ|Mùa hè trời nóng.|mua hä tschöi nong
der Wind|đe vin-t|wind|uyn|gió|jo||Der Wind ist stark.|đe vin-t ít-x xtác|The wind is strong.|đơ uyn i-dơ xtrong|Gió mạnh quá.|jo mainj kwa
der Regenschirm|đe rê-gần-sia-m|umbrella|ăm-bré-la|cái ô|kai o||Nimm einen Regenschirm mit.|nim ai-nần rê-gần-sia-m mít|Take an umbrella.|thêk ơn ăm-bré-la|Mang theo ô nhé.|mang theo o njä
der Winter|đe vin-tơ|winter|uyn-tơ|mùa đông|mua dong||Der Winter in Deutschland ist lang.|đe vin-tơ in đoi-ch-lan-t ít-x lang|Winter in Germany is long.|uyn-tơ in giơ-mơ-ni i-dơ long|Mùa đông ở Đức dài lắm.|mua dong ö Duk jai lam
der Sommer|đe dóm-mơ|summer|xá-mơ|mùa hè|mua hä||Im Sommer fahren wir ans Meer.|im dóm-mơ pha-rần via an-x mê-a|In summer we go to the sea.|in xá-mơ uy gâu tu đơ xi|Mùa hè chúng mình đi biển.|mua hä tschung minj di bien
#clothes
die Jacke|đi dác-cơ|jacket|ghé-kịt|áo khoác|au khwak||Zieh eine Jacke an!|xi ai-nơ dác-cơ an|Put on a jacket!|pút ón ơ ghé-kịt|Mặc áo khoác vào!|mak au khwak vau
die Schuhe|đi sú-ơ|shoes|su-dơ|giày|jai||Die Schuhe sind neu.|đi sú-ơ din-t noi|The shoes are new.|đơ su-dơ a niu|Đôi giày này mới.|doi jai nai möi
das Kleid|đát clai-t|dress|đrét-x|váy|vai||Das Kleid steht dir gut.|đát clai-t stết đia gút|The dress looks good on you.|đơ đrét-x lúc-x gút ón diu|Em mặc váy này đẹp lắm.|em mak vai nai däp lam
die Hose|đi hô-dơ|pants|pen-x|quần|kwan||Die Hose ist zu lang.|đi hô-dơ ít-x xu lang|The pants are too long.|đơ pen-x a thu long|Cái quần này dài quá.|kai kwan nai jai kwa
das T-Shirt|đát ti-sớt|T-shirt|ti-sớt|áo phông|au fong||Ich kaufe ein weißes T-Shirt.|ích cau-phơ ain vai-xợt-x ti-sớt|I'm buying a white T-shirt.|ai-m bai-inh ơ quai-t ti-sớt|Em mua một áo phông trắng.|em mua mot au fong tschang
die Größe|đi grớ-xơ|size|xai-x|cỡ|kö||Haben Sie eine kleinere Größe?|há-bần di ai-nơ clai-nơ-rơ grớ-xơ?|Do you have a smaller size?|đu diu hép ơ xmo-lơ xai-x?|Có cỡ nhỏ hơn không?|ko kö njo hön khong?
anprobieren|an-prô-bi-rần|to try on|tu trai ón|mặc thử|mak thu||Kann ich das anprobieren?|can ích đát an-prô-bi-rần?|Can I try this on?|ken ai trai địt-x ón?|Tôi mặc thử được không?|toi mak thu duok khong?
die Mütze|đi muýt-xơ|hat|hét|mũ len|mu län||Im Winter trage ich eine Mütze.|im vin-tơ tra-gơ ích ai-nơ muýt-xơ|In winter I wear a hat.|in uyn-tơ ai que ơ hét|Mùa đông em đội mũ len.|mua dong em doi mu län
rot|rốt|red|rét|đỏ|do||Ich mag die Farbe Rot.|ích mác đi pha-bơ rốt|I like the colour red.|ai lai-k đơ ca-lơ rét|Em thích màu đỏ.|em thik mau do
schwarz|svác-x|black|blác|đen|dän||Die Jacke ist schwarz.|đi dác-cơ ít-x svác-x|The jacket is black.|đơ ghé-kịt i-dơ blác|Áo khoác màu đen.|au khwak mau dän
#travel
der Zug|đe xúc|train|trên|tàu hỏa|tau hwa||Der Zug hat Verspätung.|đe xúc hát phe-spê-tung|The train is delayed.|đơ trên i-dơ đi-lêi-đ|Tàu bị trễ.|tau bi tsche
das Flugzeug|đát phlúc-xoi-c|plane|plên|máy bay|mai bai||Das Flugzeug landet um acht.|đát phlúc-xoi-c lan-đất um át-h|The plane lands at eight.|đơ plên len-x ét ây-t|Máy bay hạ cánh lúc tám giờ.|mai bai ha kainj luk tam jö
die Fahrkarte|đi pha-ca-tơ|ticket|thí-kịt|vé|vä||Eine Fahrkarte nach Berlin, bitte.|ai-nơ pha-ca-tơ nác-h Bẹc-lin, bít-tơ|A ticket to Berlin, please.|ơ thí-kịt tu Bơ-lin, pli-dơ|Cho tôi một vé đi Berlin.|tscho toi mot vä di Berlin
der Flughafen|đe phlúc-ha-phần|airport|e-pót|sân bay|schan bai||Ich hole dich vom Flughafen ab.|ích hô-lơ đích phôm phlúc-ha-phần áp|I'll pick you up from the airport.|ai-l píc diu áp phrom đi e-pót|Anh đón em ở sân bay.|ain don em ö schan bai
das Auto|đát ao-tô|car|ca|ô tô|o to||Wir fahren mit dem Auto.|via pha-rần mít đêm ao-tô|We're going by car.|uy a gâu-inh bai ca|Chúng mình đi ô tô.|tschung minj di o to
das Fahrrad|đát pha-rát|bike|bai-k|xe đạp|sä dap||Ich fahre mit dem Fahrrad.|ích pha-rơ mít đêm pha-rát|I ride my bike.|ai rai-đ mai bai-k|Em đi xe đạp.|em di sä dap
der Koffer|đe cóp-phơ|suitcase|xút-kêi-x|va li|va li||Mein Koffer ist schwer.|main cóp-phơ ít-x svê-a|My suitcase is heavy.|mai xút-kêi-x i-dơ he-vi|Va li của em nặng quá.|va li kua em nang kwa
der Pass|đe pát-x|passport|pát-x-pót|hộ chiếu|ho tschieu||Vergiss deinen Pass nicht!|phe-ghít-x đai-nần pát-x ních-t|Don't forget your passport!|đôn pho-ghét dio pát-x-pót|Đừng quên hộ chiếu nhé!|dung kwen ho tschieu njä
abfahren|áp-pha-rần|to depart|tu đi-pát|khởi hành|khöi hainj||Wann fährt der Zug ab?|van phe-t đe xúc áp?|When does the train leave?|quen đát đơ trên líp?|Mấy giờ tàu chạy?|mai jö tau tschai?
das Hotel|đát hô-ten|hotel|hâu-ten|khách sạn|khaik schan||Das Hotel ist am Strand.|đát hô-ten ít-x am xtran-t|The hotel is on the beach.|đơ hâu-ten i-dơ ón đơ bít-ch|Khách sạn ở cạnh biển.|khaik schan ö kainj bien
der Urlaub|đe ua-laup|holiday|hó-li-đây|kỳ nghỉ|ki ngi||Wir machen Urlaub in Vietnam.|via má-khần ua-laup in Việt-nam|We're going on holiday to Vietnam.|uy a gâu-inh ón hó-li-đây tu Việt-nam|Chúng mình đi nghỉ ở Việt Nam.|tschung minj di ngi ö Viet Nam
#verbs
gehen|ghê-ần|to go|tu gâu|đi|di||Wir gehen spazieren.|via ghê-ần spa-xi-rần|We're going for a walk.|uy a gâu-inh pho ơ quoóc|Chúng mình đi dạo.|tschung minj di jau
kommen|cóm-mần|to come|tu cầm|đến|den||Kommst du mit?|cóm-xt đu mít?|Are you coming along?|a diu cá-minh ơ-long?|Em có đi cùng không?|em ko di kung khong?
haben|há-bần|to have|tu hép|có|ko||Hast du Zeit?|hát-xt đu xai-t?|Do you have time?|đu diu hép thai-m?|Anh có rảnh không?|ain ko rainj khong?
sein|dain|to be|tu bi|là|la||Ich bin zu Hause.|ích bin xu hau-dơ|I am at home.|ai em ét hôm|Em đang ở nhà.|em dang ö nja
machen|má-khần|to do|tu đu|làm|lam||Was machst du gerade?|vát mác-xt đu gơ-ra-đơ?|What are you doing right now?|quốt a diu đu-inh rai-t nao?|Anh đang làm gì đấy?|ain dang lam ji dai?
sprechen|sprế-chần|to speak|tu xpíc|nói|noi||Ich spreche ein bisschen Deutsch.|ích sprế-chơ ain bít-xchần đoi-ch|I speak a little German.|ai xpíc ơ lít-tồ giơ-mần|Em nói được một chút tiếng Đức.|em noi duok mot tschut tieng Duk
lernen|le-nần|to learn|tu lơn|học|hok||Ich lerne jeden Tag.|ích le-nơ dê-đần tách|I learn every day.|ai lơn é-vri đây|Em học mỗi ngày.|em hok moi ngai
wissen|ví-xần|to know|tu nâu|biết|biet||Ich weiß es nicht.|ích vai-x ét-x ních-t|I don't know.|ai đôn nâu|Em không biết.|em khong biet
sehen|dê-ần|to see|tu xi|thấy|thai||Ich sehe dich morgen.|ích dê-ơ đích mó-gần|I'll see you tomorrow.|ai-l xi diu tu-mó-râu|Mai anh gặp em.|mai ain gap em
kaufen|cau-phần|to buy|tu bai|mua|mua||Was willst du kaufen?|vát vin-xt đu cau-phần?|What do you want to buy?|quốt đu diu quon tu bai?|Em muốn mua gì?|em muon mua ji?
warten|va-tần|to wait|tu quây-t|chờ|tschö||Bitte warte auf mich.|bít-tơ va-tơ auf mích|Please wait for me.|pli-dơ quây-t pho mi|Chờ em với nhé.|tschö em vöi njä
brauchen|brau-khần|to need|tu nít|cần|kan||Ich brauche deine Hilfe.|ích brau-khơ đai-nơ híu-phơ|I need your help.|ai nít dio hen-p|Em cần anh giúp.|em kan ain jup
verstehen|phe-stê-ần|to understand|tu ăn-đơ-xtend|hiểu|hieu||Jetzt verstehe ich es.|dét-xt phe-stê-ơ ích ét-x|Now I understand it.|nao ai ăn-đơ-xtend ít|Giờ em hiểu rồi.|jö em hieu roi
fragen|phra-gần|to ask|tu át-x-k|hỏi|hoi||Darf ich etwas fragen?|đáp ích ét-vát-x phra-gần?|May I ask something?|mêi ai át-x-k xăm-thinh?|Cho em hỏi một chút được không?|tscho em hoi mot tschut duok khong?
`;
  if(typeof VOCAB_BASE==="undefined"||typeof VOCAB_EX==="undefined") return;
  let g="";
  RAW.split("\n").forEach(l=>{l=l.trim();if(!l)return;
    if(l[0]==="#"){g=l.slice(1);VOCAB_BASE[g]=VOCAB_BASE[g]||[];VOCAB_EX[g]=VOCAB_EX[g]||[];
      while(VOCAB_EX[g].length<VOCAB_BASE[g].length)VOCAB_EX[g].push(null);return}
    const [w,x]=l.split("||"),a=w.split("|").map(s=>s.trim()),b=(x||"").split("|").map(s=>s.trim());
    if(a.length!==6) return;
    VOCAB_BASE[g].push(a); VOCAB_EX[g].push(b.length===6?b:null);
  });
})();
