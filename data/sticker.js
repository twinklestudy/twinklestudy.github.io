/* Sunny the yellow cat: original drawings + sticker expressions */
(function(){let N=0;
const star=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-12l3.6 7.3 8 1.2-5.8 5.6 1.4 8-7.2-3.8-7.2 3.8 1.4-8-5.8-5.6 8-1.2z" fill="#ffe066" stroke="#e09a00" stroke-width="2" stroke-linejoin="round"/>`;
const heart=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 9C-14 0-11-11-5-11c3 0 5 3 5 5c0-2 2-5 5-5c6 0 9 11-5 20z" fill="${c||"#ff5d8f"}" stroke="#d8346a" stroke-width="1.2"/>`;
function cat(o){const id="sc"+(N++);const c=Object.assign({c1:"#fff3b0",c2:"#ffd447",c3:"#eea814",ear:"#ffc2d1",cream:"#fff4d0",eye:"n",mouth:"o",prop:"book"},o||{});
const Y=`url(#y${id})`,cy=104;
let d=`<defs><radialGradient id="y${id}" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="${c.c1}"/><stop offset=".6" stop-color="${c.c2}"/><stop offset="1" stop-color="${c.c3}"/></radialGradient><radialGradient id="f${id}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#fff3ea"/><stop offset="1" stop-color="#ffd7c2"/></radialGradient><radialGradient id="e${id}" cx=".5" cy=".72" r=".7"><stop offset="0" stop-color="#a8653f"/><stop offset=".6" stop-color="#4a2a22"/><stop offset="1" stop-color="#1e120d"/></radialGradient><filter id="fur${id}" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".14" numOctaves="3" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="6" xChannelSelector="R" yChannelSelector="G"/></filter><filter id="st${id}" x="-15%" y="-15%" width="130%" height="130%"><feMorphology in="SourceAlpha" operator="dilate" radius="5" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feGaussianBlur in="d" stdDeviation="3" result="b"/><feOffset in="b" dy="3" result="bo"/><feFlood flood-color="#b98a2a" flood-opacity=".35"/><feComposite in2="bo" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
const F=s=>`<g filter="url(#fur${id})">${s}</g>`;
const arms=c.prop==="star"||c.prop==="party"||c.prop==="trophy";
let g=F(`<path d="M132 176q34 0 30-30q-2-10 6-14" stroke="${c.c3}" stroke-width="12" fill="none" stroke-linecap="round"/><ellipse cx="84" cy="186" rx="13" ry="8" fill="${c.c3}"/><ellipse cx="116" cy="186" rx="13" ry="8" fill="${c.c3}"/><path d="M66 148q-6 38 34 40q40-2 34-40z" fill="${Y}"/><path d="M42 70l4-46 38 22z" fill="${Y}"/><path d="M158 70l-4-46-38 22z" fill="${Y}"/><path d="M100 34c40 0 66 16 66 50c0 36-26 60-66 60s-66-24-66-60c0-34 26-50 66-50z" fill="${Y}"/>`);
g+=`<path d="M52 58l2-22 18 12z" fill="${c.ear}"/><path d="M148 58l-2-22-18 12z" fill="${c.ear}"/>`+F(`<ellipse cx="100" cy="106" rx="50" ry="40" fill="${c.cream}"/>`);
g+=`<ellipse cx="100" cy="${cy}" rx="41" ry="33" fill="url(#f${id})"/><path d="M60 ${cy-8}q6-24 40-24q34 0 40 24q-12-10-22-9q-6 8-18 8q-12 0-18-8q-10-1-22 9z" fill="#8a5a3c"/><ellipse cx="78" cy="58" rx="16" ry="6" fill="#fff" opacity=".35" transform="rotate(-15 78 58)"/>`;
const eyeN=x=>`<g class="eye"><ellipse cx="${x}" cy="${cy+4}" rx="10" ry="12" fill="url(#e${id})" stroke="#1e120d" stroke-width="1.4"/><circle cx="${x+3.5}" cy="${cy-1.5}" r="4" fill="#fff"/><circle cx="${x-4}" cy="${cy+9}" r="1.8" fill="#fff"/><path d="M${x+1} ${cy+10.5}l.9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3z" fill="#ffe8a3"/></g>`;
const E={n:eyeN,
 happy:x=>`<path d="M${x-9} ${cy+6}q9-12 18 0" stroke="#1e120d" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
 wow:x=>`<ellipse cx="${x}" cy="${cy+4}" rx="11" ry="13" fill="url(#e${id})" stroke="#1e120d" stroke-width="1.4"/>${star(x,cy+2,.55)}<circle cx="${x+5}" cy="${cy-4}" r="2.6" fill="#fff"/>`,
 oops:x=>`<path d="M${x-7} ${cy-2}l14 7l-14 7" stroke="#1e120d" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round" ${x>100?`transform="rotate(180 ${x} ${cy+5})"`:""}/>`,
 sleep:x=>`<path d="M${x-9} ${cy+4}q9 8 18 0" stroke="#1e120d" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
 think:x=>`<g class="eye"><ellipse cx="${x}" cy="${cy+4}" rx="10" ry="12" fill="url(#e${id})" stroke="#1e120d" stroke-width="1.4"/><circle cx="${x+5}" cy="${cy-4}" r="4" fill="#fff"/></g>`,
 sad:x=>eyeN(x)+(x<100?`<path d="M${x-6} ${cy+15}q-3 7 0 10q3-3 0-10z" fill="#8ec5ff" stroke="#5b9be8" stroke-width="1"/>`:"")+`<path d="${x<100?`M${x-9} ${cy-9}L${x+7} ${cy-14}`:`M${x+9} ${cy-9}L${x-7} ${cy-14}`}" stroke="#8a5a3c" stroke-width="2.4" stroke-linecap="round"/>`,
 love:x=>heart(x,cy+4,1.05)+`<circle cx="${x+3}" cy="${cy-1}" r="2.4" fill="#fff"/>`,
 wink:x=>x<100?eyeN(x):`<path d="M${x-9} ${cy+6}q9-12 18 0" stroke="#1e120d" stroke-width="3.5" fill="none" stroke-linecap="round"/>`};
g+=E[c.eye](83)+E[c.eye](117);
if(["n","think","wow","wink"].includes(c.eye))g+=`<path d="M73.5 ${cy+1}l-4-2M75.5 ${cy-3.5}l-3-3${c.eye==="wink"?"":`M126.5 ${cy+1}l4-2M124.5 ${cy-3.5}l3-3`}" stroke="#1e120d" stroke-width="1.8" stroke-linecap="round"/>`;
g+=`<ellipse cx="68" cy="${cy+18}" rx="9" ry="5.5" fill="#ff9bb5" opacity=".85"/><ellipse cx="132" cy="${cy+18}" rx="9" ry="5.5" fill="#ff9bb5" opacity=".85"/><g stroke="#e6a312" stroke-width="2" stroke-linecap="round" opacity=".6"><path d="M40 112h-12M41 120l-11 4M160 112h12M159 120l11 4"/></g>`;
const M={o:`<path d="M94 ${cy+18}q6 8 12 0z" fill="#e8667f" stroke="#3b2f2a" stroke-width="2.2" stroke-linejoin="round"/>`,
 big:`<path d="M91 ${cy+16}q9 14 18 0z" fill="#e8667f" stroke="#3b2f2a" stroke-width="2.2" stroke-linejoin="round"/><path d="M96 ${cy+21}q4 3 8 0" fill="#ff9fb0"/>`,
 w:`<path d="M92 ${cy+19}q4 4 8 0q4 4 8 0" stroke="#3b2f2a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
 wave:`<path d="M92 ${cy+21}q3-4 6 0t6 0t6 0" stroke="#3b2f2a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
 small:`<ellipse cx="100" cy="${cy+21}" rx="3.5" ry="4" fill="#e8667f" stroke="#3b2f2a" stroke-width="2"/>`,
 side:`<path d="M95 ${cy+21}q6 2 11-3" stroke="#3b2f2a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
 frown:`<path d="M94 ${cy+23}q6-6 12 0" stroke="#3b2f2a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`};
g+=`<g class="mouth">${M[c.mouth]}</g>`;
const paws=(l,r)=>F(`<ellipse cx="${l[0]}" cy="${l[1]}" rx="11" ry="10" fill="${Y}"/><ellipse cx="${r[0]}" cy="${r[1]}" rx="11" ry="10" fill="${Y}"/>`);
const up=`<path d="M70 158q-8-8-12-18M130 158q8-8 12-18" stroke="${c.c3}" stroke-width="10" stroke-linecap="round" fill="none" filter="url(#fur${id})"/>`+paws([57,138],[143,138]);
const P={none:paws([78,170],[122,170]),
 book:`<g transform="rotate(-8 100 170)"><rect x="83" y="158" width="34" height="24" rx="4" fill="#7fb6f5" stroke="#3f7bc8" stroke-width="2"/><path d="M100 160v20" stroke="#fff" stroke-width="2"/>${star(108,170,.45)}</g>`+paws([78,170],[122,168]),
 heart:heart(100,168,1.3)+paws([84,168],[116,168])+heart(160,40,.6,"#ff8fb0"),
 star:up+star(30,40,1.1)+star(172,46,.9)+star(150,18,.6),
 sweat:`<path d="M156 66q8 12 0 16q-8-4 0-16z" fill="#8ec5ff" stroke="#5b9be8" stroke-width="1.5"/>`+paws([78,170],[122,170]),
 q:`<text x="150" y="52" font-family="Arial" font-weight="900" font-size="34" fill="#7fb6f5" stroke="#3f7bc8" stroke-width="1.5">?</text>`+paws([78,170],[128,128]),
 zzz:`<text x="140" y="48" font-family="Arial" font-weight="900" fill="#9bb7e8"><tspan font-size="20">z</tspan><tspan font-size="15" dy="-12">z</tspan><tspan font-size="11" dy="-10">z</tspan></text>`+paws([84,168],[116,168]),
 fight:up+`<rect x="66" y="58" width="68" height="13" rx="6" fill="#ff8fab"/><circle cx="100" cy="64" r="5" fill="#fff"/>`,
 trophy:`<path d="M86 134h28v10q0 14-14 16q-14-2-14-16z" fill="#ffd23f" stroke="#d99800" stroke-width="2"/><path d="M86 138q-10 0-8 8q2 6 10 6M114 138q10 0 8 8q-2 6-10 6" stroke="#d99800" stroke-width="2.5" fill="none"/><rect x="95" y="160" width="10" height="8" fill="#d99800"/><rect x="88" y="167" width="24" height="7" rx="2" fill="#a46a2c"/>`+paws([84,152],[116,152])+star(36,40,.8)+star(166,36,.8),
 flame:paws([84,168],[116,168])+`<path d="M164 70q-16-12-6-32q2 10 8 12q-2-16 10-24q-2 14 6 22q8 10-2 20q-6 6-16 2z" fill="#ff8a3d" stroke="#e8602a" stroke-width="1.5"/><path d="M166 66q-6-6-2-14q3 6 7 6q1 6-5 8z" fill="#ffe066"/>`,
 wave:paws([78,170],[150,118])+`<path d="M160 104q6-4 10 0M162 96q8-6 14 0" stroke="#e6a312" stroke-width="2" fill="none" stroke-linecap="round"/>`,
 party:up+`<g>${["#ff8fab","#7fb6f5","#ffd23f","#8fd694","#c9a7ff"].map((col,i)=>`<rect x="${20+i*38}" y="${14+(i%2)*14}" width="7" height="12" rx="2" fill="${col}" transform="rotate(${i*35} ${24+i*38} ${20+(i%2)*14})"/>`).join("")}<circle cx="34" cy="62" r="4" fill="#ffd23f"/><circle cx="168" cy="64" r="4" fill="#ff8fab"/></g><path d="M100 20l-14 22h28z" fill="#7fb6f5" stroke="#3f7bc8" stroke-width="1.5"/><circle cx="100" cy="18" r="4" fill="#ffd23f"/>`,
 mic:paws([84,166],[116,166])+`<rect x="93" y="146" width="14" height="22" rx="7" fill="#9aa4b8" stroke="#5f6b80" stroke-width="2"/><rect x="97" y="168" width="6" height="12" fill="#5f6b80"/><path d="M150 70q8 6 0 14M158 64q14 12 0 26" stroke="#7fb6f5" stroke-width="3" fill="none" stroke-linecap="round"/>`,
 pencil:paws([78,170],[128,140])+`<g transform="rotate(35 132 130)"><rect x="126" y="100" width="12" height="40" rx="2" fill="#ffd23f" stroke="#d99800" stroke-width="1.5"/><path d="M126 140l6 12 6-12z" fill="#ffe1c7" stroke="#d99800" stroke-width="1.5"/><rect x="126" y="96" width="12" height="7" rx="2" fill="#ff8fab"/></g>`,
 thumb:paws([78,170],[146,140])+`<path d="M146 130q-2-14 4-16q4 2 2 12" fill="${c.c2}" stroke="${c.c3}" stroke-width="2"/>`+star(166,100,.6)};
g+=P[c.prop]||P.book;
return {defs:d,body:g,id};}
window.catSvg=function(o,opt){opt=opt||{};const r=cat(o);
 if(opt.inner)return r.defs+`<g class="body">${r.body}</g>`;
 return `<svg viewBox="-10 -10 220 220" class="${opt.cls||"stk-svg"}" aria-hidden="true">${opt.sticker===false?r.defs+r.body:`<g filter="url(#st${r.id})">${r.defs}${r.body}</g>`}</svg>`};
window.STK={
 yes:{eye:"wow",mouth:"big",prop:"star"},
 oops:{eye:"oops",mouth:"wave",prop:"sweat"},
 perfect:{eye:"happy",mouth:"big",prop:"trophy"},
 great:{eye:"love",mouth:"w",prop:"heart"},
 ok:{eye:"wink",mouth:"o",prop:"thumb"},
 low:{eye:"sad",mouth:"frown",prop:"book"},
 tryagain:{eye:"n",mouth:"o",prop:"fight"},
 streak:{eye:"happy",mouth:"big",prop:"flame"},
 hi:{eye:"n",mouth:"big",prop:"wave"},
 sleepy:{eye:"sleep",mouth:"small",prop:"zzz"},
 think:{eye:"think",mouth:"side",prop:"q"},
 love:{eye:"love",mouth:"w",prop:"book"},
 party:{eye:"happy",mouth:"big",prop:"party"},
 speak:{eye:"n",mouth:"big",prop:"mic"},
 write:{eye:"think",mouth:"o",prop:"pencil"},
 idle:{eye:"n",mouth:"o",prop:"book"}};
})();
