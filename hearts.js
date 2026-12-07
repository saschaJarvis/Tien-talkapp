// ---------- Morgen-Herz: jeden Morgen öffnet Tien ein Herz von Sascha (30 Tage) ----------
// Inhalt: START = erster Tag (JJJJ-MM-TT). LIST = ein Eintrag pro Tag, vi = Vietnamesisch (wird angezeigt + gesprochen), de = Saschas Original.
// Solange LIST leer ist, ist nichts zu sehen. Vorschau mit Beispielen: Adresse mit #herzdemo öffnen.
(function(){
const START="2026-12-07";
const LIST=[
  {vi:"Chào buổi sáng, em yêu. Em là người đầu tiên anh nghĩ đến.",de:"Guten Morgen, mein Schatz. Du bist das Erste, an das ich denke."},
  {vi:"Anh yêu nụ cười của em. Nụ cười ấy làm mỗi ngày của anh sáng hơn.",de:"Ich liebe dein Lachen, es macht jeden Tag heller."},
  {vi:"Anh tự hào về em, vì em học tiếng Đức thật dũng cảm.",de:"Ich bin stolz auf dich, wie mutig du Deutsch lernst."},
  {vi:"Dù em ở đâu, trái tim anh luôn ở bên em.",de:"Egal wo du bist, mein Herz ist bei dir."},
  {vi:"Cảm ơn em vì đã có mặt trên đời này.",de:"Danke, dass es dich gibt."},
  {vi:"Em là nhà của anh.",de:"Du bist mein Zuhause."},
  {vi:"Ở bên em, mọi thứ đều nhẹ nhàng hơn.",de:"Mit dir fühlt sich alles leichter an."},
  {vi:"Anh nhớ em, dù em chỉ vừa đi một chút thôi.",de:"Ich vermisse dich, auch wenn du nur kurz weg bist."},
  {vi:"Đôi mắt em là nơi anh yêu nhất.",de:"Deine Augen sind mein Lieblingsort."},
  {vi:"Anh ước được thức dậy bên em mỗi ngày.",de:"Ich wünsche mir, jeden Tag mit dir aufzuwachen."},
  {vi:"Em làm anh trở thành người tốt hơn.",de:"Du machst mich zu einem besseren Menschen."},
  {vi:"Mỗi ngày anh lại học cách yêu em nhiều hơn.",de:"Ich lerne jeden Tag mehr, dich zu lieben."},
  {vi:"Mỗi khi nghĩ đến em, anh lại mỉm cười.",de:"Wenn ich an dich denke, muss ich lächeln."},
  {vi:"Em mạnh mẽ hơn em nghĩ.",de:"Du bist stärker, als du glaubst."},
  {vi:"Mỗi ngày bên em là một món quà.",de:"Jeder Tag mit dir ist ein Geschenk."},
  {vi:"Anh luôn giữ em thật chặt trong tâm trí.",de:"Ich halte dich in meinen Gedanken ganz fest."},
  {vi:"Em thật đẹp, cả bên trong lẫn bên ngoài.",de:"Du bist wunderschön, innen und außen."},
  {vi:"Anh mong chờ tất cả những gì chúng ta sẽ còn cùng nhau trải qua.",de:"Ich freue mich auf alles, was wir noch erleben."},
  {vi:"Bên em, anh được là chính mình.",de:"Bei dir kann ich ganz ich selbst sein."},
  {vi:"Em là ánh nắng của anh.",de:"Du bist mein Sonnenschein."},
  {vi:"Anh tin em và tin vào chúng ta.",de:"Ich glaube an dich und an uns."},
  {vi:"Giọng nói của em là bản nhạc anh yêu nhất.",de:"Deine Stimme ist meine Lieblingsmusik."},
  {vi:"Anh rất biết ơn vì có em trong cuộc đời anh.",de:"Ich bin so dankbar, dass du in meinem Leben bist."},
  {vi:"Em mang sắc màu đến cho cuộc đời anh.",de:"Du bringst Farbe in mein Leben."},
  {vi:"Anh nghĩ đến bàn tay em trong tay anh.",de:"Ich denke an deine Hand in meiner."},
  {vi:"Có em, ngay cả những ngày bình thường cũng thật đẹp.",de:"Mit dir ist sogar der Alltag schön."},
  {vi:"Em là người anh thương nhất.",de:"Du bist mein Lieblingsmensch."},
  {vi:"Anh yêu cách em nhìn thế giới.",de:"Ich liebe es, wie du die Welt siehst."},
  {vi:"Hôm nay anh gửi em một cái ôm thật chặt.",de:"Heute schicke ich dir eine Umarmung."},
  {vi:"Em có một trái tim thật lớn.",de:"Du hast so ein großes Herz."},
  {vi:"Anh hạnh phúc vì có em.",de:"Ich bin glücklich, weil es dich gibt."},
  {vi:"Mỗi bước đi cùng em là một cuộc phiêu lưu.",de:"Jeder Schritt mit dir ist ein Abenteuer."},
  {vi:"Anh yêu sự kiên nhẫn của em với anh.",de:"Ich liebe deine Geduld mit mir."},
  {vi:"Em là nơi bình yên của anh.",de:"Du bist mein Ruhepol."},
  {vi:"Anh mơ về tương lai của hai chúng ta.",de:"Ich träume von unserer gemeinsamen Zukunft."},
  {vi:"Em là ý nghĩ đẹp nhất của anh mỗi ngày.",de:"Du bist mein schönster Gedanke am Tag."},
  {vi:"Anh yêu em nhiều hơn hôm qua.",de:"Ich liebe dich mehr als gestern."},
  {vi:"Mỗi ngày em đều làm anh tự hào.",de:"Du machst mich stolz, jeden Tag."},
  {vi:"Trái tim anh đập vì em.",de:"Mein Herz schlägt für dich."},
  {vi:"Anh luôn ở bên em.",de:"Ich bin immer für dich da."},
  {vi:"Em là điều tuyệt vời nhất đã đến với anh.",de:"Du bist das Beste, was mir passiert ist."},
  {vi:"Cùng nhau, chúng ta sẽ vượt qua tất cả.",de:"Zusammen schaffen wir alles."},
  {vi:"Anh yêu em bằng mọi ngôn ngữ.",de:"Ich liebe dich in jeder Sprache."},
  {vi:"Em là ý nghĩ đầu tiên và cuối cùng của anh mỗi ngày.",de:"Du bist mein erster und mein letzter Gedanke am Tag."},
  {vi:"Anh nhớ giọng nói của em mỗi sáng.",de:"Ich vermisse deine Stimme am Morgen."},
  {vi:"Nụ cười của em làm anh cũng muốn cười theo.",de:"Dein Lachen steckt mich an."},
  {vi:"Ở bên em, nơi nào cũng đẹp.",de:"Mit dir ist jeder Ort schön."},
  {vi:"Anh tự hào vì có em bên cạnh.",de:"Ich bin stolz, dass du an meiner Seite bist."},
  {vi:"Em cho anh sức mạnh khi anh mệt mỏi.",de:"Du gibst mir Kraft, wenn ich müde bin."},
  {vi:"Anh yêu cả những thói quen nhỏ của em.",de:"Ich liebe sogar deine kleinen Gewohnheiten."},
  {vi:"Hôm nay anh nghĩ đến em nhiều hơn mọi ngày.",de:"Heute denke ich besonders an dich."},
  {vi:"Em là hạnh phúc của anh.",de:"Du bist mein Glück."},
  {vi:"Anh mong đến bữa ăn tiếp theo của hai đứa mình.",de:"Ich freue mich auf unser nächstes Essen zusammen."},
  {vi:"Vòng tay em là nơi anh thích nhất.",de:"Deine Umarmung ist mein Lieblingsplatz."},
  {vi:"Anh hứa sẽ luôn lắng nghe em.",de:"Ich verspreche, dir immer zuzuhören."},
  {vi:"Em thật can đảm, và anh ngưỡng mộ điều đó.",de:"Du bist mutig, und das bewundere ich."},
  {vi:"Anh yêu những lúc cùng em cười.",de:"Ich liebe es, mit dir zu lachen."},
  {vi:"Ngay cả những ngày u ám, em vẫn là ánh sáng của anh.",de:"Auch an grauen Tagen bist du mein Licht."},
  {vi:"Anh biết ơn từng khoảnh khắc bên em.",de:"Ich bin dankbar für jeden Moment mit dir."},
  {vi:"Em vừa thông minh vừa xinh đẹp.",de:"Du bist klug und wunderschön."},
  {vi:"Dù ở xa, anh vẫn nắm tay em.",de:"Ich halte deine Hand, auch aus der Ferne."},
  {vi:"Em là nhịp đập trái tim anh.",de:"Du bist mein Herzschlag."},
  {vi:"Anh muốn thấy em hạnh phúc mỗi ngày.",de:"Ich will dich glücklich sehen, jeden Tag."},
  {vi:"Vì em, anh sẵn sàng đếm từng ngôi sao.",de:"Für dich würde ich die Sterne zählen."},
  {vi:"Tin nhắn của em làm cả ngày anh vui.",de:"Deine Nachrichten machen meinen Tag schön."},
  {vi:"Anh học tiếng Việt vì anh yêu em.",de:"Ich lerne Vietnamesisch, weil ich dich liebe."},
  {vi:"Em là gia đình của anh.",de:"Du bist meine Familie."},
  {vi:"Anh muốn cùng em đi đến già.",de:"Mit dir möchte ich alt werden."},
  {vi:"Em xứng đáng với mọi điều tốt đẹp nhất trên đời.",de:"Du verdienst alles Gute dieser Welt."},
  {vi:"Anh khâm phục sự chăm chỉ của em.",de:"Ich bewundere, wie fleißig du bist."},
  {vi:"Cảm ơn em đã chấp nhận anh đúng như con người anh.",de:"Danke, dass du mich so nimmst, wie ich bin."},
  {vi:"Em là lý do anh mỉm cười nhiều nhất.",de:"Du bist mein liebster Grund zu lächeln."},
  {vi:"Anh mơ về em.",de:"Ich träume von dir."},
  {vi:"Ngày của anh chỉ thật sự bắt đầu khi có em.",de:"Mein Tag beginnt erst richtig mit dir."},
  {vi:"Em vừa dịu dàng vừa mạnh mẽ.",de:"Du bist zart und stark zugleich."},
  {vi:"Anh luôn tự hào về em, cả những ngày khó khăn.",de:"Ich bin stolz auf dich, auch an schweren Tagen."},
  {vi:"Khi em cười, anh quên hết mọi lo âu.",de:"Wenn du lächelst, vergesse ich alle Sorgen."},
  {vi:"Em là món quà dành cho anh.",de:"Du bist ein Geschenk für mich."},
  {vi:"Anh yêu em bằng cả trái tim.",de:"Ich liebe dich mit meinem ganzen Herzen."},
  {vi:"Hôm nay mình cùng làm điều gì đó thật vui nhé.",de:"Lass uns heute etwas Schönes zusammen machen."},
  {vi:"Anh là người hâm mộ lớn nhất của em.",de:"Ich bin dein größter Fan."},
  {vi:"Em đã thay đổi cuộc đời anh.",de:"Du hast mein Leben verändert."},
  {vi:"Anh nghĩ về khoảnh khắc đầu tiên của chúng mình.",de:"Ich denke an unseren ersten gemeinsamen Moment."},
  {vi:"Với anh, em là người phụ nữ đẹp nhất thế giới.",de:"Für mich bist du die schönste Frau der Welt."},
  {vi:"Anh tin tưởng em.",de:"Ich vertraue dir."},
  {vi:"Anh muốn làm em cười mỗi ngày.",de:"Ich möchte dich jeden Tag zum Lachen bringen."},
  {vi:"Trái tim em thật ấm áp.",de:"Dein Herz ist so warm."},
  {vi:"Anh mừng vì chúng mình đã tìm thấy nhau.",de:"Ich bin froh, dass wir uns gefunden haben."},
  {vi:"Em là bảo bối của anh.",de:"Du bist mein Schatz."},
  {vi:"Anh gửi em ngàn nụ hôn.",de:"Ich schicke dir tausend Küsse."},
  {vi:"Em là điều đẹp nhất trong cuộc đời anh.",de:"Du bist das Schönste in meinem Leben."},
  {vi:"Anh tin chắc vào những ước mơ của em.",de:"Ich glaube fest an deine Träume."},
  {vi:"Mỗi ngày bên em đều tốt hơn ngày hôm trước.",de:"Jeder Tag mit dir ist besser als der davor."},
  {vi:"Anh yêu cách em nói chuyện.",de:"Ich liebe, wie du sprichst."},
  {vi:"Anh luôn ở đây vì em, cả ngày lẫn đêm.",de:"Ich bin für dich da, Tag und Nacht."},
  {vi:"Em làm anh bình yên và hạnh phúc.",de:"Du machst mich ruhig und glücklich."},
  {vi:"Anh mong chờ những chuyến đi cùng em.",de:"Ich freue mich auf unsere gemeinsamen Reisen."},
  {vi:"Em là điều anh thích nghĩ đến nhất trước khi ngủ.",de:"Du bist mein liebster Gedanke vor dem Einschlafen."},
  {vi:"Anh yêu em đúng như con người em.",de:"Ich liebe dich, so wie du bist."},
  {vi:"Em là người hùng của anh.",de:"Du bist meine Heldin."},
  {vi:"Bên nhau, chúng mình thật mạnh mẽ.",de:"Gemeinsam sind wir stark."},
  {vi:"Tiếng Đức của em mỗi ngày một giỏi hơn, anh tự hào lắm.",de:"Dein Deutsch wird jeden Tag besser, ich bin so stolz."},
  {vi:"Anh không bao giờ muốn mất em.",de:"Ich will dich nie verlieren."},
  {vi:"Em là câu trả lời cho lời cầu nguyện của anh.",de:"Du bist die Antwort auf mein Gebet."},
  {vi:"Anh yêu đôi mắt em mỗi khi em cười.",de:"Ich liebe deine Augen, wenn du lachst."},
  {vi:"Anh sẽ luôn cố gắng hết sức vì chúng mình.",de:"Ich werde immer für uns kämpfen."},
  {vi:"Em còn ngọt ngào hơn cả xoài chín.",de:"Du bist süßer als jede Mango."},
  {vi:"Anh muốn chiều chuộng em.",de:"Ich möchte dich verwöhnen."},
  {vi:"Bên em, mọi giấc mơ đều thành sự thật.",de:"Mit dir wird jeder Traum wahr."},
  {vi:"Anh yêu những cuộc trò chuyện của chúng mình.",de:"Ich liebe unsere Gespräche."},
  {vi:"Em là ánh bình minh của anh.",de:"Du bist mein Morgenlicht."},
  {vi:"Anh hạnh phúc khi được ở bên em.",de:"Ich bin glücklich, an deiner Seite zu sein."},
  {vi:"Em có nụ cười đẹp nhất.",de:"Du hast das schönste Lächeln."},
  {vi:"Anh nhớ em từng phút.",de:"Ich vermisse dich jede Minute."},
  {vi:"Em là khởi đầu và đích đến của anh.",de:"Du bist mein Anfang und mein Ziel."},
  {vi:"Anh thích ngắm em nấu ăn.",de:"Ich liebe es, dir beim Kochen zuzusehen."},
  {vi:"Em là tình yêu lớn của đời anh.",de:"Du bist die große Liebe meines Lebens."},
  {vi:"Anh biết ơn em vô cùng.",de:"Ich bin dir unendlich dankbar."},
  {vi:"Bên em, cuộc sống như một ngày hội.",de:"Mit dir ist das Leben ein Fest."},
  {vi:"Em là vì sao của anh trong đêm.",de:"Du bist mein Stern in der Nacht."},
  {vi:"Anh luôn đứng về phía em.",de:"Ich halte immer zu dir."},
  {vi:"Anh yêu em như ngày đầu tiên.",de:"Ich bin verliebt in dich wie am ersten Tag."},
  {vi:"Em là nguồn cảm hứng của anh.",de:"Du bist meine Inspiration."},
  {vi:"Hôm nay là một ngày đẹp, vì có em.",de:"Heute ist ein schöner Tag, weil es dich gibt."},
  {vi:"Anh yêu mùi hương của em.",de:"Ich liebe deinen Duft."},
  {vi:"Em là tất cả của anh.",de:"Du bist mein Ein und Alles."},
  {vi:"Anh mong sớm được gặp lại em.",de:"Ich freue mich, dich bald wiederzusehen."},
  {vi:"Em thật dịu dàng và giàu yêu thương.",de:"Du bist so liebevoll."},
  {vi:"Anh muốn chia sẻ mọi khoảnh khắc cùng em.",de:"Ich möchte jeden Moment mit dir teilen."},
  {vi:"Em là mặt trời và mặt trăng của anh.",de:"Du bist meine Sonne und mein Mond."},
  {vi:"Anh tự hào về mọi điều em làm được.",de:"Ich bin stolz auf alles, was du schaffst."},
  {vi:"Bên em, cả sự im lặng cũng đẹp.",de:"Mit dir ist sogar die Stille schön."},
  {vi:"Em là bài hát trong trái tim anh.",de:"Du bist das Lied in meinem Herzen."},
  {vi:"Anh sẽ luôn chăm sóc và bảo vệ em.",de:"Ich passe immer auf dich auf."},
  {vi:"Em là người bạn thân nhất của anh.",de:"Du bist meine beste Freundin."},
  {vi:"Anh yêu em hôm nay, ngày mai và mãi mãi.",de:"Ich liebe dich heute, morgen und für immer."},
  {vi:"Em quý giá hơn cả vàng.",de:"Du bist wertvoller als Gold."},
  {vi:"Anh muốn cùng em khám phá thế giới.",de:"Ich will mit dir die Welt entdecken."},
  {vi:"Tiên ơi, em đúng là nàng tiên của anh.",de:"Tien, du bist meine Fee."},
  {vi:"Em làm thế giới tốt đẹp hơn.",de:"Du machst die Welt besser."},
  {vi:"Chỉ một nụ cười của em cũng đủ cho anh cả ngày.",de:"Ein Lächeln von dir reicht mir für den ganzen Tag."},
  {vi:"Anh yêu em nhiều hơn mọi lời có thể nói.",de:"Ich liebe dich mehr, als Worte sagen können."},
  {vi:"Em là điều kỳ diệu của anh.",de:"Du bist mein Wunder."},
  {vi:"Mình cùng nhau mơ nhé.",de:"Lass uns zusammen träumen."},
  {vi:"Trái tim anh thuộc về em.",de:"Mein Herz gehört dir."},
  {vi:"Em là phần đẹp nhất trong ngày của anh.",de:"Du bist der schönste Teil meines Tages."},
  {vi:"Anh luôn ở bên em, dù em không nhìn thấy anh.",de:"Ich bin bei dir, auch wenn du mich nicht siehst."},
  {vi:"Cảm ơn em vì tình yêu của em.",de:"Danke für deine Liebe."},
  {vi:"Tình yêu của chúng mình lớn thêm mỗi ngày.",de:"Unsere Liebe wird jeden Tag größer."},
  {vi:"Chào buổi sáng, mặt trời của anh. Chúc em một ngày nhẹ nhàng.",de:"Guten Morgen, meine Sonne. Ich wünsche dir einen leichten Tag."},
  {vi:"Hôm nay em nhớ uống đủ nước nhé, em yêu.",de:"Trink heute genug Wasser, mein Schatz."},
  {vi:"Em hãy giữ gìn sức khỏe nhé, em quan trọng với anh lắm.",de:"Pass gut auf dich auf, du bist mir so wichtig."},
  {vi:"Hôm nay em ăn món gì ngon nhé, em xứng đáng mà.",de:"Iss heute etwas Leckeres, das hast du verdient."},
  {vi:"Khi mệt thì em nghỉ ngơi nhé.",de:"Ruh dich aus, wenn du müde bist."},
  {vi:"Em không cần phải hoàn hảo, anh yêu em như vậy.",de:"Du musst nicht perfekt sein, ich liebe dich so."},
  {vi:"Mỗi bước nhỏ khi học đều có ý nghĩa.",de:"Jeder kleine Schritt beim Lernen zählt."},
  {vi:"Mỗi ngày một từ mới, rồi em sẽ nói thật trôi chảy.",de:"Ein neues Wort am Tag, und bald sprichst du fließend."},
  {vi:"Sai cũng không sao, ai học cũng vậy mà.",de:"Fehler sind erlaubt, so lernt man."},
  {vi:"Anh rất thích nghe em nói tiếng Đức.",de:"Ich höre dir so gern zu, wenn du Deutsch sprichst."},
  {vi:"Khi em buồn, hãy nhớ rằng anh luôn ở đây.",de:"Wenn du traurig bist, denk daran: Ich bin da."},
  {vi:"Sau cơn mưa trời lại sáng.",de:"Nach jedem Regen kommt die Sonne."},
  {vi:"Em làm được mà, anh tin em.",de:"Du schaffst das, ich glaube an dich."},
  {vi:"Hôm nay em được phép tự hào về bản thân.",de:"Heute darfst du stolz auf dich sein."},
  {vi:"Em hít thở thật sâu nhé, mọi chuyện sẽ ổn thôi.",de:"Atme tief durch, alles wird gut."},
  {vi:"Ước gì bây giờ anh được ôm em.",de:"Ich wünschte, ich könnte dich jetzt umarmen."},
  {vi:"Anh nghĩ đến đôi bàn tay ấm áp của em.",de:"Ich denke an deine warmen Hände."},
  {vi:"Em như đóa sen: mạnh mẽ và xinh đẹp.",de:"Du bist wie eine Lotusblüte: stark und schön."},
  {vi:"Ăn cùng em, đến cơm cũng ngon hơn.",de:"Mit dir schmeckt sogar Reis besser."},
  {vi:"Anh mong được cùng em ăn một tô phở.",de:"Ich freue mich auf eine Schüssel Phở mit dir."},
  {vi:"Em là ly cà phê buổi sáng của anh, chỉ ngọt hơn thôi.",de:"Du bist mein Kaffee am Morgen, nur süßer."},
  {vi:"Em là món ăn và món tráng miệng anh thích nhất.",de:"Du bist mein Lieblingsessen und mein Lieblingsnachtisch."},
  {vi:"Hôm nay anh gửi em một bó hoa trong tâm trí.",de:"Ich bringe dir heute in Gedanken Blumen."},
  {vi:"Vì em, anh sẽ hái hết hoa trên thế giới.",de:"Für dich pflücke ich alle Blumen der Welt."},
  {vi:"Mỗi ngày em lại nở rộ thêm một chút.",de:"Du blühst jeden Tag ein bisschen mehr."},
  {vi:"Nụ cười của em như mùa xuân.",de:"Dein Lächeln ist wie Frühling."},
  {vi:"Em là mùa hè giữa mùa đông của anh.",de:"Du bist mein Sommer im Winter."},
  {vi:"Em là vầng trăng làm sáng những đêm của anh.",de:"Du bist der Mond, der meine Nächte hell macht."},
  {vi:"Tình yêu anh dành cho em như biển cả: không bao giờ cạn.",de:"Wie das Meer ist meine Liebe zu dir: ohne Ende."},
  {vi:"Em là cầu vồng của anh sau cơn bão.",de:"Du bist mein Regenbogen nach dem Sturm."},
  {vi:"Anh yêu em đến tận mặt trăng rồi quay về.",de:"Ich liebe dich bis zum Mond und zurück."},
  {vi:"Em là chương hay nhất trong cuộc đời anh.",de:"Du bist mein Lieblingskapitel in meinem Leben."},
  {vi:"Anh sẽ luôn chọn em, lần nào cũng vậy.",de:"Ich würde dich immer wieder wählen."},
  {vi:"Dù qua ngàn kiếp, anh vẫn sẽ tìm thấy em.",de:"In tausend Leben würde ich dich finden."},
  {vi:"Em là định mệnh của anh.",de:"Du bist mein Schicksal."},
  {vi:"Anh đã tìm thấy hạnh phúc, tên của nó là Tiên.",de:"Ich habe mein Glück gefunden, es heißt Tien."},
  {vi:"Bên em, anh thấy mình trẻ lại.",de:"Mit dir fühle ich mich jung."},
  {vi:"Em làm anh rạng rỡ.",de:"Du bringst mich zum Strahlen."},
  {vi:"Anh đang mỉm cười vì nghĩ đến em.",de:"Ich lächle gerade, weil ich an dich denke."},
  {vi:"Hạnh phúc của em là hạnh phúc của anh.",de:"Dein Glück ist mein Glück."},
  {vi:"Nỗi lo của em cũng là nỗi lo của anh.",de:"Deine Sorgen sind auch meine Sorgen."},
  {vi:"Chúng mình là một đội.",de:"Wir sind ein Team."},
  {vi:"Cùng cười, cùng khóc, cùng trưởng thành.",de:"Zusammen lachen, zusammen weinen, zusammen wachsen."},
  {vi:"Anh tự hào về chúng mình.",de:"Ich bin stolz auf uns."},
  {vi:"Chúng mình đã cùng vượt qua thật nhiều điều.",de:"Wir haben schon so viel geschafft."},
  {vi:"Câu chuyện của chúng mình là đẹp nhất.",de:"Unsere Geschichte ist die schönste."},
  {vi:"Anh muốn cùng em tạo thêm thật nhiều kỷ niệm.",de:"Ich will noch viele Erinnerungen mit dir sammeln."},
  {vi:"Anh mong được ngắm mọi hoàng hôn cùng em.",de:"Ich freue mich auf jeden Sonnenuntergang mit dir."},
  {vi:"Anh muốn cùng em dạo bước trên bãi biển.",de:"Ich möchte mit dir am Strand spazieren gehen."},
  {vi:"Mình sớm cùng nhau khiêu vũ nhé.",de:"Lass uns bald zusammen tanzen."},
  {vi:"Anh muốn cho em thấy cả thế giới.",de:"Ich möchte dir die Welt zeigen."},
  {vi:"Anh muốn hiểu thêm về quê hương của em.",de:"Ich möchte deine Heimat noch besser kennenlernen."},
  {vi:"Cảm ơn em đã cho anh biết về văn hóa của em.",de:"Danke, dass du mir deine Kultur zeigst."},
  {vi:"Gia đình em cũng quan trọng với anh.",de:"Deine Familie ist auch mir wichtig."},
  {vi:"Anh yêu tiếng Việt vì nó mang âm thanh của em.",de:"Ich liebe die vietnamesische Sprache, weil sie nach dir klingt."},
  {vi:"Anh yêu em, trái tim anh nói như vậy bằng tiếng Việt.",de:"Anh yêu em, so sagt mein Herz es auf Vietnamesisch."},
  {vi:"Anh luyện tập mỗi ngày để hiểu em hơn.",de:"Ich übe jeden Tag, um dich besser zu verstehen."},
  {vi:"Em là cô giáo giỏi nhất của anh.",de:"Du bist meine beste Lehrerin."},
  {vi:"Anh học được thật nhiều điều từ em.",de:"Ich lerne so viel von dir."},
  {vi:"Em thật kiên nhẫn với tiếng Việt của anh.",de:"Du hast so viel Geduld mit meinem Vietnamesisch."},
  {vi:"Em dạy anh biết yêu những điều nhỏ bé.",de:"Du bringst mir bei, die kleinen Dinge zu lieben."},
  {vi:"Em biến một ngày bình thường thành một ngày đặc biệt.",de:"Du machst aus einem normalen Tag einen besonderen."},
  {vi:"Hôm nay là một ngày đẹp để hạnh phúc.",de:"Heute ist ein guter Tag, um glücklich zu sein."},
  {vi:"Chúc em hôm nay nhận được nụ cười từ một người lạ.",de:"Ich wünsche dir heute ein Lächeln von einem Fremden."},
  {vi:"Hôm nay em hãy làm điều gì đó khiến em vui nhé.",de:"Mach heute etwas, das dir Freude macht."},
  {vi:"Hôm nay em nghe bài hát yêu thích và nghĩ đến anh nhé.",de:"Hör heute dein Lieblingslied und denk an mich."},
  {vi:"Hôm nay em ngước nhìn bầu trời nhé, anh cũng đang nhìn.",de:"Schau heute in den Himmel, ich schaue auch."},
  {vi:"Khi gió thổi, đó là cái ôm anh gửi em.",de:"Wenn der Wind weht, ist das eine Umarmung von mir."},
  {vi:"Mỗi ngôi sao đêm nay là một nụ hôn anh gửi em.",de:"Jeder Stern heute Nacht ist ein Kuss von mir."},
  {vi:"Đêm nay em ngủ ngon nhé, anh sẽ mơ về em.",de:"Schlaf gut heute Nacht, ich träume von dir."},
  {vi:"Em là sự bình yên giữa giông bão của anh.",de:"Du bist die Ruhe in meinem Sturm."},
  {vi:"Em là liều thuốc của anh trong những ngày tồi tệ.",de:"Du bist meine Medizin an schlechten Tagen."},
  {vi:"Bên em, anh tìm thấy sự an yên.",de:"Bei dir finde ich Frieden."},
  {vi:"Em là bến đỗ bình yên của anh.",de:"Du bist mein sicherer Hafen."},
  {vi:"Bên em, anh cảm thấy được che chở.",de:"Ich fühle mich bei dir geborgen."},
  {vi:"Anh muốn em luôn cảm thấy an toàn bên anh.",de:"Ich möchte, dass du dich bei mir immer sicher fühlst."},
  {vi:"Em có thể kể cho anh nghe mọi điều.",de:"Du kannst mir alles erzählen."},
  {vi:"Anh không bao giờ quá mệt để dành cho em.",de:"Ich bin nie zu müde für dich."},
  {vi:"Anh luôn có thời gian dành cho em.",de:"Für dich habe ich immer Zeit."},
  {vi:"Anh lắng nghe em bằng cả trái tim.",de:"Ich höre dir zu, mit meinem Herzen."},
  {vi:"Cảm xúc của em rất quan trọng với anh.",de:"Deine Gefühle sind mir wichtig."},
  {vi:"Anh xin lỗi nếu anh từng làm em buồn.",de:"Es tut mir leid, wenn ich dich je verletzt habe."},
  {vi:"Mỗi ngày anh muốn trở thành người tốt hơn vì em.",de:"Ich will jeden Tag ein besserer Partner für dich sein."},
  {vi:"Anh đang cố gắng hoàn thiện bản thân, vì chúng mình.",de:"Ich arbeite an mir, für uns."},
  {vi:"Anh hứa sẽ luôn tôn trọng em.",de:"Ich verspreche dir, dich mit Respekt zu behandeln."},
  {vi:"Ý kiến của em rất quan trọng với anh.",de:"Deine Meinung ist mir wichtig."},
  {vi:"Em luôn có một chỗ trong trái tim anh.",de:"Du hast immer einen Platz in meinem Herzen."},
  {vi:"Trái tim anh chỉ có chỗ cho em.",de:"Mein Herz hat nur Platz für dich."},
  {vi:"Em là người duy nhất của anh.",de:"Du bist die Einzige für mich."},
  {vi:"Anh thuộc về em.",de:"Ich gehöre zu dir."},
  {vi:"Em là hiện tại và tương lai của anh.",de:"Du bist meine Gegenwart und meine Zukunft."},
  {vi:"Anh không thể tưởng tượng cuộc sống thiếu em.",de:"Ich kann mir mein Leben ohne dich nicht vorstellen."},
  {vi:"Bên em, mọi điều đều có thể.",de:"Mit dir ist alles möglich."},
  {vi:"Em làm anh dũng cảm hơn.",de:"Du machst mich mutiger."},
  {vi:"Em làm trái tim anh mềm lại.",de:"Du machst mich weicher."},
  {vi:"Em làm anh hạnh phúc hơn bao giờ hết.",de:"Du machst mich glücklicher, als ich je war."},
  {vi:"Anh chưa từng yêu ai như yêu em.",de:"Ich habe nie jemanden so geliebt wie dich."},
  {vi:"Tim anh đập nhanh hơn mỗi khi thấy em.",de:"Mein Herz schlägt schneller, wenn ich dich sehe."},
  {vi:"Anh vẫn còn thấy bồi hồi mỗi khi nghĩ đến em.",de:"Ich bekomme immer noch Schmetterlinge im Bauch."},
  {vi:"Chắc hôm nay em trông xinh lắm.",de:"Du siehst heute bestimmt wunderschön aus."},
  {vi:"Em đẹp, ngay cả khi không trang điểm.",de:"Du bist schön, auch ganz ohne Schminke."},
  {vi:"Anh yêu mái tóc của em.",de:"Ich liebe deine Haare."},
  {vi:"Anh yêu khuôn mặt em khi em suy nghĩ.",de:"Ich liebe dein Gesicht, wenn du nachdenkst."},
  {vi:"Anh yêu giọng nói của em khi em mệt.",de:"Ich liebe deine Stimme, wenn du müde bist."},
  {vi:"Anh thích nghe em gọi tên anh.",de:"Ich liebe es, wenn du meinen Namen sagst."},
  {vi:"Anh yêu cách em nhìn anh.",de:"Ich liebe deine Art, mich anzusehen."},
  {vi:"Em có một tâm hồn thật đẹp.",de:"Du hast eine wunderschöne Seele."},
  {vi:"Em thật chân thành, anh yêu điều đó.",de:"Du bist so ehrlich, das liebe ich."},
  {vi:"Em thật vui tính, bên em chẳng bao giờ buồn chán.",de:"Du bist so lustig, mit dir ist es nie langweilig."},
  {vi:"Em thật tốt bụng với mọi người.",de:"Du bist so lieb zu allen Menschen."},
  {vi:"Em có một trái tim nhân hậu, ai cũng thấy.",de:"Du hast ein gutes Herz, das sieht jeder."},
  {vi:"Thế giới cần thêm nhiều người như em.",de:"Die Welt braucht mehr Menschen wie dich."},
  {vi:"Anh là người đàn ông hạnh phúc nhất thế giới.",de:"Ich bin der glücklichste Mann der Welt."},
  {vi:"Anh đã trúng giải lớn nhất của cuộc đời: chính là em.",de:"Ich habe im Leben das große Los gezogen: dich."},
  {vi:"Cảm ơn em vì sự ấm áp của em.",de:"Danke für deine Wärme."},
  {vi:"Cảm ơn em đã tin tưởng anh.",de:"Danke für dein Vertrauen."},
  {vi:"Cảm ơn em vì sự kiên nhẫn của em.",de:"Danke für deine Geduld."},
  {vi:"Cảm ơn em vì mỗi nụ cười em dành cho anh.",de:"Danke für jedes Lächeln, das du mir schenkst."},
  {vi:"Cảm ơn em đã tin vào anh.",de:"Danke, dass du an mich glaubst."},
  {vi:"Cảm ơn em đã cho anh một cơ hội.",de:"Danke, dass du mir eine Chance gibst."},
  {vi:"Cảm ơn em đã cùng anh học.",de:"Danke, dass du mit mir lernst."},
  {vi:"Cảm ơn em vì em là chính em.",de:"Danke, dass du du bist."},
  {vi:"Chúc em một ngày tràn đầy yêu thương.",de:"Ich wünsche dir einen Tag voller Liebe."},
  {vi:"Chúc em hôm nay thật nhiều sức khỏe và niềm vui.",de:"Ich wünsche dir heute Kraft und Freude."},
  {vi:"Chúc em luôn bình yên trong lòng.",de:"Ich wünsche dir Ruhe im Herzen."},
  {vi:"Chúc em hôm nay làm gì cũng thuận lợi.",de:"Möge heute alles gelingen, was du anfängst."},
  {vi:"Hôm nay anh luôn cầu chúc cho em.",de:"Ich drücke dir heute ganz fest die Daumen."},
  {vi:"Dù hôm nay có chuyện gì xảy ra, anh vẫn yêu em.",de:"Egal was heute passiert, ich liebe dich."},
  {vi:"Ngay cả khi chúng mình cãi nhau, anh vẫn yêu em.",de:"Auch wenn wir streiten, liebe ich dich."},
  {vi:"Mỗi lần giận hờn, cuối cùng lại làm chúng mình gắn bó hơn.",de:"Jeder Streit macht uns am Ende stärker."},
  {vi:"Anh luôn tha thứ cho em, và mong em cũng vậy với anh.",de:"Ich vergebe dir immer, und ich hoffe, du mir auch."},
  {vi:"Chúng mình luôn tìm được đường về với nhau.",de:"Wir finden immer einen Weg zueinander."},
  {vi:"Mình đừng bao giờ ngừng trò chuyện với nhau nhé.",de:"Lass uns nie aufhören, miteinander zu reden."},
  {vi:"Mình đừng bao giờ ngừng cùng nhau cười nhé.",de:"Lass uns nie aufhören, zusammen zu lachen."},
  {vi:"Anh muốn mỗi ngày lại chinh phục em thêm lần nữa.",de:"Ich will dich jeden Tag neu erobern."},
  {vi:"Em xứng đáng để anh cố gắng hết mình.",de:"Du bist es wert, um dich zu kämpfen."},
  {vi:"Vì em, anh luôn cố gắng hết sức.",de:"Für dich gebe ich mein Bestes."},
  {vi:"Em là món quà lớn nhất của anh.",de:"Du bist mein größtes Geschenk."},
  {vi:"Em là nơi anh yêu thích nhất trên thế giới.",de:"Du bist mein Lieblingsort auf der Welt."},
  {vi:"Bên em, thời gian trôi qua quá nhanh.",de:"Neben dir ist die Zeit zu kurz."},
  {vi:"Không có em, thời gian thật dài.",de:"Ohne dich ist die Zeit so lang."},
  {vi:"Anh đếm từng giờ cho đến khi gặp em.",de:"Ich zähle die Stunden, bis ich dich sehe."},
  {vi:"Hôm nay anh đã nhớ em ngay cả trước khi thức dậy.",de:"Ich habe dich heute schon vermisst, bevor ich aufgewacht bin."},
  {vi:"Em là lý do anh thích thức dậy mỗi sáng.",de:"Du bist der Grund, warum ich morgens gern aufstehe."},
  {vi:"Em là lời chào buổi sáng anh yêu nhất.",de:"Du bist mein Lieblingsguten-Morgen."},
  {vi:"Em là lời chúc ngủ ngon anh yêu nhất.",de:"Du bist meine liebste gute Nacht."},
  {vi:"Em là lý do anh yêu cuộc sống.",de:"Du bist mein Ja zum Leben."},
  {vi:"Bên em, anh không sợ tương lai.",de:"Mit dir habe ich keine Angst vor der Zukunft."},
  {vi:"Anh mong chờ từng năm bên em.",de:"Ich freue mich auf jedes Jahr mit dir."},
  {vi:"Một năm bên em đẹp như một ngày.",de:"Ein Jahr mit dir ist wie ein Tag, so schön."},
  {vi:"Anh muốn cùng em đón mọi ngày sinh nhật.",de:"Ich möchte mit dir jeden Geburtstag feiern."},
  {vi:"Anh muốn cùng em đón mọi cái Tết.",de:"Ich möchte jedes Tết mit dir erleben."},
  {vi:"Anh muốn cùng em đón Giáng sinh.",de:"Ich möchte mit dir Weihnachten feiern."},
  {vi:"Anh muốn cùng em ngồi dưới trăng rằm.",de:"Ich möchte mit dir unter dem Vollmond sitzen."},
  {vi:"Anh mong có một khu vườn cùng em.",de:"Ich wünsche mir einen Garten mit dir."},
  {vi:"Anh muốn cùng em xây một tổ ấm thật ấm cúng.",de:"Ich möchte mit dir ein gemütliches Zuhause bauen."},
  {vi:"Anh muốn cùng em nấu ăn trong một buổi tối yên bình.",de:"Ich möchte mit dir an einem ruhigen Abend kochen."},
  {vi:"Anh muốn mỗi sáng pha cà phê cho em.",de:"Ich möchte dir jeden Morgen Kaffee machen."},
  {vi:"Anh muốn nắm tay em khi chúng mình về già.",de:"Ich möchte deine Hand halten, wenn wir alt sind."},
  {vi:"Khi em già, em vẫn là người đẹp nhất của anh.",de:"Wenn du alt bist, bist du immer noch meine Schönste."},
  {vi:"Tình yêu anh dành cho em không có ngày hết hạn.",de:"Meine Liebe zu dir hat kein Ablaufdatum."},
  {vi:"Tình yêu của anh lớn thêm với mỗi bình minh.",de:"Meine Liebe wächst mit jedem Sonnenaufgang."},
  {vi:"Trái tim anh chỉ biết một cái tên: Tiên.",de:"Mein Herz kennt nur einen Namen: Tien."},
  {vi:"Anh khắc tên em vào trái tim mình.",de:"Ich schreibe deinen Namen in mein Herz."},
  {vi:"Em là thói quen đẹp nhất của anh.",de:"Du bist meine schönste Gewohnheit."},
  {vi:"Anh nghiện nụ cười của em mất rồi.",de:"Ich bin süchtig nach deinem Lächeln."},
  {vi:"Em là lý do anh luôn vui vẻ.",de:"Du bist mein Lieblingsgrund für gute Laune."},
  {vi:"Em là hạnh phúc nhỏ bé mà to lớn của anh.",de:"Du bist mein kleines großes Glück."},
  {vi:"Bên em, đến cơn mưa cũng lãng mạn.",de:"Mit dir ist sogar Regen romantisch."},
  {vi:"Anh sẽ luôn che ô cho em.",de:"Ich teile meinen Regenschirm immer mit dir."},
  {vi:"Khi em lạnh, anh sẽ khoác áo cho em.",de:"Wenn dir kalt ist, gebe ich dir meine Jacke."},
  {vi:"Khi em khóc, anh muốn làm em cười.",de:"Ich will dich zum Lachen bringen, wenn du weinst."},
  {vi:"Anh sẽ lau khô mọi giọt nước mắt của em.",de:"Ich wische dir jede Träne weg."},
  {vi:"Em không phải gánh vác mọi thứ một mình.",de:"Du musst nichts allein tragen."},
  {vi:"Khi em kiệt sức, anh sẽ là chỗ dựa cho em.",de:"Ich trage dich, wenn du nicht mehr kannst."},
  {vi:"Em không bao giờ cô đơn.",de:"Du bist nie allein."},
  {vi:"Anh luôn ở trong trái tim em.",de:"Ich bin in deinem Herzen, immer."},
  {vi:"Hôm nay em hãy nghĩ về một kỷ niệm đẹp của chúng mình nhé.",de:"Denk heute an etwas Schönes von uns."},
  {vi:"Em còn nhớ những lần chúng mình cùng cười không?",de:"Weißt du noch, wie wir zusammen gelacht haben?"},
  {vi:"Mỗi bức ảnh của em là một báu vật với anh.",de:"Jedes Foto von dir ist ein Schatz für mich."},
  {vi:"Anh nhìn ảnh em và mỉm cười.",de:"Ich schaue mir dein Bild an und lächle."},
  {vi:"Em là hình nền điện thoại và hình nền trái tim anh.",de:"Du bist mein Bildschirmhintergrund und mein Herzhintergrund."},
  {vi:"Em là tin nhắn anh mong chờ nhất mỗi ngày.",de:"Du bist meine liebste Nachricht des Tages."},
  {vi:"Hôm nay nhắn cho anh biết em thế nào nhé.",de:"Schreib mir heute, wie es dir geht."},
  {vi:"Tối nay kể anh nghe về ngày của em nhé.",de:"Erzähl mir heute Abend von deinem Tag."},
  {vi:"Anh muốn biết mọi điều về em.",de:"Ich will alles von dir wissen."},
  {vi:"Mỗi ngày anh lại khám phá thêm điều mới ở em.",de:"Jeden Tag entdecke ich etwas Neues an dir."},
  {vi:"Em luôn làm anh bất ngờ.",de:"Du überraschst mich immer wieder."},
  {vi:"Em là duy nhất.",de:"Du bist einzigartig."},
  {vi:"Không ai giống như em.",de:"Niemand ist wie du."},
  {vi:"Em là bản gốc duy nhất, không ai sao chép được.",de:"Du bist mein Original, keine Kopie."},
  {vi:"Anh tự hào vì được quen em.",de:"Ich bin stolz, dich zu kennen."},
  {vi:"Anh kể với mọi người em tuyệt vời thế nào.",de:"Ich erzähle allen, wie toll du bist."},
  {vi:"Có em bên cạnh, anh thấy mình giàu có.",de:"Mit dir an meiner Seite fühle ich mich reich."},
  {vi:"Tình yêu là khi anh nghĩ đến em và mỉm cười.",de:"Liebe ist, wenn ich an dich denke und lächle."},
  {vi:"Tình yêu là khi em học và anh tự hào.",de:"Liebe ist, wenn du lernst und ich stolz bin."},
  {vi:"Tình yêu là bí mật của chúng mình.",de:"Liebe ist unser Geheimnis."},
  {vi:"Em là bí mật anh trân quý nhất.",de:"Du bist mein liebstes Geheimnis."},
  {vi:"Tiên nhỏ bé, trái tim thật lớn.",de:"Kleine Tien, großes Herz."},
  {vi:"Em là công chúa của anh.",de:"Du bist meine Prinzessin."},
  {vi:"Em là nữ hoàng của anh.",de:"Du bist meine Königin."},
  {vi:"Với anh, mỗi ngày bên em đều là ngày lễ tình nhân.",de:"Für mich bist du jeden Tag Valentinstag."},
  {vi:"Hôm nay anh lại yêu em thêm một lần nữa.",de:"Heute verliebe ich mich wieder neu in dich."},
  {vi:"Anh yêu em hơn cả sô-cô-la.",de:"Ich liebe dich mehr als Schokolade."},
  {vi:"Anh yêu em hơn cả bóng đá.",de:"Ich liebe dich mehr als Fußball."},
  {vi:"Em là người anh thương nhất trên hành tinh này.",de:"Du bist mein liebster Mensch auf diesem Planeten."},
  {vi:"Anh biết ơn cuộc sống vì đã có em.",de:"Ich bin dankbar für das Leben, weil es dich gibt."},
  {vi:"Thật may mắn vì trên đời có em.",de:"Gott sei Dank gibt es dich."},
  {vi:"Anh mong hôm nay em cảm nhận được mình được yêu thương.",de:"Ich wünsche dir, dass du dich heute geliebt fühlst."},
  {vi:"Em được yêu thương, mỗi ngày, mỗi giờ.",de:"Du bist geliebt, jeden Tag, jede Stunde."},
  {vi:"Một năm đầy những trái tim, chỉ dành cho em.",de:"Ein Jahr voller Herzen, nur für dich."},
  {vi:"Em là lý do anh tin vào phép màu.",de:"Du bist mein Grund, an Wunder zu glauben."},
  {vi:"Hôm nay anh gửi em một nụ cười vượt qua mọi khoảng cách.",de:"Heute schicke ich dir ein Lächeln über alle Grenzen."},
  {vi:"Em là điều tuyệt vời nhất của mỗi ngày mới.",de:"Du bist das Beste an jedem neuen Tag."},
  {vi:"Anh vui lắm vì hôm nay em đã mở trái tim này.",de:"Ich bin so froh, dass du heute dein Herz geöffnet hast."},
  {vi:"Mãi mãi là Sascha của em.",de:"Für immer dein Sascha."}
];
const DEMO=[
  {vi:"Chào buổi sáng, em yêu. Mỗi sáng thức dậy, người đầu tiên anh nghĩ đến là em.",de:"Guten Morgen, mein Schatz. Jeden Morgen bist du der erste Mensch, an den ich denke."},
  {vi:"Anh nhớ nụ cười của em. Khi em cười, cả thế giới của anh sáng lên.",de:"Ich vermisse dein Lächeln. Wenn du lachst, wird meine ganze Welt hell."},
  {vi:"Em mạnh mẽ hơn em nghĩ. Anh tự hào về em mỗi ngày.",de:"Du bist stärker, als du denkst. Ich bin jeden Tag stolz auf dich."}
];
const demo=location.hash.includes("herzdemo");
const H=demo?DEMO:LIST; if(!H.length) return;
// Nach dem letzten Herz beginnt das Jahr von vorne. n = Tag seit START (1, 2, 3 ...), ix(n) = welches Herz an dem Tag dran ist.
const N=H.length, ix=n=>((n-1)%N)+1, cyc=d=>d-((d-1)%N);

const $=id=>document.getElementById(id);
const st={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const KEY=demo?"tien.hearts.demo":"tien.hearts.open";
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
// Tag 1 = START; im Demo-Modus ist heute immer der letzte Beispieltag
function today(){if(demo)return H.length;const a=new Date(START+"T00:00:00"),n=new Date(iso(new Date())+"T00:00:00");return Math.round((n-a)/864e5)+1}
const opened=()=>st.get(KEY,[]);
const css=document.createElement("style");css.textContent=`
.mh-card{display:flex;align-items:center;gap:14px;width:100%;border:1px solid rgba(232,120,140,.6);border-radius:20px;padding:14px 16px;background:linear-gradient(135deg,rgba(194,57,45,.38),rgba(34,24,21,.9));color:var(--egg,#F6EBD9);font:inherit;text-align:left;cursor:pointer;box-shadow:0 0 0 0 rgba(232,120,140,.5);animation:mhglow 2.6s ease-in-out infinite}
.mh-card.done{animation:none;opacity:.85;border-style:dashed}
.mh-card .mh-h{font-size:2.3rem;line-height:1;animation:mhbeat 1.3s ease-in-out infinite;font-family:initial}
.mh-card.done .mh-h{animation:none}
.mh-card b{display:block;font-family:var(--serif,serif);font-style:italic;font-size:1.15rem;color:#F7C6CF}
.mh-card small{display:block;color:var(--muted,#bba);font-size:.78rem;margin-top:2px}
@keyframes mhbeat{0%,100%{scale:1}15%{scale:1.18}30%{scale:1}45%{scale:1.12}}
@keyframes mhglow{0%,100%{box-shadow:0 0 0 0 rgba(232,120,140,0)}50%{box-shadow:0 0 22px 2px rgba(232,120,140,.45)}}
.mh-ov{position:fixed;inset:0;z-index:75;display:flex;align-items:center;justify-content:center;padding:20px;overflow-x:hidden;overflow-y:auto;background:radial-gradient(circle at 50% 38%,rgba(214,70,100,.55),rgba(10,6,5,.94))}
.mh-ov[hidden]{display:none}
.mh-fl{position:absolute;inset:0;pointer-events:none}.mh-fl i{position:absolute;bottom:-40px;font-style:normal;animation:mhup 6s linear infinite;font-family:initial}
@keyframes mhup{to{transform:translateY(-115vh) rotate(30deg);opacity:0}}
.mh-big{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);z-index:2;font-size:7rem;line-height:1;background:none;border:0;cursor:pointer;animation:mhbeat 1.2s ease-in-out infinite;font-family:initial;filter:drop-shadow(0 0 26px rgba(255,120,150,.7))}
.mh-big.pop{animation:mhpop .7s ease forwards}
@keyframes mhpop{40%{scale:1.35}100%{scale:3;opacity:0}}
.mh-tap{position:absolute;bottom:18%;left:0;right:0;text-align:center;color:#F7C6CF;font-size:.95rem;animation:mhfade 2s ease-in-out infinite}
@keyframes mhfade{50%{opacity:.4}}
.mh-paper{position:relative;box-sizing:border-box;max-width:390px;width:100%;display:flex;flex-direction:column;gap:12px;text-align:center;background:linear-gradient(180deg,#FBF3E6,#F1E1C8);color:#3A2420;border-radius:22px;padding:24px 20px 20px;box-shadow:0 20px 60px rgba(0,0,0,.5);animation:mhin .7s cubic-bezier(.2,1.3,.4,1)}
@keyframes mhin{from{transform:translateY(30px) scale(.85);opacity:0}}
.mh-paper .mh-day{font-size:.7rem;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#B5485A}
.mh-paper .mh-vi{font-family:var(--serif,serif);font-style:italic;font-size:1.45rem;line-height:1.4;margin:0}
.mh-paper .mh-de{font-size:.9rem;color:#7A5A50;margin:0;line-height:1.45}
.mh-paper .mh-sig{font-family:var(--serif,serif);font-style:italic;color:#B5485A}
.mh-row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.mh-btn{border:0;border-radius:999px;padding:10px 16px;font:inherit;font-size:.88rem;font-weight:600;cursor:pointer;background:#B5485A;color:#fff}
.mh-btn.alt{background:rgba(181,72,90,.12);color:#8E3344}
.mh-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:7px;margin-top:4px}
.mh-grid button{aspect-ratio:1;border-radius:12px;border:1px solid rgba(181,72,90,.3);background:rgba(181,72,90,.08);font-size:1.1rem;cursor:pointer;font-family:initial;padding:0}
.mh-grid button.on{background:rgba(181,72,90,.22)}.mh-grid button.cur{outline:2px solid #B5485A}
.mh-grid button:disabled{opacity:.45;cursor:default}
.mh-3d{position:fixed;inset:0;z-index:2;cursor:pointer;touch-action:none}.mh-3d canvas{display:block;width:100%;height:100%}
.mh-tap{z-index:3;pointer-events:none}
.mh-col{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:8px;width:100%;max-width:390px;margin:auto;transition:opacity .6s}
.mh-col.wait{opacity:0;pointer-events:none}
.mh-ava{position:relative;width:200px;height:200px;border-radius:50%;overflow:hidden;border:2px solid rgba(243,213,142,.7);box-shadow:0 0 40px rgba(255,120,150,.45);background:radial-gradient(circle at 50% 45%,rgba(217,166,70,.25),rgba(34,24,21,.9))}
.mh-ava img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .6s}
.mh-ava iframe{position:absolute;inset:-10% -25% -30%;width:150%;height:140%;border:0;background:transparent;pointer-events:none;opacity:0;transition:opacity .8s}
.mh-col.on3d .mh-ava iframe{opacity:1}.mh-col.on3d .mh-ava img{opacity:0}
.mh-paper .mh-vi{font-size:1.35rem}
`;document.head.append(css);
const HE=["💗","💖","💕","❤️","💝","🌹","💓","💞"];
// Startseiten-Karte (ganz oben)
function card(){let c=$("mh-card");const home=document.querySelector("#view-home .home");if(!home)return;
  const d=today();if(d<1){if(c)c.remove();return}
  // Das älteste noch nicht geöffnete Herz wartet, bis Tien die App öffnet (auch nachts, auch nach ausgelassenen Tagen)
  const op=opened();let n=d;for(let i=cyc(d);i<=d;i++){if(!op.includes(i)){n=i;break}}
  const done=op.includes(n),end=false,k=ix(n);
  if(!c){c=document.createElement("button");c.id="mh-card";c.className="mh-card";home.prepend(c)}
  c.onclick=()=>open(n);
  c.classList.toggle("done",done||end);
  c.innerHTML=end?`<span class="mh-h">💞</span><span><b>${H.length} trái tim của anh</b><small>Chạm để đọc lại · Alle ${H.length} Herzen von Sascha</small></span>`
   :done?`<span class="mh-h">💗</span><span><b>Trái tim thứ ${k} · Herz ${k}/${N}</b><small>Ngày mai anh lại có một trái tim cho em 💗 · Morgen wartet das nächste Herz</small></span>`
   :`<span class="mh-h">💗</span><span><b>Trái tim buổi sáng</b><small>Anh có điều muốn nói với em. Chạm vào nhé · Ein Herz von Sascha, antippen</small></span>`}
let ov,col,ava=null,avaReady=false,avaWait=[];
const T3="https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";
const can3d=()=>{try{const c=document.createElement("canvas");return !!(c.getContext("webgl2")||c.getContext("webgl"))}catch(e){return false}};
function shell(){if(ov)return ov;ov=document.createElement("div");ov.className="mh-ov";ov.hidden=true;document.body.append(ov);return ov}
function floaters(){const f=document.createElement("div");f.className="mh-fl";for(let i=0;i<18;i++){const e=document.createElement("i");e.textContent=HE[i%HE.length];e.style.left=(Math.random()*100)+"%";e.style.fontSize=(14+Math.random()*22)+"px";e.style.animationDelay=(Math.random()*6)+"s";e.style.animationDuration=(5+Math.random()*4)+"s";f.append(e)}return f}
function hush(){try{speechSynthesis.cancel()}catch(e){}try{const sv=window.TT&&TT.sv&&TT.sv();if(sv&&sv.el)sv.el.pause()}catch(e){}avaPost({type:"avatar-talk",on:false})}
// ---- 3D-Sascha im Herz-Fenster (gleiche Figur wie auf der Startseite), spricht mit Saschas Stimme ----
function avaPost(m){try{if(ava&&avaReady)ava.contentWindow.postMessage(m,location.origin)}catch(e){}}
try{const Hr=window.TT&&TT.hero;if(Hr&&Hr.talk){const o=Hr.talk;Hr.talk=(on,t)=>{o(on,t);if(ov&&!ov.hidden)avaPost({type:"avatar-talk",on,text:String(t||"")})}}}catch(e){}
addEventListener("message",e=>{if(e.origin!==location.origin||!ava||e.source!==ava.contentWindow||!e.data)return;
  if(e.data.type==="avatar-ready"){avaReady=true;col&&col.classList.add("on3d");avaWait.splice(0).forEach(f=>f())}
  if(e.data.type==="avatar-fail"){ava.remove();ava=null;avaWait.splice(0).forEach(f=>f())}});
function makeCol(){const o=shell();col=document.createElement("div");col.className="mh-col";
  const a=document.createElement("div");a.className="mh-ava";a.innerHTML='<img src="icons/sascha.jpg" alt="Sascha">';col.append(a);
  avaReady=false;ava=null;
  try{if(localStorage.getItem("tien.hero3d")!=="false"&&can3d()){ava=document.createElement("iframe");ava.title="Sascha 3D";ava.setAttribute("aria-hidden","true");ava.tabIndex=-1;ava.src="avatar.html?hero=1";a.append(ava)}}catch(e){}
  o.append(col);return col}
function whenAva(f){if(!ava||avaReady){f();return}let done=false;const g=()=>{if(!done){done=true;f()}};avaWait.push(g);setTimeout(g,3500)}
function sayTTS(t){try{if(window.TT&&TT.speakQueue)TT.speakQueue([{t,lang:"vi"}])}catch(e){window.diag&&window.diag("heart-say",String(e&&e.message||e))}}
function say(t){whenAva(()=>sayTTS(t))}
// Herz n vorlesen mit Saschas Stimme: einmal vom Server geholt (fertig aufgenommen, Stimm-KI-Speicher), dann auf dem Handy gespeichert (auch offline).
// Nur wenn das nicht geht: Stimm-KI live bzw. iPhone-Stimme.
const HC="tien-hearts";
const hKey=k=>"/hearts/"+String(k).padStart(3,"0")+".mp3";
async function heartAudio(k){const t=H[k-1].vi;
  try{const c=await caches.open(HC),hit=await c.match(hKey(k));if(hit)return URL.createObjectURL(await hit.blob())}catch(e){}
  const code=window.TT&&TT.appCode&&TT.appCode();if(!code||navigator.onLine===false)return null;
  const ctl=typeof AbortController!=="undefined"?new AbortController():null,tm=setTimeout(()=>{try{ctl&&ctl.abort()}catch(e){}},9000);
  try{const r=await fetch("/api/voice",{method:"POST",signal:ctl?ctl.signal:undefined,headers:{"Content-Type":"application/json","x-app-code":code},body:JSON.stringify({text:t,lang:"vi"})});
    if(!r.ok)return null;const j=await r.json();if(!j||!j.audio)return null;
    const bin=Uint8Array.from(atob(j.audio),ch=>ch.charCodeAt(0)),blob=new Blob([bin],{type:"audio/mpeg"});
    try{(await caches.open(HC)).put(hKey(k),new Response(blob,{headers:{"Content-Type":"audio/mpeg"}}))}catch(e){}
    return URL.createObjectURL(blob)}catch(e){return null}finally{clearTimeout(tm)}}
function sayH(n){const k=ix(n),t=H[k-1].vi;if(demo){say(t);return}
  hush();let a=null;try{const sv=window.TT&&TT.sv&&TT.sv();a=sv&&sv.el}catch(e){}if(!a)a=new Audio();
  // gleich im Tipp starten (iPhone erlaubt Ton sonst evtl. nicht): kurz stumm anspielen, dann echte Datei
  const my=Symbol();sayH.cur=my;
  const talk=on=>{try{document.querySelectorAll('.ava-ring').forEach(x=>x.classList.toggle('talking',on));TT.hero&&TT.hero.talk(on,t)}catch(e){}};
  Promise.all([heartAudio(k),new Promise(r=>whenAva(r))]).then(([url])=>{if(sayH.cur!==my)return;
    if(!url){window.diag&&window.diag("heart-voice-miss",String(k));sayTTS(t);return}
    let fb=false;const fail=()=>{if(fb)return;fb=true;a.onended=a.onerror=a.onplaying=null;window.diag&&window.diag("heart-mp3",String(k));sayTTS(t)};
    a.onplaying=()=>talk(true);a.onended=()=>{talk(false);a.onended=a.onerror=a.onplaying=null};a.onerror=fail;
    a.src=url;a.playbackRate=1;try{const pr=a.play();if(pr&&pr.catch)pr.catch(fail)}catch(e){fail()}})}
// heutiges und die nächsten Herzen schon mal aufs Handy holen (für offline)
setTimeout(()=>{const d=today();if(d<1||demo)return;for(let i=0;i<4;i++)heartAudio(ix(d+i)).then(u=>{try{u&&URL.revokeObjectURL(u)}catch(e){}})},8000);
// ---- 3D-Herz: fliegt auf Tien zu, schlägt, platzt beim Antippen in viele kleine Herzen ----
function heart3d(host,onBurst){let THREE,ren,raf=0,dead=false;
  const stop=()=>{dead=true;cancelAnimationFrame(raf);try{ren&&ren.dispose();ren&&ren.forceContextLoss()}catch(e){}host.remove()};
  const timeout=new Promise((_,rej)=>setTimeout(()=>rej(new Error("slow")),6000));
  return Promise.race([import(T3),timeout]).then(m=>{THREE=m;
    const W=()=>host.clientWidth||innerWidth,Hh=()=>host.clientHeight||innerHeight;
    ren=new THREE.WebGLRenderer({antialias:true,alpha:true});ren.setPixelRatio(Math.min(devicePixelRatio||1,2));ren.setSize(W(),Hh());
    ren.outputColorSpace=THREE.SRGBColorSpace;ren.toneMapping=THREE.ACESFilmicToneMapping;host.append(ren.domElement);
    const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,W()/Hh(),.1,200);cam.position.set(0,0,16);
    const fit=()=>{cam.aspect=W()/Hh();cam.position.z=Math.max(17,8.2/(2*Math.tan(20*Math.PI/180)*cam.aspect));cam.updateProjectionMatrix()};fit();
    const onR=()=>{ren.setSize(W(),Hh());fit()};addEventListener("resize",onR);
    sc.add(new THREE.HemisphereLight(0xffe6ee,0x2a0a10,1.1));
    const k1=new THREE.PointLight(0xffb3c6,90,60);k1.position.set(5,6,10);sc.add(k1);
    const k2=new THREE.PointLight(0xf3d58e,60,60);k2.position.set(-7,-3,8);sc.add(k2);
    const flash=new THREE.PointLight(0xffffff,0,40);flash.position.set(0,0,4);sc.add(flash);
    // Herzform (Bezier), dick mit runder Kante
    const s=new THREE.Shape();s.moveTo(0,-1.6);s.bezierCurveTo(-.5,-1.1,-2.6,-.2,-2.6,1.05);s.bezierCurveTo(-2.6,2.2,-1.6,2.75,-.95,2.75);s.bezierCurveTo(-.4,2.75,-.08,2.4,0,2.05);
    s.bezierCurveTo(.08,2.4,.4,2.75,.95,2.75);s.bezierCurveTo(1.6,2.75,2.6,2.2,2.6,1.05);s.bezierCurveTo(2.6,-.2,.5,-1.1,0,-1.6);
    const geo=new THREE.ExtrudeGeometry(s,{depth:.9,bevelEnabled:true,bevelThickness:.55,bevelSize:.45,bevelSegments:10,curveSegments:28});geo.center();
    const mat=new THREE.MeshPhysicalMaterial({color:0xd81b4f,roughness:.22,metalness:.05,clearcoat:1,clearcoatRoughness:.08,sheen:1,sheenColor:new THREE.Color(0xff8fb1),emissive:0x5a0418,emissiveIntensity:.35});
    const heart=new THREE.Mesh(geo,mat);sc.add(heart);
    // goldener Glitzer im Raum
    const N=260,pg=new THREE.BufferGeometry(),pos=new Float32Array(N*3);for(let i=0;i<N;i++){pos[i*3]=(Math.random()-.5)*30;pos[i*3+1]=(Math.random()-.5)*30;pos[i*3+2]=-Math.random()*40+6}
    pg.setAttribute("position",new THREE.BufferAttribute(pos,3));const pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0xf3d58e,size:.12,transparent:true,opacity:.8,depthWrite:false}));sc.add(pts);
    let t0=performance.now(),phase="fly",burstAt=0,bits=[];
    const ease=x=>1-Math.pow(1-x,3);
    function burst(){if(phase!=="beat"&&phase!=="fly")return;phase="burst";burstAt=performance.now();try{navigator.vibrate&&navigator.vibrate([25,50,40])}catch(e){}
      const small=geo.clone();small.scale(.13,.13,.13);
      for(let i=0;i<70;i++){const m2=new THREE.Mesh(small,new THREE.MeshPhysicalMaterial({color:[0xd81b4f,0xff5c8a,0xff8fb1,0xf3d58e][i%4],roughness:.3,clearcoat:1,transparent:true}));
        m2.position.copy(heart.position);const a=Math.random()*Math.PI*2,u=Math.random()*2-1,r=Math.sqrt(1-u*u),sp=6+Math.random()*9;
        m2.userData={v:new THREE.Vector3(r*Math.cos(a)*sp,u*sp+2,Math.random()*8+2),w:new THREE.Vector3(Math.random()*6,Math.random()*6,Math.random()*6)};sc.add(m2);bits.push(m2)}
      setTimeout(()=>onBurst(),700)}
    host.addEventListener("pointerdown",burst);
    let last=performance.now();
    function loop(now){if(dead)return;raf=requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;const t=(now-t0)/1000;
      pts.rotation.y+=dt*.03;pts.position.z=(pts.position.z+dt*3)%12;
      if(phase==="fly"){const p=Math.min(1,t/2.4),e=ease(p),r=(1-e)*5;heart.position.set(Math.cos(t*3.2)*r,Math.sin(t*3.2)*r*.6+(1-e)*1.5,-60+e*60);
        heart.rotation.set(0,(1-e)*Math.PI*4+Math.sin(t)*.25,(1-e)*.6);heart.scale.setScalar(.4+.6*e);if(p>=1){phase="beat";t0=now}}
      else if(phase==="beat"){const b=t%1.1,pulse=b<.14?Math.sin(b/.14*Math.PI)*.1:(b>.26&&b<.4?Math.sin((b-.26)/.14*Math.PI)*.07:0);
        heart.scale.setScalar(1+pulse);heart.rotation.y=Math.sin(t*.9)*.45;heart.position.y=Math.sin(t*1.3)*.15;k1.intensity=90+pulse*500}
      else{const bt=(now-burstAt)/1000;
        if(bt<.18){heart.scale.setScalar(1+bt*2.2);flash.intensity=bt*900}else{heart.visible=false;flash.intensity=Math.max(0,160-(bt-.18)*400)}
        bits.forEach(m2=>{const d=m2.userData;d.v.y-=dt*7;m2.position.addScaledVector(d.v,dt);m2.rotation.x+=d.w.x*dt;m2.rotation.y+=d.w.y*dt;m2.material.opacity=Math.max(0,1-bt/1.6)});
        if(bt>1.7){removeEventListener("resize",onR);stop()}}
      ren.render(sc,cam)}
    raf=requestAnimationFrame(loop);return {burst,stop};
  }).catch(e=>{stop();throw e})}
function emojiHeart(o,n,onBurst){const b=document.createElement("button");b.className="mh-big";b.textContent="💗";b.setAttribute("aria-label","Herz öffnen");
  b.onclick=()=>{b.onclick=null;try{navigator.vibrate&&navigator.vibrate([30,60,30])}catch(e){}b.classList.add("pop");setTimeout(()=>{b.remove();onBurst()},650)};o.append(b)}
function open(n){const o=shell();hush();o.replaceChildren(floaters());o.hidden=false;document.body.style.overflow="hidden";makeCol();
  if(opened().includes(n)){show(n);return}
  col.classList.add("wait");
  const t=document.createElement("div");t.className="mh-tap";t.textContent="Chạm vào trái tim · Herz antippen";o.append(t);
  let fired=false;const fire=()=>{if(fired)return;fired=true;t.remove();const L=opened();if(!L.includes(n))L.push(n);st.set(KEY,L);if(!demo){try{window.STUDY&&STUDY.act("heart",ix(n));setTimeout(()=>{try{STUDY.sync()}catch(e){}},1500)}catch(e){}}card();col.classList.remove("wait");show(n);sayH(n)};
  if(can3d()){const host=document.createElement("div");host.className="mh-3d";o.append(host);
    heart3d(host,fire).catch(e=>{try{console.warn("heart3d",e);window.diag&&window.diag("heart3d",String(e&&e.message||e))}catch(x){}if(!fired)emojiHeart(o,n,fire)})}
  else emojiHeart(o,n,fire)}
function close(){hush();const o=shell();o.hidden=true;o.replaceChildren();col=null;ava=null;avaReady=false;document.body.style.overflow=""}
function show(n,grid){const o=shell(),k=ix(n),h=H[k-1];if(!col)makeCol();col.querySelectorAll(".mh-paper").forEach(x=>x.remove());
  const p=document.createElement("div");p.className="mh-paper";
  p.innerHTML=`<div class="mh-day"></div><p class="mh-vi"></p><p class="mh-de"></p><div class="mh-sig">— Anh Sascha ❤️</div>
  <div class="mh-row"><button class="mh-btn" data-a="say">🔊 Nghe anh nói · Anhören</button><button class="mh-btn alt" data-a="all">💞 Tất cả · Alle</button></div>
  <div class="mh-grid" hidden></div><div class="mh-row"><button class="mh-btn alt" data-a="close">Cảm ơn anh 💗 · Danke</button></div>`;
  p.querySelector(".mh-day").textContent=`Trái tim thứ ${k} · Herz ${k} von ${N}`;
  p.querySelector(".mh-vi").textContent=h.vi;p.querySelector(".mh-de").textContent=h.de||"";if(!h.de)p.querySelector(".mh-de").remove();
  const g=p.querySelector(".mh-grid"),d=today(),op=opened();
  const c0=cyc(Math.max(d,1));
  for(let i=c0;i<c0+N;i++){const b=document.createElement("button");const ok=op.includes(i);
    b.textContent=ok?HE[i%HE.length]:(i<=d?"💗":"🔒");b.disabled=i>d;b.className=(ok?"on":"")+(i===n?" cur":"");b.setAttribute("aria-label","Herz "+ix(i));
    b.onclick=()=>{hush();if(!op.includes(i)){open(i);return}show(i,true)};g.append(b)}
  if(grid)g.hidden=false;
  p.querySelector('[data-a="say"]').onclick=()=>sayH(n);
  p.querySelector('[data-a="all"]').onclick=()=>{g.hidden=!g.hidden};
  p.querySelector('[data-a="close"]').onclick=close;
  col.append(p)}
card();
document.addEventListener("visibilitychange",()=>{if(!document.hidden)card()});
setInterval(card,60000);
window.MorgenHerz={open:()=>open(Math.max(today(),1)),count:N,ix};
})();
