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
  {vi:"Mãi mãi là Sascha của em.",de:"Für immer dein Sascha."}
];
const DEMO=[
  {vi:"Chào buổi sáng, em yêu. Mỗi sáng thức dậy, người đầu tiên anh nghĩ đến là em.",de:"Guten Morgen, mein Schatz. Jeden Morgen bist du der erste Mensch, an den ich denke."},
  {vi:"Anh nhớ nụ cười của em. Khi em cười, cả thế giới của anh sáng lên.",de:"Ich vermisse dein Lächeln. Wenn du lachst, wird meine ganze Welt hell."},
  {vi:"Em mạnh mẽ hơn em nghĩ. Anh tự hào về em mỗi ngày.",de:"Du bist stärker, als du denkst. Ich bin jeden Tag stolz auf dich."}
];
const demo=location.hash.includes("herzdemo");
const H=demo?DEMO:LIST; if(!H.length) return;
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
  const op=opened(),last=Math.min(d,H.length);let n=last;for(let i=1;i<=last;i++){if(!op.includes(i)){n=i;break}}
  const done=op.includes(n),end=d>H.length&&done;
  if(!c){c=document.createElement("button");c.id="mh-card";c.className="mh-card";home.prepend(c)}
  c.onclick=()=>open(n);
  c.classList.toggle("done",done||end);
  c.innerHTML=end?`<span class="mh-h">💞</span><span><b>${H.length} trái tim của anh</b><small>Chạm để đọc lại · Alle ${H.length} Herzen von Sascha</small></span>`
   :done?`<span class="mh-h">💗</span><span><b>Trái tim thứ ${n} · Herz ${n}/${H.length}</b><small>Ngày mai anh lại có một trái tim cho em 💗 · Morgen wartet das nächste Herz</small></span>`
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
function say(t){whenAva(()=>{try{if(window.TT&&TT.speakQueue)TT.speakQueue([{t,lang:"vi"}])}catch(e){window.diag&&window.diag("heart-say",String(e&&e.message||e))}})}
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
  let fired=false;const fire=()=>{if(fired)return;fired=true;t.remove();const L=opened();if(!L.includes(n))L.push(n);st.set(KEY,L);if(!demo){try{window.STUDY&&STUDY.act("heart",n);setTimeout(()=>{try{STUDY.sync()}catch(e){}},1500)}catch(e){}}card();col.classList.remove("wait");show(n);say(H[n-1].vi)};
  if(can3d()){const host=document.createElement("div");host.className="mh-3d";o.append(host);
    heart3d(host,fire).catch(e=>{try{console.warn("heart3d",e);window.diag&&window.diag("heart3d",String(e&&e.message||e))}catch(x){}if(!fired)emojiHeart(o,n,fire)})}
  else emojiHeart(o,n,fire)}
function close(){hush();const o=shell();o.hidden=true;o.replaceChildren();col=null;ava=null;avaReady=false;document.body.style.overflow=""}
function show(n,grid){const o=shell(),h=H[n-1];if(!col)makeCol();col.querySelectorAll(".mh-paper").forEach(x=>x.remove());
  const p=document.createElement("div");p.className="mh-paper";
  p.innerHTML=`<div class="mh-day"></div><p class="mh-vi"></p><p class="mh-de"></p><div class="mh-sig">— Anh Sascha ❤️</div>
  <div class="mh-row"><button class="mh-btn" data-a="say">🔊 Nghe anh nói · Anhören</button><button class="mh-btn alt" data-a="all">💞 Tất cả · Alle</button></div>
  <div class="mh-grid" hidden></div><div class="mh-row"><button class="mh-btn alt" data-a="close">Cảm ơn anh 💗 · Danke</button></div>`;
  p.querySelector(".mh-day").textContent=`Trái tim thứ ${n} · Herz ${n} von ${H.length}`;
  p.querySelector(".mh-vi").textContent=h.vi;p.querySelector(".mh-de").textContent=h.de||"";if(!h.de)p.querySelector(".mh-de").remove();
  const g=p.querySelector(".mh-grid"),d=today(),op=opened();
  for(let i=1;i<=H.length;i++){const b=document.createElement("button");const ok=op.includes(i);
    b.textContent=ok?HE[i%HE.length]:(i<=d?"💗":"🔒");b.disabled=i>d;b.className=(ok?"on":"")+(i===n?" cur":"");b.setAttribute("aria-label","Herz "+i);
    b.onclick=()=>{hush();if(!op.includes(i)){open(i);return}show(i,true)};g.append(b)}
  if(grid)g.hidden=false;
  p.querySelector('[data-a="say"]').onclick=()=>say(h.vi);
  p.querySelector('[data-a="all"]').onclick=()=>{g.hidden=!g.hidden};
  p.querySelector('[data-a="close"]').onclick=close;
  col.append(p)}
card();
document.addEventListener("visibilitychange",()=>{if(!document.hidden)card()});
setInterval(card,60000);
window.MorgenHerz={open:()=>open(Math.min(Math.max(today(),1),H.length)),count:H.length};
})();
