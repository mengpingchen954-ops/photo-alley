'use strict';

const byId = id => document.getElementById(id);
const ui = Object.fromEntries(['reset','scene-frame','scene-art','location-text','reticle','photo-overlay','match-chip','match-value','caption-kicker','place-title','place-description','scene-actions','notice','reference-art','visited-count','map','map-art','hint','hint-copy'].map(id=>[id,byId(id)]));
const places = {
  book: {name:'旧书摊', x:18, y:66, mark:'起', alt:'挂着河埠旧书招牌的木门、两盏灯笼和一桌旧书', description:'「照片夹在一本书里。你看看，这花窗是打哪儿拍的？」'},
  rice: {name:'顺和米店', x:40, y:36, mark:'1', alt:'米店墙上有菱形花窗，门前是平地和几袋米', description:'这里的花窗很眼熟，米袋就放在平平的石板地上。', miss:'花窗的纹样对得上，可米店门前是平地，照片里的石阶在哪里？'},
  tea: {name:'春水茶铺', x:61, y:31, mark:'2', alt:'茶铺外有花窗和三级台阶，右侧是一面挡住视野的高墙', description:'茶铺门前刚好三级石阶。透过花窗旁边的巷口，能看见什么？', miss:'花窗和石阶都有。可是右手边的墙挡住了视线，拍不到照片里的桥栏杆。'},
  bank: {name:'河边巷口', x:59, y:70, mark:'3', alt:'站在河边巷口上方，可以看到花窗、向下的石阶和远处的桥', description:'一段石阶通到河边。站在上面看，花窗和石桥离得有些远。', miss:'三个东西都在，可它们在画面里的位置不对。试试走下石阶后回头看。'},
  reverse: {name:'河边巷口', alt:'从石阶下回头看，花窗在左、三级石阶在下、桥栏杆在右', description:'从阶下回头看，花窗在左、石阶在下，桥栏杆刚好露在右边。'}
};
const target = {x:photoCrop.x/8, y:photoCrop.y/4.5}; // Percentage of the 800 × 450 scene.
const state = {place:'book', reverse:false, mode:'walk', visited:new Set(), hint:0, x:26, y:27};
const pinList = new Map();
const icons = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
const hints = [
  '旧照片里有三个细节：花窗、三级石阶、桥栏杆。只看到其中一两个，还不能确定地点。',
  '米店门前没台阶，茶铺旁边的墙挡住了桥。去能同时看到水和桥的地方找找。',
  '在河边巷口点「下石阶，回头看」。对照时，先把花窗的菱形纹样压在一起。'
];

for (const id of ['book','rice','tea','bank']) {
  const p = places[id];
  const pin = document.createElement('button');
  pin.type = 'button';
  pin.className = 'map-pin';
  pin.style.left = `${p.x}%`;
  pin.style.top = `${p.y}%`;
  pin.innerHTML = `<span class="map-dot" aria-hidden="true">${p.mark}</span><span class="map-name">${p.name}</span>`;
  pin.addEventListener('click',()=>go(id));
  ui.map.append(pin);
  pinList.set(id,pin);
}
drawMap(ui['map-art']);
ui['reference-art'].innerHTML = drawScene('reverse',true,true);
ui['photo-overlay'].innerHTML = drawScene('reverse',true,true);
function action(id,text,icon,onClick,secondary=false){
  const button = document.createElement('button');
  button.type = 'button'; button.id = id;
  button.className = secondary?'action secondary':'action';
  button.innerHTML = `${icons(icon)}${text}`;
  button.addEventListener('click',onClick);
  ui['scene-actions'].append(button);
}
function notify(message='',kind=''){
  ui.notice.hidden = !message;
  ui.notice.textContent = message;
  ui.notice.dataset.kind = kind;
}
function revealScene(){
  // On a phone the map sits above the scene; keep both in view when possible.
  const frame = ui['scene-frame'].getBoundingClientRect();
  if(frame.top<0||frame.bottom>innerHeight) ui['scene-frame'].scrollIntoView({block:'nearest'});
}
function go(id){
  if (state.place===id && state.mode!=='solved') return;
  Object.assign(state,{place:id,reverse:false,mode:'walk'});
  if(id!=='book') state.visited.add(id);
  notify(); render(); ui['place-title'].focus({preventScroll:true}); revealScene();
}
function turn(){
  state.reverse = !state.reverse; notify(); render(); byId('turn-view').focus({preventScroll:true});
}
function compare(){
  if(state.place!=='bank'||!state.reverse){notify(places[state.place].miss);return;}
  Object.assign(state,{mode:'align',x:26,y:27});
  notify(); render(); revealScene(); ui['photo-overlay'].focus({preventScroll:true});
}
function cancel(){state.mode='walk';notify();render();byId('compare').focus({preventScroll:true});}
function alignment(){
  const error = Math.hypot(state.x-target.x,(state.y-target.y)*450/800);
  const success=error<=2.25;
  return {success, score:success?100:Math.max(0,Math.round(100-error*5))};
}
function movePhoto(x,y){
  state.x=Math.min(100-photoCrop.width/8,Math.max(0,x));
  state.y=Math.min(100-photoCrop.height/4.5,Math.max(0,y));
  const overlay=ui['photo-overlay'];
  overlay.style.left=`${state.x}%`;overlay.style.top=`${state.y}%`;
  const {success,score}=alignment();
  ui['match-value'].textContent=success?'已对齐':`${score}%`;
}
function check(){
  if(state.mode!=='align') return;
  if(!alignment().success){notify('两张图还没叠齐。找花窗中心的菱形，把两个菱形移到一起，再核对石阶和桥栏杆。');return;}
  state.mode='solved';
  notify('你找回了旧照片的拍摄地点。完整的旧照，已经留在这一页。','good');
  render(); ui['place-title'].focus({preventScroll:true});
}
function reset(){
  Object.assign(state,{place:'book',reverse:false,mode:'walk',hint:0,x:26,y:27});
  state.visited.clear(); ui['hint-copy'].hidden=true; ui['hint-copy'].textContent='';
  notify();render();ui['place-title'].focus({preventScroll:true});revealScene();
}
function render(){
  const view=state.reverse?'reverse':state.place;
  const p=places[view];
  const aligning=state.mode==='align', solved=state.mode==='solved';
  ui['scene-art'].innerHTML=drawScene(view,solved);
  ui['scene-art'].setAttribute('aria-label',p.alt);
  ui['location-text'].textContent=p.name;
  ui['place-title'].textContent=solved?'找到了：河边巷口':aligning?'对齐旧照片':p.name;
  ui['caption-kicker'].textContent=solved?'调查完成':aligning?'取景比对':state.place==='book'?'调查起点':state.reverse?'站在石阶下':'沿街走访';
  ui['place-description'].textContent=solved?'书摊老板认出那是旧渡口的石阶。这张照片，是他父亲送完书回家时拍的。':aligning?'拖动照片，让三个地标重合后松手。也可以用方向键微调，再按确认。':p.description;
  for(const id of ['reticle','photo-overlay','match-chip'])ui[id].hidden=!aligning;
  ui['scene-frame'].classList.toggle('has-overlay',aligning||solved);
  ui['scene-frame'].classList.toggle('solved',solved);
  ui['scene-actions'].replaceChildren();
  if(solved)action('replay','再走一次','turn',reset);
  else if(aligning){
    movePhoto(state.x,state.y);
    action('check','确认对齐','camera',check);action('cancel','退出比对','turn',cancel,true);
  }else if(state.place==='book')action('start','去米店看看','arrow',()=>go('rice'));
  else {
    if(state.place==='bank')action('turn-view',state.reverse?'回到阶上':'下石阶，回头看','turn',turn,true);
    action('compare','与旧照对比','camera',compare);
  }
  ui.reset.hidden=state.place==='book'&&!state.visited.size;
  ui['visited-count'].textContent=`已走访 ${state.visited.size} / 3`;
  for(const [id,pin] of pinList){
    if(id===state.place)pin.setAttribute('aria-current','location');else pin.removeAttribute('aria-current');
    pin.classList.toggle('is-visited',state.visited.has(id));
  }
}

ui.reset.addEventListener('click',reset);
ui.hint.addEventListener('click',()=>{
  ui['hint-copy'].textContent=hints[Math.min(state.hint,hints.length-1)];
  ui['hint-copy'].hidden=false;state.hint++;
});
let drag;
const photo=ui['photo-overlay'];
photo.addEventListener('pointerdown',e=>{
  if(e.button!==0||drag)return;
  const frame=ui['scene-frame'].getBoundingClientRect();
  drag={id:e.pointerId,cx:e.clientX,cy:e.clientY,x:state.x,y:state.y,w:frame.width,h:frame.height};
  photo.setPointerCapture(e.pointerId);
});
photo.addEventListener('pointermove',e=>{
  if(drag?.id!==e.pointerId)return;
  movePhoto(drag.x+(e.clientX-drag.cx)*100/drag.w,drag.y+(e.clientY-drag.cy)*100/drag.h);
});
photo.addEventListener('pointerup',e=>{
  if(drag?.id!==e.pointerId)return;
  drag=undefined;
  if(alignment().success)check();
});
photo.addEventListener('lostpointercapture',()=>{drag=undefined;});
photo.addEventListener('keydown',e=>{
  const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(!delta)return;
  e.preventDefault();
  const step=e.shiftKey?3:1;
  movePhoto(state.x+delta[0]*step,state.y+delta[1]*step);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&state.mode==='align')cancel();
  if(e.key.toLowerCase()==='f'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
    if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});
    else document.documentElement.requestFullscreen?.().catch(()=>{});
  }
});

window.render_game_to_text = () => JSON.stringify({
  mode:state.mode, place:places[state.place].name, viewpoint:state.reverse?'from the bottom of the steps':'street level',
  visited:[...state.visited].map(id=>places[id].name), description:ui['place-description'].textContent,
  availableActions:[...ui['scene-actions'].children].map(el=>el.textContent),
  notice:ui.notice.hidden?'':ui.notice.textContent, hint:ui['hint-copy'].hidden?'':ui['hint-copy'].textContent,
  ...(state.mode==='align'&&{photo:{x:state.x,y:state.y,coordinates:'percent of scene; origin top-left',match:alignment().score}})
});
window.advanceTime = () => {}; // The puzzle advances only through player actions.
render();
