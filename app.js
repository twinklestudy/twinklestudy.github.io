{
/* ===================== data ===================== */
const W=window;
const NOTO=W.NOTO||{},PKW=W.PKW||[];
const VOC=W.VOCAB||[],W1=W.WORDS1||[],W2=W.WORDS2||[],W3=W.WORDS3||[],EVR=W.EVERY||[],PIC=W.PICS||[],SCE=W.SCENES||[];
const GRA=W.GRAMMAR||[],GRA2=W.GRAMMAR2||[],GX=(W.GX||[]).concat(W.GX3||[]),COL=W.COLL||[],CEN=W.COLL_EN||[];
const DIC=(W.DICT||[]).concat(W.DICT2||[],W.DICT3||[]).map(d=>/IELTS/.test(d.c||"")?Object.assign({},d,{c:"Forms and details"}):d),READ=W.READ||[],READ2=(W.READ2||[]).map(r=>Object.assign({},r,{t:r.t.replace(/^IELTS: /,""),k:String(r.k||"").replace(/^IELTS /,"")})),WRI=(W.WRITE||[]).filter(w=>!/IELTS/.test((w.x||"")+(w.k||""))),SCN=(W.SCEN||[]).filter(x=>!/IELTS/.test(x.t+(x.d||""))),PRO=W.PRON||[],IPA=W.IPA||[];
const LV=["A1","A2","B1","B2"];
const GLV={Basics:"A1",Present:"A1",Questions:"A1",Sentences:"A1",Past:"A2",Future:"A2","Modal verbs":"A2",Comparing:"A2","Present perfect":"B1","Verb patterns":"B1"};
const TOP=[...VOC.map(t=>({t:t.t.replace(/^IELTS: /,""),w:t.w.map(w=>[w[0],w[1],w[2],w[3],t.l])})),...W1,...W2,...W3];
const ALLG=[...GRA.map(g=>Object.assign({lv:GLV[g.g]||"A1"},g)),...GRA2,...(W.GRAMMAR3||[])];
/* tense overview (extra unit, kept at the end so exercise data stays aligned) */
const TENSES=[["Present simple","I work / She works","Habits and facts","I work from 9 to 5."],["Present continuous","I am working","Now, around now","I'm writing an email now."],["Present perfect","I have worked","Past to now, experience, result","I've finished the report."],["Present perfect continuous","I have been working","Activity from past until now","I've been waiting for an hour."],["Past simple","I worked","Finished past time","I called the client yesterday."],["Past continuous","I was working","In progress at a past time","I was cooking when you called."],["Past perfect","I had worked","Before another past event","The meeting had started when I arrived."],["Past perfect continuous","I had been working","Long activity before a past event","She was tired because she had been working all day."],["Future simple","I will work","Decisions now, predictions, promises","I'll send it tomorrow."],["Future continuous","I will be working","In progress at a future time","This time tomorrow I'll be flying to Hanoi."],["Future perfect","I will have worked","Finished before a future time","I'll have finished by Friday."],["Future perfect continuous","I will have been working","Duration up to a future time","By June I'll have been working here for two years."]];
ALLG.push({lv:"A1",g:"Tenses overview",t:"The 12 tenses at a glance",ov:true,d:"English has 3 times (present, past, future) and 4 aspects (simple, continuous, perfect, perfect continuous): 3 × 4 = 12 tenses. Learn them together: look at the form, then the use. Then study each tense below in order.",f:TENSES.map(x=>x[0]+": "+x[1]),ex:TENSES.map(x=>x[3]),q:[["I ___ to work every day. (habit)",["go","am going","have gone"],0],["Look! It ___ .",["rains","is raining","rained"],1],["I ___ this film three times.",["have seen","see","was seeing"],0],["We ___ dinner when the phone rang.",["had","were having","have had"],1],["By Friday I ___ the project.",["will finish","will have finished","finish"],1],["When I arrived, the train ___ .",["had left","has left","leaves"],0],["She ___ here since 2020.",["works","has been working","will work"],1],["This time tomorrow I ___ on the beach.",["will lie","will be lying","lie"],1]]});
const GCL=[["The 12 tenses",["Tenses overview","Present","Past","Present perfect","Future"]],["Sentence basics",["Basics","Sentences"]],["Questions",["Questions"]],["Modal verbs",["Modal verbs"]],["If sentences and wishes",["Conditionals"]],["Passive voice",["Passive"]],["Reported speech",["Reported speech"]],["Verb patterns: -ing or to",["Verb patterns"]],["Adjectives, adverbs and comparing",["Adjectives and adverbs","Comparing"]],["Nouns, articles and pronouns",["Nouns and pronouns"]],["Relative clauses",["Relative clauses"]],["Prepositions",["Prepositions"]],["Linking words",["Linking words"]]];
const GMOVE={25:"Prepositions",26:"Prepositions",27:"Linking words",31:"Conditionals",32:"Passive",11:"Basics",10:"Basics"};
const gGroup=i=>GMOVE[i]||ALLG[i].g;
const GORDER=[];GCL.forEach(c=>{const idx=ALLG.map((g,i)=>i).filter(i=>c[1].includes(gGroup(i)));idx.sort((a,b)=>c[1].indexOf(gGroup(a))-c[1].indexOf(gGroup(b))||LV.indexOf(ALLG[a].lv)-LV.indexOf(ALLG[b].lv)||a-b);GORDER.push([c[0],idx])});
const ALLR=[...READ.map(r=>Object.assign({k:"Text"},r)),...READ2];

/* ===================== helpers ===================== */
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad=n=>String(n).padStart(2,"0");
const dkey=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const today=()=>dkey(new Date());
const dayOff=n=>{const d=new Date();d.setDate(d.getDate()+n);return dkey(d)};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' ]/g," ").replace(/\s+/g," ").trim();
const words=s=>String(s).split(/\s+/).filter(Boolean);
const pic=(e,sz)=>NOTO[e]?`<svg class="npic" viewBox="0 0 128 128" width="${sz}" height="${sz}" aria-hidden="true">${NOTO[e]}</svg>`:`<span style="font-size:${Math.round(sz*.8)}px;line-height:1" aria-hidden="true">${e}</span>`;
function pIcon(t,def){const l=" "+t.toLowerCase().replace(/[^a-z' -]/g," ")+" ";for(const [ks,e] of PKW){if(ks.some(k=>l.includes(" "+k+" ")||l.includes(" "+k+"s ")||l.includes(" "+k+"es ")))return e}return def}
const lvB=l=>l?`<span class="lvl ${esc(l)}">${esc(l)}</span>`:"";

/* ===================== icons ===================== */
const IC={
home:'<path d="M3 20c3-5 7 1 10-3s2-7 6-9"/><path d="M17 3v7"/><path d="M17 3h4l-1.5 2 1.5 2h-4" fill="#ffd23f"/><circle cx="4" cy="20" r="1.5" fill="currentColor"/>',
vocab:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" fill="#ffe27a"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5M8 7h8M8 10.5h5"/>',
grammar:'<rect x="3" y="13" width="8" height="8" rx="2" fill="#ffd9e3"/><rect x="13" y="13" width="8" height="8" rx="2" fill="#d8ecff"/><rect x="8" y="3" width="8" height="8" rx="2" fill="#ffe27a"/>',
colloc:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
reading:'<circle cx="7" cy="14" r="4" fill="#d8ecff"/><circle cx="17" cy="14" r="4" fill="#d8ecff"/><path d="M11 14h2M3 14l2-7M21 14l-2-7"/>',
listening:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><path d="M4 15h3v6H5a1 1 0 0 1-1-1zM20 15h-3v6h2a1 1 0 0 0 1-1z" fill="#ffd9e3"/>',
pron:'<path d="M3 12h1M7 8v8M11 4v16M15 8v8M19 10v4M22 12h-1"/>',
speaking:'<path d="M4 5h16v11H10l-5 4v-4H4z" fill="#d8ecff"/><path d="M8 10.5h.01M12 10.5h.01M16 10.5h.01" stroke-width="3"/>',
writing:'<path d="M4 20l4-1L19 8l-3-3L5 16z" fill="#ffe27a"/><path d="M14 7l3 3M4 20l1-4"/>',
path:'<path d="M5 21c0-5 14-4 14-10S9 7 9 3" stroke-dasharray="3 3"/><circle cx="9" cy="3" r="1.6" fill="currentColor"/><path d="M3 21h4"/><path d="M15 13l2-2 2 2" fill="#ffe27a"/>',
toeic:'<rect x="4" y="3" width="16" height="18" rx="3" fill="#d8ecff"/><path d="M8 8h8M8 12h8M8 16h5"/><circle cx="17" cy="17" r="3" fill="#ffe27a"/>',
test:'<path d="M8 4h8v5a4 4 0 0 1-8 0z" fill="#ffe27a"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M10 17h4v4h-4z"/>',
list:'<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" stroke-width="2.4"/>',
sun:'<circle cx="12" cy="12" r="4" fill="#ffd23f"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
image:'<rect x="3" y="5" width="18" height="14" rx="2" fill="#d8ecff"/><path d="M3 16l5-5 4 4 3-3 6 6"/><circle cx="16" cy="9" r="1.5" fill="currentColor"/>',
heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" fill="#ffd9e3"/>',
pencil:'<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>',
gap:'<path d="M3 8h18M3 16h5M16 16h5"/><rect x="10" y="13" width="4" height="6" rx="1" fill="#ffe27a"/>',
check:'<path d="M5 12l5 5L20 7"/>',
abc:'<path d="M3 18l4-12 4 12M4.5 14h5M14 6v12h3.5a3 3 0 0 0 0-6H14M14 12h3a3 3 0 0 0 0-6h-3"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3" fill="#ffd9e3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4"/>',
book:'<path d="M3 5c3-1 6-1 9 1c3-2 6-2 9-1v14c-3-1-6-1-9 1c-3-2-6-2-9-1z" fill="#fff"/><path d="M12 6v14"/>',
star:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" fill="#ffd23f"/>',
fire:'<path d="M12 3c1 4 6 5 6 11a6 6 0 0 1-12 0c0-3 2-4 2-6c1 1 2 2 3 2c0-2-1-4 1-7z" fill="#ffb15c"/>',
clock:'<circle cx="12" cy="12" r="9" fill="#d8ecff"/><path d="M12 7v5l3 2"/>',
chart:'<path d="M4 20V4M4 20h16"/><rect x="7" y="12" width="3" height="6" fill="#ffd23f"/><rect x="12" y="8" width="3" height="10" fill="#ffd23f"/><rect x="17" y="5" width="3" height="13" fill="#ffd23f"/>'
};
const ic=(n,cls)=>`<svg class="${cls||"icon"}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||""}</svg>`;
const SPK='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const MIC='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
function fillIcons(root){(root||document).querySelectorAll("[data-ic]").forEach(e=>{if(!e.dataset.done){e.innerHTML=ic(e.dataset.ic);e.dataset.done=1}})}

/* ===================== mascot: Sunny the star (original) ===================== */
function starPts(cx,cy,R,r){const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5;const rr=i%2?r:R;p.push((cx+rr*Math.cos(a)).toFixed(1)+","+(cy+rr*Math.sin(a)).toFixed(1))}return p.join(" ")}
function mascot(){return `<svg class="mstar" viewBox="-10 -10 220 220" aria-hidden="true"><g class="spark" fill="#ffd23f"><path d="M14 30l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/></g><g class="spark s2" fill="#ffb3c6"><path d="M186 70l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g><ellipse cx="100" cy="194" rx="40" ry="5" fill="#3b2f2a" opacity=".12"/>${catSvg(STK.idle,{inner:true})}</svg>`}
/* stickers: Sunny reacts to results */
const STKTXT={yes:["Yes! You got it!","Correct!","Super!","Nice one!"],oops:["Oops! Look again.","Almost! Check the answer.","Mistakes help us learn."],perfect:["Perfect score! I'm so proud of you!"],great:["Great job! A gold star for your tree!"],ok:["Good work! You earned a star."],low:["It's okay. Review the lesson and try again."],tryagain:["You can do it! Let's try again."],streak:["day streak! Keep the fire going!"],hi:["Hi! I'm Sunny. Tap me any time for a tip."],sleepy:["It's late... study a little, then sleep well!"],think:["Hmm, let me give you a tip."],love:["Saved to My words!"],party:["stars on your tree! Party time!"],speak:["Great speaking practice!"],write:["Nice writing! Keep it up."]};
function stkName(pct){return pct>=100?"perfect":pct>=80?"great":pct>=50?"ok":"low"}
let stkT=null;
function showStk(name,text){const el=$("stk");if(!el)return;const L=STKTXT[name]||[""];el.innerHTML=catSvg(STK[name]||STK.idle)+`<div class="stk-t">${esc(text||L[Math.floor(Math.random()*L.length)])}</div>`;el.classList.remove("show");void el.offsetWidth;el.classList.add("show");clearTimeout(stkT);stkT=setTimeout(()=>el.classList.remove("show"),2600)}
let faceT=null;
function buddyFace(name,ms){const b=$("buddyBtn");b.innerHTML=catSvg(STK[name]||STK.idle,{cls:"mstar"});b.classList.add("big");clearTimeout(faceT);faceT=setTimeout(()=>{b.innerHTML=mascot();b.classList.remove("big")},ms||1600)}
const PRAISE=["Great job!","Yes! You got it!","Super!","You're shining today!","Well done!","Perfect!","Nice one!"];
const OOPS=["Almost! Look again.","Nice try! Check the answer.","Mistakes help us learn.","Don't worry, keep going!"];
const TIPS={home:"Tap Continue learning to go back to where you stopped.",vocab:"Learn 10 words a day and mark the ones you know. They count on your Journey page.",grammar:"After each unit here, do the book's exercises for the same Grammar in Use unit.",colloc:"Say each collocation out loud three times. Your mouth remembers!",reading:"Tap any word you don't know, then save it to My words.",listening:"Listen first, then type. Use Slow if you need it. Press Ctrl to replay.",pron:"Try slowly first, then at normal speed.",speaking:"Short answers are OK. Just keep talking!",writing:"Write first, check later. Use the timer for exam practice.",test:"Take the weekly test once a week to see your progress."};
let talkT=null;
function sunny(text,mood){
 const b=$("buddyTalk");b.textContent=text;b.classList.add("show");clearTimeout(talkT);talkT=setTimeout(()=>b.classList.remove("show"),mood==="tip"?6000:2200);
 document.querySelectorAll(".mstar").forEach(m=>{m.classList.remove("cheer","oops");void m.getBoundingClientRect();if(mood==="cheer"||mood==="oops")m.classList.add(mood)});
 if(mood==="oops")setTimeout(()=>document.querySelectorAll(".mstar").forEach(m=>m.classList.remove("oops")),1400);
}
let lastReact=0;
function react(ok,name){const n=Date.now();if(n-lastReact<700)return;lastReact=n;const L=ok?PRAISE:OOPS;sunny(name==="love"?STKTXT.love[0]:L[Math.floor(Math.random()*L.length)],ok?"cheer":"oops");buddyFace(name||(ok?"yes":"oops"))}
/* v10: clean theme, no mascot, stickers or animations */
showStk=()=>{};buddyFace=()=>{};sunny=()=>{};react=()=>{};mascot=()=>"";

/* ===================== state ===================== */
const KEY="hellowork-v1";
let S={tasks:{},daily:{},words:{},scores:{},days:{},chats:0,vi:false,log:{},learned:{},mins:{},my:{},tests:[],stars:[],last:""};
try{const j=JSON.parse(localStorage.getItem(KEY)||"null");if(j)S=Object.assign(S,j)}catch(e){}
["log","learned","mins","my","words","scores","days","books","pdone","toeic"].forEach(k=>{if(!S[k]||typeof S[k]!=="object")S[k]={}});if(!Array.isArray(S.tests))S.tests=[];if(!Array.isArray(S.stars))S.stars=[];
let docRef=null,dbReady=false,saveT=null;
function save(){
 try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
 if(dbReady&&docRef){clearTimeout(saveT);saveT=setTimeout(()=>{docRef.set(JSON.parse(JSON.stringify(S))).then(()=>{$("saveNote").textContent="Progress saved to your account."}).catch(()=>{$("saveNote").textContent="Couldn't save to your account. Progress is kept in this browser."})},900)}
}
function touch(){const k=today();S.days[k]=(S.days[k]||0)+1;save()}
function log(m,n){const k=today();const d=S.log[k]=S.log[k]||{};d[m]=(d[m]||0)+(n==null?1:n);touch();homeDirty=true}
function learn(icon,text){const k=today();const a=S.learned[k]=S.learned[k]||[];if(!a.some(x=>x[1]===text)){a.push([icon,text]);if(a.length>80)a.shift()}save();homeDirty=true}
function award(k,pct,kind){S.stars.push({d:today(),g:pct>=80?1:0,k});if(S.stars.length>3000)S.stars.shift();const n=S.stars.length;setTimeout(()=>{if(n%10===0)showStk("party",n+" "+STKTXT.party[0]);else if(kind&&pct>=50)showStk(kind);else showStk(stkName(pct))},900)}
function setScore(k,got,tot){const old=S.scores[k];const pct=Math.round(got/tot*100);if(!old||pct>=old.pct)S.scores[k]={got,tot,pct,at:today()};award(k,pct);touch();homeDirty=true}

function applyVi(){document.body.classList.toggle("showvi",!!S.vi);$("viToggle").checked=!!S.vi}
$("viToggle").onchange=e=>{S.vi=e.target.checked;applyVi();save()};

/* ===================== speech ===================== */
let tts=null,dict=null,sample=null;
function webSay(text,rate){
 return new Promise(res=>{try{const u=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=rate;const vs=speechSynthesis.getVoices();const v=vs.find(v=>/^en(-|_)US/i.test(v.lang))||vs.find(v=>/^en/i.test(v.lang));if(v)u.voice=v;u.onend=res;u.onerror=res;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){res()}});
}
function say(text,rate,voice){
 rate=rate||0.9;hush();
 if(tts){const o={language:"en",rate};if(voice)o.voice=voice;return tts.speak(String(text).slice(0,2000),o).catch(err=>{if(err&&err.code==="viewer_stopped")return;return webSay(text,rate)})}
 return webSay(text,rate);
}
function hush(){try{if(tts)tts.stop()}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-say]");if(b){e.stopPropagation();say(b.dataset.say,+(b.dataset.rate||0.9))}});
const spBtn=(t,r)=>`<button class="sp" data-say="${esc(t)}"${r?` data-rate="${r}"`:""} aria-label="Listen">${SPK}</button>`;
function listen(onPartial){
 return new Promise((res,rej)=>{
  if(!dict){rej({code:"none"});return}
  let out="";const offs=[];const done=()=>offs.forEach(f=>typeof f==="function"&&f());
  offs.push(dict.onFinal(({text})=>{out+=(out?" ":"")+text;onPartial&&onPartial(out)}));
  offs.push(dict.onPartial(({text})=>{onPartial&&onPartial((out?out+" ":"")+text)}));
  offs.push(dict.onState(({state})=>{if(state==="idle"){done();res(out)}}));
  dict.start().catch(err=>{done();rej(err||{})});
 });
}

/* ===================== quiz engine ===================== */
function quiz(el,key,make,o){
 o=o||{};const items=make();let answered=0,right=0;
 if(!items.length){el.innerHTML=`<p class="muted">${esc(o.empty||"Not enough items for a quiz yet.")}</p>`;return}
 el.innerHTML=items.map((q,i)=>`<div class="q"><div>${i+1}. ${q.html||esc(q[0])}</div><div class="opts">${q[1].map((op,j)=>`<button class="opt" data-q="${i}" data-o="${j}">${esc(op)}</button>`).join("")}</div></div>`).join("")+`<div class="score" hidden><span>Your score</span><b></b><span class="muted"></span><button class="ghost" style="margin-left:auto">Try again</button></div>`;
 const sc=el.querySelector(".score");
 el.onclick=e=>{
  const b=e.target.closest(".opt");
  if(b&&el.contains(b)){const i=+b.dataset.q,j=+b.dataset.o,box=b.parentElement;if(box.dataset.done)return;box.dataset.done=1;answered++;
   const ok=j===items[i][2];if(ok){right++;if(o.m)log(o.m)}b.classList.add(ok?"right":"wrong");if(!ok)box.children[items[i][2]].classList.add("right");
   react(ok);if(items[i].say&&!o.nosay)say(items[i].say);
   if(answered===items.length){sc.hidden=false;sc.querySelector("b").textContent=right+"/"+items.length;const p=right/items.length;sc.querySelector(".muted").textContent=p===1?"Perfect!":p>=.7?"Great job, almost perfect.":"Review the lesson and try again.";setScore(key,right,items.length);if(o.done)o.done(right,items.length);}
   return}
  if(e.target.closest(".score button"))quiz(el,key,make,o);
 };
}
const opts3=(right,pool)=>{const o=shuffle([right,...shuffle([...new Set(pool.filter(x=>x!==right))]).slice(0,2)]);return [o,o.indexOf(right)]};

/* ===================== nav ===================== */
const NAV=[["path","My path"],["home","Journey"],["vocab","Vocabulary"],["grammar","Grammar"],["colloc","Collocations"],["listening","Listening"],["speaking","Speaking"],["writing","Writing"],["toeic","TOEIC"],["test","Tests"]];
$("nav").innerHTML=NAV.map(n=>`<a href="#${n[0]}" data-v="${n[0]}">${ic(n[0])}${n[1]}</a>`).join("");
$("logo").innerHTML=mascot()+"Twinkle Study";
$("heroMascot").innerHTML=mascot();$("buddyBtn").innerHTML=mascot();
let curView="home",homeDirty=true;
function route(){
 const h=(location.hash||"#path").slice(1);const v=NAV.some(n=>n[0]===h)?h:"path";curView=v;
 document.querySelectorAll("section.view").forEach(s=>s.classList.toggle("on",s.id==="v-"+v));
 document.querySelectorAll("#nav a").forEach(a=>a.classList.toggle("on",a.dataset.v===v));
 if(v==="home")renderHome();else{S.last=v;save()}
 if(v==="path"){renderPath();$("backPath").hidden=true}
 window.scrollTo(0,0);
}
addEventListener("hashchange",route);
$("buddyBtn").onclick=()=>{sunny(TIPS[curView]||TIPS.home,"tip");buddyFace("think",2500)};

/* time on task: counts only while the page is visible and you are active */
let lastAct=Date.now(),tick=0;
["pointerdown","keydown","input"].forEach(ev=>addEventListener(ev,()=>{lastAct=Date.now()},true));
setInterval(()=>{if(document.hidden||Date.now()-lastAct>90000)return;const k=today();const m=S.mins[k]=S.mins[k]||{};m[curView]=(m[curView]||0)+15;if(++tick%4===0)save()},15000);

/* ===================== journey ===================== */
const SKILLS=[
 {k:"vocab",n:"Vocabulary",m:[["words","words known"],["vq","right answers"],["ev","phrases in order"]]},
 {k:"grammar",n:"Grammar",m:[["gq","right answers"],["gx","typed right"]]},
 {k:"colloc",n:"Collocations",m:[["cq","right answers"]]},
 {k:"reading",n:"Reading",m:[["rq","right answers"],["rw","words saved"]]},
 {k:"listening",n:"Listening",m:[["ls","sentences"],["lg","gaps"],["lc","right answers"]]},
 {k:"pron",n:"Pronunciation",m:[["pc","clear words"],["pt","tries"]]},
 {k:"speaking",n:"Speaking",m:[["st","turns"]]},
 {k:"writing",n:"Writing",m:[["wp","pieces scored ×5"],["wc","chat messages"]]},
 {k:"test",n:"Tests",m:[["tq","right answers"]]}
];
const WEIGHT={wp:5};
const pts=(d,sk)=>{const L=S.log[d]||{};return sk.m.reduce((a,m)=>a+(L[m[0]]||0)*(WEIGHT[m[0]]||1),0)};
const dayPts=d=>SKILLS.reduce((a,sk)=>a+pts(d,sk),0);
const dayMin=d=>Math.round(Object.values(S.mins[d]||{}).reduce((a,b)=>a+b,0)/60);
function monday(off){const d=new Date();const wd=(d.getDay()+6)%7;d.setDate(d.getDate()-wd+off*7);d.setHours(0,0,0,0);return d}
function weekDays(off){const m=monday(off);const out=[];for(let i=0;i<7;i++){const d=new Date(m);d.setDate(m.getDate()+i);out.push(dkey(d))}return out}
function streak(){let n=0;const d=new Date();if(!S.days[dkey(d)])d.setDate(d.getDate()-1);while(S.days[dkey(d)]){n++;d.setDate(d.getDate()-1)}return n}
const MS=[[0,"Start"],[30,"First steps"],[100,"Word explorer"],[250,"Sentence builder"],[500,"Good listener"],[900,"Brave speaker"],[1400,"Office talker"],[2000,"Meeting star"],[3000,"Confident at work"]];
function totalPts(){return Object.keys(S.log).reduce((a,d)=>a+dayPts(d),0)}
function drawRoad(){
 const tot=totalPts();let cur=0;MS.forEach((m,i)=>{if(tot>=m[0])cur=i});
 const P=MS.map((m,i)=>[60+i*110,i%2?110:160]);
 let d="M"+P[0].join(",");for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i];const mx=(a[0]+b[0])/2;d+=` C${mx},${a[1]} ${mx},${b[1]} ${b[0]},${b[1]}`}
 let s=`<rect width="1000" height="230" rx="22" fill="#fff3c4"/>
 <ellipse cx="160" cy="270" rx="320" ry="80" fill="#ffe27a"/><ellipse cx="820" cy="280" rx="340" ry="90" fill="#ffd23f" opacity=".6"/>
 <g fill="#fff" opacity=".95"><ellipse cx="420" cy="34" rx="40" ry="12"/><ellipse cx="446" cy="25" rx="24" ry="12"/><ellipse cx="760" cy="40" rx="32" ry="10"/></g>
 <path d="${d}" fill="none" stroke="#fff" stroke-width="24" stroke-linecap="round"/>
 <path d="${d}" fill="none" stroke="#f5b400" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round"/>`;
 P.forEach((p,i)=>{const done=i<=cur,here=i===cur;
  s+=`<g><circle cx="${p[0]}" cy="${p[1]}" r="${here?22:17}" fill="${done?"#ffd23f":"#fff"}" stroke="${done?"#f5b400":"#c9bba5"}" stroke-width="4"/><text x="${p[0]}" y="${p[1]+6}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="17" fill="#3b2f2a">${i===0?"Go":i}</text><text x="${p[0]}" y="${p[1]+(i%2?-32:44)}" text-anchor="middle" font-family="Quicksand" font-weight="700" font-size="15" fill="#3b2f2a">${esc(MS[i][1])}</text></g>`});
 const c=P[cur];
 s+=`<g transform="translate(${c[0]-(cur%2?36:30)},${c[1]-(cur%2?-22:86)}) scale(.3)">${mascot().replace(/^<svg[^>]*>|<\/svg>$/g,"")}</g>`;
 $("roadSvg").innerHTML=s;
 const nx=MS[cur+1];
 $("roadNote").textContent=`${tot} points so far. `+(nx?`Next stop: ${nx[1]}, in ${nx[0]-tot} points.`:"You reached the last stop. Amazing!");
}

/* star tree */
const TREE=[[0,"a little seed",[[200,300,34]]],[5,"a small plant",[[200,250,62],[160,280,40],[240,280,40]]],[20,"a young tree",[[200,190,92],[130,240,62],[270,240,62]]],[60,"a big tree",[[200,150,110],[115,215,78],[285,215,78],[200,245,70]]],[150,"a giant star tree",[[200,135,124],[100,200,88],[300,200,88],[160,250,70],[240,250,70]]]];
const spotCache={};
function spots(st){if(spotCache[st])return spotCache[st];const C=TREE[st][2];let seed=7+st;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};const out=[];let tries=0;
 while(out.length<220&&tries<20000){tries++;const c=C[Math.floor(rnd()*C.length)];const a=rnd()*Math.PI*2,r=Math.sqrt(rnd())*(c[2]-12);const x=c[0]+r*Math.cos(a),y=c[1]+r*Math.sin(a);if(out.every(p=>(p[0]-x)**2+(p[1]-y)**2>17*17))out.push([x,y])}
 return spotCache[st]=out}
const starPath=(x,y,r)=>{let d="";for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;d+=(i?"L":"M")+(x+rr*Math.cos(a)).toFixed(1)+" "+(y+rr*Math.sin(a)).toFixed(1)}return d+"Z"};
function drawTree(){
 const n=S.stars.length,t=today();let st=0;TREE.forEach((T,i)=>{if(n>=T[0])st=i});
 const C=TREE[st][2];const trunkTop=st===0?300:Math.max(...C.map(c=>c[1]))+20;
 let s=`<rect x="-80" y="30" width="560" height="370" rx="22" fill="#eaf5ff"/><circle cx="400" cy="80" r="26" fill="#ffd23f" opacity=".8"/><ellipse cx="200" cy="400" rx="330" ry="66" fill="#bfe3a5"/><ellipse cx="200" cy="352" rx="90" ry="12" fill="#3b2f2a" opacity=".12"/>`;
 if(st===0){s+=`<path d="M200 350v-30" stroke="#6aa84f" stroke-width="6" stroke-linecap="round"/><path d="M200 330q-24-6-26-26q22 2 26 26zM200 324q22-10 30-30q-26 4-30 30z" fill="#7cc26a"/><ellipse cx="200" cy="352" rx="22" ry="8" fill="#9a6a3a"/>`}
 else{s+=`<path d="M186 352 L192 ${trunkTop} L208 ${trunkTop} L214 352 Z" fill="#9a6a3a"/><path d="M200 ${trunkTop+40} l-40 -40 M200 ${trunkTop+30} l36 -36" stroke="#9a6a3a" stroke-width="10" stroke-linecap="round"/>`+C.map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="#5cbf7a"/>`).join("")+C.map(c=>`<circle cx="${c[0]-c[2]*.25}" cy="${c[1]-c[2]*.3}" r="${c[2]*.55}" fill="#7dd394" opacity=".7"/>`).join("")}
 const sp=st===0?[[200,290],[175,300],[225,300],[200,270]]:spots(st);
 const show=S.stars.slice(-sp.length);
 s+=show.map((x,i)=>{const p=sp[i];if(!p)return "";const nw=x.d===t;return `<path class="tstar${nw?" new":""}" d="${starPath(p[0],p[1],nw?11:9.5)}" fill="${x.g?"#ffd23f":"#e4e9f0"}" stroke="${x.g?"#e09a00":"#9aa6b8"}" stroke-width="1.5" stroke-linejoin="round"/>`}).join("");
 $("treeSvg").innerHTML=s;
 const td=S.stars.filter(x=>x.d===t).length,gold=S.stars.filter(x=>x.g).length;const nx=TREE[st+1];
 $("treeNote").innerHTML=`<b>${n} stars</b> (${gold} gold) · <b>+${td}</b> today. Your tree is ${TREE[st][1]}.`+(nx?` ${nx[0]-n} more stars to grow into ${nx[1]}.`:"");
}
const NAMES={};
ALLG.forEach((g,i)=>{NAMES["gr"+i]="Grammar: "+g.t;NAMES["gx"+i]="Grammar typing: "+g.t});TOP.forEach((t,i)=>NAMES["vl"+i]="Words: "+t.t);NAMES.vlall="Words: all topics";
PIC.forEach((t,i)=>NAMES["pd"+i]="Pictures: "+t.t);SCE.forEach((t,i)=>NAMES["sc"+i]="Picture scene: "+t.t);EVR.forEach((u,i)=>{NAMES["ev"+i]="Everyday order: "+u.t;NAMES["eq"+i]="Everyday words: "+u.t});
COL.forEach((c,i)=>{NAMES["co"+i]="Collocations: "+c.h;NAMES["cm"+i]="Collocation meanings: "+c.h});ALLR.forEach((r,i)=>NAMES["re"+i]="Reading: "+r.t);
DIC.forEach((d,i)=>{NAMES["di"+i]="Dictation: "+d.t;NAMES["lg"+i]="Gap-fill: "+d.t;NAMES["lc"+i]="Choose: "+d.t});NAMES.my="My words";
NAMES.write="Writing (average /10)";NAMES.speak="Speaking (average /10)";NAMES.test="Old mixed test";
const TNAME={vocab:"Vocabulary",grammar:"Grammar",colloc:"Collocations",listen:"Listening",reading:"Reading",weekly:"Weekly test"};
for(const k in TNAME){NAMES["t_"+k]=TNAME[k]+" test";LV.forEach(l=>NAMES["t_"+k+l]=TNAME[k]+" test "+l)}
function arrow(a,b){if(a>b)return `<span class="up">▲ ${a-b}</span>`;if(a<b)return `<span class="down">▼ ${b-a}</span>`;return `<span class="same">=</span>`}
function renderHome(){
 if(!homeDirty&&curView!=="home")return;homeDirty=false;
 const t=today(),y=dayOff(-1);
 const tp=dayPts(t),yp=dayPts(y);
 const hr=new Date().getHours();const hi=hr<12?"Good morning!":hr<18?"Good afternoon!":"Good evening!";
 const name=S.learned[t]?S.learned[t].length:0;
 $("heroSay").innerHTML=`<b>${hi}</b> I'm Sunny. `+(tp===0?(yp?`Yesterday you got <b>${yp} points</b>. Let's beat it today!`:"Let's learn something small today. Every point counts!"):tp>yp?`You already have <b>${tp} points</b> today, more than yesterday (${yp}). You're shining!`:`You have <b>${tp} points</b> today. Yesterday: ${yp}. Only ${yp-tp+1} more to beat it!`);
 const wk=weekDays(0).reduce((a,d)=>a+dayPts(d),0);
 $("stats").innerHTML=[[ic("fire"),streak(),"day streak"],[ic("star"),tp,"points today"],[ic("clock"),dayMin(t),"minutes today"],[ic("chart"),wk,"points this week"]].map(x=>`<div class="stat"><div class="row" style="gap:6px">${x[0]}<b>${x[1]}</b></div><span>${x[2]}</span></div>`).join("");
 $("todayDate").textContent=new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});
 $("cmpDay").innerHTML=SKILLS.map(sk=>{const a=pts(t,sk),b=pts(y,sk);const L=S.log[t]||{};const det=sk.m.filter(m=>L[m[0]]).map(m=>`${L[m[0]]} ${m[1].replace(" ×5","")}`).join(" · ");return `<a class="skill" href="#${sk.k}" style="text-decoration:none;color:inherit"><div class="hd">${ic(sk.k)}${sk.n}</div><div class="nums"><b>${a}</b>${arrow(a,b)}<span class="muted">yesterday ${b}</span></div><div class="muted">${det||"Nothing yet today"}</div></a>`}).join("");
 const tw=weekDays(0),lw=weekDays(-1);
 const rows=SKILLS.map(sk=>[sk,tw.reduce((a,d)=>a+pts(d,sk),0),lw.reduce((a,d)=>a+pts(d,sk),0)]);
 const mx=Math.max(1,...rows.map(r=>Math.max(r[1],r[2])));
 $("cmpWeek").innerHTML=rows.map(([sk,a,b])=>`<div class="wkrow"><span>${sk.n}</span><div class="wkbars"><i class="lw" style="width:${b/mx*100}%"></i><i class="tw" style="width:${a/mx*100}%"></i></div><span style="text-align:right">${b?(a>=b?`<span class="up">+${Math.round((a-b)/b*100)}%</span>`:`<span class="down">${Math.round((a-b)/b*100)}%</span>`):a?`<span class="up">new</span>`:`<span class="same">0</span>`}</span></div>`).join("");
 const act=ds=>ds.filter(d=>S.days[d]).length;
 const sumP=ds=>ds.reduce((a,d)=>a+dayPts(d),0),sumM=ds=>ds.reduce((a,d)=>a+dayMin(d),0);
 $("wkSum").textContent=`This week: ${sumP(tw)} points, ${act(tw)} study days, ${sumM(tw)} minutes. Last week: ${sumP(lw)} points, ${act(lw)} days, ${sumM(lw)} minutes.`;
 const start=monday(-11);let cells="";for(let i=0;i<84;i++){const d=new Date(start);d.setDate(start.getDate()+i);const k=dkey(d);const p=dayPts(k);const lv=k>t?"":p>=60?"h4":p>=30?"h3":p>=10?"h2":(p>0||S.days[k])?"h1":"";cells+=`<i class="${lv}" title="${k}: ${p} points"${k>t?' style="visibility:hidden"':""}></i>`}
 $("heat").innerHTML=cells;
 const th=S.tests.slice(-14);
 $("testHist").innerHTML=th.length?`<div class="testhist">${th.map(x=>`<i style="height:${Math.max(6,Math.round(x.got/x.tot*100))}%" title="${esc(x.d)} · ${esc(TNAME[x.k]||x.k)} ${esc(x.lv||"")}: ${x.got}/${x.tot}"></i>`).join("")}</div><p class="muted">Last test: ${esc(TNAME[th[th.length-1].k]||"")} ${esc(th[th.length-1].lv||"")} · ${th[th.length-1].got}/${th[th.length-1].tot} on ${esc(th[th.length-1].d)}</p>`:`<p class="muted">No tests yet. Try the weekly test in Tests.</p>`;
 const li=a=>a&&a.length?a.slice().reverse().map(x=>`<li>${ic(x[0]||"star")}<span>${esc(x[1])}</span></li>`).join(""):`<li class="muted">Nothing yet.</li>`;
 $("lToday").innerHTML=li(S.learned[t]);$("lYest").innerHTML=li(S.learned[y]);
 const keys=Object.keys(S.scores).filter(k=>NAMES[k]).sort((a,b)=>String(S.scores[b].at).localeCompare(String(S.scores[a].at))).slice(0,24);
 $("scoreList").innerHTML=keys.length?keys.map(k=>`<div><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><span>${esc(NAMES[k])}</span><b>${S.scores[k].got}/${S.scores[k].tot}</b></div><div class="bar"><i style="width:${S.scores[k].pct}%"></i></div></div>`).join(""):`<p class="muted">No scores yet. Try your first exercise in Vocabulary.</p>`;
 drawRoad();drawTree();
}
$("goNext").onclick=()=>{location.hash=S.last&&S.last!=="home"?S.last:"vocab"};

/* ===================== vocabulary: word list ===================== */
let vLv="",vTop=-1,vShow=48;
function famHtml(f){return `<div class="fam">${String(f).split(" · ").map(p=>{const m=p.match(/^(.*?)\s*\(([^)]+)\)$/);return m?`<span>${esc(m[1])} <i>${esc(m[2])}</i></span>`:`<span>${esc(p)}</span>`}).join("")}</div>`}
function wordCard(w){return `<div class="card ${S.words[w[0]]?"known":""}"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><div><h3 style="margin:0">${esc(w[0])} ${lvB(w[4])}</h3><span class="vi">${esc(w[2])}</span></div>${spBtn(w[0])}</div>${famHtml(w[1])}<div class="ex">${esc(w[3])}</div><div class="row"><button class="ghost" data-say="${esc(w[3])}">Listen to the sentence</button><button class="soft" data-known="${esc(w[0])}">${S.words[w[0]]?"Known ✓":"I know it"}</button></div></div>`}
function vFiltered(){
 const q=norm($("vSearch").value);
 const src=vTop<0?TOP.flatMap(t=>t.w):TOP[vTop].w;
 if(q)return TOP.flatMap(t=>t.w).filter(w=>norm(w[0]+" "+w[1]+" "+w[2]).includes(q));
 return src.filter(w=>!vLv||w[4]===vLv);
}
function vocabItem(w,list){
 const forms=w[1].split(" · ").map(p=>p.replace(/\s*\(.*\)$/,"").trim());
 const toks=w[3].split(/(\s+)/);let hit=-1;
 toks.forEach((t,i)=>{const c=norm(t);if(hit<0&&c&&forms.some(f=>c===norm(f)||c.startsWith(norm(f).slice(0,Math.max(4,norm(f).length-1)))))hit=i});
 let ans,sent;
 if(hit>=0){ans=toks[hit].replace(/[^A-Za-z'-]/g,"");sent=toks.map((t,i)=>i===hit?t.replace(ans,"_____"):t).join("")}else{ans=w[0];sent=w[3]+" (word: ?)"}
 const base=w[0].toLowerCase(),low=ans.toLowerCase();const suf=low.startsWith(base)?low.slice(base.length):"";
 const pool=list.map(x=>x[0]).filter(x=>norm(x)!==norm(w[0])&&!x.includes(" ")).map(x=>suf&&!/e$/.test(x)||suf==="s"?x+suf:x);
 const [o,a]=opts3(ans,pool);const it=[sent,o,a];it.say=w[3];return it;
}
function renderWords(){
 $("vLv").innerHTML=[["","All levels"],...LV.map(l=>[l,l])].map(x=>`<button class="chip ${vLv===x[0]?"on":""}" data-vl="${x[0]}">${x[1]}</button>`).join("");
 const list=vFiltered();
 $("vCount").textContent=list.length+" words"+(vTop>=0?" in "+TOP[vTop].t:"")+(vLv?" · level "+vLv:"");
 $("vBody").innerHTML=list.length?list.slice(0,vShow).map(wordCard).join(""):`<p class="muted">No words found. Try another level or topic.</p>`;
 $("vMore").hidden=list.length<=vShow;
 let qs=list.filter(w=>!w[0].includes(" "));if(qs.length<4)qs=(vTop>=0?TOP[vTop].w:TOP.flatMap(t=>t.w));
 quiz($("vQuiz"),vTop<0?"vlall":"vl"+vTop,()=>shuffle(qs).slice(0,6).map(w=>vocabItem(w,qs)),{m:"vq"});
}
$("vTopic").innerHTML=`<option value="-1">All topics</option>`+TOP.map((t,i)=>`<option value="${i}">${esc(t.t)} (${t.w.length})</option>`).join("");
$("vTopic").onchange=e=>{vTop=+e.target.value;vShow=48;$("vSearch").value="";renderWords()};
$("vLv").onclick=e=>{const b=e.target.closest("[data-vl]");if(b){vLv=b.dataset.vl;vShow=48;renderWords()}};
$("vSearch").oninput=()=>{vShow=48;renderWords()};
$("vMore").onclick=()=>{vShow+=48;renderWords()};
document.addEventListener("click",e=>{const b=e.target.closest("[data-known]");if(b){const k=b.dataset.known;S.words[k]=!S.words[k];if(S.words[k]){log("words");learn("vocab","New word: "+k);react(true)}else save();b.textContent=S.words[k]?"Known ✓":"I know it";const c=b.closest(".card");if(c)c.classList.toggle("known",!!S.words[k])}});
const VT={list:"vList",every:"vEvery",pics:"vPics",my:"vMy",books:"vBooks"};
$("vTabs").onclick=e=>{const b=e.target.closest("[data-vtab]");if(!b)return;[...$("vTabs").children].forEach(x=>x.classList.toggle("on",x===b));for(const k in VT)$(VT[k]).hidden=k!==b.dataset.vtab;if(b.dataset.vtab==="my")renderMy();if(b.dataset.vtab==="books")renderBooks()};

/* ===================== my books: local PDF reader (file never leaves the device) ===================== */
const BK={db:null,mem:{},pdf:null,name:"",page:1,zoom:1};
function bkDB(){return new Promise(res=>{if(BK.db)return res(BK.db);if(BK.noDB)return res(null);setTimeout(()=>{if(!BK.db){BK.noDB=true;res(null)}},1500);try{const r=indexedDB.open("twinkle-books",1);r.onupgradeneeded=()=>r.result.createObjectStore("files");r.onsuccess=()=>{BK.db=r.result;res(BK.db)};r.onerror=()=>res(null)}catch(e){res(null)}})}
async function bkPut(name,blob){BK.mem[name]=blob;const db=await bkDB();if(!db)return false;return new Promise(res=>{try{const t=db.transaction("files","readwrite");t.objectStore("files").put(blob,name);t.oncomplete=()=>res(true);t.onerror=()=>res(false)}catch(e){res(false)}})}
async function bkGet(name){if(BK.mem[name])return BK.mem[name];const db=await bkDB();if(!db)return null;return new Promise(res=>{try{const q=db.transaction("files").objectStore("files").get(name);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)}catch(e){res(null)}})}
async function bkKeys(){const db=await bkDB();const mem=Object.keys(BK.mem);if(!db)return mem;return new Promise(res=>{try{const q=db.transaction("files").objectStore("files").getAllKeys();q.onsuccess=()=>res([...new Set([...q.result,...mem])]);q.onerror=()=>res(mem)}catch(e){res(mem)}})}
async function bkDelete(name){delete BK.mem[name];const db=await bkDB();if(db)try{db.transaction("files","readwrite").objectStore("files").delete(name)}catch(e){}}
function addScript(src){return new Promise((res,rej)=>{const sc=document.createElement("script");sc.src=src;sc.onload=res;sc.onerror=()=>rej(new Error(src));document.head.appendChild(sc)})}
async function loadPdfJs(){if(W.pdfjsLib)return W.pdfjsLib;await addScript("lib/pdf.worker.min.js");await addScript("lib/pdf.min.js");try{W.pdfjsLib.GlobalWorkerOptions.workerSrc="lib/pdf.worker.min.js"}catch(e){}return W.pdfjsLib}
async function renderBooks(){const ks=await bkKeys();if(!S.books)S.books={};
 $("bkList").innerHTML=ks.length?ks.map(k=>`<button class="chip ${k===BK.name?"on":""}" data-bk="${esc(k)}">📖 ${esc(k.replace(/\.pdf$/i,""))}${S.books[k]?` · p.${S.books[k]}`:""}</button>`).join(""):`<span class="muted">No books yet. Choose a PDF above.</span>`}
async function bkOpen(name){const blob=await bkGet(name);if(!blob){$("bkNote").textContent="This book is not saved on this device any more. Please choose the file again.";return}
 $("bkNote").textContent="Opening…";try{const lib=await loadPdfJs();const data=new Uint8Array(await blob.arrayBuffer());BK.pdf=await lib.getDocument({data,isEvalSupported:false}).promise;BK.name=name;if(!S.books)S.books={};BK.page=Math.min(S.books[name]||1,BK.pdf.numPages);$("bkView").hidden=false;$("bkName").textContent=name.replace(/\.pdf$/i,"");$("bkTotal").textContent=BK.pdf.numPages;$("bkNote").textContent="";await bkDraw();renderBooks()}catch(e){$("bkNote").textContent="Sorry, this PDF could not be opened."}}
let bkBusy=false;
async function bkDraw(){if(!BK.pdf||bkBusy)return;bkBusy=true;try{const pg=await BK.pdf.getPage(BK.page);const box=$("bkStage").clientWidth-20||700;const v0=pg.getViewport({scale:1});const scale=Math.max(.3,box/v0.width*BK.zoom);const dpr=Math.min(2,W.devicePixelRatio||1);const vp=pg.getViewport({scale:scale*dpr});const c=$("bkCanvas");c.width=vp.width;c.height=vp.height;c.style.width=(vp.width/dpr)+"px";c.style.height=(vp.height/dpr)+"px";await pg.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;$("bkPage").value=BK.page;S.books[BK.name]=BK.page;save()}catch(e){}bkBusy=false}
$("bkFile").onchange=async e=>{const f=e.target.files[0];if(!f)return;if(!/pdf$/i.test(f.type)&&!/\.pdf$/i.test(f.name)){$("bkNote").textContent="Please choose a PDF file.";return}const ok=await bkPut(f.name,f);$("bkNote").textContent=ok?"Saved on this device.":"Opened. (This browser can't keep the file, so choose it again next time.)";e.target.value="";bkOpen(f.name)};
$("bkList").onclick=e=>{const b=e.target.closest("[data-bk]");if(b)bkOpen(b.dataset.bk)};
$("bkPrev").onclick=()=>{if(BK.page>1){BK.page--;bkDraw()}};
$("bkNext").onclick=()=>{if(BK.pdf&&BK.page<BK.pdf.numPages){BK.page++;bkDraw()}};
$("bkPage").onchange=e=>{const n=+e.target.value;if(BK.pdf&&n>=1&&n<=BK.pdf.numPages){BK.page=n;bkDraw()}};
$("bkZoomIn").onclick=()=>{BK.zoom=Math.min(3,BK.zoom+.25);bkDraw()};
$("bkZoomOut").onclick=()=>{BK.zoom=Math.max(.5,BK.zoom-.25);bkDraw()};
$("bkDel").onclick=async()=>{if(!BK.name)return;await bkDelete(BK.name);delete S.books[BK.name];save();BK.pdf=null;BK.name="";$("bkView").hidden=true;renderBooks()};
document.addEventListener("keydown",e=>{if($("vBooks").hidden||!BK.pdf||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;if(e.key==="ArrowRight")$("bkNext").click();if(e.key==="ArrowLeft")$("bkPrev").click()});

/* ===================== vocabulary: everyday activities ===================== */
const ESEC=[...new Set(EVR.map(u=>u.s))];let eSec=0,eu=-1;
function renderEvery(){
 $("eSec").innerHTML=ESEC.map((s,i)=>`<button class="chip ${i===eSec?"on":""}" data-es="${i}">${esc(s)}</button>`).join("");
 $("eUnits").innerHTML=EVR.map((u,i)=>[u,i]).filter(x=>x[0].s===ESEC[eSec]).map(([u,i])=>`<button data-eu="${i}" class="${i===eu?"on":""}" style="${i===eu?"border-color:var(--y3);background:var(--y2)":""}">${pic(u.e,48)}<span>${esc(u.t)}${S.scores["ev"+i]?`<br><span class="muted">${S.scores["ev"+i].got}/${S.scores["ev"+i].tot}</span>`:""}</span></button>`).join("");
 if(eu<0){$("eBody").innerHTML="";return}
 const u=EVR[eu];
 $("eBody").innerHTML=`<div class="card pop-in"><div class="row" style="justify-content:space-between"><h3 style="margin:0;display:flex;align-items:center;gap:10px">${pic(u.e,56)} ${esc(u.t)}</h3><button class="ghost" id="ePlay">Play all</button></div><ol class="steps" style="margin-top:8px">${u.p.map(p=>`<li>${pic(pIcon(p[0],u.e),52)}<div style="flex:1">${esc(p[0])}<br><span class="vi">${esc(p[1])}</span></div>${spBtn(p[0])}</li>`).join("")}</ol></div>
 <div><div class="card"><h3>Put the steps in order</h3><p class="muted">Tap the first step, then the next one.</p><div class="order" id="eOrder"></div><div id="eRes"></div></div><div class="card" style="margin-top:14px"><h3>Choose the missing word</h3><div id="eQuiz"></div></div></div>`;
 let playing=false;
 $("ePlay").onclick=async()=>{if(playing){playing=false;hush();$("ePlay").textContent="Play all";return}playing=true;$("ePlay").textContent="Stop";for(const p of u.p){if(!playing)break;await say(p[0],0.85)}playing=false;$("ePlay").textContent="Play all"};
 orderGame();
 const allW=EVR.filter(x=>x.s===u.s).flatMap(x=>x.p.flatMap(p=>words(p[0]))).map(w=>w.replace(/[^A-Za-z'-]/g,"")).filter(w=>w.length>3);
 quiz($("eQuiz"),"eq"+eu,()=>shuffle(u.p).slice(0,4).map(p=>{const ws=words(p[0]);let bi=0,bl=0;ws.forEach((w,i)=>{const c=w.replace(/[^A-Za-z'-]/g,"");if(i>0&&c.length>bl){bl=c.length;bi=i}});const ans=ws[bi].replace(/[^A-Za-z'-]/g,"");const sent=ws.map((w,i)=>i===bi?w.replace(ans,"_____"):w).join(" ");const [o,a]=opts3(ans,allW);const it=[sent,o,a];it.say=p[0];return it}),{m:"vq"});
}
function orderGame(){
 const u=EVR[eu];const n=Math.min(5,u.p.length);const st=Math.floor(Math.random()*(u.p.length-n+1));const seq=u.p.slice(st,st+n);
 let next=0,miss=0;const sh=shuffle(seq.map((p,i)=>[p,i]));
 $("eOrder").innerHTML=sh.map(([p,i])=>`<button data-oi="${i}" style="display:flex;gap:10px;align-items:center">${pic(pIcon(p[0],u.e),36)}<span>${esc(p[0])}</span></button>`).join("");$("eRes").innerHTML="";
 $("eOrder").onclick=e=>{const b=e.target.closest("[data-oi]");if(!b||b.classList.contains("done"))return;const i=+b.dataset.oi;
  if(i===next){b.classList.add("done");b.lastChild.textContent=(next+1)+". "+seq[i][0];say(seq[i][0]);log("ev");next++;
   if(next===n){const got=Math.max(0,n-miss);setScore("ev"+eu,got,n);learn("sun","Everyday: "+u.t);$("eRes").innerHTML=`<div class="score"><span>Your score</span><b>${got}/${n}</b><button class="ghost" id="eAgain" style="margin-left:auto">Again</button></div>`;$("eAgain").onclick=orderGame;react(true)}}
  else{miss++;b.classList.remove("shake");void b.offsetWidth;b.classList.add("shake");react(false)}};
}
$("eSec").onclick=e=>{const b=e.target.closest("[data-es]");if(b){eSec=+b.dataset.es;eu=-1;renderEvery()}};
$("eUnits").onclick=e=>{const b=e.target.closest("[data-eu]");if(b){eu=+b.dataset.eu;renderEvery();$("eBody").scrollIntoView({block:"start",behavior:"smooth"})}};

/* ===================== vocabulary: pictures ===================== */
let pt=0;const PALL=[...SCE.map((s,i)=>({sc:i,t:s.t,e:s.e})),...PIC.map((t,i)=>({pd:i,t:t.t}))];
function renderPics(){
 $("pTopics").innerHTML=PALL.map((t,i)=>`<button class="chip ${i===pt?"on":""}" data-pt="${i}">${t.e?t.e+" ":(t.pd!=null&&PIC[t.pd].w[0]?pic(PIC[t.pd].w[0][0],20)+" ":"")}${esc(t.t)}</button>`).join("");
 const P=PALL[pt];
 if(P.sc!=null){
  const s=SCE[P.sc];
  $("pBody").innerHTML=`<div class="scene"><div><svg viewBox="0 0 800 500" role="img" aria-label="${esc(s.t)} picture">${s.svg}${s.items.map((it,i)=>`<g class="num" data-si="${i}" tabindex="0" role="button" aria-label="${i+1}: ${esc(it[0])}"><circle cx="${it[2]}" cy="${it[3]}" r="15"/><text x="${it[2]}" y="${it[3]+5}">${i+1}</text></g>`).join("")}</svg><p id="pCap" style="margin-top:8px;font-size:18px;min-height:30px"></p></div><div class="slist">${s.items.map((it,i)=>`<button data-si="${i}"><b>${i+1}</b><span>${esc(it[0])}<br><span class="vi">${esc(it[1])}</span></span></button>`).join("")}</div></div>`;
  $("pQTitle").textContent="Practice: what is this number?";
  quiz($("pQuiz"),"sc"+P.sc,()=>shuffle(s.items.map((it,i)=>[it,i])).slice(0,6).map(([it,i])=>{const [o,a]=opts3(it[0],s.items.map(x=>x[0]));const r=["",o,a];r.html=`What is number <b style="display:inline-flex;width:30px;height:30px;border-radius:50%;background:#3b2f2a;color:#fff;align-items:center;justify-content:center">${i+1}</b> in the picture?`;r.say=it[0];return r}),{m:"vq"});
 }else{
  const list=PIC[P.pd].w;
  $("pBody").innerHTML=`<div class="pics">${list.map(w=>`<button class="pic" data-say="${esc(w[1])}"><span class="e">${pic(w[0],84)}</span><b>${esc(w[1])}</b><span class="vi">${esc(w[2])}</span></button>`).join("")}</div>`;
  $("pQTitle").textContent="Practice: what is it?";
  quiz($("pQuiz"),"pd"+P.pd,()=>shuffle(list).slice(0,6).map(w=>{const [o,a]=opts3(w[1],list.map(x=>x[1]));const it=["",o,a];it.html=pic(w[0],80);it.say=w[1];return it}),{m:"vq"});
 }
}
function pickScene(i){const s=SCE[PALL[pt].sc];const it=s.items[i];document.querySelectorAll("#pBody [data-si]").forEach(x=>x.classList.toggle("hot",+x.dataset.si===i));$("pCap").innerHTML=`<b>${i+1}. ${esc(it[0])}</b> <span class="vi">· ${esc(it[1])}</span>`;say(it[0])}
$("pTopics").onclick=e=>{const b=e.target.closest("[data-pt]");if(b){pt=+b.dataset.pt;renderPics()}};
$("pBody").addEventListener("click",e=>{const b=e.target.closest("[data-si]");if(b)pickScene(+b.dataset.si)});
$("pBody").addEventListener("keydown",e=>{const b=e.target.closest("g[data-si]");if(b&&(e.key==="Enter"||e.key===" ")){e.preventDefault();pickScene(+b.dataset.si)}});

/* ===================== vocabulary: my words ===================== */
function renderMy(){
 const ks=Object.keys(S.my).sort((a,b)=>String(S.my[b].d).localeCompare(String(S.my[a].d)));
 $("myList").innerHTML=ks.length?ks.map(k=>{const x=S.my[k];return `<div class="myw">${spBtn(k)}<div style="flex:1"><b style="font-size:18px">${esc(k)}</b> ${x.ty?`<span class="muted">(${esc(x.ty)})</span>`:""}<div class="en">${esc(x.m||"")}</div><div class="vi2">${esc(x.vi||"")}</div>${x.ex?`<div class="ex" style="margin:2px 0">${esc(x.ex)}</div>`:""}</div><button class="ghost" data-unmy="${esc(k)}" aria-label="Remove ${esc(k)}">Remove</button></div>`}).join(""):`<p class="muted">No saved words yet. In Reading, tap a word and press "Save to My words".</p>`;
 const items=ks.filter(k=>S.my[k].m||S.my[k].vi);
 quiz($("myQuiz"),"my",()=>items.length<3?[]:shuffle(items).slice(0,8).map(k=>{const x=S.my[k];const [o,a]=opts3(k,items);const it=["",o,a];it.html=`<span class="en">${esc(x.m||x.vi)}</span>${x.m&&x.vi?` <span class="vi">· ${esc(x.vi)}</span>`:""}`;it.say=k;return it}),{m:"vq",empty:"Save at least 3 words to practise."});
}
$("myList").addEventListener("click",e=>{const b=e.target.closest("[data-unmy]");if(b){delete S.my[b.dataset.unmy];save();renderMy()}});

/* ===================== grammar ===================== */
const GD=W.GD||{};
function gdHtml(t){const D=GD[t];if(!D)return "";
 return `<div class="gd">
 <div class="gd-step"><span class="gd-n">1</span><h3>When do we use it?</h3></div><ul class="gd-use">${D.use.map(u=>`<li>${esc(u)}</li>`).join("")}</ul>
 <div class="gd-step"><span class="gd-n">2</span><h3>How do we make it?</h3></div><div style="overflow-x:auto"><table class="tt gd-how"><thead><tr><th></th><th>Pattern</th><th>Example</th></tr></thead><tbody>${D.how.map(h=>`<tr><td><b>${esc(h[0])}</b></td><td class="gd-pat">${esc(h[1])}</td><td>${spBtn(h[2])} ${esc(h[2])}</td></tr>`).join("")}</tbody></table></div>
 ${D.sig?`<div class="gd-step"><span class="gd-n">3</span><h3>Look for these clues</h3></div><div class="gd-sig">💡 ${esc(D.sig)}</div>`:""}
 ${D.mist&&D.mist.length?`<div class="gd-step"><span class="gd-n">4</span><h3>Common mistakes</h3></div>${D.mist.map(m=>`<div class="gd-mist"><span class="gd-bad">✗ ${esc(m[0])}</span><span class="gd-good">✓ ${esc(m[1])}</span></div>`).join("")}`:""}
 ${D.vi?`<details class="gd-vi" ${S.vi?"open":""}><summary>🇻🇳 Giải thích tiếng Việt</summary><p>${esc(D.vi)}</p></details>`:""}
 </div><h3 style="margin-top:18px">Quick summary</h3>`;}
let gi=ALLG.length-1;
function renderGrammar(){
 let html=`<h2 style="display:flex;gap:8px;align-items:center">${ic("grammar")}Grammar</h2><p class="muted">${ALLG.length} units in ${GORDER.length} topics. Study one topic from top to bottom.</p>`;
 GORDER.forEach(([name,idx])=>{if(!idx.length)return;const done=idx.filter(i=>S.scores["gr"+i]).length;html+=`<h4>${esc(name)} <span style="margin-left:auto">${done}/${idx.length}</span></h4>`+idx.map(i=>{const g=ALLG[i];const s=S.scores["gr"+i];return `<button class="${i===gi?"on":""}" data-gi="${i}"><span>${esc(g.t)} ${lvB(g.lv)}</span>${s?`<span class="tick">${s.pct===100?"✓":s.got+"/"+s.tot}</span>`:""}</button>`}).join("")});
 $("gList").innerHTML=html;
 const g=ALLG[gi],x=GX[gi]||{f:[],e:null};
 $("gBody").innerHTML=`<div class="row">${lvB(g.lv)}<span class="muted">${esc((GORDER.find(c=>c[1].includes(gi))||[""])[0])}</span></div><h2 style="margin-top:8px">${esc(g.t)}</h2><p>${esc(g.d)}</p>
 ${x.u?`<div class="ref">${ic("book")}<div><b>English Grammar in Use, Unit ${esc(x.u)}</b><br><span class="muted">After this lesson, open your book and do the exercises for this unit.</span></div></div>`:""}
 ${gdHtml(g.t)}
 ${g.ov?`<div style="overflow-x:auto"><table class="tt"><thead><tr><th>Tense</th><th>Form</th><th>Use</th><th>Example</th></tr></thead><tbody>${TENSES.map(x=>`<tr><td><b>${esc(x[0])}</b></td><td>${esc(x[1])}</td><td>${esc(x[2])}</td><td>${spBtn(x[3])} ${esc(x[3])}</td></tr>`).join("")}</tbody></table></div>`:`<h3>Form</h3>${g.f.map(f=>`<div class="form">${esc(f)}</div>`).join("")}`}<h3 style="margin-top:16px">Examples</h3>${g.ex.map(e=>`<div class="row" style="padding:4px 0;flex-wrap:nowrap">${spBtn(e)}<div>${esc(e)}</div></div>`).join("")}
 <h3 style="margin-top:18px">Practice 1: choose the answer</h3><div id="gQuiz"></div>
 ${x.f.length?`<h3 style="margin-top:18px">Practice 2: type the missing word</h3><div id="gFill">${x.f.map((f,i)=>`<div class="q">${i+1}. ${esc(f[0]).replace("___",`<input type="text" class="gap" data-gf="${i}" autocomplete="off" spellcheck="false" aria-label="Answer ${i+1}">`)}<div class="muted" data-gfa="${i}"></div></div>`).join("")}</div>`:""}
 ${x.e?`<h3 style="margin-top:18px">Practice 3: find and fix the mistake</h3><p class="muted">Correct this sentence and type it again.</p><div class="form" style="color:var(--bad)">${esc(x.e[0])}</div><input type="text" id="gErr" autocomplete="off" spellcheck="false" value="${esc(x.e[0])}" aria-label="Corrected sentence"><div class="muted" id="gErrA" style="margin-top:6px"></div>`:""}
 ${x.f.length||x.e?`<div class="row" style="margin-top:10px"><button id="gCheck">Check my answers</button></div><div id="gXRes"></div>`:""}
 <div class="row" style="margin-top:16px"><button class="ghost" id="gPrev">Previous unit</button><button class="ghost" id="gNext">Next unit</button></div>`;
 quiz($("gQuiz"),"gr"+gi,()=>g.q.map(q=>[q[0],q[1],q[2]]),{m:"gq",nosay:true,done:()=>learn("grammar","Grammar: "+g.t)});
 if($("gCheck"))$("gCheck").onclick=()=>{
  let got=0,tot=0;
  x.f.forEach((f,i)=>{tot++;const inp=document.querySelector(`[data-gf="${i}"]`);const v=norm(inp.value);const alts=String(f[1]).split("|").map(norm);const ok=alts.some(a=>a==="-"?(v===""||v==="-"||v==="no article"||v==="x"):a===v);inp.classList.toggle("ok",ok);inp.classList.toggle("no",!ok);document.querySelector(`[data-gfa="${i}"]`).innerHTML=ok?`<span style="color:var(--ok)">Correct!</span>`:`Answer: <b>${esc(String(f[1]).split("|").join(" / ").replace(/^-$/,"(no word)"))}</b>`;if(ok){got++;log("gx")}});
  if(x.e){tot++;const ok=norm($("gErr").value)===norm(x.e[1]);$("gErrA").innerHTML=ok?`<span style="color:var(--ok)">Correct! ${esc(x.e[1])}</span>`:`Correct sentence: <b>${esc(x.e[1])}</b>`;if(ok){got++;log("gx")}}
  react(got===tot);setScore("gx"+gi,got,tot);$("gXRes").innerHTML=`<div class="score"><span>Typing practice</span><b>${got}/${tot}</b></div>`;learn("grammar","Grammar: "+g.t);
 };
 $("gPrev").onclick=()=>{const F=GORDER.flatMap(x=>x[1]);gi=F[(F.indexOf(gi)-1+F.length)%F.length];renderGrammar();$("gBody").scrollIntoView({block:"start"})};
 $("gNext").onclick=()=>{const F=GORDER.flatMap(x=>x[1]);gi=F[(F.indexOf(gi)+1)%F.length];renderGrammar();$("gBody").scrollIntoView({block:"start"})};
}
$("gList").onclick=e=>{const b=e.target.closest("[data-gi]");if(b){gi=+b.dataset.gi;renderGrammar();if(innerWidth<760)$("gBody").scrollIntoView({block:"start"})}};

/* ===================== collocations ===================== */
let ci=0;
function renderColl(){
 let last="";
 $("cList").innerHTML=COL.map((c,i)=>{const h=c.g!==last?`<h4>${esc(c.g)}</h4>`:"";last=c.g;const s=S.scores["co"+i];return h+`<button class="${i===ci?"on":""}" data-ci="${i}">${esc(c.h)} <span class="muted">(${c.c.length})</span>${s?`<span class="tick">${s.pct===100?"✓":s.got+"/"+s.tot}</span>`:""}</button>`}).join("");
 const c=COL[ci],en=CEN[ci]||[];const heads=c.h.split(" / ");
 const re=new RegExp("\\b("+heads.map(h=>h.replace(/[^a-z]/gi,"")).join("|")+")\\b","i");
 $("cBody").innerHTML=`<span class="lvl">${esc(c.g)}</span><h2 style="margin-top:8px">${esc(c.h)}</h2><div class="form">Tip: ${esc(c.tip)}</div>${c.c.map((x,j)=>`<div class="coll">${spBtn(x[0])}<div><b style="font-size:18px">${esc(x[0]).replace(re,'<span class="hl">$1</span>')}</b><div><span class="en">${esc(en[j]||"")}</span>${en[j]?" · ":""}<span class="vi2">${esc(x[1])}</span></div><div class="ex" style="margin:2px 0 0">${esc(x[2])}</div></div></div>`).join("")}
 <h3 style="margin-top:16px">Practice 1: choose the right word</h3><div id="cQuiz"></div><h3 style="margin-top:16px">Practice 2: match the meaning</h3><div id="cQuiz2"></div>`;
 const same=COL.filter(x=>x.g===c.g&&x!==c).flatMap(x=>x.h.split(" / "));
 const all=COL.flatMap(x=>x.h.split(" / "));
 quiz($("cQuiz"),"co"+ci,()=>shuffle(c.c.map((x,j)=>[x,j])).slice(0,Math.min(6,c.c.length)).map(([x,j])=>{
  const ws=x[0].split(" ");let idx=ws.findIndex(w=>heads.includes(w.toLowerCase()));if(idx<0)idx=0;
  const ans=ws[idx];const blank=ws.map((w,i)=>i===idx?"_____":w).join(" ");
  const pool=(same.length>=2?same:all).filter(h=>h!==ans&&!heads.includes(h));
  const [o,a]=opts3(ans,pool);const it=["",o,a];it.html=`<b>${esc(blank)}</b> <span class="en">· ${esc(en[j]||"")}</span> <span class="vi">· ${esc(x[1])}</span>`;it.say=x[2];return it;
 }),{m:"cq",done:()=>learn("colloc","Collocations: "+c.h)});
 quiz($("cQuiz2"),"cm"+ci,()=>en.length?shuffle(c.c.map((x,j)=>[x,j])).slice(0,Math.min(5,c.c.length)).map(([x,j])=>{const [o,a]=opts3(x[0],c.c.map(y=>y[0]));const it=["",o,a];it.html=`Which one means: <span class="en">"${esc(en[j])}"</span>?`;it.say=x[0];return it}):[],{m:"cq"});
}
$("cList").onclick=e=>{const b=e.target.closest("[data-ci]");if(b){ci=+b.dataset.ci;renderColl();if(innerWidth<760)$("cBody").scrollIntoView({block:"start"})}};

/* ===================== reading ===================== */
let rLv="",ri=0;
const LEX={};
TOP.forEach(t=>t.w.forEach(w=>{const e={w:w[0],fam:w[1],vi:w[2],ex:w[3]};const add=k=>{k=k.toLowerCase();if(!LEX[k])LEX[k]=e};add(w[0]);String(w[1]).split(" · ").forEach(p=>add(p.replace(/\s*\(.*\)$/,"").trim()))}));
PIC.forEach(t=>t.w.forEach(w=>{const k=w[1].toLowerCase();if(!LEX[k])LEX[k]={w:w[1],vi:w[2]}}));
function lookupLocal(w){w=w.toLowerCase().replace(/[’']s$/,"");const c=[w];
 if(/ies$/.test(w))c.push(w.slice(0,-3)+"y");if(/es$/.test(w))c.push(w.slice(0,-2));if(/s$/.test(w))c.push(w.slice(0,-1));
 if(/ied$/.test(w))c.push(w.slice(0,-3)+"y");if(/ed$/.test(w)){c.push(w.slice(0,-2),w.slice(0,-1),w.slice(0,-3))}
 if(/ing$/.test(w)){c.push(w.slice(0,-3),w.slice(0,-3)+"e",w.slice(0,-4))}if(/ly$/.test(w))c.push(w.slice(0,-2));if(/er$/.test(w))c.push(w.slice(0,-2),w.slice(0,-1));
 for(const k of c)if(LEX[k])return LEX[k];return null}
const aiCache={};
function renderReading(){
 $("rLv").innerHTML=[["","All levels"],...LV.map(l=>[l,l])].map(x=>`<button class="chip ${rLv===x[0]?"on":""}" data-rl="${x[0]}">${x[1]}</button>`).join("");
 const vis=ALLR.map((r,i)=>[r,i]).filter(x=>!rLv||x[0].l===rLv);
 if(!vis.some(x=>x[1]===ri)&&vis.length)ri=vis[0][1];
 $("rTabs").innerHTML=vis.map(([r,i])=>`<button class="chip ${i===ri?"on":""}" data-ri="${i}">${esc(r.t)} ${lvB(r.l)}${S.scores["re"+i]?" ✓":""}</button>`).join("");
 const r=ALLR[ri];
 const body=esc(r.x).replace(/[A-Za-z][A-Za-z'’-]*/g,m=>`<span class="w" data-w="${m}">${m}</span>`);
 const n=words(r.x).length;
 $("rText").innerHTML=`<div class="row" style="justify-content:space-between"><div><span class="lvl">${esc(r.k)}</span> ${lvB(r.l)}<h3 style="margin:6px 0 0">${esc(r.t)}</h3></div><div class="row">${spBtn(r.x,0.9)}<button class="ghost" data-say="${esc(r.x)}" data-rate="0.7">Slow</button><button class="ghost" id="rStop">Stop</button></div></div><div class="rtext" id="rBody" style="margin-top:10px">${body}</div>`;
 $("rStop").onclick=hush;
 $("rSkill").innerHTML=`<h3 style="display:flex;gap:8px;align-items:center">${ic("reading")}Reading steps</h3><ol style="margin:0;padding-left:20px"><li><b>Skim</b> (30 seconds): read the title and the first sentence of each part. What is it about?</li><li><b>Read the questions</b>, then <b>scan</b>: look quickly for names, numbers, days.</li><li><b>Guess</b> new words from the sentence first, then tap them to check.</li></ol><p class="muted" style="margin-top:8px">${n} words · about ${Math.max(1,Math.round(n/90))} min at A2 speed</p><div id="rPop"></div>`;
 $("rQuiz").innerHTML=`<h3>Questions</h3><div id="rq"></div>`;
 quiz($("rq"),"re"+ri,()=>r.q.map(q=>[q[0],q[1],q[2]]),{m:"rq",nosay:true,done:()=>learn("reading","Reading: "+r.t)});
}
async function showWord(w,ctx){
 const pop=$("rPop");const hit=lookupLocal(w);
 const draw=(d,from)=>{pop.innerHTML=`<div class="pop pop-in"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><b style="font-size:20px">${esc(d.w||w)}</b>${spBtn(d.w||w)}</div>${d.fam?famHtml(d.fam):d.ty?`<span class="muted">${esc(d.ty)}</span>`:""}${d.m?`<div class="en">${esc(d.m)}</div>`:""}${d.vi?`<div class="vi2">${esc(d.vi)}</div>`:""}${d.ex?`<div class="ex">${esc(d.ex)}</div>`:""}<div class="row" style="margin-top:6px"><button id="rSave">${S.my[(d.w||w).toLowerCase()]?"Saved ✓":"Save to My words"}</button>${from==="local"&&sample?`<button class="ghost" id="rAsk">English meaning</button>`:""}</div></div>`;
  $("rSave").onclick=()=>{const k=(d.w||w).toLowerCase();if(!S.my[k]){S.my[k]={m:d.m||"",vi:d.vi||"",ty:d.ty||"",ex:ctx||d.ex||"",d:today()};log("rw");learn("heart","My words: "+k);react(true,"love")}$("rSave").textContent="Saved ✓"};
  if($("rAsk"))$("rAsk").onclick=()=>ai(true);
 };
 const ai=async force=>{
  if(!sample){pop.innerHTML=`<div class="pop"><b>${esc(w)}</b><p class="muted" style="margin:4px 0 0">This word isn't in the word list. The AI dictionary works when the page is open in Claude.</p></div>`;return}
  const key=w.toLowerCase();
  pop.innerHTML=`<div class="pop"><b>${esc(w)}</b><p class="muted" style="margin:4px 0 0">Looking it up...</p></div>`;
  try{const r=aiCache[key]||await askJSON(`A Vietnamese A1-A2 English learner tapped the word "${w}" in this sentence: "${ctx}". Return ONLY JSON: {"w":"dictionary form of the word","ty":"noun/verb/adjective/adverb/...","m":"a very simple English meaning (max 12 words) for this sentence","vi":"Vietnamese meaning","ex":"one short simple example sentence"}`,{cache:true,modelTier:"quick"});aiCache[key]=r;
   const base=hit||{};draw({w:r.w||w,ty:r.ty,m:r.m,vi:base.vi||r.vi,fam:base.fam,ex:base.ex||r.ex},"ai")}catch(e){if(hit)draw(hit,"local");else pop.innerHTML=`<div class="pop"><b>${esc(w)}</b><p class="muted" style="margin:4px 0 0">I couldn't look it up right now.</p></div>`}
 };
 if(hit)draw(hit,"local");else ai();
 if(innerWidth<760)pop.scrollIntoView({block:"nearest",behavior:"smooth"});
}
$("rText").addEventListener("click",e=>{const s=e.target.closest(".w");if(!s)return;document.querySelectorAll("#rBody .w.sel").forEach(x=>x.classList.remove("sel"));s.classList.add("sel");
 const all=ALLR[ri].x;const w=s.dataset.w;const sent=(all.split(/(?<=[.!?])\s+|\n+/).find(x=>new RegExp("\\b"+w.replace(/[^A-Za-z'-]/g,"")+"\\b").test(x))||"").trim();showWord(w,sent)});
$("rTabs").onclick=e=>{const b=e.target.closest("[data-ri]");if(b){ri=+b.dataset.ri;renderReading()}};
$("rLv").onclick=e=>{const b=e.target.closest("[data-rl]");if(b){rLv=b.dataset.rl;renderReading()}};

/* ===================== listening ===================== */
let lm="dict",di=0,ds=0,dGood=0,dState=[];
const LHELP={dict:"Listen to each sentence and type what you hear. Wrong words are hidden with stars, so try again. Press <kbd>Ctrl</kbd> to replay and <kbd>Enter</kbd> to check.",gap:"Listen to each sentence and type the missing words. Play as many times as you need, then check.",choose:"Listen and choose the sentence you hear. Some words are different, so listen carefully!"};
const LKEY={dict:"di",gap:"lg",choose:"lc"};
const STOP=new Set("the a an and or but to of in on at for with is are was were be been it its this that these those i you he she we they my your his her our their me him us them do does did not have has had will would can could from by as so if than then there here what when where who how very just also".split(" "));
$("lTabs").onclick=e=>{const b=e.target.closest("[data-lm]");if(!b)return;lm=b.dataset.lm;[...$("lTabs").children].forEach(x=>x.classList.toggle("on",x===b));renderListen()};
function renderDList(){
 let last="";const p=LKEY[lm];
 $("dList").innerHTML=DIC.map((d,i)=>{const h=d.c!==last?`<h4>${esc(d.c)}</h4>`:"";last=d.c;const s=S.scores[p+i];return h+`<button class="${i===di?"on":""}" data-di="${i}">${esc(d.t)}${s?`<span class="tick">${s.got}/${s.tot}</span>`:""}</button>`}).join("");
}
function renderListen(){$("lHelp").innerHTML=LHELP[lm];hush();if(lm==="dict")startLesson(di);else if(lm==="gap")gapLesson();else chooseLesson()}
function startLesson(i){di=i;ds=0;dGood=0;dState=DIC[i].s.map(()=>({tries:0,shown:false}));renderDList();renderSentence()}
function renderSentence(){
 const L=DIC[di];
 if(ds>=L.s.length){
  $("dBody").innerHTML=`<h3>${esc(L.t)}: finished!</h3><div class="score"><span>Sentences right without showing the answer</span><b>${dGood}/${L.s.length}</b></div><h3 style="margin-top:16px">Full text</h3>${L.s.map(x=>`<div class="row" style="padding:3px 0;flex-wrap:nowrap">${spBtn(x[0])}<div>${esc(x[0])} <span class="vi">· ${esc(x[1])}</span></div></div>`).join("")}<div class="row" style="margin-top:14px"><button id="dAgain" class="ghost">Do it again</button>${di<DIC.length-1?'<button id="dNextL">Next lesson</button>':""}</div>`;
  setScore("di"+di,dGood,L.s.length);learn("listening","Dictation: "+L.t);renderDList();
  $("dAgain").onclick=()=>startLesson(di);if($("dNextL"))$("dNextL").onclick=()=>startLesson(di+1);
  return;
 }
 const s=L.s[ds];
 $("dBody").innerHTML=`<div class="row" style="justify-content:space-between"><h3 style="margin:0">${esc(L.t)}</h3><span class="muted">Sentence ${ds+1} / ${L.s.length}</span></div><div class="bar"><i style="width:${ds/L.s.length*100}%"></i></div>
 <div class="row" style="margin:12px 0"><button id="dPlay">Play</button><button class="ghost" id="dSlow">Slow</button><button class="ghost" id="dHint">Hint: next word</button><button class="soft" id="dShow">Show answer</button></div>
 <textarea id="dIn" style="min-height:80px" placeholder="Type what you hear..." autocomplete="off" spellcheck="false"></textarea>
 <div class="row" style="margin-top:8px"><button id="dCheck">Check</button><button class="ghost" id="dSkip">Skip</button></div>
 <div class="dic" id="dOut"></div><div id="dVi" class="vi"></div>`;
 const play=r=>say(s[0],r||0.9);
 $("dPlay").onclick=()=>play();$("dSlow").onclick=()=>play(0.65);
 $("dIn").onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();check()}};
 $("dCheck").onclick=()=>check();
 $("dSkip").onclick=()=>{ds++;renderSentence()};
 $("dShow").onclick=()=>{dState[ds].shown=true;finish(false)};
 $("dHint").onclick=()=>{const tw=words(s[0]);const uw=words($("dIn").value);let k=0;while(k<tw.length&&k<uw.length&&norm(uw[k])===norm(tw[k]))k++;if(k<tw.length){$("dIn").value=tw.slice(0,k+1).join(" ")+" ";dState[ds].tries++;$("dIn").focus();check()}};
 setTimeout(()=>{$("dIn").focus()},50);
 if(ds>0)play();
 function check(){
  const tw=words(s[0]),uw=words($("dIn").value);dState[ds].tries++;
  let allOk=true;const html=[];
  tw.forEach((w,k)=>{const u=uw[k];if(norm(w)===""){html.push(esc(w))}else if(u!==undefined&&norm(u)===norm(w)){html.push(`<span class="ok">${esc(w)}</span>`)}else{allOk=false;html.push(`<span class="no">${"*".repeat(Math.max(1,w.replace(/[^A-Za-z0-9']/g,"").length))}</span>`)}});
  if(uw.length>tw.length)allOk=false;
  $("dOut").innerHTML=html.join(" ");
  if(allOk)finish(true);
 }
 function finish(ok){
  $("dOut").innerHTML=`<span class="ok">${esc(s[0])}</span>`;$("dVi").textContent=s[1];
  if(ok&&!dState[ds].shown){dGood++;log("ls")}react(ok&&!dState[ds].shown);
  $("dCheck").textContent="Next sentence";$("dCheck").onclick=()=>{ds++;renderSentence()};
  $("dIn").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();ds++;renderSentence()}};
  ["dHint","dShow","dSkip"].forEach(id=>$(id).disabled=true);
 }
}
function gaps(sent){
 const ws=words(sent);const cand=ws.map((w,i)=>[w.replace(/[^A-Za-z'-]/g,""),i]).filter(x=>x[0].length>=3&&!STOP.has(x[0].toLowerCase())&&!(x[1]>0&&/^[A-Z]/.test(x[0]))&&!/'/.test(x[0]));
 cand.sort((a,b)=>b[0].length-a[0].length);const n=ws.length>=8?2:1;return cand.slice(0,n).map(x=>x[1]).sort((a,b)=>a-b);
}
function gapLesson(){
 renderDList();const L=DIC[di];
 $("dBody").innerHTML=`<div class="row" style="justify-content:space-between"><h3 style="margin:0">${esc(L.t)}</h3><button class="ghost" id="gpAll">Play all</button></div>`+L.s.map((s,i)=>{const g=gaps(s[0]);const ws=words(s[0]);return `<div class="q"><div class="row" style="flex-wrap:nowrap;align-items:flex-start">${spBtn(s[0])}<div style="font-size:18px;line-height:2.1">${ws.map((w,k)=>{if(!g.includes(k))return esc(w);const core=w.replace(/[^A-Za-z'-]/g,"");return esc(w.slice(0,w.indexOf(core)))+`<input type="text" class="gap" data-ans="${esc(core)}" autocomplete="off" spellcheck="false" aria-label="Missing word" style="width:${Math.max(70,core.length*14)}px">`+esc(w.slice(w.indexOf(core)+core.length))}).join(" ")}<div class="vi">${esc(s[1])}</div></div></div></div>`}).join("")+`<div class="row" style="margin-top:12px"><button id="gpCheck">Check</button><button class="ghost" id="gpShow">Show answers</button></div><div id="gpRes"></div>`;
 let playing=false;
 $("gpAll").onclick=async()=>{if(playing){playing=false;hush();$("gpAll").textContent="Play all";return}playing=true;$("gpAll").textContent="Stop";for(const s of L.s){if(!playing)break;await say(s[0],0.9)}playing=false;$("gpAll").textContent="Play all"};
 $("gpCheck").onclick=()=>{let got=0;const ins=[...$("dBody").querySelectorAll("input.gap")];ins.forEach(i=>{const ok=norm(i.value)===norm(i.dataset.ans);i.classList.toggle("ok",ok);i.classList.toggle("no",!ok);if(ok)got++});
  const newly=got-(S.scores["lg"+di]&&S.scores["lg"+di].at===today()?0:0);log("lg",got);react(got===ins.length);setScore("lg"+di,got,ins.length);learn("listening","Gap-fill: "+L.t);renderDList();
  $("gpRes").innerHTML=`<div class="score"><span>Your score</span><b>${got}/${ins.length}</b><span class="muted">${got===ins.length?"Perfect!":"Red boxes are wrong. Listen again and fix them."}</span></div>`};
 $("gpShow").onclick=()=>{$("dBody").querySelectorAll("input.gap").forEach(i=>{if(norm(i.value)!==norm(i.dataset.ans)){i.value=i.dataset.ans;i.classList.add("no")}})};
}
function chooseLesson(){
 renderDList();const L=DIC[di];
 $("dBody").innerHTML=`<h3>${esc(L.t)}</h3><div id="chQ"></div>`;
 quiz($("chQ"),"lc"+di,()=>shuffle(L.s).slice(0,6).map(s=>{
  const ws=words(s[0]);const ok_=(w,i)=>w.length>=3&&!STOP.has(w.toLowerCase())&&/^[a-z-]+$/.test(i===0?w.toLowerCase():w);const pool=L.s.filter(x=>x!==s).flatMap(x=>words(x[0]).map((w,i)=>[w.replace(/[^A-Za-z'-]/g,""),i])).filter(x=>ok_(x[0],x[1])).map(x=>x[0].toLowerCase());
  const idx=ws.map((w,i)=>[w.replace(/[^A-Za-z'-]/g,""),i]).filter(x=>ok_(x[0],x[1]));
  const outs=new Set([s[0]]);let tries=0;
  while(outs.size<3&&tries<30&&idx.length&&pool.length){tries++;const [c,i]=idx[Math.floor(Math.random()*idx.length)];const rep=pool[Math.floor(Math.random()*pool.length)];if(norm(rep)===norm(c))continue;const nw=ws.slice();nw[i]=ws[i].replace(c,/^[A-Z]/.test(c)?rep.charAt(0).toUpperCase()+rep.slice(1):rep.toLowerCase());outs.add(nw.join(" "))}
  const others=L.s.filter(x=>x!==s).map(x=>x[0]);while(outs.size<3&&others.length)outs.add(others.splice(Math.floor(Math.random()*others.length),1)[0]);
  const o=shuffle([...outs]);const it=["",o,o.indexOf(s[0])];it.html=`<button class="ghost" data-say="${esc(s[0])}">Play</button> <button class="ghost" data-say="${esc(s[0])}" data-rate="0.65">Slow</button> <span class="muted">Which sentence do you hear?</span>`;return it}),{m:"lc",nosay:true,done:()=>learn("listening","Choose the sentence: "+L.t)});
}
$("dList").onclick=e=>{const b=e.target.closest("[data-di]");if(b){di=+b.dataset.di;renderListen();if(innerWidth<760)$("dBody").scrollIntoView({block:"start"})}};
document.addEventListener("keydown",e=>{if(e.key==="Control"&&!e.repeat&&lm==="dict"&&$("v-listening").classList.contains("on")){const L=DIC[di];if(L&&L.s[ds])say(L.s[ds][0],0.9)}});

/* ===================== pronunciation ===================== */
let prI=0;
$("prTabs").onclick=e=>{const b=e.target.closest("[data-pt]");if(!b)return;[...$("prTabs").children].forEach(x=>x.classList.toggle("on",x===b));$("prIpa").hidden=b.dataset.pt!=="ipa";$("prPrac").hidden=b.dataset.pt!=="prac"};
function renderIPA(){
 $("ipaBox").innerHTML=`<div id="ipaDet"></div>`+IPA.map((g,gi_)=>`<h3 style="margin-top:14px">${esc(g.g)}</h3><div class="ipa">${g.s.map((s,i)=>`<button data-ipa="${gi_}.${i}"><b>/${esc(s[0])}/</b><span>${esc(s[1])}</span><span style="font-size:12px">${esc(s[2])}</span></button>`).join("")}</div>`).join("");
}
const yt=q=>"https://www.youtube.com/results?search_query="+encodeURIComponent(q);
/* ---- on-page mouth video (animated SVG) ---- */
const MOUTH=W.MOUTH||{},REST={o:.12,w:.2,r:0,cl:0,lb:0,th:0,tu:0,tb:0};
const mP=p=>Object.assign({},REST,p);
function mouthSvg(p){
 const cx=110,cy=150,f=v=>v.toFixed(1);
 const lipT=6+p.r*6, a=40+p.w*16-p.r*20, open=p.cl>.5?0:Math.max(0,(4+p.o*50)*(1-p.cl)*(1-p.lb*.75));
 const ia=Math.max(6,a-lipT*.9), ib=open/2;
 let m=`<ellipse cx="${cx}" cy="${cy}" rx="${f(a)}" ry="${f(ib+lipT)}" fill="#ef7f8f"/><ellipse cx="${cx}" cy="${cy-ib-lipT*.35}" rx="${f(a*.55)}" ry="2" fill="#ffffff" opacity=".35"/>`;
 if(ib>.8){
  m+=`<clipPath id="mclip"><ellipse cx="${cx}" cy="${cy}" rx="${f(ia)}" ry="${f(ib)}"/></clipPath><ellipse cx="${cx}" cy="${cy}" rx="${f(ia)}" ry="${f(ib)}" fill="#5a1f2b"/><g clip-path="url(#mclip)">`;
  m+=`<rect x="${cx-ia}" y="${cy-ib-1}" width="${ia*2}" height="${f(Math.min(9,ib*.8+2))}" fill="#fff" rx="2"/>`;
  if(p.o>.3)m+=`<rect x="${cx-ia}" y="${f(cy+ib-Math.min(6,ib*.4))}" width="${ia*2}" height="8" fill="#fff" rx="2"/>`;
  const ty=cy+ib-(ib*.55)-p.tb*ib*.5;
  m+=`<ellipse cx="${cx}" cy="${f(ty+ib*.6)}" rx="${f(ia*.75)}" ry="${f(ib*.65)}" fill="#e2566c"/>`;
  if(p.tu>.05)m+=`<path d="M${cx-11} ${f(cy+ib)} L${cx-6} ${f(cy-ib+7)} Q${cx} ${f(cy-ib+3)} ${cx+6} ${f(cy-ib+7)} L${cx+11} ${f(cy+ib)}Z" fill="#f06a80" stroke="#c2405a" stroke-width="1" opacity="${f(p.tu)}"/>`;
  if(p.tb>.05)m+=`<ellipse cx="${cx}" cy="${f(cy+ib*.15)}" rx="${f(ia*.85)}" ry="${f(ib*.55)}" fill="#e2566c" opacity="${f(p.tb*.9)}"/>`;
  m+=`</g>`;
 }else if(p.lb<.5){m+=`<path d="M${f(cx-a+4)} ${cy} Q${cx} ${cy+2} ${f(cx+a-4)} ${cy}" stroke="#b9485a" stroke-width="2.5" fill="none" stroke-linecap="round"/>`}
 if(p.lb>.05)m+=`<rect x="${cx-16}" y="${f(cy-lipT-2)}" width="32" height="${f(4+p.lb*6)}" rx="3" fill="#fff" stroke="#e8d9d9" opacity="${f(p.lb)}"/>`;
 if(p.th>.05)m+=`<ellipse cx="${cx}" cy="${cy+1}" rx="13" ry="${f(4+p.th*3)}" fill="#e2566c" opacity="${f(p.th)}"/><rect x="${cx-18}" y="${f(cy-ib-1)}" width="36" height="4" rx="2" fill="#fff" opacity="${f(p.th)}"/>`;
 return `<svg viewBox="0 0 220 210" class="mouthsvg" role="img" aria-label="Mouth shape animation"><circle cx="110" cy="112" r="96" fill="#ffe1c7"/><ellipse cx="72" cy="88" rx="9" ry="11" fill="#3a2a35"/><ellipse cx="148" cy="88" rx="9" ry="11" fill="#3a2a35"/><circle cx="75" cy="84" r="3" fill="#fff"/><circle cx="151" cy="84" r="3" fill="#fff"/><ellipse cx="58" cy="122" rx="12" ry="7" fill="#ffb3b8" opacity=".7"/><ellipse cx="162" cy="122" rx="12" ry="7" fill="#ffb3b8" opacity=".7"/><path d="M106 104 q4 10 8 0" stroke="#e0a98a" stroke-width="3" fill="none" stroke-linecap="round"/><g transform="translate(110 150) scale(1.45) translate(-110 -150)">${m}${p.r>.5?`<path d="M${cx-a-8} ${cy} q-6 -6 -2 -12 M${cx+a+8} ${cy} q6 -6 2 -12" stroke="#d58a7b" stroke-width="2" fill="none" opacity="${f(p.r)}"/>`:""}</g></svg>`;
}
function mDesc(k){const p=mP(k);const lips=p.cl?"closed":p.lb?"top teeth on bottom lip":p.r>.5?"round, pushed forward":p.r>.2?"a little round":p.w>.6?"spread (smile)":"relaxed";const jaw=p.cl||p.lb?"closed":p.o>.7?"wide open":p.o>.4?"half open":"a little open";const tg=p.th?"tip between the teeth":p.tu?"tip up behind the top teeth":p.tb?"back of the tongue up":"down, relaxed";return [["👄 Lips",lips],["🦷 Jaw",jaw],["👅 Tongue",tg]]}
let mvRaf=0;
function playMouth(sym,word,slow){
 const M=MOUTH[sym];if(!M||!$("mvStage"))return;cancelAnimationFrame(mvRaf);
 const seq=[REST,...M.k.map(mP),M.k.length>1?mP(M.k[M.k.length-1]):mP(M.k[0]),REST].map(mP);
 const seg=slow?900:520,loops=3,total=seg*(seq.length-1)*loops,t0=performance.now();
 if(word)say(word,slow?0.55:0.8);
 const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
 const step=now=>{const el=$("mvStage");if(!el)return;let t=Math.min(total,now-t0);const lt=t%(seg*(seq.length-1)),i=Math.min(seq.length-2,Math.floor(lt/seg)),u=ease((lt-i*seg)/seg),A=seq[i],B=seq[i+1],P={};for(const key in REST)P[key]=A[key]+(B[key]-A[key])*u;
  el.innerHTML=mouthSvg(t>=total?mP(M.k[M.k.length-1]):P);$("mvBar").style.width=(t/total*100)+"%";if(t<total)mvRaf=requestAnimationFrame(step)};
 mvRaf=requestAnimationFrame(step);
}
function mouthBlock(s){const M=MOUTH[s[0]];if(!M)return "";
 return `<div class="mv"><div class="mvbox"><div id="mvStage">${mouthSvg(mP(M.k[M.k.length-1]))}</div><div class="mvtrack"><i id="mvBar"></i></div><div class="row" style="justify-content:center"><button data-mv="${esc(s[0])}" data-mw="${esc(s[1])}">▶ Play video</button><button class="ghost" data-mv="${esc(s[0])}" data-mw="${esc(s[1])}" data-slow="1">🐢 Slow</button></div></div>
 <div class="mvinfo"><h4 style="margin:0 0 6px">How to make /${esc(s[0])}/</h4><p style="margin:0 0 8px;line-height:1.5">${esc(M.t)}</p><div class="vi" style="margin-bottom:8px">${esc(M.v)}</div>${mDesc(M.k[0]).map(d=>`<div class="mvrow"><span>${d[0]}</span><b>${esc(d[1])}</b></div>`).join("")}${M.k.length>1?`<p class="muted" style="margin:8px 0 0">This sound moves: watch the mouth change shape.</p>`:""}</div></div>`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-mv]");if(b)playMouth(b.dataset.mv,b.dataset.mw,!!b.dataset.slow)});
$("ipaBox").addEventListener("click",e=>{const b=e.target.closest("[data-ipa]");if(!b)return;const [g,i]=b.dataset.ipa.split(".").map(Number);const s=IPA[g].s[i];document.querySelectorAll("#ipaBox .hot").forEach(x=>x.classList.remove("hot"));b.classList.add("hot");
 log("pt");learn("pron","Sound /"+s[0]+"/ as in "+s[1]);
 $("ipaDet").innerHTML=`<div class="pop pop-in"><div class="row" style="justify-content:space-between"><div><b style="font-size:34px;font-family:'Segoe UI','Noto Sans',system-ui,sans-serif">/${esc(s[0])}/</b> <span style="font-size:20px">as in <b>${esc(s[1])}</b></span></div><div class="row">${spBtn(s[1],0.6)}<button class="ghost" data-say="${esc(s[2].split(" · ").join(", "))}" data-rate="0.75">Examples</button></div></div><p style="margin:6px 0">${esc(s[2])}</p>${mouthBlock(s)}<p class="muted" style="margin:10px 0 6px">More videos from native teachers (opens YouTube):</p><div class="row"><a class="chip" style="text-decoration:none;display:inline-flex;align-items:center;border-radius:999px" href="${yt("BBC Learning English pronunciation /"+s[0]+"/ "+s[1])}" target="_blank" rel="noopener">▶ BBC Learning English video</a><a class="chip" style="text-decoration:none;display:inline-flex;align-items:center;border-radius:999px" href="${yt("Rachel's English how to pronounce /"+s[0]+"/ sound")}" target="_blank" rel="noopener">▶ Rachel's English video</a><a class="chip" style="text-decoration:none;display:inline-flex;align-items:center;border-radius:999px" href="https://youglish.com/pronounce/${encodeURIComponent(s[1])}/english" target="_blank" rel="noopener">▶ YouGlish: hear “${esc(s[1])}”</a><a class="chip" style="text-decoration:none;display:inline-flex;align-items:center;border-radius:999px" href="https://dictionary.cambridge.org/dictionary/english/${encodeURIComponent(s[1])}" target="_blank" rel="noopener">📖 Cambridge: ${esc(s[1])}</a></div></div>`;playMouth(s[0],s[1]+". "+s[2].split(" · ").join(", "));$("ipaDet").scrollIntoView({block:"nearest",behavior:"smooth"});});
function renderPron(){
 $("micNote").textContent=dict?"":"The microphone works in Chrome and in the Claude desktop app. If you don't see the mic button, you can still listen and repeat.";
 $("prChips").innerHTML=PRO.map((p,i)=>`<button class="chip ${i===prI?"on":""}" data-pi="${i}">${esc(p.h.replace(/^Minimal pairs: /,""))}</button>`).join("");
 const p=PRO[prI];const pairs=/^Minimal pairs/.test(p.h);
 const one=(w,j)=>{const t=w.replace(/\s*\(.*\)$/,"");return `<div class="row" style="padding:4px 0;flex-wrap:nowrap">${spBtn(t,0.8)}${dict?`<button class="sp mic" data-pw="${esc(t)}" data-pid="pr${j}" aria-label="Try it">${MIC}</button>`:""}<div><span style="font-size:18px">${esc(w)}</span> <span class="muted" id="pr${j}"></span></div></div>`};
 let rows="";if(pairs){for(let j=0;j<p.w.length;j+=2)rows+=`<div class="g2" style="gap:6px;border-bottom:2px dashed var(--line)">${one(p.w[j],j)}${p.w[j+1]?one(p.w[j+1],j+1):""}</div>`}else rows=p.w.map(one).join("");
 $("prBody").innerHTML=`<h3>${esc(p.h)}</h3><p class="muted">${esc(p.n)}</p>${rows}`;
}
$("prChips").onclick=e=>{const b=e.target.closest("[data-pi]");if(b){prI=+b.dataset.pi;renderPron()}};
$("prBody").addEventListener("click",e=>{
 const b=e.target.closest("[data-pw]");if(!b)return;
 if(b.classList.contains("live")){dict.stop();return}
 const target=b.dataset.pw,out=$(b.dataset.pid);b.classList.add("live");out.textContent="Listening...";
 listen(t=>{out.textContent=t}).then(t=>{b.classList.remove("live");const ok=norm(t).includes(norm(target));log("pt");if(ok){log("pc");learn("pron","Pronunciation: "+PRO[prI].h)}react(ok);out.innerHTML=t?(ok?`<span style="color:var(--ok)">Clear! (${esc(t)})</span>`:`<span style="color:var(--bad)">I heard "${esc(t)}". Try again.</span>`):"I didn't hear anything. Try again."}).catch(err=>{b.classList.remove("live");out.textContent=err&&err.code==="not_granted"?"Microphone permission is off.":"The microphone isn't available."});
});

/* ===================== AI helpers ===================== */
let aiOK=false;
function aiConsent(){if(aiOK||!sample)return;aiOK=true;sample("Reply with the word OK.",{modelTier:"quick",cache:true}).catch(e=>{aiOK=false})}
async function askJSON(prompt,opts){
 try{return await sample.json(prompt,opts)}catch(e){
  if(e&&(e.code==="rate_limited"||e.code==="not_granted"))throw e;
  try{const r=await sample(prompt+"\nAnswer with the JSON object only.",{modelTier:opts.modelTier||"default",cache:!!opts.cache});const t=String(r&&r.text||"");const m=t.match(/\{[\s\S]*\}/);if(m)return JSON.parse(m[0]);if(t.trim())return {reply:t.trim()};}catch(e2){throw e2&&e2.code?e2:e}
  throw e;
 }
}
function aiErr(err){const c=err&&err.code;if(c==="rate_limited")return "The AI is busy. Please wait a minute and try again.";if(c==="not_granted")return "The AI needs your permission. Tap Send again and choose Allow when Claude asks.";return "I couldn't reach the AI right now"+(c||err&&err.message?" ("+(c||String(err.message).slice(0,80))+")":"")+". Please try again."}
function aiMissing(){return 'AI chat and AI feedback work only in the Claude version. <a href="https://claude.ai/artifact/9npaQmp1dBLc9uLYbtdzWo" target="_blank" rel="noopener" style="display:inline-block;margin-top:6px;padding:8px 16px;border-radius:999px;background:#ffd447;color:#3b2f2a;font-weight:800;text-decoration:none">Open Twinkle Study in Claude ↗</a>'}
function bubble(box,who,text){const d=document.createElement("div");d.className="msg "+who;d.textContent=text;box.appendChild(d);box.scrollTop=box.scrollHeight;return d}
function addFix(el,orig,fixed,why){if(!fixed||norm(fixed)===norm(orig))return;const f=document.createElement("span");f.className="fix";f.append("Better: ");const b=document.createElement("b");b.textContent=fixed;f.append(b);if(why){f.append(document.createElement("br"));f.append(why)}el.appendChild(f)}
const viAsk=()=>S.vi?" Also add \"vi\": a short Vietnamese translation of your explanation.":"";

/* ===================== speaking ===================== */
let sLv="",si=0,sHist=[],sBusy=false,sLast="";
function renderSChips(){
 $("sLv").innerHTML=[["","All levels"],...LV.map(l=>[l,l])].map(x=>`<button class="chip ${sLv===x[0]?"on":""}" data-sl="${x[0]}">${x[1]}</button>`).join("");
 $("sScen").innerHTML=SCN.map((s,i)=>[s,i]).filter(x=>!sLv||x[0].l===sLv).map(([s,i])=>`<button class="chip ${i===si?"on":""}" data-si="${i}">${esc(s.t)} ${lvB(s.l)}</button>`).join("");
}
function renderScen(){
 renderSChips();
 $("sChat").innerHTML="";sHist=[{role:"assistant",content:SCN[si].o}];$("sFeedback").innerHTML="";
 bubble($("sChat"),"ai",SCN[si].o);sLast=SCN[si].o;
 $("sMic").innerHTML=MIC;$("sMic").disabled=!dict;
 $("sNote").innerHTML=dict?(sample?"":aiMissing()):"The microphone works in Chrome and in the Claude desktop app. You can type your answer instead.";
}
$("sLv").onclick=e=>{const b=e.target.closest("[data-sl]");if(b){sLv=b.dataset.sl;const f=SCN.findIndex(s=>!sLv||s.l===sLv);if(f>=0&&sLv&&SCN[si].l!==sLv){si=f;renderScen()}else renderSChips()}};
$("sScen").onclick=e=>{const b=e.target.closest("[data-si]");if(b){si=+b.dataset.si;renderScen();say(SCN[si].o,0.9,"airy")}};
$("sRepeat").onclick=()=>say(sLast,0.9,"airy");$("sSlow").onclick=()=>say(sLast,0.7,"airy");
async function sSend(){
 const text=$("sIn").value.trim();if(!text||sBusy)return;
 if(!sample){$("sNote").innerHTML=aiMissing();return}
 sBusy=true;$("sIn").value="";const me=bubble($("sChat"),"me",text);sHist.push({role:"user",content:text});
 const box=bubble($("sChat"),"ai","...");$("sState").textContent="Emma is thinking...";let spoken="";
 const sc=SCN[si];
 const prompt=`You are Emma, a warm, patient native English speaker and the learner's colleague. The learner is a Vietnamese office worker (level about ${sc.l}) practising SPEAKING. Their words come from speech-to-text, so ignore punctuation and capital letters; if a word looks strange, it may be a pronunciation problem: mention it in "pron".
Situation: ${sc.d}. Use language that fits level ${sc.l}${/^B/.test(sc.l)?" (you can use richer vocabulary and follow-up questions)":" (very simple words, short sentences)"}.
Conversation so far:
${sHist.map(m=>(m.role==="user"?"Learner: ":"Emma: ")+m.content).join("\n")}
Reply ONLY with JSON: {"reply":"...","better":"...","why":"...","pron":""${S.vi?',"vi":"..."':""}}
- reply: what Emma says next, natural and friendly, 1-3 short sentences, ending with a question that keeps the conversation going.
- better: a more natural, correct way to say the learner's LAST message (same meaning). If it was already good, repeat it exactly.
- why: one short, simple English sentence explaining the main correction, or "" if none.
- pron: if a word was probably mispronounced (strange or wrong word in the text), name the word and give a simple tip; else "".${viAsk()}`;
 try{
  const r=await askJSON(prompt,{cache:false,modelTier:"quick"});
  const reply=String(r&&r.reply||"Sorry, could you say that again?");
  box.textContent=reply;sLast=reply;
  addFix(me,text,r.better,[r.why,r.pron,S.vi&&r.vi?r.vi:""].filter(Boolean).join(" "));
  sHist.push({role:"assistant",content:reply});S.chats++;log("st");learn("speaking","Speaking: "+sc.t);
  spoken=reply;
 }catch(err){box.textContent=aiErr(err)}
 if(spoken){$("sState").textContent="Emma is speaking...";try{await say(spoken,0.9,"airy")}catch(e){}}
 $("sState").textContent="Tap to speak";sBusy=false;$("sChat").scrollTop=$("sChat").scrollHeight;
}
$("sSend").onclick=()=>{aiOK=true;sSend()};$("sIn").onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sSend()}};
$("sMic").onclick=()=>{
 aiConsent();const b=$("sMic");if(b.classList.contains("live")){dict.stop();return}
 hush();
 b.classList.add("live");$("sState").textContent="Listening... tap again when you finish";
 listen(t=>{$("sIn").value=t}).then(t=>{b.classList.remove("live");$("sState").textContent="Tap to speak";if(t)sSend()}).catch(err=>{b.classList.remove("live");$("sState").textContent="Tap to speak";$("sNote").textContent=err&&err.code==="not_granted"?"Microphone permission is off. You can type instead.":"The microphone isn't available. You can type instead."});
};
$("sReport").onclick=async()=>{
 const said=sHist.filter(m=>m.role==="user");
 if(said.length<2){$("sFeedback").innerHTML=`<p class="muted">Say at least two things to Emma first.</p>`;return}
 if(!sample){$("sFeedback").innerHTML=aiMissing();return}
 $("sFeedback").innerHTML=`<p class="muted">Making your feedback...</p>`;
 const prompt=`You are an English speaking coach. A Vietnamese learner (level about ${SCN[si].l}) had this conversation (their part came from speech-to-text):
${sHist.map(m=>(m.role==="user"?"Learner: ":"Emma: ")+m.content).join("\n")}
Return ONLY JSON: {"fluency":0-10,"grammar":0-10,"vocabulary":0-10,"good":"one short sentence of praise","tips":["up to 3 short, practical tips"],"phrases":["3 useful phrases for this situation"]${S.vi?',"vi":"one-sentence Vietnamese summary"':""}}. Be fair and encouraging, and use simple English.`;
 try{
  const r=await askJSON(prompt,{cache:false,modelTier:"default"});
  const f=Math.round(((+r.fluency||0)+(+r.grammar||0)+(+r.vocabulary||0))/3*10)/10;
  const el=$("sFeedback");el.innerHTML="";
  const h=document.createElement("div");h.className="score";h.innerHTML=`<span>Speaking score</span><b></b>`;h.querySelector("b").textContent=f+"/10";el.appendChild(h);
  const p=document.createElement("p");p.style.marginTop="10px";p.textContent=`Fluency ${r.fluency}/10 · Grammar ${r.grammar}/10 · Vocabulary ${r.vocabulary}/10. ${r.good||""}`;el.appendChild(p);
  const add=(title,arr)=>{if(!Array.isArray(arr)||!arr.length)return;const t=document.createElement("h3");t.textContent=title;el.appendChild(t);arr.forEach(x=>{const d=document.createElement("div");d.className="form";d.textContent=String(x);el.appendChild(d)})};
  add("Tips",r.tips);add("Useful phrases",r.phrases);
  if(S.vi&&r.vi){const v=document.createElement("p");v.className="vi";v.textContent=r.vi;el.appendChild(v)}
  const old=S.scores.speak;const n=(old?old.n||1:0)+1;const sum=(old?old.sum||old.got:0)+f;S.scores.speak={got:Math.round(sum/n*10)/10,tot:10,pct:Math.round(sum/n*10),n,sum,at:today()};learn("speaking",`Speaking feedback: ${f}/10 (${SCN[si].t})`);award("speak",f*10,"speak");react(f>=6);
 }catch(err){$("sFeedback").textContent=aiErr(err)}
};

/* ===================== writing practice ===================== */
let wi=0,wT=null,wLeft=0;
$("wTabs").onclick=e=>{const b=e.target.closest("[data-wtab]");if(!b)return;[...$("wTabs").children].forEach(x=>x.classList.toggle("on",x===b));const t=b.dataset.wtab;$("wTest").hidden=t!=="test";$("wChat").hidden=t!=="chat";$("wPic").hidden=t!=="pic";$("wTr").hidden=t!=="tr"};
function renderWList(){let last="";$("wList").innerHTML=WRI.map((w,i)=>{const h=w.k!==last?`<h4>${esc(w.k)}</h4>`:"";last=w.k;return h+`<button class="${i===wi?"on":""}" data-wi="${i}">${esc(w.t)}</button>`}).join("")}
const YC=["#f0a500","#5f8fd6","#d94f7c"];
function chartHtml(w){const mx=Math.max(...w.chart.flatMap(r=>r[1]));return `<div class="chartbox"><div class="legend" style="margin:0 0 6px">${w.cl.map((c,i)=>`<i style="background:${YC[i]}"></i> ${esc(c)}`).join(" &nbsp;")}</div>${w.chart.map(r=>`<div class="cr"><span>${esc(r[0])}</span><div class="cb">${r[1].map((v,i)=>`<i style="width:${v/mx*100}%;background:${YC[i]}" title="${esc(w.cl[i])}: ${v}%"></i>`).join("")}</div></div>`).join("")}<div class="muted">Values (%): ${w.chart.map(r=>esc(r[0])+" "+r[1].join(" / ")).join(" · ")}</div></div>`}
function renderW(){
 renderWList();const w=WRI[wi];
 $("wPrompt").innerHTML=`<span class="lvl">${esc(w.k)}</span><h3 style="margin-top:8px">${esc(w.t)}</h3>${w.x&&w.x!=="Any"?`<p class="muted" style="margin:0 0 6px">Exam style: <b>${esc(w.x)}</b></p>`:""}<p style="margin:0">${esc(w.p)}</p>${w.chart?chartHtml(w):""}${w.time?`<p class="muted" style="margin:6px 0 0">Suggested time: ${w.time} minutes${w.m?` · at least ${w.m} words`:""}</p>`:""}`;
 clearInterval(wT);wT=null;$("wTimer").textContent=w.time?w.time+":00":"";$("wStart").hidden=!w.time;$("wStart").textContent="Start timer";$("wResult").innerHTML="";count();
}
function count(){const n=words($("wIn").value).length;const m=WRI[wi].m;$("wCount").textContent=n+" words"+(m?` (aim for ${m}${m>=150?"+":""})`:"")}
$("wIn").oninput=count;
$("wList").onclick=e=>{const b=e.target.closest("[data-wi]");if(b){wi=+b.dataset.wi;renderW();if(innerWidth<760)$("wPrompt").scrollIntoView({block:"start"})}};
$("wStart").onclick=()=>{if(wT){clearInterval(wT);wT=null;$("wStart").textContent="Start timer";return}wLeft=WRI[wi].time*60;$("wStart").textContent="Stop timer";wT=setInterval(()=>{wLeft--;$("wTimer").textContent=Math.floor(Math.max(0,wLeft)/60)+":"+pad(Math.max(0,wLeft)%60);if(wLeft<=0){clearInterval(wT);wT=null;$("wTimer").textContent="Time's up!";$("wStart").textContent="Start timer"}},1000)};
$("wSend").onclick=async()=>{
 const text=$("wIn").value.trim();if(!text)return;
 if(!sample){$("aiNote").innerHTML=aiMissing();return}
 const w=WRI[wi];const toeic=/TOEIC/.test(w.x||"");
 $("wSend").disabled=true;$("wResult").innerHTML=`<p class="muted">Scoring your writing...</p>`;
 const task=`Task: ${w.p}${w.chart?"\nChart data (%): "+w.chart.map(r=>r[0]+": "+w.cl.map((c,i)=>c+" "+r[1][i]).join(", ")).join("; "):""}`;
 const prompt=`You are a kind English teacher for a Vietnamese office worker (beginner to intermediate).${toeic?` This is ${w.x} practice: judge it like the TOEIC Writing test (grammar, relevance to the task${/Q1/.test(w.x)?", using both given words":""}, quality and variety of sentences, organisation).`:""}
${task}
Learner's text:
"""${text}"""
Return ONLY JSON: {"score":0-10,"comment":"1-2 short, kind sentences","errors":[{"wrong":"...","right":"...","why":"short simple explanation"}],"better":"a natural improved version, simple words, same meaning","next":"one thing to practise next"${S.vi?',"vi":"a short Vietnamese summary of the feedback"':""}}
Score fairly for task completion, grammar, vocabulary and a polite work tone. Give up to 6 errors.`;
 try{
  const r=await askJSON(prompt,{cache:false,modelTier:"default"});
  const el=$("wResult");el.innerHTML="";
  const sc=document.createElement("div");sc.className="score";
  const val=Math.max(0,Math.min(10,Math.round(Number(r.score)||0)));
  sc.innerHTML=`<span>Score</span><b></b>`;sc.querySelector("b").textContent=val+"/10";el.appendChild(sc);
  const P=(t,cls)=>{const p=document.createElement("p");if(cls)p.className=cls;p.textContent=t;el.appendChild(p);return p};
  const H=t=>{const h=document.createElement("h3");h.style.marginTop="14px";h.textContent=t;el.appendChild(h)};
  if(r.comment)P(r.comment).style.marginTop="10px";
  if(Array.isArray(r.criteria)){H("Criteria");r.criteria.forEach(c=>{const d=document.createElement("div");d.className="form";d.textContent=`${c.name}: ${c.band} · ${c.comment||""}`;el.appendChild(d)})}
  if(Array.isArray(r.errors)&&r.errors.length){H("Corrections");r.errors.forEach(x=>{const d=document.createElement("div");d.className="form";const s1=document.createElement("s");s1.style.color="var(--bad)";s1.textContent=x.wrong;const b=document.createElement("b");b.style.color="var(--ok)";b.textContent=" → "+x.right;d.append(s1,b);if(x.why){const m=document.createElement("div");m.className="muted";m.textContent=x.why;d.appendChild(m)}el.appendChild(d)})}
  if(r.better){H("Improved version");const p=P(r.better);p.style.whiteSpace="pre-wrap";const row=document.createElement("div");row.className="row";row.innerHTML=spBtn(String(r.better).slice(0,1500),0.9);el.appendChild(row)}
  if(r.next)P("Next step: "+r.next,"muted");
  if(S.vi&&r.vi)P(r.vi,"vi");
  const ten=val;const old=S.scores.write;const n=(old?old.n||1:0)+1;const sum=(old?old.sum||old.got:0)+ten;S.scores.write={got:Math.round(sum/n*10)/10,tot:10,pct:Math.round(sum/n*10),n,sum,at:today()};S.chats++;log("wp");learn("writing",`Writing: ${w.t} (${val}/10)`);award("write",ten*10,"write");react(ten>=6);
 }catch(err){$("wResult").textContent=aiErr(err)}
 $("wSend").disabled=false;
};


/* ===================== writing: picture sentences + VI→EN ===================== */
const WPI=(W.WPICS||[]).map(p=>({k:"pic",...p})).concat(SCE.map((s,i)=>({k:"scene",sc:i,t:s.t})));
let wpi=0,tri=0,trj=0;
WPI.forEach((p,i)=>NAMES["wp"+i]="Picture writing "+(i+1));
async function aiWrite(el,task,ans,model){
 if(!sample){el.insertAdjacentHTML("beforeend",`<p class="muted">${aiMissing()}</p>`);return null}
 el.insertAdjacentHTML("beforeend",`<p class="muted" data-wait>Checking...</p>`);
 try{const r=await askJSON(`You are a TOEIC Writing teacher for a Vietnamese learner aiming for TOEIC 800+. Be accurate and kind.
Task: ${task}
${model?"A good sample answer (other correct answers are fine too): "+model+"\n":""}Learner's answer:
"""${ans}"""
Return ONLY JSON: {"score":0-10,"comment":"one or two short sentences in simple English","errors":[{"wrong":"exact words from the answer","right":"correction","why":"short reason"${S.vi?',"vi":"lý do bằng tiếng Việt"':""}}],"better":"the learner's answer corrected and made natural, same idea"${S.vi?',"vi":"short Vietnamese summary"':""}}
Score: 10 = correct, natural and fully does the task; take off points for grammar, word choice, spelling, missing required words or meaning that does not match. Up to 5 errors.`,{cache:false,modelTier:"default"});
  el.querySelector("[data-wait]")?.remove();
  const v=Math.max(0,Math.min(10,Math.round(Number(r.score)||0)));
  const d=document.createElement("div");d.innerHTML=`<div class="score"><span>Score</span><b>${v}/10</b></div>`;
  const P=(t,c)=>{const p=document.createElement("p");if(c)p.className=c;p.textContent=t;d.appendChild(p)};
  if(r.comment)P(r.comment);
  (r.errors||[]).forEach(x=>{const f=document.createElement("div");f.className="form";const s1=document.createElement("s");s1.style.color="var(--bad)";s1.textContent=x.wrong||"";const b=document.createElement("b");b.style.color="var(--ok)";b.textContent=" → "+(x.right||"");f.append(s1,b);if(x.why){const m=document.createElement("div");m.className="muted";m.textContent=x.why+(S.vi&&x.vi?" · "+x.vi:"");f.appendChild(m)}d.appendChild(f)});
  if(r.better){const p=document.createElement("p");p.innerHTML="<b>Corrected:</b> ";p.append(r.better);d.appendChild(p)}
  if(S.vi&&r.vi)P(r.vi,"vi");
  el.appendChild(d);return v;
 }catch(err){el.querySelector("[data-wait]")?.remove();el.insertAdjacentHTML("beforeend",`<p class="muted">${esc(aiErr(err))}</p>`);return null}
}
function renderWPic(){
 $("wpList").innerHTML=WPI.map((p,i)=>`<button class="chip ${i===wpi?"on":""}" data-wpi="${i}">${p.k==="scene"?"Scene: "+esc(p.t):i+1}${S.scores["wp"+i]?" ✓":""}</button>`).join("");
 const p=WPI[wpi];
 const scene=p.k==="scene";const s=scene?SCE[p.sc]:null;
 $("wpCard").innerHTML=`<span class="lvl">${scene?"Describe the picture · 3–5 sentences":"Write ONE sentence · use both words"}</span>
 ${scene?`<div class="wscene" style="margin-top:10px"><svg viewBox="0 0 800 500" role="img" aria-label="${esc(s.t)}">${s.svg}</svg></div><p class="muted">Useful words: ${s.items.slice(0,8).map(x=>esc(x[0])).join(", ")}</p>`:`${picBig(p.pic)}<p>Words: <b>${esc(p.w[0])}</b> · <b>${esc(p.w[1])}</b> <span class="muted">(you can change the form: talk → talking)</span></p>`}
 <textarea id="wpIn" style="min-height:${scene?150:80}px" placeholder="Write here..."></textarea>
 <div class="row"><button id="wpCheck">Check</button><button class="ghost" id="wpNext">Next picture</button></div><div id="wpRes"></div>
 ${scene?"":`<details class="model"><summary>Sample answer</summary><p>${esc(p.m)} ${spBtn(p.m)}</p><p class="vi">${esc(p.vi)}</p></details>`}`;
 $("wpNext").onclick=()=>{wpi=(wpi+1)%WPI.length;renderWPic()};
 $("wpCheck").onclick=async()=>{const a=$("wpIn").value.trim();const el=$("wpRes");el.innerHTML="";if(!a){el.innerHTML=`<p class="muted">Write your answer first.</p>`;return}
  if(!scene){const n=norm(a).split(" ");const ok=p.w.map(w=>{const ws=norm(w).split(" ");return ws.every(x=>n.some(y=>y.startsWith(x.slice(0,Math.max(3,x.length-1)))))});el.innerHTML=`<div class="form">${p.w.map((w,i)=>`${ok[i]?"✓":"✗"} ${esc(w)}`).join(" · ")}</div>`}
  $("wpCheck").disabled=true;log("wp");
  const v=await aiWrite(el,scene?`Describe this picture of ${s.t.toLowerCase()} in 3–5 sentences. It shows: ${s.items.map(x=>x[0]).join(", ")}.`:`Write ONE sentence about a picture showing ${p.pic.join(" ")} (${p.m.replace(/\.$/,"")}), using the words "${p.w[0]}" and "${p.w[1]}".`,a,scene?"":p.m);
  if(v!=null)setScore("wp"+wpi,v,10);$("wpCheck").disabled=false};
}
$("wpList").onclick=e=>{const b=e.target.closest("[data-wpi]");if(b){wpi=+b.dataset.wpi;renderWPic()}};
const TRS=[...DIC.map((d,i)=>({t:"Listening lesson: "+d.t,s:d.s,src:"di",i})),...EVR.map((u,i)=>({t:"Everyday: "+u.t,s:u.p,src:"ev",i}))].filter(x=>x.s&&x.s.length&&x.s[0][1]);
TRS.forEach((x,i)=>NAMES["tr"+i]="Translate: "+x.t);
$("trSet").innerHTML=TRS.map((x,i)=>`<option value="${i}">${esc(x.t)}${S.scores["tr"+i]?" ✓":""}</option>`).join("");
$("trSet").onchange=e=>{tri=+e.target.value;trj=0;renderTr()};
let trTot=0,trN=0;
function renderTr(){
 const L=TRS[tri];const s=L.s[trj];if(trj===0){trTot=0;trN=0}
 $("trSet").value=tri;
 $("trCard").innerHTML=`<div class="row" style="justify-content:space-between"><span class="lvl">Sentence ${trj+1} of ${L.s.length}</span><span class="muted">${trN?`Average so far: ${Math.round(trTot/trN*10)/10}/10`:""}</span></div>
 <p class="trvi">${esc(s[1])}</p>
 <textarea id="trIn" style="min-height:70px" placeholder="Write it in English..."></textarea>
 <div class="row"><button id="trCheck">Check</button><button class="ghost" id="trNext">${trj+1<L.s.length?"Next sentence":"Finish lesson"}</button></div><div id="trRes"></div>`;
 $("trNext").onclick=()=>{if(trj+1<L.s.length){trj++;renderTr()}else{if(trN)setScore("tr"+tri,Math.round(trTot),trN*10);trj=0;tri=(tri+1)%TRS.length;renderTr()}};
 $("trCheck").onclick=async()=>{const a=$("trIn").value.trim();const el=$("trRes");el.innerHTML="";if(!a){el.innerHTML=`<p class="muted">Write your answer first.</p>`;return}
  $("trCheck").disabled=true;log("wp");
  let v=null;
  if(sample)v=await aiWrite(el,`Translate this Vietnamese sentence into natural English: "${s[1]}"`,a,s[0]);
  if(v==null){const R=norm(s[0]).split(" "),A=new Set(norm(a).split(" "));v=Math.round(R.filter(x=>A.has(x)).length/R.length*10);el.insertAdjacentHTML("afterbegin",`<div class="score"><span>Words that match the sample</span><b>${v}/10</b></div>`)}
  trTot+=v;trN++;
  el.insertAdjacentHTML("beforeend",`<div class="form" style="font-weight:400">Sample: <b>${esc(s[0])}</b> ${spBtn(s[0])}</div>`);
  $("trCheck").disabled=false;$("trCheck").hidden=true;
  $("trCard").querySelector(".muted:not(#trRes .muted)").textContent=`Average so far: ${Math.round(trTot/trN*10)/10}/10`;
 };
}

/* ===================== writing chat ===================== */
const CTOP=["Anything","My workday","A problem at work","Talking to a client","My weekend","My goals","Social media","Asking for feedback","Planning a project","Job interview"];
let cti=0,cHist=[],cBusy=false;
function renderChatTopics(){$("cTopics").innerHTML=CTOP.map((t,i)=>`<button class="chip ${i===cti?"on":""}" data-cti="${i}">${esc(t)}</button>`).join("")}
function resetChat(){$("cChat").innerHTML="";const o=cti===0?"Hi! I'm Alex. What's on your mind today? We can talk about anything, work or life.":`Hi! I'm Alex. Let's talk about "${CTOP[cti].toLowerCase()}". Tell me something about it!`;cHist=[{role:"assistant",content:o}];bubble($("cChat"),"ai",o)}
$("cTopics").onclick=e=>{const b=e.target.closest("[data-cti]");if(b){cti=+b.dataset.cti;renderChatTopics();resetChat()}};
async function cSend(){
 const text=$("cIn").value.trim();if(!text||cBusy)return;
 if(!sample){$("aiNote").innerHTML=aiMissing();return}
 cBusy=true;$("cIn").value="";const me=bubble($("cChat"),"me",text);cHist.push({role:"user",content:text});
 const box=bubble($("cChat"),"ai","...");
 const prompt=`You are Alex, a friendly English-speaking colleague chatting by text with a Vietnamese office worker (beginner to intermediate) who wants to practise writing. Topic: ${CTOP[cti]} (mostly work-related conversation is welcome).
Chat so far:
${cHist.slice(-12).map(m=>(m.role==="user"?"Learner: ":"Alex: ")+m.content).join("\n")}
Return ONLY JSON: {"reply":"your next message: natural, friendly, 1-3 sentences, simple words, usually ending with a question","better":"the learner's LAST message rewritten correctly and naturally (repeat it exactly if already good)","why":"one short simple sentence about the main correction, or \\"\\""${S.vi?',"vi":"short Vietnamese translation of why"':""}}`;
 try{
  const r=await askJSON(prompt,{cache:false,modelTier:"quick"});
  const reply=String(r&&r.reply||"Sorry, can you say that another way?");
  box.textContent=reply;addFix(me,text,r.better,[r.why,S.vi&&r.vi?r.vi:""].filter(Boolean).join(" "));
  cHist.push({role:"assistant",content:reply});S.chats++;log("wc");learn("writing","Chat with Alex: "+CTOP[cti]);
 }catch(err){box.textContent=aiErr(err)}
 cBusy=false;$("cChat").scrollTop=$("cChat").scrollHeight;
}
$("cSend").onclick=cSend;$("cIn").onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();cSend()}};

/* ===================== tests ===================== */
const TSK=[["vocab","Vocabulary",1],["grammar","Grammar",1],["colloc","Collocations",0],["listen","Listening",0],["reading","Reading",1],["weekly","Weekly test",0]];
let tk="weekly",tLv="A1";
function renderTestChips(){
 $("tSkill").innerHTML=TSK.map(t=>`<button class="${t[0]===tk?"on":""}" data-tk="${t[0]}">${esc(t[1])}</button>`).join("");
 const hasLv=TSK.find(t=>t[0]===tk)[2];$("tLv").hidden=!hasLv;
 $("tLv").innerHTML=LV.map(l=>`<button class="chip ${l===tLv?"on":""}" data-tl="${l}">${l}</button>`).join("");
 const k="t_"+tk+(hasLv?tLv:"");const s=S.scores[k];$("tInfo").textContent=s?`Best: ${s.got}/${s.tot}`:"";
}
const allWords=()=>TOP.flatMap(t=>t.w).filter(w=>!w[0].includes(" "));
function tVocab(lv,n){const L=allWords().filter(w=>!lv||w[4]===lv);return shuffle(L).slice(0,n).map(w=>vocabItem(w,L))}
function tGram(lv,n){return shuffle(ALLG.filter(g=>!lv||g.lv===lv).flatMap(g=>g.q)).slice(0,n).map(q=>[q[0],q[1],q[2]])}
function tColl(n){const heads=[...new Set(COL.flatMap(c=>c.h.split(" / ")))];return shuffle(COL.flatMap((c,ci_)=>c.c.map((x,j)=>[x,c.h,(CEN[ci_]||[])[j]]))).slice(0,n).map(([x,h,en])=>{const ws=x[0].split(" ");const hs=h.split(" / ");let idx=ws.findIndex(w=>hs.includes(w.toLowerCase()));if(idx<0)idx=0;const ans=ws[idx];const [o,a]=opts3(ans,heads.filter(z=>!hs.includes(z)));const it=["",o,a];it.html=`<b>${esc(ws.map((w,i)=>i===idx?"_____":w).join(" "))}</b>${en?` <span class="en">· ${esc(en)}</span>`:""}`;return it})}
function tListen(n){return shuffle(DIC.flatMap(L=>L.s.map(s=>[s,L]))).slice(0,n).map(([s,L])=>{const others=shuffle(L.s.filter(x=>x!==s)).slice(0,2).map(x=>x[0]);const o=shuffle([s[0],...others]);const it=["",o,o.indexOf(s[0])];it.html=`<button class="ghost" data-say="${esc(s[0])}">Play</button> <span class="muted">Which sentence do you hear?</span>`;return it})}
function startTest(){
 const hasLv=TSK.find(t=>t[0]===tk)[2];const lv=hasLv?tLv:"";const key="t_"+tk+lv;
 const done=(got,tot)=>{S.tests.push({d:today(),k:tk,lv,got,tot});if(S.tests.length>200)S.tests.shift();learn("test",`${TNAME[tk]}${lv?" "+lv:""}: ${got}/${tot}`);save();renderTestChips()};
 const o={m:"tq",nosay:true,done};
 if(tk==="reading"){
  const L=ALLR.map((r,i)=>[r,i]).filter(x=>x[0].l===lv);const pick=L.length?L[Math.floor(Math.random()*L.length)]:[ALLR[0],0];const r=pick[0];
  $("tBody").innerHTML=`<h3>${esc(r.t)} ${lvB(r.l)}</h3><p style="white-space:pre-wrap">${esc(r.x)}</p><div id="tq"></div>`;
  quiz($("tq"),key,()=>r.q.map(q=>[q[0],q[1],q[2]]),o);return;
 }
 const make=()=>tk==="vocab"?tVocab(lv,10):tk==="grammar"?tGram(lv,10):tk==="colloc"?tColl(10):tk==="listen"?tListen(8):shuffle([...tVocab("",6),...tGram("",6),...tColl(4),...tListen(4)]);
 quiz($("tBody"),key,make,o);
}
$("tSkill").onclick=e=>{const b=e.target.closest("[data-tk]");if(b){tk=b.dataset.tk;renderTestChips();startTest()}};
$("tLv").onclick=e=>{const b=e.target.closest("[data-tl]");if(b){tLv=b.dataset.tl;renderTestChips();startTest()}};
$("tNew").onclick=startTest;

/* ===================== TOEIC practice ===================== */
const TOE=W.TOEIC||[];
let tsI=0,tsM="L",tsP=1,tsTimer=null;
const LTR="ABCD";
const PARTS={1:"Part 1 · Photographs",2:"Part 2 · Question–response",3:"Part 3 · Conversations",4:"Part 4 · Talks",5:"Part 5 · Incomplete sentences",6:"Part 6 · Text completion",7:"Part 7 · Reading passages"};
const PHELP={1:"Look at the picture. Tap Play and listen to four sentences. Choose the one that best describes the picture.",2:"Tap Play. You hear a question and three answers. Choose the best answer.",3:"Read the questions first. Then tap Play and listen to the conversation.",4:"Read the questions first. Then tap Play and listen to the talk.",5:"Choose the word that best completes the sentence.",6:"Read the text. Choose the best answer for each blank. One blank needs a whole sentence.",7:"Read the text and answer the questions."};
TOE.forEach((t,i)=>{for(let q=0;q<2;q++)NAMES["tsS"+i+"_"+q]="TOEIC "+t.t+": read aloud "+(q+1);for(let p=1;p<=7;p++)NAMES["ts"+i+"p"+p]="TOEIC "+t.t+": "+PARTS[p];NAMES["ts"+i+"full"]="TOEIC "+t.t+": full L&R test"});
const picBig=a=>`<div class="tpic">${a.map(e=>pic(e,74)).join("")}</div>`;
async function playLines(lines){for(const l of lines){if(!$("v-toeic").classList.contains("on"))return;await say(l,0.9)}}
function tItems(set,p){
 const T=TOE[set];const out=[];
 const lb=o=>o.map((x,j)=>"("+LTR[j]+") "+x);
 if(p===1)T.p1.forEach(q=>{const it=["",lb(q.o),q.a];it.html=`${picBig(q.pic)}<button class="ghost tplay" data-tsay="${esc(JSON.stringify(q.o.map((x,j)=>LTR[j]+". "+x)))}">Play</button>`;it.ls=1;out.push(it)});
 if(p===2)T.p2.forEach(q=>{const it=["",lb(q.o),q.a];it.html=`<button class="ghost tplay" data-tsay="${esc(JSON.stringify([q.q,...q.o.map((x,j)=>LTR[j]+". "+x)]))}">Play</button> <span class="ttx">${esc(q.q)}</span>`;it.ls=1;out.push(it)});
 if(p===3||p===4)(p===3?T.p3:T.p4).forEach((c,ci_)=>{const lines=p===3?c.l.map(x=>x[1]):[c.x];const tr=p===3?c.l.map(x=>`<b>${esc(x[0]==="W"?"Woman":"Man")}:</b> ${esc(x[1])}`).join("<br>"):esc(c.x);
  c.q.forEach((q,j)=>{const it=[q.q,lb(q.o),q.a];it.html=(j===0?`<div class="card" style="margin-bottom:8px"><div class="row"><b>${p===3?"Conversation":esc(c.k)} ${ci_+1}</b><button class="ghost tplay" data-tsay="${esc(JSON.stringify(lines))}">Play</button></div><details><summary class="muted">Show the script</summary><p>${tr}</p></details></div>`:"")+esc(q.q);out.push(it)})});
 if(p===5)T.p5.forEach(q=>out.push([q.q,lb(q.o),q.a]));
 if(p===6){const x=T.p6;x.q.forEach((q,j)=>{const it=["",lb(q.o),q.a];it.html=(j===0?`<div class="card tpass"><b>${esc(x.k)}</b><p>${esc(x.x)}</p></div>`:"")+`Blank (${j+1})`;out.push(it)})}
 if(p===7)T.p7.forEach(r=>r.q.forEach((q,j)=>{const it=[q.q,lb(q.o),q.a];it.html=(j===0?`<div class="card tpass"><b>${esc(r.k)}</b><p>${esc(r.x)}</p>${r.x2?`<hr><p>${esc(r.x2)}</p>`:""}</div>`:"")+esc(q.q);out.push(it)}));
 return out;
}
function renderToeic(){
 $("tsSets").innerHTML=TOE.map((t,i)=>`<button class="chip ${i===tsI?"on":""}" data-tsi="${i}">${esc(t.t)}</button>`).join("");
 [...$("tsModes").children].forEach(b=>b.classList.toggle("on",b.dataset.tsm===tsM));
 clearInterval(tsTimer);tsTimer=null;hush();
 const box=$("tsBody");
 if(tsM==="L"||tsM==="R"){
  const ps=tsM==="L"?[1,2,3,4]:[5,6,7];if(!ps.includes(tsP))tsP=ps[0];
  box.innerHTML=`<div class="chips">${ps.map(p=>{const s=S.scores["ts"+tsI+"p"+p];return `<button class="chip ${p===tsP?"on":""}" data-tsp="${p}">${PARTS[p]}${s?" ✓ "+s.got+"/"+s.tot:""}</button>`}).join("")}</div>
  <div class="card"><h3>${PARTS[tsP]}</h3><p class="muted">${PHELP[tsP]}</p>${tsP<=2?`<label class="vt" style="margin-bottom:8px"><input type="checkbox" id="tsShow"> Show answer text (real test: no text)</label>`:""}<div id="tsQuiz" class="${tsP<=2?"hidetx":""}"></div></div>`;
  quiz($("tsQuiz"),"ts"+tsI+"p"+tsP,()=>tItems(tsI,tsP),{m:tsM==="L"?"lc":"rq",nosay:true});
  const sh=$("tsShow");if(sh)sh.onchange=()=>$("tsQuiz").classList.toggle("hidetx",!sh.checked);
 }else if(tsM==="F"){
  box.innerHTML=`<div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Full mini test · ${esc(TOE[tsI].t)}</h3><b class="ttime" id="tsClock">40:00</b></div><p class="muted">All 7 parts, like the real test but shorter (about 45 questions, 40 minutes). Listening first, then Reading. Do not look at the scripts. Your result is a practice percent, not an official TOEIC score.</p><button id="tsGo">Start the test</button><div id="tsQuiz" class="hidetx" style="margin-top:12px"></div></div>`;
  $("tsGo").onclick=()=>{$("tsGo").hidden=true;let left=40*60;const ck=$("tsClock");tsTimer=setInterval(()=>{left--;ck.textContent=Math.floor(Math.max(0,left)/60)+":"+pad(Math.max(0,left)%60);if(left<=0){clearInterval(tsTimer);ck.textContent="Time's up!"}},1000);
   const items=[];for(let p=1;p<=7;p++){const it=tItems(tsI,p);if(it[0])it[0].html=`<h3 class="tph">${PARTS[p]}</h3><p class="muted">${PHELP[p]}</p>`+(it[0].html||esc(it[0][0]));items.push(...it)}
   quiz($("tsQuiz"),"ts"+tsI+"full",()=>items,{m:"tq",nosay:true,done:(g,t)=>{clearInterval(tsTimer);const lis=items.filter(x=>x.ls).length;S.toeic["f"+tsI+"_"+Date.now()]={d:today(),got:g,tot:t};learn("test",`TOEIC ${TOE[tsI].t}: ${g}/${t}`);save()}});
  };
 }else if(tsM==="S")renderTS();else if(tsM==="W")renderTW();else renderTInfo();
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-tsay]");if(b){e.stopPropagation();playLines(JSON.parse(b.dataset.tsay))}});
$("tsSets").onclick=e=>{const b=e.target.closest("[data-tsi]");if(b){tsI=+b.dataset.tsi;renderToeic()}};
$("tsModes").onclick=e=>{const b=e.target.closest("[data-tsm]");if(b){tsM=b.dataset.tsm;tsP=tsM==="R"?5:1;renderToeic()}};
$("tsBody").addEventListener("click",e=>{const b=e.target.closest("[data-tsp]");if(b){tsP=+b.dataset.tsp;renderToeic()}});

function renderTInfo(){
 $("tsBody").innerHTML=`<div class="g2" style="align-items:start"><div class="card"><h3>TOEIC Listening & Reading</h3><p class="muted">About 2 hours · 200 questions · score 10–990</p>
 <table class="tt"><tbody>${[["Part 1","Photographs","6"],["Part 2","Question–response","25"],["Part 3","Conversations","39"],["Part 4","Talks","30"],["Part 5","Incomplete sentences","30"],["Part 6","Text completion","16"],["Part 7","Single and multiple passages","54"]].map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]} questions</td></tr>`).join("")}</tbody></table></div>
 <div class="card"><h3>TOEIC Speaking & Writing</h3><p class="muted">Speaking about 20 minutes (11 tasks) · Writing about 60 minutes (8 tasks)</p>
 <table class="tt"><tbody>${[["S 1–2","Read a text aloud","45s prep · 45s"],["S 3–4","Describe a picture","45s prep · 30s"],["S 5–7","Respond to questions","15–30s"],["S 8–10","Respond using information","15–30s"],["S 11","Express an opinion","45s prep · 60s"],["W 1–5","Write a sentence about a picture","8 min"],["W 6–7","Respond to an email","10 min each"],["W 8","Opinion essay","30 min"]].map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table></div></div>
 <div class="card" style="margin-top:14px"><h3>Free official materials</h3><p class="muted">From ETS, the company that makes the TOEIC test. Open them for more real practice after you finish our 3 sets.</p>
 <ul class="links"><li><a href="https://www.ets.org/toeic/test-takers/practice/" target="_blank" rel="noopener">ETS: TOEIC practice page</a></li><li><a href="https://www.ets.org/content/dam/ets-org/pdfs/toeic/toeic-listening-reading-sample-test.pdf" target="_blank" rel="noopener">Listening & Reading sample test (PDF)</a></li><li><a href="https://www.ets.org/content/dam/ets-org/pdfs/toeic/toeic-speaking-writing-sample-tests.pdf" target="_blank" rel="noopener">Speaking & Writing sample tests (PDF)</a></li><li><a href="https://iigvietnam.com/toeic-test/" target="_blank" rel="noopener">IIG Vietnam: register for the test in Vietnam</a></li><li><a href="https://learnenglish.britishcouncil.org/" target="_blank" rel="noopener">British Council LearnEnglish (free lessons)</a></li><li><a href="https://www.bbc.co.uk/learningenglish/" target="_blank" rel="noopener">BBC Learning English</a></li></ul>
 <p class="muted">All practice questions on this site were written by Twinkle Study for practice. They follow the public test format but are not real ETS questions.</p></div>`;
}

/* --- speaking & writing helpers --- */
function cdown(el,sec,label,end){let left=sec;el.textContent=label+" "+left+"s";const t=setInterval(()=>{left--;el.textContent=label+" "+Math.max(0,left)+"s";if(left<=0){clearInterval(t);end&&end()}},1000);return t}
function selfCheck(list){return `<div class="form" style="font-weight:400"><b>Check yourself:</b><ul style="margin:4px 0 0 18px;padding:0">${list.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`}
async function aiCheck(el,kind,task,ans){
 if(!sample){el.insertAdjacentHTML("beforeend",`<p class="muted">${aiMissing()} Compare with the model answer below.</p>`);return null}
 el.insertAdjacentHTML("beforeend",`<p class="muted" data-wait>Checking with AI...</p>`);
 try{const r=await askJSON(`You are a kind TOEIC ${kind} teacher for a Vietnamese beginner (A1–A2).
Task: ${task}
Learner's answer${kind==="Speaking"?" (speech-to-text transcript, ignore punctuation)":""}:
"""${ans}"""
Return ONLY JSON: {"score":0-10,"comment":"1-2 short kind sentences in simple English","errors":[{"wrong":"...","right":"...","why":"short"}],"better":"an improved answer, simple words, same ideas"${S.vi?',"vi":"short Vietnamese summary"':""}}. Up to 5 errors.`,{cache:false,modelTier:"default"});
  el.querySelector("[data-wait]")?.remove();
  const v=Math.max(0,Math.min(10,Math.round(Number(r.score)||0)));
  const d=document.createElement("div");d.innerHTML=`<div class="score"><span>AI score</span><b>${v}/10</b></div>`;
  const P=t=>{const p=document.createElement("p");p.textContent=t;p.style.whiteSpace="pre-wrap";d.appendChild(p)};
  if(r.comment)P(r.comment);(r.errors||[]).forEach(x=>{const f=document.createElement("div");f.className="form";f.textContent=`${x.wrong} → ${x.right}${x.why?" · "+x.why:""}`;d.appendChild(f)});
  if(r.better){P("Better: "+r.better)}if(S.vi&&r.vi){const p=document.createElement("p");p.className="vi";p.textContent=r.vi;d.appendChild(p)}
  el.appendChild(d);react(v>=6);return v;
 }catch(err){el.querySelector("[data-wait]")?.remove();el.insertAdjacentHTML("beforeend",`<p class="muted">${esc(aiErr(err))}</p>`);return null}
}
const modelBox=(m)=>`<details class="model"><summary>Model answer</summary><p style="white-space:pre-wrap">${esc(m)}</p>${spBtn(m.slice(0,1500),0.9)}</details>`;
function infoBox(t){return `<pre class="tinfo">${esc(t)}</pre>`}

function tsTasks(){
 const s=TOE[tsI].sp;const L=[];
 s.ra.forEach((x,i)=>L.push({n:"Q"+(i+1),k:"Read a text aloud",prep:45,time:45,html:`<p class="tread">${esc(x)}</p>`,task:"Read this text aloud: "+x,read:x,model:x,chk:["I read every word clearly.","I paused at commas and full stops.","My voice went up and down naturally."]}));
 s.pics.forEach((p,i)=>L.push({n:"Q"+(i+3),k:"Describe a picture",prep:45,time:30,html:picBig(p.pic)+`<p class="muted">${esc(p.hint)}</p>`,task:"Describe the picture (it shows: "+p.pic.join(" ")+"). Hint: "+p.hint,model:p.m,chk:["I said where the place is.","I described people and what they are doing.","I used 'There is / There are' and the present continuous (is doing)."]}));
 s.rq.q.forEach((q,i)=>L.push({n:"Q"+(i+5),k:"Respond to questions",prep:3,time:q.t,html:`<p class="muted">${esc(s.rq.ctx)}</p><p><b>${esc(q.q)}</b> ${spBtn(q.q)}</p>`,task:s.rq.ctx+" Question: "+q.q,model:q.m,chk:["I answered the question directly.","I gave one reason or example.","I spoke in full sentences."]}));
 s.ri.q.forEach((q,i)=>L.push({n:"Q"+(i+8),k:"Respond using information",prep:i===0?45:3,time:q.t,html:infoBox(s.ri.info)+`<p class="muted">${esc(s.ri.ctx)}</p><p><b>${esc(q.q)}</b> ${spBtn(q.q)}</p>`,task:"Information: "+s.ri.info+"\nCaller: "+s.ri.ctx+"\nQuestion: "+q.q,model:q.m,chk:["My facts match the schedule.","If the caller was wrong, I corrected him politely.","I gave times and places clearly."]}));
 L.push({n:"Q11",k:"Express an opinion",prep:45,time:60,html:`<p><b>${esc(s.op.q)}</b> ${spBtn(s.op.q)}</p><p class="muted">Use: In my opinion... First,... For example,... Second,... For these reasons,...</p>`,task:s.op.q,model:s.op.m,chk:["I said my opinion in the first sentence.","I gave two reasons.","I gave an example from my life.","I finished with a short conclusion."]});
 return L;
}
let tsq=0;
function renderTS(){
 const L=tsTasks();const t=L[tsq]||L[0];
 $("tsBody").innerHTML=`<div class="chips">${L.map((x,i)=>`<button class="chip ${i===tsq?"on":""}" data-tsq="${i}">${x.n}${S.toeic["s"+tsI+"_"+i]?" ✓":""}</button>`).join("")}</div>
 <div class="card"><span class="lvl">${esc(t.n)} · ${esc(t.k)}</span><p class="muted" style="margin:6px 0">Preparation: ${t.prep>3?t.prep+" seconds":"none"} · Response: ${t.time} seconds</p>${t.html}
 <div class="row" style="margin-top:10px"><button id="tsStart">Start</button><button class="ghost" id="tsMic" hidden>Tap and speak</button><b class="ttime" id="tsCd"></b></div>
 <textarea id="tsAns" placeholder="Your words appear here when you speak. You can also type." style="margin-top:10px;min-height:90px"></textarea>
 <div class="row"><button class="soft" id="tsCheck">Check my answer</button></div><div id="tsRes"></div>${modelBox(t.model)}</div>`;
 let tm=null;
 const speak=()=>{$("tsMic").hidden=false;clearInterval(tm);tm=cdown($("tsCd"),t.time,"Speak:",()=>{$("tsCd").textContent="Time's up!";try{dict&&dict.stop()}catch(e){}})};
 $("tsStart").onclick=()=>{$("tsStart").hidden=true;if(t.prep>3)tm=cdown($("tsCd"),t.prep,"Prepare:",speak);else speak()};
 $("tsMic").onclick=()=>{if(!dict){$("tsRes").innerHTML=`<p class="muted">The microphone is not available here. Speak out loud, then type what you said.</p>`;return}aiConsent();
  if($("tsMic").classList.contains("live")){dict.stop();return}$("tsMic").classList.add("live");$("tsMic").textContent="Listening... tap to stop";
  listen(x=>{$("tsAns").value=x}).catch(()=>{}).finally(()=>{$("tsMic").classList.remove("live");$("tsMic").textContent="Tap and speak"})};
 $("tsCheck").onclick=async()=>{const a=$("tsAns").value.trim();const el=$("tsRes");el.innerHTML="";if(!a){el.innerHTML=`<p class="muted">Speak or type your answer first.</p>`;return}
  if(t.read){const R=norm(t.read).split(" "),A=new Set(norm(a).split(" "));const hit=R.filter(w=>A.has(w)).length;const pc=Math.round(hit/R.length*100);el.innerHTML=`<div class="score"><span>Words read clearly</span><b>${pc}%</b></div>`;setScore("tsS"+tsI+"_"+tsq,hit,R.length)}
  el.insertAdjacentHTML("beforeend",selfCheck(t.chk));log("st");S.toeic["s"+tsI+"_"+tsq]=today();save();
  if(!t.read)await aiCheck(el,"Speaking",t.task,a);
 };
}
$("tsBody").addEventListener("click",e=>{const b=e.target.closest("[data-tsq]");if(b){tsq=+b.dataset.tsq;renderTS()}const c=e.target.closest("[data-twq]");if(c){twq=+c.dataset.twq;renderTW()}});

function twTasks(){
 const w=TOE[tsI].wr;const L=[];
 w.pics.forEach((p,i)=>L.push({n:"Q"+(i+1),k:"Write a sentence based on a picture",min:8,html:picBig(p.pic)+`<p>Use these two words: <b>${esc(p.w[0])}</b>, <b>${esc(p.w[1])}</b></p><p class="muted">Write ONE sentence. You can change the word form (wait → waiting).</p>`,task:`Write one sentence about a picture (${p.pic.join(" ")}) using the words "${p.w[0]}" and "${p.w[1]}".`,words:p.w,model:p.m,chk:["I used both words.","My sentence describes the picture.","My grammar is correct (capital letter, full stop)."]}));
 w.em.forEach((m,i)=>L.push({n:"Q"+(i+6),k:"Respond to a written request",min:10,html:`<pre class="tinfo">${esc(m.x)}</pre><p><b>${esc(m.task)}</b></p>`,task:"Email: "+m.x+"\nDirections: "+m.task,model:m.m,chk:["I started with a greeting (Dear... / Hi...).","I did every part of the directions.","I ended politely with my name.","My tone is polite."]}));
 L.push({n:"Q8",k:"Write an opinion essay",min:30,html:`<p><b>${esc(w.op.q)}</b></p><p class="muted">Write at least 300 words. Plan: opinion → reason 1 + example → reason 2 + example → conclusion.</p>`,task:w.op.q,model:w.op.m,chk:["My opinion is clear in the first paragraph.","I have two reasons with examples.","I used linking words: First, Second, For example, However, In conclusion.","I wrote about 300 words."]});
 return L;
}
let twq=0;
function renderTW(){
 const L=twTasks();const t=L[twq]||L[0];
 $("tsBody").innerHTML=`<div class="chips">${L.map((x,i)=>`<button class="chip ${i===twq?"on":""}" data-twq="${i}">${x.n}${S.toeic["w"+tsI+"_"+i]?" ✓":""}</button>`).join("")}</div>
 <div class="card"><span class="lvl">${esc(t.n)} · ${esc(t.k)}</span><p class="muted" style="margin:6px 0">Time: ${t.min===8?"8 minutes for all 5 sentences":t.min+" minutes"}</p>${t.html}
 <div class="row"><button class="ghost" id="twStart">Start timer</button><b class="ttime" id="twCd"></b><span class="muted" id="twCount"></span></div>
 <textarea id="twAns" placeholder="Write your answer here." style="margin-top:10px;min-height:${t.words?70:200}px"></textarea>
 <div class="row"><button class="soft" id="twCheck">Check my answer</button></div><div id="twRes"></div>${modelBox(t.model)}</div>`;
 let tm=null;
 $("twStart").onclick=()=>{clearInterval(tm);let left=t.min*60;tm=setInterval(()=>{left--;$("twCd").textContent=Math.floor(Math.max(0,left)/60)+":"+pad(Math.max(0,left)%60);if(left<=0){clearInterval(tm);$("twCd").textContent="Time's up!"}},1000)};
 $("twAns").oninput=()=>{$("twCount").textContent=words($("twAns").value).length+" words"};
 $("twCheck").onclick=async()=>{const a=$("twAns").value.trim();const el=$("twRes");el.innerHTML="";if(!a){el.innerHTML=`<p class="muted">Write your answer first.</p>`;return}
  if(t.words){const n=norm(a);const ok=t.words.map(w=>n.split(" ").some(x=>x.startsWith(norm(w).slice(0,Math.max(3,norm(w).length-1)))));el.innerHTML=`<div class="form">${t.words.map((w,i)=>`${ok[i]?"✓":"✗"} ${esc(w)}`).join(" · ")}</div>`;react(ok.every(Boolean))}
  el.insertAdjacentHTML("beforeend",selfCheck(t.chk));log("wp");S.toeic["w"+tsI+"_"+twq]=today();save();
  await aiCheck(el,"Writing",t.task,a);
 };
}

/* ===================== my path ===================== */
const STAGES=[
 {n:"Stage 1 · Foundation",lv:["A1"],weeks:4,can:"Say hello, introduce yourself, numbers, time, simple daily routines.",vi:"Chào hỏi, giới thiệu bản thân, số, giờ, kể việc hằng ngày đơn giản.",r:["trans","every","wpic","speak"]},
 {n:"Stage 2 · Everyday and work talk",lv:["A1","A2"],weeks:6,can:"Talk about your work, ask for help, make plans, short emails.",vi:"Nói về công việc, nhờ giúp đỡ, hẹn lịch, viết email ngắn.",r:["every","trans","speak","wpic"]},
 {n:"Stage 3 · Ready for TOEIC",lv:["A2","B1"],weeks:8,can:"Understand office talks and notices, talk to clients, learn every TOEIC part.",vi:"Nghe hiểu hội thoại, thông báo công sở, nói chuyện với khách, làm quen từng Part TOEIC.",r:["toeic","wpic","speak","write"]},
 {n:"Stage 4 · TOEIC practice",lv:["B1","B2"],weeks:4,can:"Do full practice tests with a timer and work on weak parts. Goal: TOEIC 800+.",vi:"Làm đề thử có hẹn giờ, luyện lại phần còn yếu. Mục tiêu: TOEIC 800+.",r:["toeic","toeic","wpic","speak"]}
];
const TOEICDIC=/TOEIC/;
function buildPath(){
 const lvOf=ws=>{const c={};ws.forEach(w=>c[w[4]]=(c[w[4]]||0)+1);return Object.entries(c).sort((a,b)=>b[1]-a[1])[0]?.[0]||"A1"};
 const LVN={A1:1,A2:2,B1:3,B2:4};
 const bylv=(arr,f)=>arr.map((x,i)=>i).sort((a,b)=>(LVN[f(arr[a])]||1)-(LVN[f(arr[b])]||1)||a-b);
 const Q={vocab:bylv(TOP,t=>lvOf(t.w)).map(i=>[i,lvOf(TOP[i].w)]),
  grammar:(()=>{const ord=GORDER.flatMap(g=>g[1]);return ord.map(i=>[i,ALLG[i].ov?"B1":ALLG[i].lv]).sort((a,b)=>LVN[a[1]]-LVN[b[1]])})(),
  listen:DIC.map((d,i)=>[i,TOEICDIC.test(d.c)?"B1":/Daily|Office|Numbers|Short/.test(d.c)?"A1":"A2"]).sort((a,b)=>LVN[a[1]]-LVN[b[1]]||a[0]-b[0]),
  read:bylv(ALLR,r=>r.l).map(i=>[i,ALLR[i].l]),every:EVR.map((u,i)=>[i]),speak:bylv(SCN,s=>s.l||"A2").map(i=>[i,SCN[i].l||"A2"]),
  write:WRI.map((w,i)=>[i,/TOEIC/.test(w.k+w.x)?"B1":"A2"]).sort((a,b)=>LVN[a[1]]-LVN[b[1]]||a[0]-b[0]),
  pron:IPA.flatMap((g,gi_)=>g.s.map((s,i)=>[gi_+"."+i,s[0]])),
  wpic:WPI.map((_,i)=>[i,"x"]),trans:TRS.map((_,i)=>[i,"x"]),
  toeic:[]};
 TOE.forEach((t,s)=>{[1,2,3,4,5,6,7].forEach(p=>Q.toeic.push({s,m:p<=4?"L":"R",p}));Q.toeic.push({s,m:"S"},{s,m:"W"})});
 const take=(k,lvs)=>{const q=Q[k];if(!q.length)return null;if(!lvs||["every","pron","toeic","wpic","trans"].includes(k))return q.shift();const j=q.findIndex(x=>lvs.includes(x[1]));return j<0?null:q.splice(j,1)[0]};
 const days=[];let tset=0;
 STAGES.forEach((st,si_)=>{for(let w=0;w<st.weeks;w++){for(let d=0;d<6;d++){
  const day={st:si_,w,t:[]};
  if(d===5){day.test=1;if(si_===3&&tset<TOE.length){day.t.push({k:"full",s:tset++})}else day.t.push({k:"weekly"})}
  else{["vocab","grammar","listen"].forEach(k=>{const x=take(k,st.lv);if(x)day.t.push({k,i:x[0]})});
   const rk=st.r[(w*5+d)%4];let x=take(rk,st.lv),kk=rk;if(!x){x=take("every");kk="every"}if(x)day.t.push(x.s!=null?Object.assign({k:"toeic"},x):{k:kk,i:x[0]});
   if(!day.t.length)day.t.push({k:"every",i:0})}
  days.push(day)}}});
 return days;
}
const PATH=buildPath();
const TKI={wpic:"writing",trans:"writing",vocab:"vocab",grammar:"grammar",listen:"listening",every:"vocab",pron:"pron",read:"reading",speak:"speaking",write:"writing",toeic:"toeic",weekly:"test",full:"toeic"};
function tTitle(t){
 switch(t.k){case "vocab":return ["Words: "+TOP[t.i].t,"Learn the words, listen, then do the quiz."];
 case "grammar":return ["Grammar: "+ALLG[t.i].t,"Read the 4 steps, then do the practice."];
 case "listen":return ["Listening: "+DIC[t.i].t,"Dictation: listen and type each sentence."];
 case "every":return ["Everyday: "+EVR[t.i].t,"Read the steps aloud, then put them in order."];
 case "pron":{const [g,i]=String(t.i).split(".").map(Number);const s=IPA[g]&&IPA[g].s[i]||["",""];return ["Sound /"+s[0]+"/ as in "+s[1],"Watch the mouth, say the words 3 times."]}
 case "read":return ["Reading: "+ALLR[t.i].t,"Read, tap new words, answer the questions."];
 case "speak":return ["Speaking: "+SCN[t.i].t,"Talk with Emma for 5 turns, then get feedback."];
 case "write":return ["Writing: "+WRI[t.i].t,"Write, then send for a score."];
 case "wpic":{const p=WPI[t.i];return [p.k==="scene"?"Writing: describe "+p.t.toLowerCase():"Writing: picture sentence "+(t.i+1),"Look at the picture, write, then check your score."]}
 case "trans":return ["Translate: "+TRS[t.i].t.replace(/^.*?: /,""),"Write each Vietnamese sentence in English."];
 case "toeic":{const T=TOE[t.s].t;return [`TOEIC ${T}: `+(t.m==="S"?"Speaking":t.m==="W"?"Writing":PARTS[t.p]),"Practice this part of the test."]}
 case "full":return ["TOEIC "+TOE[t.s].t+": full mini test","40 minutes, all 7 parts. Do it in one go."];
 default:return ["Weekly review test","Mixed test of this week's skills."]}
}
const tid=(d,j)=>d+":"+j;
function tDone(t,d,j){
 if(S.pdone[tid(d,j)])return true;
 const sc=k=>!!S.scores[k];
 switch(t.k){case "vocab":return sc("vl"+t.i);case "grammar":return sc("gr"+t.i)||sc("gx"+t.i);case "listen":return sc("di"+t.i)||sc("lg"+t.i)||sc("lc"+t.i);
 case "every":return sc("ev"+t.i)||sc("eq"+t.i);case "wpic":return sc("wp"+t.i);case "trans":return sc("tr"+t.i);case "read":return sc("re"+t.i);case "toeic":return t.m==="L"||t.m==="R"?sc("ts"+t.s+"p"+t.p):false;case "full":return sc("ts"+t.s+"full")}
 return false;
}
const dayDone=d=>PATH[d].t.every((t,j)=>tDone(t,d,j));
function curDay(){for(let d=0;d<PATH.length;d++)if(!dayDone(d))return d;return PATH.length-1}
let pView=-1,curTask=null;
function openTask(d,j){
 const t=PATH[d].t[j];curTask={d,j,k:t.k};
 const vtab=n=>{const b=$("vTabs").querySelector(`[data-vtab="${n}"]`);b&&b.click()};
 switch(t.k){
 case "vocab":location.hash="#vocab";vtab("list");vTop=t.i;vLv="";$("vTopic").value=t.i;$("vSearch").value="";renderWords();break;
 case "grammar":gi=t.i;renderGrammar();location.hash="#grammar";break;
 case "listen":location.hash="#listening";{const b=$("lTabs").querySelector('[data-lm="dict"]');b&&b.click()}di=t.i;renderListen();break;
 case "every":location.hash="#vocab";vtab("every");eSec=ESEC.indexOf(EVR[t.i].s);eu=t.i;renderEvery();break;
 case "pron":location.hash="#pron";{const b=$("prTabs").querySelector('[data-pt="ipa"]');b&&b.click();const c=$("ipaBox").querySelector(`[data-ipa="${t.i}"]`);c&&c.click()}break;
 case "read":rLv="";ri=t.i;renderReading();location.hash="#reading";break;
 case "speak":sLv="";si=t.i;renderScen();location.hash="#speaking";break;
 case "wpic":location.hash="#writing";{const b=$("wTabs").querySelector('[data-wtab="pic"]');b&&b.click()}wpi=t.i;renderWPic();break;
 case "trans":location.hash="#writing";{const b=$("wTabs").querySelector('[data-wtab="tr"]');b&&b.click()}tri=t.i;trj=0;renderTr();break;
 case "write":wi=t.i;{const b=$("wTabs").querySelector('[data-wtab="test"]');b&&b.click()}renderW();location.hash="#writing";break;
 case "toeic":tsI=t.s;tsM=t.m;tsP=t.p||1;tsq=0;twq=0;location.hash="#toeic";renderToeic();break;
 case "full":tsI=t.s;tsM="F";location.hash="#toeic";renderToeic();break;
 default:location.hash="#test";tk="weekly";renderTestChips();startTest();
 }
 setTimeout(()=>{$("backPath").hidden=false},50);
}
function markCur(kinds){if(!curTask||!kinds.includes(curTask.k))return;S.pdone[tid(curTask.d,curTask.j)]=1;save()}
{const _log=log;log=function(m,n){_log(m,n);if(m==="st"&&curTask){curTask.n=(curTask.n||0)+1;if(curTask.n>=3)markCur(["speak","toeic"])}if(m==="wp")markCur(["write","toeic"]);if(m==="pc"||m==="pt")markCur(["pron"]);if(m==="tq")markCur(["weekly"])}}
function renderPath(){
 const cd=curDay();const d=pView<0?cd:pView;const D=PATH[d];const st=STAGES[D.st];
 const doneDays=PATH.filter((_,i)=>dayDone(i)).length;
 $("pToday").innerHTML=`<div class="row" style="justify-content:space-between"><div><span class="lvl">${esc(st.n)}</span> <span class="muted">Week ${D.w+1} · Day ${d+1} of ${PATH.length}</span></div>${d!==cd?`<button class="ghost" id="pBack">Back to today</button>`:""}</div>
 <h2 style="margin:6px 0">${d===cd?"Today's lesson":"Day "+(d+1)}${D.test?" · Test day":""}</h2>
 <p class="muted">About 30–40 minutes. Do the tasks from top to bottom. A task is ticked when you finish its quiz, or tap the circle when you are done.</p>
 <div class="ptasks">${D.t.map((t,j)=>{const [a,b]=tTitle(t);const ok=tDone(t,d,j);return `<div class="ptask ${ok?"ok":""}"><button class="pchk" data-pchk="${j}" aria-label="Mark done">${ok?ic("check"):""}</button><span class="pic">${ic(TKI[t.k]||"test")}</span><div><b>${esc(a)}</b><div class="muted">${esc(b)}</div></div><button data-pgo="${j}">${ok?"Again":"Start"}</button></div>`}).join("")}</div>
 ${dayDone(d)?`<div class="score"><span>Day ${d+1} finished. Great work!</span>${d===cd?"":""}</div>`:""}`;
 $("pStages").innerHTML=STAGES.map((s,i)=>{const idx=PATH.map((x,k)=>[x,k]).filter(x=>x[0].st===i);const dn=idx.filter(x=>dayDone(x[1])).length;
  return `<div class="card pst ${D.st===i?"on":""}"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${esc(s.n)}</h3><span class="muted">${dn}/${idx.length} days</span></div><p style="margin:6px 0 2px">${esc(s.can)}</p><p class="vi">${esc(s.vi)}</p><div class="pbar"><i style="width:${Math.round(dn/idx.length*100)}%"></i></div><div class="pdays">${idx.map(([x,k])=>`<button class="${dayDone(k)?"ok":""} ${k===cd?"cur":""} ${k===d?"sel":""} ${x.test?"tst":""}" data-pday="${k}" title="Day ${k+1}${x.test?" · test":""}">${k+1}</button>`).join("")}</div></div>`}).join("");
 $("pSum").textContent=`${doneDays} of ${PATH.length} days finished · about ${Math.ceil(PATH.length/6)} weeks if you study 6 days a week.`;
}
$("v-path").addEventListener("click",e=>{
 const g=e.target.closest("[data-pgo]");const d=pView<0?curDay():pView;
 if(g){openTask(d,+g.dataset.pgo);return}
 const c=e.target.closest("[data-pchk]");if(c){const k=tid(d,+c.dataset.pchk);if(S.pdone[k])delete S.pdone[k];else{S.pdone[k]=1;react(true)}save();renderPath();return}
 const y=e.target.closest("[data-pday]");if(y){pView=+y.dataset.pday;if(pView===curDay())pView=-1;renderPath();$("pToday").scrollIntoView({block:"start",behavior:"smooth"});return}
 if(e.target.closest("#pBack")){pView=-1;renderPath()}
});
$("backPath").onclick=()=>{location.hash="#path"};

/* ===================== boot ===================== */
fillIcons();applyVi();
renderWords();renderEvery();renderPics();renderGrammar();renderColl();renderReading();renderListen();renderIPA();renderPron();renderScen();renderW();renderChatTopics();resetChat();renderTestChips();startTest();renderToeic();renderWPic();renderTr();
route();
setTimeout(()=>{const h=new Date().getHours(),st=streak();if(h>=22||h<5){showStk("sleepy");buddyFace("sleepy",3000)}else if(st>=2&&S.stkDay!==today()){showStk("streak",st+" "+STKTXT.streak[0]);S.stkDay=today();save()}else{buddyFace("hi",2500)}sunny(curView==="home"?"Hi! I'm Sunny. Tap me any time for a tip.":TIPS[curView],"tip")},1200);

(async()=>{
 const use=n=>window.claude&&window.claude.use?window.claude.use(n).catch(()=>null):Promise.resolve(null);
 use("tts").then(t=>{tts=t});
 use("dictation").then(d=>{if(d){dict=d;renderPron();$("sMic").disabled=false;$("sNote").textContent=sample?"":""}});
 use("sample").then(s=>{sample=s;$("aiNote").innerHTML=s?"":aiMissing();if(s&&dict)$("sNote").textContent=""});
 try{
  const [d,u]=await Promise.all([use("db"),use("user")]);
  if(!d||!u)return;
  const id=await u.id();if(!id)return;
  docRef=d.doc("data/users/"+id+"/progress");
  const snap=await docRef.get();
  if(snap.exists){const r=snap.data()||{};const m=JSON.parse(JSON.stringify(r));
   ["tasks","words","days","daily","my","books","pdone","toeic"].forEach(k=>{m[k]=Object.assign({},S[k]||{},r[k]||{})});
   m.scores=Object.assign({},S.scores||{},r.scores||{});for(const k in S.scores){if(r.scores&&r.scores[k]&&S.scores[k].pct>r.scores[k].pct)m.scores[k]=S.scores[k]}
   ["log","mins"].forEach(k=>{const a=S[k]||{},b=r[k]||{};const out={};new Set([...Object.keys(a),...Object.keys(b)]).forEach(d=>{const x=a[d]||{},y=b[d]||{};out[d]={};new Set([...Object.keys(x),...Object.keys(y)]).forEach(q=>out[d][q]=Math.max(x[q]||0,y[q]||0))});m[k]=out});
   const ln={};new Set([...Object.keys(S.learned||{}),...Object.keys(r.learned||{})]).forEach(d=>{const arr=(r.learned&&r.learned[d]||[]).slice();(S.learned[d]||[]).forEach(x=>{if(!arr.some(z=>z[1]===x[1]))arr.push(x)});ln[d]=arr});m.learned=ln;
   const ts=(r.tests||[]).slice();(S.tests||[]).forEach(x=>{if(!ts.some(z=>z.d===x.d&&z.k===x.k&&z.lv===x.lv&&z.got===x.got))ts.push(x)});m.tests=ts;const sr=(r.stars||[]).slice();if((S.stars||[]).length>sr.length)m.stars=S.stars;else m.stars=sr;
   m.chats=Math.max(S.chats||0,r.chats||0);m.vi=S.vi;m.last=S.last||r.last||"";S=m;
  }
  dbReady=true;$("saveNote").textContent="Your progress is saved to your account.";
  save();applyVi();homeDirty=true;renderHome();renderWords();renderGrammar();renderColl();renderDList();if(curView==="path")renderPath();
 }catch(e){$("saveNote").textContent="Your progress is saved in this browser."}
})();
}
