/* Picture dictionary scenes drawn for this site. Each item: [word, vietnamese, x, y] = where its number sits. viewBox 0 0 800 500 */
window.SCENES=[
{t:"The office",e:"💼",svg:`
<rect width="800" height="500" fill="#fff4cf"/><rect y="390" width="800" height="110" fill="#f3d6a0"/>
<rect x="50" y="40" width="210" height="150" rx="10" fill="#cfe7ff" stroke="#8a6a3a" stroke-width="6"/><line x1="155" y1="40" x2="155" y2="190" stroke="#8a6a3a" stroke-width="5"/><ellipse cx="110" cy="90" rx="30" ry="12" fill="#fff"/><ellipse cx="205" cy="130" rx="26" ry="10" fill="#fff"/>
<circle cx="330" cy="85" r="34" fill="#fff" stroke="#8a6a3a" stroke-width="6"/><line x1="330" y1="85" x2="330" y2="62" stroke="#3b2f2a" stroke-width="4" stroke-linecap="round"/><line x1="330" y1="85" x2="348" y2="92" stroke="#3b2f2a" stroke-width="4" stroke-linecap="round"/>
<rect x="400" y="35" width="240" height="130" rx="8" fill="#fff" stroke="#b9b9c9" stroke-width="6"/><polyline points="420,140 470,110 510,125 560,75 610,90" fill="none" stroke="#e86a8f" stroke-width="5" stroke-linecap="round"/><rect x="420" y="150" width="60" height="8" fill="#9fc8ff"/>
<rect x="670" y="45" width="90" height="100" rx="8" fill="#fff" stroke="#e86a8f" stroke-width="5"/><rect x="670" y="45" width="90" height="26" rx="6" fill="#e86a8f"/><g fill="#f7c6d4">${Array.from({length:9},(_, i)=>`<rect x="${680+(i%3)*25}" y="${80+Math.floor(i/3)*20}" width="18" height="13" rx="3"/>`).join("")}</g>
<rect x="610" y="300" width="140" height="160" rx="8" fill="#c9a26b"/><rect x="622" y="315" width="116" height="62" rx="6" fill="#d9b580"/><rect x="622" y="385" width="116" height="62" rx="6" fill="#d9b580"/><rect x="664" y="340" width="32" height="8" rx="4" fill="#8a6a3a"/><rect x="664" y="410" width="32" height="8" rx="4" fill="#8a6a3a"/>
<rect x="625" y="245" width="110" height="55" rx="8" fill="#e8e8f0" stroke="#9a9aae" stroke-width="4"/><rect x="645" y="232" width="70" height="16" rx="3" fill="#fff" stroke="#9a9aae" stroke-width="3"/><rect x="645" y="275" width="70" height="8" rx="3" fill="#6b6b80"/>
<rect x="90" y="300" width="470" height="22" rx="6" fill="#b88a52"/><rect x="110" y="322" width="16" height="140" fill="#8a6a3a"/><rect x="525" y="322" width="16" height="140" fill="#8a6a3a"/>
<rect x="160" y="185" width="150" height="100" rx="10" fill="#3b3550"/><rect x="170" y="195" width="130" height="80" rx="6" fill="#9fd0ff"/><rect x="225" y="285" width="20" height="12" fill="#3b3550"/><rect x="200" y="294" width="70" height="7" rx="3" fill="#3b3550"/>
<rect x="282" y="198" width="20" height="20" fill="#ffe66b" transform="rotate(8 292 208)"/>
<rect x="330" y="288" width="120" height="12" rx="4" fill="#eceaf3" stroke="#9a9aae" stroke-width="2"/>
<ellipse cx="478" cy="293" rx="12" ry="8" fill="#eceaf3" stroke="#9a9aae" stroke-width="2"/>
<rect x="505" y="262" width="26" height="36" rx="5" fill="#e86a8f"/><path d="M531 270q12 0 12 10t-12 10" fill="none" stroke="#e86a8f" stroke-width="5"/>
<path d="M120 300l20-70" stroke="#4a4a5a" stroke-width="6"/><path d="M140 230l40 20" stroke="#4a4a5a" stroke-width="6"/><path d="M165 238l40 6l-14 28z" fill="#ffd34d"/><ellipse cx="120" cy="298" rx="20" ry="6" fill="#4a4a5a"/>
<rect x="380" y="270" width="44" height="22" rx="4" fill="#4a4a5a"/><rect x="384" y="262" width="36" height="10" rx="5" fill="#2b2b38"/>
<rect x="250" y="330" width="90" height="70" rx="16" fill="#5f8fd6"/><rect x="262" y="400" width="66" height="14" rx="6" fill="#5f8fd6"/><rect x="290" y="414" width="10" height="36" fill="#4a4a5a"/><path d="M260 465h70" stroke="#4a4a5a" stroke-width="7" stroke-linecap="round"/>
<path d="M60 470h50l-8-55h-34z" fill="#e8945a"/><path d="M85 415c-40-30-30-70-5-90c10 30 15 60 5 90zM85 415c35-25 40-60 20-85c-15 25-25 55-20 85z" fill="#5cbf7a"/>
<path d="M560 420h44l-6 50h-32z" fill="#9a9aae"/><rect x="556" y="414" width="52" height="8" rx="4" fill="#6b6b80"/>
<rect x="420" y="190" width="110" height="80" rx="4" fill="#fff" opacity="0"/>`,
items:[["window","cửa sổ",155,30],["clock","đồng hồ treo tường",330,140],["whiteboard","bảng trắng",520,180],["calendar","lịch",715,160],["filing cabinet","tủ hồ sơ",680,480],["printer","máy in",680,215],["desk","bàn làm việc",420,340],["monitor","màn hình máy tính",235,235],["sticky note","giấy nhớ",310,190],["keyboard","bàn phím",390,320],["mouse","chuột",478,320],["mug","cốc",518,248],["desk lamp","đèn bàn",128,262],["phone","điện thoại bàn",402,248],["office chair","ghế văn phòng",295,355],["plant","cây cảnh",85,325],["trash can","thùng rác",582,400]]},

{t:"The kitchen",e:"🍳",svg:`
<rect width="800" height="500" fill="#fff4cf"/><rect y="400" width="800" height="100" fill="#e9c98f"/>
<g fill="#ffe9a8" stroke="#e4c66e" stroke-width="2">${Array.from({length:16},(_, i)=>`<rect x="${200+(i%8)*50}" y="${190+Math.floor(i/8)*40}" width="50" height="40"/>`).join("")}</g>
<rect x="200" y="40" width="400" height="120" rx="8" fill="#9fd0c0"/><line x1="333" y1="40" x2="333" y2="160" stroke="#6fae9a" stroke-width="4"/><line x1="466" y1="40" x2="466" y2="160" stroke="#6fae9a" stroke-width="4"/><g fill="#6fae9a"><rect x="300" y="95" width="8" height="24" rx="4"/><rect x="433" y="95" width="8" height="24" rx="4"/><rect x="566" y="95" width="8" height="24" rx="4"/></g>
<rect x="30" y="80" width="150" height="380" rx="16" fill="#eef3fb" stroke="#a9b6c9" stroke-width="5"/><line x1="30" y1="220" x2="180" y2="220" stroke="#a9b6c9" stroke-width="5"/><rect x="150" y="120" width="10" height="60" rx="5" fill="#a9b6c9"/><rect x="150" y="250" width="10" height="80" rx="5" fill="#a9b6c9"/>
<rect x="190" y="270" width="420" height="130" fill="#f2b880"/><rect x="185" y="262" width="430" height="14" rx="4" fill="#d98f5a"/><line x1="400" y1="276" x2="400" y2="400" stroke="#d98f5a" stroke-width="4"/>
<rect x="420" y="290" width="170" height="95" rx="8" fill="#3b3550"/><rect x="435" y="305" width="140" height="62" rx="6" fill="#6e6890"/>
<ellipse cx="455" cy="262" rx="30" ry="5" fill="#3b3550"/><ellipse cx="545" cy="262" rx="30" ry="5" fill="#3b3550"/>
<ellipse cx="545" cy="245" rx="38" ry="12" fill="#4a4a5a"/><rect x="583" y="241" width="50" height="8" rx="4" fill="#4a4a5a"/><circle cx="535" cy="243" r="7" fill="#fff"/><circle cx="535" cy="243" r="4" fill="#ffd34d"/>
<path d="M435 255q0-40 22-40q22 0 22 40z" fill="#e86a8f"/><path d="M478 228q16 0 16 14" fill="none" stroke="#e86a8f" stroke-width="5"/><rect x="451" y="208" width="12" height="9" rx="3" fill="#3b3550"/>
<rect x="220" y="240" width="110" height="24" rx="4" fill="#d6e0ee"/><path d="M265 240v-40h20" fill="none" stroke="#9aa6b8" stroke-width="7" stroke-linecap="round"/><rect x="283" y="196" width="6" height="14" fill="#9aa6b8"/>
<rect x="640" y="180" width="130" height="80" rx="10" fill="#eceaf3" stroke="#9a9aae" stroke-width="4"/><rect x="652" y="192" width="80" height="56" rx="6" fill="#3b3550"/><g fill="#9a9aae"><circle cx="750" cy="205" r="5"/><circle cx="750" cy="225" r="5"/></g>
<rect x="640" y="260" width="130" height="140" fill="#f2b880"/><rect x="636" y="254" width="138" height="12" rx="4" fill="#d98f5a"/>
<rect x="345" y="236" width="44" height="28" rx="8" fill="#c7c7d6"/><rect x="352" y="230" width="12" height="8" fill="#9a9aae"/><rect x="370" y="230" width="12" height="8" fill="#9a9aae"/>



<rect x="660" y="236" width="70" height="18" rx="4" fill="#d9a066" opacity="0"/>


<rect x="650" y="282" width="110" height="20" rx="4" fill="#d9a066"/><path d="M670 288h55" stroke="#9a9aae" stroke-width="5" stroke-linecap="round"/><rect x="722" y="284" width="22" height="8" rx="3" fill="#3b3550"/>




<path d="M650 330q40 26 80 0" fill="#fff" stroke="#c7c7d6" stroke-width="4"/>
<ellipse cx="700" cy="360" rx="44" ry="10" fill="#fff" stroke="#c7c7d6" stroke-width="4"/>
<rect x="250" y="300" width="30" height="80" rx="4" fill="#ffb3c6" opacity=".9"/><path d="M250 300h30" stroke="#e86a8f" stroke-width="4"/>`,
items:[["cupboard","tủ bếp",400,30],["fridge","tủ lạnh",105,470],["freezer","ngăn đông",105,150],["sink","bồn rửa",275,225],["tap","vòi nước",300,185],["oven","lò nướng",505,395],["frying pan","chảo",600,225],["kettle","ấm đun nước",457,195],["toaster","máy nướng bánh mì",367,215],["microwave","lò vi sóng",705,170],["cutting board","thớt",705,315],["bowl","cái bát",700,345],["plate","đĩa",650,375],["dish towel","khăn lau bát",265,390],["counter","mặt bếp",300,285],["tiles","gạch ốp tường",230,200]]},

{t:"The city street",e:"🏙️",svg:`
<rect width="800" height="500" fill="#cfe7ff"/><circle cx="700" cy="70" r="40" fill="#ffd34d"/><ellipse cx="160" cy="60" rx="50" ry="16" fill="#fff"/>
<rect x="30" y="80" width="170" height="250" fill="#f6c28b"/><g fill="#fff4cf">${Array.from({length:12},(_, i)=>`<rect x="${48+(i%3)*50}" y="${100+Math.floor(i/3)*50}" width="34" height="30" rx="3"/>`).join("")}</g>
<rect x="215" y="140" width="180" height="190" fill="#f7a8c4"/><rect x="215" y="140" width="180" height="30" fill="#e86a8f"/><text x="305" y="162" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="20" fill="#fff">CAFÉ</text><rect x="235" y="190" width="70" height="60" rx="4" fill="#fff4cf"/><rect x="325" y="190" width="50" height="140" rx="4" fill="#8a5a3a"/><path d="M225 180h170l-10 14H235z" fill="#fff" stroke="#e86a8f" stroke-width="3"/>
<rect x="410" y="110" width="140" height="220" fill="#b8d98f"/><g fill="#eef7e0">${Array.from({length:8},(_, i)=>`<rect x="${428+(i%2)*60}" y="${130+Math.floor(i/2)*45}" width="44" height="30" rx="3"/>`).join("")}</g>
<rect x="0" y="330" width="800" height="40" fill="#e3ddd2"/><rect x="0" y="370" width="800" height="130" fill="#7c7c8a"/><g fill="#fff">${Array.from({length:7},(_, i)=>`<rect x="${560+i*30}" y="380" width="18" height="110"/>`).join("")}</g><g fill="#fff">${Array.from({length:6},(_, i)=>`<rect x="${20+i*90}" y="432" width="50" height="6"/>`).join("")}</g>
<rect x="590" y="190" width="10" height="140" fill="#4a4a5a"/><rect x="578" y="130" width="34" height="80" rx="8" fill="#3b3550"/><circle cx="595" cy="148" r="9" fill="#ff6b6b"/><circle cx="595" cy="170" r="9" fill="#ffd34d" opacity=".5"/><circle cx="595" cy="192" r="9" fill="#5cbf7a" opacity=".5"/>
<rect x="740" y="120" width="8" height="210" fill="#4a4a5a"/><path d="M744 125q-30-10-40 10" fill="none" stroke="#4a4a5a" stroke-width="6"/><ellipse cx="702" cy="140" rx="14" ry="8" fill="#ffd34d"/>
<rect x="650" y="230" width="6" height="100" fill="#4a4a5a"/><rect x="630" y="230" width="46" height="34" rx="6" fill="#5f8fd6"/><text x="653" y="253" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="18" fill="#fff">BUS</text>
<rect x="470" y="300" width="70" height="8" rx="3" fill="#8a5a3a"/><rect x="475" y="308" width="6" height="22" fill="#4a4a5a"/><rect x="530" y="308" width="6" height="22" fill="#4a4a5a"/><rect x="470" y="282" width="70" height="8" rx="3" fill="#8a5a3a"/>

<rect x="30" y="380" width="250" height="90" rx="18" fill="#ffd34d"/><rect x="45" y="392" width="220" height="34" rx="6" fill="#cfe7ff"/><circle cx="80" cy="472" r="18" fill="#3b3550"/><circle cx="230" cy="472" r="18" fill="#3b3550"/><rect x="40" y="440" width="230" height="8" fill="#e8945a"/>
<rect x="330" y="420" width="150" height="45" rx="14" fill="#e86a8f"/><path d="M355 420l20-28h60l20 28z" fill="#e86a8f"/><path d="M380 418l10-20h40l10 20z" fill="#cfe7ff"/><circle cx="365" cy="468" r="14" fill="#3b3550"/><circle cx="445" cy="468" r="14" fill="#3b3550"/>


<g stroke="#3b3550" stroke-width="5" fill="none"><circle cx="160" cy="345" r="16"/><circle cx="215" cy="345" r="16"/><path d="M160 345l20-25h25l10 25M180 320l-5-10h12"/></g>

<path d="M95 330v-60" stroke="#8a5a3a" stroke-width="10"/><circle cx="95" cy="255" r="32" fill="#5cbf7a"/>


<g fill="#3b3550"><circle cx="520" cy="250" r="9"/><rect x="512" y="260" width="16" height="30" rx="6"/></g>`,
items:[["building","tòa nhà",115,72],["café","quán cà phê",305,128],["window","cửa sổ",270,265],["door","cửa ra vào",350,205],["traffic light","đèn giao thông",625,140],["street light","đèn đường",760,180],["bus stop","trạm xe buýt",665,215],["bench","ghế dài",505,320],["tree","cây",95,212],["bicycle","xe đạp",190,312],["sidewalk","vỉa hè",420,350],["road","đường",520,445],["crosswalk","vạch qua đường",660,488],["bus","xe buýt",155,370],["car","ô tô",405,400],["pedestrian","người đi bộ",540,240]]},

{t:"The meeting room",e:"📊",svg:`
<rect width="800" height="500" fill="#fff4cf"/><rect y="400" width="800" height="100" fill="#c9d6ea"/>
<rect x="250" y="30" width="300" height="170" rx="6" fill="#fff" stroke="#9a9aae" stroke-width="6"/><rect x="270" y="50" width="120" height="14" rx="4" fill="#e86a8f"/><g fill="#9fc8ff"><rect x="280" y="140" width="30" height="45"/><rect x="330" y="110" width="30" height="75"/><rect x="380" y="90" width="30" height="95"/></g><circle cx="480" cy="130" r="40" fill="#ffd34d"/><path d="M480 130V90a40 40 0 0 1 38 28z" fill="#e86a8f"/>
<rect x="395" y="0" width="10" height="30" fill="#9a9aae"/>
<rect x="355" y="225" width="90" height="26" rx="6" fill="#eceaf3" stroke="#9a9aae" stroke-width="3"/><circle cx="430" cy="238" r="8" fill="#9fd0ff"/>
<path d="M90 300h620l-40 50H130z" fill="#b88a52"/><rect x="180" y="350" width="16" height="110" fill="#8a6a3a"/><rect x="604" y="350" width="16" height="110" fill="#8a6a3a"/>
<rect x="190" y="250" width="110" height="65" rx="6" fill="#3b3550" transform="skewX(-8)"/><rect x="196" y="256" width="98" height="52" rx="4" fill="#9fd0ff" transform="skewX(-8)"/><path d="M150 318h140l10 8H140z" fill="#6b6b80"/>
<ellipse cx="400" cy="318" rx="34" ry="10" fill="#3b3550"/><ellipse cx="400" cy="312" rx="26" ry="7" fill="#6b6b80"/>
<rect x="500" y="262" width="22" height="48" rx="6" fill="#9fd0ff" opacity=".9"/><rect x="505" y="252" width="12" height="12" rx="3" fill="#5f8fd6"/>
<path d="M540 275h22l-3 37h-16z" fill="#e6f4ff" stroke="#9fc8ff" stroke-width="3"/>
<rect x="585" y="285" width="60" height="26" rx="3" fill="#fff" stroke="#e86a8f" stroke-width="3" transform="rotate(-6 615 298)"/><path d="M600 300l50-14" stroke="#3b3550" stroke-width="4" stroke-linecap="round"/>

<rect x="15" y="60" width="115" height="340" rx="6" fill="#d9b580" stroke="#8a6a3a" stroke-width="5"/><circle cx="112" cy="230" r="8" fill="#8a6a3a"/>
<path d="M705 400h50l-8-50h-34z" fill="#e8945a"/><path d="M730 350c-35-25-30-65-5-85c10 30 15 55 5 85zM730 350c35-25 40-60 20-85c-15 25-25 55-20 85z" fill="#5cbf7a"/>
<rect x="590" y="60" width="160" height="120" rx="8" fill="#cfe7ff" stroke="#8a6a3a" stroke-width="5"/><g stroke="#e8c070" stroke-width="5">${Array.from({length:6},(_, i)=>`<line x1="590" y1="${74+i*18}" x2="750" y2="${74+i*18}"/>`).join("")}</g>
<rect x="260" y="210" width="10" height="34" rx="3" fill="#e86a8f" transform="rotate(30 265 227)"/>
<rect x="240" y="385" width="80" height="58" rx="14" fill="#5f8fd6"/><g stroke="#4a4a5a" stroke-width="6"><path d="M258 443v35M302 443v35"/></g>`,
items:[["screen","màn chiếu",400,215],["projector","máy chiếu",400,262],["chart","biểu đồ",345,80],["laptop","máy tính xách tay",250,240],["meeting table","bàn họp",400,380],["speakerphone","loa hội nghị",400,345],["water bottle","chai nước",511,232],["glass","cái ly",551,258],["notepad","sổ ghi chép",640,270],["chair","ghế",280,412],["door","cửa",72,45],["plant","cây cảnh",730,240],["blinds","rèm lá",670,195],["marker","bút lông",240,205]]}
];
