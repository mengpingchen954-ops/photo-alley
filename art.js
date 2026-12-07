'use strict';

// The old print is a crop of the same artwork so its landmarks can line up exactly.
const photoCrop = { x: 135, y: 70, width: 530, height: 298 };
let artId = 0;
const repeat = (n, fn) => Array.from({length:n}, (_, i) => fn(i)).join('');
const strokes = (d, color, width = 2, more = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${more}/>`;
const box = (x,y,w,h,fill,more='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${more}/>`;
const shape = (d, fill, stroke='none', width=2) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"/>`;
const label = (x,y,txt,size=20,fill='#3c2e20',anchor='middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-family="Songti SC, Noto Serif CJK SC, SimSun, serif" font-weight="700" fill="${fill}">${txt}</text>`;
function windowArt(x,y,s=1){
  return `<g transform="translate(${x} ${y}) scale(${s})">${box(-8,-6,115,119,'#a69470')}${box(0,0,99,109,'#3c4d45','stroke="#694733" stroke-width="7"')}${shape('M2 102 104 100 110 110 0 114Z','#877152')}${strokes('M10 9H89V96H10Z M49 8V97 M10 52H88 M49 13 87 51 49 93 10 52Z M29 8V96 M68 8V96 M10 29H88 M10 74H88','#c2a076',2.7)}</g>`;
}
function roof(x,y,w,s=1){
  return `<g transform="translate(${x} ${y}) scale(1 ${s})">${shape(`M-12 30Q18 28 34 1H${w-44}Q${w-19} 27 ${w+12} 30L${w-4} 46H4Z`,'#414c44','#34443c')}${strokes(`M-11 31Q9 33 28 27 H${w-20}Q${w} 32 ${w+11} 30`,'#73776a',2.6)}${repeat(Math.floor((w-82)/12),i=>strokes(`M${31+i*12} 44q5-12 9-41`,'#656d60',1.6))}${strokes(`M3 45H${w-4}`,'#2f3b34',5)}</g>`;
}
function lantern(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})">${strokes('M0-13V19','#64513b',1.6)}<ellipse rx="11" ry="12" fill="#a4513a" stroke="#713a2f"/>${strokes('M0-11C-7-7-6 7 0 11M0-11C7-7 6 7 0 11M-7-10H7M-6 10H6','#dfad65',1.1)}</g>`;}
function pot(x,y,s=1){
  return `<g transform="translate(${x} ${y}) scale(${s})">${shape('M-17 0h34l-5 21h-24z','#9a674c','#79553e')}${strokes('M-17 1H17','#bea279',3)}${repeat(8,i=>{const a=i*2.04;const dx=Math.round(Math.sin(a)*(11+i%3*9));const dy=-12-i%4*7;return `${strokes(`M0 0Q${dx/2} ${dy/2} ${dx} ${dy}`,'#617254',1.5)}<ellipse cx="${dx}" cy="${dy}" rx="5" ry="3" fill="${['#697655','#7d8660','#52684f'][i%3]}" transform="rotate(${i*21} ${dx} ${dy})"/>`;})}</g>`;
}
function oldWall(x,y,w,h,palette='#dfc79b'){
  return `${box(x,y,w,h,palette)}${box(x,y+h-45,w,45,'#9d8e73')}${repeat(37,i=>{const dx=x+(i*113)%w,dy=y+(i*197)%h;return strokes(`M${dx} ${dy}h${Math.min(w+x-dx,4+i%14)}` ,i%2?'#897658':'#f7e5bf',1,'opacity=".24"');})}`;
}
function ground(y=320){
  return `${shape(`M0 ${y}H800V450H0Z`,'#b6a384')}${shape(`M0 ${y+28} 765 ${y-5} 800 450H0Z`,'#cbb99a')}${repeat(13,i=>strokes(`M${-70+i*72} 450 ${148+i*46} ${y}`,'#9f9075',1.3,'opacity=".49"'))}${repeat(6,i=>strokes(`M0 ${y+12+i*i*5}H800`,'#9f9075',1.3,'opacity=".53"'))}`;
}
function hills(){return `${shape('M0 174 75 109 136 136 204 99 262 124 329 86 406 127 456 101 508 120 582 89 664 122 718 116 800 144V260H0Z','#8e9f8a')}${shape('M0 199 87 164 167 178 243 140 283 161 367 128 452 165 533 159 598 130 658 153 800 168V270H0Z','#718877')}${repeat(12,i=>`${box(350+i*41,204-i%4*11,28,37,['#d0c39e','#c2b48c','#daceac'][i%3])}${shape(`M${344+i*41} ${207-i%4*11}l20-15 20 15Z`,'#616d5d')}`)}`;}
function river(){return `${shape('M0 245Q420 224 800 249V450H0Z','#6d928a')}${repeat(32,i=>{const x=(i*163)%800,y=250+(i*73)%204;return strokes(`M${x} ${y}q14 -2 ${18+i%5*5} 0h${i%5*8}` ,i%2?'#c5c5a0':'#4d7a72',1.4,'opacity=".53"');})}`;}
function bridge(){return `<g><ellipse cx="580" cy="302" rx="123" ry="7" fill="#476d65" opacity=".38"/>${shape('M427 290 440 253Q552 178 681 233L717 273 708 297H671Q594 210 508 298Z','#ae9d7d','#695f4d',2.2)}${strokes('M428 286Q536 204 666 232L713 272M428 278Q536 196 669 224L718 263','#d7be92',4)}${repeat(9,i=>{const x=445+i*29,y=238-Math.sin(i/8*Math.PI)*37+i*2;return `${box(x,y-10,7,27,'#bdb18b','stroke="#73694f" stroke-width="1"')}${box(x-1,y-12,9,4,'#e0cda5')}`;})}${strokes('M438 235Q553 161 675 225L711 247','#cac29d',4.5)}${strokes('M527 279Q583 233 634 267','#877b63',2.2)}</g>`;}
function tree(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})">${shape('M-13 132-7 61-40 21-35 17-4 47 6 12 13 15 6 66 39 26 46 27 10 83 13 132Z','#6d6448')}${repeat(36,i=>{const angle=i*2.4,r=15+i%11*6;return `<ellipse cx="${Math.round(Math.cos(angle)*r)}" cy="${Math.round(Math.sin(angle)*r*.69)}" rx="${19+i%6*3}" ry="${11+i%8*2}" fill="${['#8d8950','#b3a15d','#787c4c','#a68e4c','#c1a563'][i%5]}" opacity=".87"/>`;})}</g>`;}
function books(x,y){return `<g transform="translate(${x} ${y})">${shape('M-4 24h219l18 20H-17Z','#ad8056','#654e38')}${box(-14,44,245,13,'#6c5039')}${box(1,55,12,66,'#795d41')}${box(197,55,12,66,'#795d41')}${repeat(11,i=>{const x0=3+i*18,y0=28-i%3*4;return `<g transform="rotate(${i%4*5-7} ${x0} ${y0})">${box(x0,y0,30,i%2?8:6,['#804d3f','#566652','#b58f53','#627278'][i%4])}${strokes(`M${x0+3} ${y0+4}h24`,'#deca9f',1)}</g>`;})}</g>`;}
function shop(kind){
  const rice = kind==='rice';
  return `${hills()}${ground(326)}${oldWall(0,93,575,252,rice?'#dfcca6':'#d5be92')}${oldWall(595,172,205,169,'#cab792')}${roof(592,137,218,.82)}${roof(0,42,584,1.18)}${strokes('M6 130H575M7 298H574','#a8926f',4)}${box(72,145,31,184,'#896b49')}${box(465,145,29,185,'#896b49')}${box(109,163,227,164,rice?'#68715a':'#686452','stroke="#705139" stroke-width="8"')}${strokes('M128 169V323M170 169V323M215 169V323M263 169V323M311 169V323','#896f4e',5)}${box(136,116,176,39,'#533d2b','rx="3" stroke="#aa8856" stroke-width="3"')}${label(224,144,rice?'顺和米店':'春水茶铺',24,'#e9cd91')}${windowArt(361,177,.9)}${tree(759,94,1.05)}${pot(540,320,1.15)}${pot(603,337,.72)}${rice ? `<g>${repeat(4,i=>`<ellipse cx="${106+i*42}" cy="${344-i%2*7}" rx="24" ry="16" fill="#a88d60" stroke="#846f4b" stroke-width="2"/>${strokes(`M${91+i*42} ${339-i%2*7}q14-10 30 0`,'#d8c294',1.5)}`)}</g>` : `${shape('M0 330 490 321 524 331 503 342H0Z','#8f8066')}${shape('M0 342H503L520 352H0Z','#c4b498')}${shape('M0 352H520L534 365H0Z','#9f8e71')}${shape('M584 172 660 181 660 354 584 342Z','#ae9877','#8b7d61')}${lantern(346,151,.86)}${lantern(511,153,.86)}`}`;
}
function riverside(back){
  if(!back)return `${hills()}${river()}${bridge()}${shape('M0 293 501 318 800 384V450H0Z','#b2a285')}${repeat(8,i=>strokes(`M0 ${316+i*15} 800 ${397+i*17}`,'#877e66',1.7,'opacity=".7"'))}${oldWall(0,96,319,216,'#d7c498')}${roof(0,61,326,1.12)}${windowArt(124,157,.92)}${shape('M285 286 433 306 516 354 394 344Z','#a89879')}${strokes('M310 297 454 320M341 313 474 332M370 328 495 343','#e0d1ad',3.7)}${pot(252,299,.74)}${tree(740,111,1.08)}`;
  return `${hills()}${river()}${bridge()}${shape('M0 297 208 264 388 285 445 326 472 372 800 429V450H0Z','#b7a688')}${oldWall(0,93,320,207,'#dfc79b')}${shape('M319 98 352 125V279L319 302Z','#b19b73','#88765b')}${roof(0,49,330,1.17)}${strokes('M0 141H319M28 272H316','#bca37a',3.8)}${box(38,151,94,140,'#6e6851','stroke="#82684b" stroke-width="6"')}${strokes('M53 158V289M70 157V288M109 156V288','#9a805c',3.2)}${windowArt(202,137,.98)}${pot(163,285,.71)}${shape('M54 296 324 277 400 292 158 315Z','#d7c6a4','#8e8168')}${shape('M57 306 158 315 400 292 407 304 171 329 56 317Z','#988971')}${shape('M56 317 171 329 407 304 417 314 175 341 54 328Z','#d3c1a0','#99896c')}${shape('M54 328 175 341 417 314 425 326 174 353 53 339Z','#a09278')}${shape('M53 339 174 353 425 326 439 337 175 366 50 351Z','#d3c1a0','#98896f')}${shape('M50 351 175 366 439 337 449 349 177 379 49 363Z','#9f9076')}${strokes('M175 379 449 349M180 405 466 367M191 436 498 391M108 450 151 375M283 450 300 368','#92856d',2,'opacity=".6"')}${tree(765,113,1.19)}${pot(329,281,.56)}`;
}
function bookstall(){
  return `${hills()}${ground(320)}${oldWall(76,87,593,251,'#d9c497')}${oldWall(645,145,155,195,'#bba783')}${roof(638,113,161,.84)}${box(75,116,593,11,'#927958')}${roof(61,40,618,1.22)}${box(246,145,272,179,'#544a38','stroke="#88694a" stroke-width="9"')}${box(264,161,239,146,'#6c674b')}${repeat(9,i=>box(266+i*27,161,7,146,'#8a6b49'))}${strokes('M264 202H501M264 248H501M264 297H501','#9c7c53',5)}${windowArt(115,166,.88)}${windowArt(550,162,.83)}${box(307,111,154,42,'#563d2d','rx="4" stroke="#bb925b" stroke-width="3"')}${label(384,140,'河埠旧书',24,'#f0d298')}${lantern(225,152)}${lantern(537,151)}${tree(43,118,1.28)}${books(323,271)}${pot(607,313,1.19)}${pot(213,326,.82)}${shape('M684 316q25-27 48 0l-5 16h-35z','#a78055','#765638')}${strokes('M690 318h38m-35 5h33','#ceaa72',2)}${repeat(15,i=>shape(`M${55+i*47} ${391+i%3*12}l6-2 3 3-7 2Z`,i%2?'#ae8551':'#8d8756'))}`;
}
function drawScene(key, old=false, crop=false){
  const id=`ink${++artId}`;
  const art = key==='book' ? bookstall() : key==='rice'||key==='tea' ? shop(key) : riverside(key==='reverse');
  const view = crop ? `${photoCrop.x} ${photoCrop.y} ${photoCrop.width} ${photoCrop.height}` : '0 0 800 450';
  return `<svg viewBox="${view}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}sky" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#e8dabc"/><stop offset="1" stop-color="#aeb5a1"/></linearGradient><radialGradient id="${id}fade"><stop offset=".57" stop-color="#644423" stop-opacity="0"/><stop offset="1" stop-color="#644423" stop-opacity=".24"/></radialGradient><filter id="${id}sepia" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".51 .51 .11 0 .024 .40 .44 .09 0 .018 .30 .37 .07 0 .012"/></filter><filter id="${id}grain"><feTurbulence type="fractalNoise" baseFrequency=".53" numOctaves="3" seed="16" stitchTiles="stitch"/></filter></defs><g ${old?`filter="url(#${id}sepia)"`:''}>${box(0,0,800,450,`url(#${id}sky)`)}<circle cx="630" cy="80" r="45" fill="#f2da9b" opacity=".65"/>${art}</g>${box(0,0,800,450,`url(#${id}fade)`)}${box(0,0,800,450,'#9f886c',`filter="url(#${id}grain)" opacity="${old?'.15':'.11'}" style="mix-blend-mode:multiply"`)}</svg>`;
}

function drawMap(canvas){
  const c=canvas.getContext('2d');
  function path(coords, fill, outline, width=2){c.beginPath();coords.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(fill){c.closePath();c.fillStyle=fill;c.fill();}if(outline){c.strokeStyle=outline;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.stroke();}}
  c.fillStyle='#e9dec0';c.fillRect(0,0,600,320);
  path([[431,-10],[480,44],[482,83],[455,123],[469,169],[531,208],[612,222],[611,329],[510,329],[463,270],[418,229],[399,168],[401,114],[417,62],[373,-9]],'#9cb3a6','#809a8c');
  for(let i=0;i<15;i++){const y=10+i*21;const x=y<190?425+Math.sin(y/30)*11:435+(y-190)*.73;path([[x,y],[x+19,y+3],[x+42,y+3]],null,'#bcc9ae',2);}
  const road=[[112,230],[140,188],[206,177],[246,118],[311,125],[365,105]];
  path(road,null,'#bca67e',38);path(road,null,'#f7edd0',33);
  path([[204,177],[282,205],[343,228],[445,243],[517,259]],null,'#b7a482',29);path([[204,177],[282,205],[343,228],[445,243],[517,259]],null,'#f7edd0',24);
  [[38,82,71,44],[118,92,72,42],[185,48,58,40],[277,44,57,42],[38,143,47,46],[40,260,67,36],[165,258,61,35],[244,251,51,43],[316,156,53,33],[350,49,40,30],[294,268,49,28],[461,277,41,29],[503,86,51,35],[528,133,50,34]].forEach(([x,y,w,h],i)=>{ c.save();c.translate(x,y);c.rotate((i%5-2)*.12);c.fillStyle=i%2?'#c5b08b':'#d2bc96';c.strokeStyle='#aa9673';c.lineWidth=2;c.fillRect(0,0,w,h);c.strokeRect(0,0,w,h);path([[0,h/2],[w,h/2]],null,'#9e8b6c',1);c.restore();});
  c.font='bold 22px sans-serif';c.fillStyle='#7d6948';c.fillText('北',542,43);path([[555,49],[555,77]],null,'#7d6948');path([[550,56],[555,48],[560,56]],'#7d6948');
  for(let i=0;i<24;i++){const x=22+(i*137)%550,y=18+(i*67)%295;c.beginPath();c.arc(x,y,3+i%4,0,Math.PI*2);c.fillStyle=i%2?'#a5a077':'#b3a47a';c.fill();}
}
