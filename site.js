'use strict';

const one = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const home = one('#home');
const brief = one('#brief-form');
const menu = one('#menu');
const reel = one('.reel');
const tiles = all('.tile', reel);
const stages = [
  { key:'collection', title:'Cotton in motion', description:one('#scene-description').textContent, enter:'Browse products', art:'cotton-orbit-900.webp' },
  { key:'export', title:'Across borders', description:'End-to-end export coordination from India to international buyers.', enter:'Enter export desk', art:'trade-globe.svg' },
  { key:'about', title:'Indian by origin', description:'Bringing Indian Excellence to the World.', enter:'Enter our story', art:'cotton-boll-590.webp' }
];
const products = [
  {key:'bath', name:'Bath towels', requestColour:'Deep teal', swatch:'#166d73', tint:'#08506b', accent:'#52d6d5', whiteArt:'white', requestAlt:'Teal bath towels folded against a deep navy field', description:'Full-size cotton towels for the bath, guest suite or linen shelf. Start with white for a matching set across guest rooms.'},
  {key:'hand', name:'Hand towels', requestColour:'Saffron', swatch:'#e99424', tint:'#794014', accent:'#f9a955', requestAlt:'Saffron hand towels on an orange plinth', description:'Hand towels for guest washrooms, hotel vanities and retail sets. Include the finished size and number per pack in your enquiry.'},
  {key:'face', name:'Face towels', requestColour:'Crimson', swatch:'#a9233b', tint:'#821b32', accent:'#ff8993', requestAlt:'Crimson cotton face towels in studio light', description:'Small-format cotton towels for personal care, spa treatments and guest amenities. Specify the dimensions and number of cloths per set.'},
  {key:'kitchen', name:'Terry kitchen towels', requestColour:'Navy stripe', swatch:'#2a4860', tint:'#096977', accent:'#67e1e3', requestAlt:'White loop-pile terry kitchen towel with narrow navy stripes on turquoise', description:'Looped cotton terry for drying hands, dishes and cookware. The standard towel is plain white. A navy-striped border is available on request.'},
  {key:'bathrobe', name:'Bathrobes', whiteArt:'bathrobe', tint:'#25505a', accent:'#f4f1e9', description:'A white cotton terry bathrobe for guest rooms, resort suites and spas. Tell us the size range and quantity you need for each size.'},
  {key:'gym', name:'Gym towels', requestColour:'Burnt orange', swatch:'#b65221', tint:'#3d414c', accent:'#eaa56d', requestAlt:'Burnt-orange gym towel with one end rolled and its narrow length unfolded across navy', description:'A narrow cotton towel for the training floor, studio or locker room. Include your preferred dimensions and quantities for each club or location.'}
];
let stageIndex = 0;
let productIndex = 0;
let detailColour, detailArt;
let openRoom = '';
let routeSequence = 0;
let studyDispose;
let studyRequest = 0;
let studyScript;
let settleTimer;
let dragging;
let suppressDragClick = false;
let movingTo = null;
const sceneLabel = i => '#home/' + stages[(i + stages.length) % stages.length].key;
const productPath = index => '#product/' + products[index].key;
const padded = n => String(n).padStart(2,'0');
const coloursFor = p => p.requestColour ? ['White',p.requestColour] : ['White'];
const colourLabel = colour => colour==='White' ? 'White (standard)' : colour+' (on request)';
const colourSlug = colour => colour.toLowerCase().replaceAll(' ','-');
const artFor = (p,colour='White') => colour==='White' ? (p.whiteArt || p.key+'-white') : p.key;

function setStage(index) {
  const oldIndex=stageIndex;
  stageIndex = index;
  const stage = stages[index];
  home.dataset.scene = String(index);
  const img = one('#scene-img');
  if (oldIndex !== index) {
    img.removeAttribute('srcset');
    img.src = 'assets/' + stage.art;
    if (index === 0) img.srcset = 'assets/cotton-orbit-580.webp 580w, assets/cotton-orbit-900.webp 900w';
  }
  one('#scene-title').replaceChildren(document.createTextNode(stage.title), Object.assign(document.createElement('span'), {textContent:'.'}));
  one('#scene-description').textContent = stage.description;
  one('#scene-enter').href = '#' + stage.key;
  one('#scene-enter span').textContent = stage.enter;
  all('.scene-index button').forEach((b,i) => b.setAttribute('aria-pressed',String(i===index)));

}
all('.scene-index button').forEach((b,i) => b.onclick=()=>{location.hash=sceneLabel(i);});
let pointerFrame=0,pointerX=0,pointerY=0;
home.addEventListener('pointermove',e=>{
  if(e.pointerType !== 'mouse' || reduced.matches) return;
  pointerX=e.clientX/innerWidth-.5;pointerY=e.clientY/innerHeight-.5;
  if(!pointerFrame)pointerFrame=requestAnimationFrame(()=>{
    pointerFrame=0;
    home.style.setProperty('--x',(pointerX*17)+'px');
    home.style.setProperty('--y',(pointerY*10)+'px');
    home.style.setProperty('--turn',(pointerX*11)+'deg');
  });
});
home.addEventListener('pointerleave',()=>{
  cancelAnimationFrame(pointerFrame);pointerFrame=0;
  ['--x','--y','--turn'].forEach(k=>home.style.removeProperty(k));
});
let touchStart;
home.addEventListener('touchstart',e=>{touchStart=[e.touches[0].clientX,e.touches[0].clientY];},{passive:true});
home.addEventListener('touchend',e=>{
  if(!touchStart) return;
  const dx=e.changedTouches[0].clientX-touchStart[0],dy=e.changedTouches[0].clientY-touchStart[1];
  if(Math.abs(dx)>65 && Math.abs(dy)<40) location.hash=sceneLabel(stageIndex+(dx<0?1:-1));
  touchStart=null;
},{passive:true});

function markProduct(index) {
  productIndex=index;
  const p=products[index];
  const gallery=one('#collection');
  gallery.style.setProperty('--gallery-tint',p.tint);
  gallery.style.setProperty('--step',p.accent);
  one('#reel-count').textContent=padded(index+1)+' / '+padded(products.length);
  one('#open-product').textContent='View '+p.name.toLowerCase();
  one('#open-product').href=productPath(index);
  all('.category-index button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  tiles.forEach((t,i)=>t.classList.toggle('is-current',i===index));
}
function centerTile(index, animate=false) {
  markProduct(index);
  const item=tiles[index];
  const left=reel.scrollLeft+item.getBoundingClientRect().left+item.offsetWidth/2-(reel.getBoundingClientRect().left+reel.clientWidth/2);
  const glide=animate && !reduced.matches && Math.abs(reel.scrollLeft-left)>1;
  movingTo=glide?index:null;
  reel.scrollTo({left,behavior:glide?'smooth':'instant'});
}
function syncReel() {
  if(openRoom!=='collection' || dragging) return;
  const mid=reel.getBoundingClientRect().left+reel.clientWidth/2;
  const dist=tiles.map(t=>Math.abs(t.getBoundingClientRect().left+t.offsetWidth/2-mid));
  if(movingTo!==null && dist[movingTo]>2) return;
  const nearest=dist.indexOf(Math.min(...dist));
  markProduct(nearest);
  movingTo=null;
}
products.forEach((p,i)=>{
  tiles[i].prepend(one('#tile-specification').content.cloneNode(true));
  brief.elements.product.add(new Option(p.name),brief.elements.product.options.length-1);
  const b=document.createElement('button');
  b.type='button';
  b.textContent=p.key==='kitchen'?'Kitchen towels':p.name;
  b.setAttribute('aria-label','Show '+p.name.toLowerCase());
  b.onclick=()=>centerTile(i,true);
  one('.category-index').append(b);
});
reel.addEventListener('scroll',()=>{clearTimeout(settleTimer);settleTimer=setTimeout(syncReel,120);},{passive:true});
reel.addEventListener('scrollend',syncReel);
reel.addEventListener('wheel',e=>{if(e.deltaX || e.shiftKey) movingTo=null;},{passive:true});
const stepProduct = offset => centerTile(((movingTo??productIndex)+offset+products.length)%products.length,true);
one('.previous').onclick=()=>stepProduct(-1);
one('.next').onclick=()=>stepProduct(1);
reel.addEventListener('pointerdown',e=>{
  suppressDragClick=false;
  movingTo=null;
  if(e.pointerType!=='mouse' || e.button!==0) return;
  dragging={start:e.clientX,left:reel.scrollLeft,moved:false};
});
reel.addEventListener('dragstart',e=>e.preventDefault());
window.addEventListener('pointermove',e=>{
  if(!dragging) return;
  const distance=e.clientX-dragging.start;
  if(Math.abs(distance)>5) {dragging.moved=true;reel.classList.add('is-dragging');}
  if(dragging.moved) reel.scrollLeft=dragging.left-distance;
});
function releaseDrag() {
  if(!dragging) return;
  const moved=dragging.moved;
  dragging=null;
  reel.classList.remove('is-dragging');
  if(moved) { suppressDragClick=true; syncReel(); centerTile(productIndex,true); }
}
window.addEventListener('pointerup',releaseDrag);
window.addEventListener('pointercancel',releaseDrag);
reel.addEventListener('click',e=>{if(suppressDragClick && e.detail>0){e.preventDefault();suppressDragClick=false;}},{capture:true});
window.addEventListener('resize',()=>{if(openRoom==='collection') centerTile(productIndex);});

const menuOpen=one('#menu-open');
let menuAnimation;
function closeMenu(immediate=false) {
  if(!menu.open) return;
  menuAnimation?.cancel();
  if(immediate || reduced.matches || !menu.animate) {menu.close();return;}
  const exit=menu.animate([{opacity:1},{opacity:0}],{duration:155,easing:'ease-in'});
  menuAnimation=exit;
  exit.finished.then(()=>{if(menuAnimation===exit){menu.close();menuAnimation=null;}}).catch(()=>{});
}
menuOpen.onclick=()=>{
  menuAnimation?.cancel();
  menu.showModal();
  menuOpen.setAttribute('aria-expanded','true');
  one('.menu-close').focus();
  if(!reduced.matches && menu.animate) menuAnimation=menu.animate([{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],{duration:245,easing:'cubic-bezier(.2,.7,.2,1)'});
};
one('.menu-close').onclick=()=>closeMenu();
menu.addEventListener('cancel',e=>{e.preventDefault();closeMenu();});
menu.addEventListener('close',()=>menuOpen.setAttribute('aria-expanded','false'));
document.addEventListener('keydown',e=>{
  if(menu.open || e.altKey || e.metaKey || e.ctrlKey) return;
  if(e.key==='ArrowLeft' || e.key==='ArrowRight') {
    const direction=e.key==='ArrowLeft'?-1:1;
    if(openRoom==='home'){e.preventDefault();location.hash=sceneLabel(stageIndex+direction);}
    if(openRoom==='collection'){e.preventDefault();stepProduct(direction);}
  }
  if(e.key==='Escape' && openRoom==='product') {
    if(studyDispose){returnToPhoto();toggle.focus({preventScroll:true});}
    else location.hash='collection';
  }
});

const canvas=one('#study-canvas');
const toggle=one('#toggle-3d');
const photo=one('#detail-photo');
let photoFrame=0, poseX=0, poseY=0, aimX=0, aimY=0, poseTime=0, touchOrigin;
function closeStudy() {
  ++studyRequest;
  cancelAnimationFrame(photoFrame);
  photoFrame=0; poseX=poseY=aimX=aimY=0; touchOrigin=null;
  studyDispose?.destroy();
  studyDispose=null;
  canvas.hidden=true;
  photo.hidden=false;
  one('.detail-image').classList.remove('studying');
  one('#viewer-status').textContent='';
  toggle.textContent='Explore texture in 3D';
  toggle.setAttribute('aria-pressed','false');
  toggle.disabled=false;
}
function viewerError() {
  closeStudy();
  one('#viewer-status').textContent='The original photograph is on display.';
}
function returnToPhoto() {
  if(reduced.matches || !canvas.animate) {closeStudy();return;}
  const request=++studyRequest;
  toggle.disabled=true;
  one('.detail-image').classList.remove('studying');
  canvas.animate([{opacity:1},{opacity:0}],{duration:210,easing:'ease-out'}).finished.catch(()=>{}).then(()=>{
    if(request===studyRequest)closeStudy();
  });
}
function drawPose(time) {
  photoFrame=0;
  if(!studyDispose)return;
  const factor=reduced.matches?1:1-Math.exp(-Math.min(48,Math.max(8,time-poseTime))/72);
  poseTime=time;
  poseX+=(aimX-poseX)*factor;poseY+=(aimY-poseY)*factor;
  studyDispose.render(poseX,poseY);
  if(Math.abs(aimX-poseX)+Math.abs(aimY-poseY)>.002) photoFrame=requestAnimationFrame(drawPose);
}
function tilt(x,y) {
  aimX=Math.max(-1,Math.min(1,x));aimY=Math.max(-1,Math.min(1,y));
  if(!photoFrame) photoFrame=requestAnimationFrame(drawPose);
}
canvas.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')touchOrigin=[e.clientX,e.clientY,aimX,aimY];});
canvas.addEventListener('pointermove',e=>{
  if(!studyDispose)return;
  const r=canvas.getBoundingClientRect();
  if(e.pointerType==='mouse') tilt((e.clientX-r.left)*2/r.width-1,(e.clientY-r.top)*2/r.height-1);
  else if(touchOrigin) tilt(touchOrigin[2]+(e.clientX-touchOrigin[0])*3/r.width,touchOrigin[3]+(e.clientY-touchOrigin[1])*2/r.height);
});
canvas.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')tilt(0,0);});
canvas.addEventListener('pointerup',()=>touchOrigin=null);
canvas.addEventListener('pointercancel',()=>touchOrigin=null);
canvas.addEventListener('keydown',e=>{
  const delta={ArrowLeft:[-.3,0],ArrowRight:[.3,0],ArrowUp:[0,-.3],ArrowDown:[0,.3],Home:[-aimX,-aimY]}[e.key];
  if(delta){e.preventDefault();tilt(aimX+delta[0],aimY+delta[1]);}
});
async function toggleStudy(focusCanvas=true) {
  if(studyDispose){returnToPhoto();return;}
  const request=++studyRequest;
  toggle.disabled=true;
  try {
    if(!studyScript){
      studyScript=new Promise((resolve,reject)=>{
        const script=document.createElement('script');script.src='photo-relief.js';script.onload=resolve;
        script.onerror=()=>{script.remove();studyScript=null;reject(new Error('Study unavailable'));};
        document.head.append(script);
      });
    }
    await Promise.all([studyScript,photo.decode()]);
    if(studyRequest!==request || openRoom!=='product')return;
    canvas.hidden=false;
    studyDispose=window.NovalynkPhoto.mount(canvas,photo,detailArt);
    studyDispose.render(0,0);
    one('.detail-image').classList.add('studying');
    if(!reduced.matches && canvas.animate) canvas.animate([{opacity:0},{opacity:1}],{duration:230,easing:'ease-out'});
    toggle.textContent='View photograph';
    toggle.setAttribute('aria-pressed','true');
    one('#viewer-status').textContent='Move the pointer, swipe sideways or use the arrow keys to tilt.';
    if(focusCanvas)canvas.focus({preventScroll:true});
  }catch{if(request===studyRequest)viewerError();}
  finally{if(request===studyRequest)toggle.disabled=false;}
}
toggle.onclick=()=>toggleStudy();
canvas.addEventListener('photorelieflost',viewerError);
function showColour(p,colour) {
  detailColour=colour;
  detailArt=artFor(p,colour);
  photo.src='assets/reel-'+detailArt+'.webp';
  photo.alt=colour==='White' ? one('img',tiles[productIndex]).alt : p.requestAlt;
}
function fillDetail(index,selectedColour) {
  markProduct(index);
  const p=products[index];
  one('#detail-index').textContent=padded(index+1);
  one('#detail-title').textContent=p.name;
  one('#detail-desc').textContent=p.description;
  showColour(p,selectedColour);
  const labels=coloursFor(p).map(colour=>{
    const label=document.createElement('label');
    const input=document.createElement('input');
    input.type='radio';input.name='product-colour';input.value=colour;input.checked=colour===detailColour;
    const chip=document.createElement('span');
    chip.style.setProperty('--swatch',colour==='White'?'#f6f4ed':p.swatch);
    chip.textContent=colourLabel(colour);
    label.append(input,chip);
    return label;
  });
  one('#product-colours').replaceChildren(...labels);
  toggle.hidden=false;
  one('#product').style.background='radial-gradient(ellipse at 72% 45%, '+p.tint+', #041722 86%)';
}
one('#product-colours').addEventListener('change',e=>{
  const p=products[productIndex],colour=e.target.value;
  const viewingTexture=!!studyDispose;
  closeStudy();
  showColour(p,colour);
  history.replaceState(null,'',productPath(productIndex)+(colour==='White'?'':'/'+colourSlug(colour)));
  if(viewingTexture)toggleStudy(false);
});
one('#market-enquire').onclick=event=>{brief.elements.destination.value=event.currentTarget.dataset.destination || one('#target-name').textContent;resetBrief();};
one('#route-enquire').onclick=event=>{brief.elements.destination.value=event.currentTarget.dataset.destination || one('#target-name').textContent;resetBrief();};

function readRoute() {
  const [raw,sub,variant]=(location.hash.slice(1)||'home').split('/');
  if(['home','main','top'].includes(raw)) return {id:'home',index:Math.max(0,stages.findIndex(s=>s.key===sub))};
  if(raw==='product') {
    if(sub==='white') {
      history.replaceState(null,'','#product/bath/white');
      return {id:'product',index:0,colour:'White'};
    }
    const index=products.findIndex(p=>p.key===sub);
    if(index<0)return {id:'collection'};
    const colour=coloursFor(products[index]).find(c=>colourSlug(c)===variant) || 'White';
    return {id:'product',index,colour};
  }
  if(raw==='markets') return {id:'export'};
  return {id:['collection','export','about','enquiry'].includes(raw)?raw:'home',index:0};
}
function renderRoute(route,initial) {
  const old=openRoom;
  const oldStage=stageIndex;
  const previousProduct=productIndex;
  if(old==='product') closeStudy();
  if(menu.open) closeMenu(true);
  openRoom=route.id;
  if(openRoom==='home') setStage(route.index??0);
  if(openRoom==='product') fillDetail(route.index,route.colour);
  const room=document.getElementById(openRoom);
  all('.room').forEach(el=>el.hidden=el!==room);
  all('[data-src]',room).forEach(img=>{img.src=img.dataset.src;img.removeAttribute('data-src');});
  if(openRoom==='collection') centerTile(productIndex);
  document.body.dataset.room=openRoom;
  const title=one('h1,h2',room);
  document.title=(title?.textContent.trim()||'Cotton in motion')+' — Novalynk Exim';
  if(old!==openRoom || initial || (openRoom==='home' && oldStage!==stageIndex) || (openRoom==='product' && route.index!==previousProduct)) {
    window.scrollTo({top:0,behavior:'instant'});
    if(!initial) {
      title?.focus({preventScroll:true});
    }
  }
  window.NovalynkMotion.activate(openRoom,stageIndex);
}
let transition, fade;
const preloadedArt=new Map();
function prepareArt(route) {
  let source;
  if(route.id==='product') source='assets/reel-'+artFor(products[route.index],route.colour)+'.webp';
  if(route.id==='collection') source='assets/reel-'+artFor(products[productIndex])+'.webp';
  if(route.id==='home') source=route.index===0 && innerWidth<620?'assets/cotton-orbit-580.webp':'assets/'+stages[route.index||0].art;
  if(route.id==='about') source='assets/cotton-boll-590.webp';
  if(!source) return Promise.resolve();
  if(!preloadedArt.has(source)){
    const image=new Image();image.src=source;
    preloadedArt.set(source,image.decode().catch(()=>preloadedArt.delete(source)));
  }
  return preloadedArt.get(source);
}
function clearSharedImage() { all('.tile-image,.detail-image').forEach(el=>el.style.viewTransitionName=''); }
async function moveRoute(initial=false) {
  const route=readRoute(),from=openRoom,seq=++routeSequence;
  transition?.skipTransition();fade?.cancel();clearSharedImage();
  if(initial || reduced.matches) {
    renderRoute(route,initial);
    if(!document.documentElement.classList.contains('arriving'))window.NovalynkMotion.warmRelief();
    return;
  }
  await Promise.race([prepareArt(route),new Promise(resolve=>setTimeout(resolve,160))]);
  if(seq!==routeSequence)return;
  const shared=(from==='collection'&&route.id==='product')||(from==='product'&&route.id==='collection');
  const commit=()=>{if(seq===routeSequence)renderRoute(route,false);};
  if(!document.startViewTransition){
    const outgoing=menu.open?menu:document.getElementById(from);
    if(outgoing?.animate){
      fade=outgoing.animate([{opacity:1},{opacity:0}],{duration:125,easing:'ease-in'});
      await fade.finished.catch(()=>{});
    }
    if(seq!==routeSequence)return;
    commit();
    const incoming=document.getElementById(route.id);
    fade=incoming.animate?.([{opacity:0},{opacity:1}],{duration:240,easing:'ease-out'});
    window.NovalynkMotion.warmRelief();
    return;
  }
  if(shared && !menu.open) (from==='collection'?one('.tile-image',tiles[route.index]):one('.detail-image')).style.viewTransitionName='textile';
  const flight=document.startViewTransition(()=>{
    if(seq!==routeSequence)return;
    clearSharedImage();
    commit();
    if(shared)(route.id==='collection'?one('.tile-image',tiles[productIndex]):one('.detail-image')).style.viewTransitionName='textile';
  });
  transition=flight;
  flight.ready.catch(()=>{});
  flight.finished.catch(()=>{}).then(()=>{
    if(seq===routeSequence){clearSharedImage();transition=null;window.NovalynkMotion.warmRelief();}
  });
}
// Commit the hash without the browser scrolling to a section before its outgoing frame is captured.
if ('scrollRestoration' in history) history.scrollRestoration='manual';
document.addEventListener('click',event=>{
  const link=event.target.closest('a[href^="#"]');
  if(!link || event.defaultPrevented || event.button!==0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || link.classList.contains('skip'))return;
  const hash=link.hash;
  if(!/^#(?:home|product|collection|export|about|enquiry)(?:\/|$)/.test(hash))return;
  event.preventDefault();
  if(link.closest('.hospitality-sourcing') && one('#market-enquire').dataset.destination){
    brief.elements.destination.value=one('#market-enquire').dataset.destination;
    resetBrief();
  }
  if(openRoom==='product' && hash==='#enquiry'){
    brief.elements.product.value=products[productIndex].name;
    setEnquiryColours(detailColour);
    resetBrief();
  }
  if(location.hash===hash){if(menu.open)closeMenu();return;}
  history.pushState(null,'',hash);
  moveRoute();
});
window.addEventListener('hashchange',()=>moveRoute());

function updateRequestFields() {
  const customColour=brief.elements.colour.value==='Other';
  const customLogo=brief.elements.branding.value==='custom';
  one('#custom-colour-field').hidden=brief.elements.customColour.disabled=!customColour;
  one('#logo-details-field').hidden=brief.elements.logoDetails.disabled=!customLogo;
}
function setEnquiryColours(selected='White') {
  const product=products.find(p=>p.name===brief.elements.product.value);
  const colours=product?coloursFor(product):['White'];
  const field=brief.elements.colour;
  field.replaceChildren(...colours.map(colour=>new Option(colourLabel(colour),colour)),new Option('Request another colour','Other'),new Option('To discuss',''));
  field.value=Array.from(field.options).some(option=>option.value===selected)?selected:'White';
  updateRequestFields();
}
setEnquiryColours();
brief.elements.product.addEventListener('change',()=>{setEnquiryColours(brief.elements.colour.value);resetBrief();});
brief.elements.colour.addEventListener('change',updateRequestFields);
brief.elements.branding.addEventListener('change',updateRequestFields);

const tradeEmail = ''; // Set to an approved buyer-facing address when supplied.
const result = one('#brief-result');
let downloadUrl;
function resetBrief() {
  if (downloadUrl) URL.revokeObjectURL(downloadUrl);
  downloadUrl = null;
  result.replaceChildren();
  result.hidden = true;
}
brief.addEventListener('input', resetBrief);
if (tradeEmail) {
  one('#brief-intro').textContent = 'Share your requirements with our export team. Prepare the brief, then send it from your email app.';
}
brief.addEventListener('submit', event => {
  event.preventDefault();
  if (!brief.reportValidity()) return;
  resetBrief();
  const values = new FormData(brief);
  const selected=values.get('colour');
  let colour=selected?colourLabel(selected):'To discuss';
  if(selected==='Other')colour=(values.get('customColour')?.trim() || 'Custom colour')+' (on request)';
  const branding=values.get('branding')==='custom'?'Custom logo requested':'No logo requested';
  const lines=['Trade enquiry for Novalynk Exim', '', 'Company: '+values.get('company').trim(), 'Business email: '+values.get('email').trim(), 'Product: '+values.get('product'), 'Colour: '+colour, 'Branding: '+branding];
  const logoDetails=values.get('logoDetails')?.trim();
  if(logoDetails)lines.push('Logo details: '+logoDetails);
  lines.push('Specification: 100% cotton, 460 GSM and above', 'Destination: '+values.get('destination'), '', 'Order details', values.get('details').trim() || 'To discuss with the export team.');
  const content=lines.join('\r\n');
  const message = document.createElement('p');
  message.textContent = tradeEmail ? 'Your brief is ready. Open your email app to send it, or save a copy.' : 'Your brief is ready. Download or copy it and share it with your Novalynk Exim contact.';
  result.append(message);
  if (tradeEmail) {
    const draft = document.createElement('a');
    draft.className = 'text-link';
    draft.textContent = 'Open email draft';
    draft.href = 'mailto:'+tradeEmail+'?subject='+encodeURIComponent('Trade enquiry · '+values.get('product'))+'&body='+encodeURIComponent(content);
    result.append(draft);
  }
  downloadUrl = URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));
  const download = document.createElement('a');
  download.className = 'text-link';
  download.href = downloadUrl;
  download.download = 'Novalynk-trade-enquiry.txt';
  download.textContent = 'Download brief';
  const copy = document.createElement('button');
  copy.className = 'text-link';
  copy.type = 'button';
  copy.textContent = 'Copy brief';
  copy.addEventListener('click',async () => {
    try { await navigator.clipboard.writeText(content); copy.textContent = 'Copied'; }
    catch { const text = document.createElement('textarea'); text.value = content; text.readOnly = true; text.setAttribute('aria-label','Enquiry text to copy'); result.append(text); text.select(); copy.hidden = true; }
  });
  result.append(download,copy);
  result.hidden = false;
});

one('.skip').onclick=e=>{e.preventDefault();one('h1,h2',document.getElementById(openRoom))?.focus();};
moveRoute(true);
