/* Native document scroll supplies a single playhead for each pinned scene. */
(() => {
  'use strict';
  const find = selector => document.querySelector(selector);
  const list = selector => [...document.querySelectorAll(selector)];
  const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  const smooth = value => { const t = clamp(value); return t * t * (3 - 2 * t); };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const short = matchMedia('(max-height:570px)');
  const narrow = matchMedia('(max-width:620px)');
  const staticFrames = () => reduced.matches || short.matches;
  const tracks = {home:find('.home-track'), export:find('.voyage-track'), about:find('.story-track')};
  const pins = {home:find('.home-stage'), export:find('.voyage-pin'), about:find('.story-pin')};
  const marketButtons = list('[data-market]');
  const storyButtons = list('.story-deck button');
  const storyCards = list('.story-card');
  const fields = [
    ['Material study','Inside the loop.','Look closely at terry cotton. The little loops give a bath towel its raised, textured surface.','Browse products','Terry pile','#collection'],
    ['Export desk','Follow the route.','Trace five routes from India and choose the destination for your order.','Explore the globe','Indian origin','#export'],
    ['Our story','Before the weave.','A cotton boll, a strand of yarn, an everyday towel. Our story begins with the fibre.','Read our story','Cotton boll','#about']
  ];
  const modules = new Map();
  let room = '', stage = -1, generation = 0, raf = 0, manual = 0;
  let renderer, renderMode = '', renderPending = false, renderFailed = false;
  let routeIndex = -1, chapterIndex = -1, lastProgress = -1, macroVisible = false, enteredFromEnd = false;
  let lastTick = 0, distance = 1, origin = 0, scrollMove;
  const textEase = 'cubic-bezier(.2,.7,.2,1)';
  function measure() {
    if (!tracks[room]) return;
    const box = tracks[room].getBoundingClientRect();
    distance = Math.max(1, tracks[room].offsetHeight - pins[room].offsetHeight);
    origin = window.scrollY + box.top;
  }

  function loadScript(file) {
    if (!modules.has(file)) {
      const promise = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = file;
        script.onload = resolve;
        script.onerror = () => { modules.delete(file); script.remove(); reject(new Error(file)); };
        document.head.append(script);
      });
      modules.set(file,promise);
    }
    return modules.get(file);
  }

  function releaseRenderer() {
    renderer?.destroy();
    renderer = null;
    renderMode = '';
    for (const node of list('#hero-relief,#plant-relief,#export-globe')) node.hidden = true;
    for (const img of list('.is-relief')) img.classList.remove('is-relief');
    find('#globe-still').hidden = false;
  }

  async function mount(mode) {
    if (renderPending || renderFailed || renderer) return;
    renderPending = true;
    const version = generation;
    try {
      if (mode === 'globe') {
        await loadScript('globe.js');
        if (version !== generation) return;
        const canvas = find('#export-globe');
        canvas.hidden = false;
        renderer = window.NovalynkGlobe.mount(canvas);
        find('#globe-still').hidden = true;
      } else {
        const inStory = room === 'about';
        const img = find(inStory ? '#plant-still' : '#scene-img');
        const canvas = find(inStory ? '#plant-relief' : '#hero-relief');
        await Promise.all([loadScript('relief.js'), img.decode()]);
        if (version !== generation) return;
        canvas.hidden = false;
        renderer = window.NovalynkRelief.mount(canvas,img,mode);
        img.classList.add('is-relief');
      }
      renderMode = mode;
      lastProgress = -1;
      schedule();
    } catch {
      if (version === generation) { releaseRenderer(); renderFailed = true; }
    } finally {
      if (version === generation) renderPending = false;
    }
  }

  document.addEventListener('relieflost', () => {
    releaseRenderer();
    renderFailed = true;
  });

  function playhead() {
    return staticFrames() ? manual : clamp((window.scrollY-origin)/distance);
  }
  function seek(value) {
    manual = clamp(value);
    if (staticFrames()) { update(true); return; }
    measure();
    const from = window.scrollY, to = origin + distance * manual;
    scrollMove = {from,to,start:performance.now(),duration:Math.min(470,235+Math.abs(to-from)*.10)};
    schedule();
  }
  function interruptSeek() { scrollMove = null; delete find('#route-enquire').dataset.destination; }
  window.addEventListener('wheel',interruptSeek,{passive:true});
  window.addEventListener('touchstart',event=>{
    if(!event.target.closest?.('button,a')) interruptSeek();
  },{passive:true});
  window.addEventListener('touchmove',interruptSeek,{passive:true});
  window.addEventListener('keydown',event=>{
    if(event.key===' ' && event.target.closest?.('button,a')) return;
    if (['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(event.key)) interruptSeek();
  });

  function reveal(control, show) {
    control.inert = !show;
    control.setAttribute('aria-hidden',String(!show));
  }
  function drawHome(p) {
    const ease = smooth(p/.78);
    const exit = staticFrames() ? 0 : smooth((p-.84)/.16);
    const macro = smooth((p-.28)/.42);
    const pin = pins.home;
    pin.style.setProperty('--art-zoom',String(1 + ease * (narrow.matches ? .59 : .87) + exit*.5));
    pin.style.setProperty('--art-roll',(ease * -16 - exit*6)+'deg');
    pin.style.setProperty('--art-x',(ease * (narrow.matches ? 12 : 23))+'vw');
    pin.style.setProperty('--art-y',(ease * (narrow.matches ? -8 : 10))+'vh');
    pin.style.setProperty('--intro-opacity',String(1 - smooth(p/.43)));
    pin.style.setProperty('--intro-y',(-ease*70)+'px');
    pin.style.setProperty('--intro-size',String(1 + smooth(p/.55) * .065));
    pin.style.setProperty('--macro',String(macro));
    pin.style.setProperty('--macro-shift',(26*(1-macro))+'px');
    pin.style.setProperty('--scrub-line',(p*68)+'%');
    if ((p > .43) !== macroVisible || lastProgress < 0) {
      macroVisible = p > .43;
      reveal(find('.scene-copy'),!macroVisible);
      reveal(find('.macro-copy'),macroVisible);
      for (const control of list('.home .edge')) reveal(control,!macroVisible);
      find('#hero-scrub span:last-child').textContent = macroVisible ? 'Back to opening' : staticFrames() ? 'Explore detail' : 'Scroll to explore';
    }
    if (!staticFrames() && p > .008 && stage !== 1) mount(stage === 0 ? 'knot' : 'boll');
    if (renderer && renderMode !== 'globe') renderer.render(ease);
    // The final native scroll interval carries the visitor into the selected room.
    if (p < .95) enteredFromEnd = false;
    if (!staticFrames() && p >= .998 && !enteredFromEnd && !find('#menu').open && (!location.hash || /^#(?:home|main|top)(?:\/|$)/.test(location.hash))) {
      enteredFromEnd = true;
      location.hash=fields[stage][5];
    }
  }

  function drawVoyage(p) {
    const value = clamp(p) * marketButtons.length;
    const idx = Math.min(marketButtons.length-1,Math.floor(value));
    const local = Math.min(1,value-idx);
    if (idx !== routeIndex) {
      routeIndex = idx;
      find('#target-name').textContent = marketButtons[idx].textContent;
      if (find('#route-enquire').dataset.destination === marketButtons[idx].textContent) delete find('#route-enquire').dataset.destination;
      find('#route-count').textContent = String(idx+1).padStart(2,'0')+' / 05';
      marketButtons.forEach((button,i) => button.setAttribute('aria-pressed',String(i===idx)));
      if (!reduced.matches) {
        const label = find('#target-name');
        label.getAnimations().forEach(a=>a.cancel());
        label.animate([{opacity:.58,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:230,easing:textEase});
      }
    }
    mount('globe');
    if (renderMode === 'globe') renderer.render(idx,local);
  }

  function drawStory(p) {
    const idx = Math.min(storyCards.length-1, Math.floor(p*storyCards.length));
    const ease = smooth(p);
    const turn = (1-Math.cos(p*Math.PI*1.53))*.5;
    const pin = pins.about;
    pin.style.setProperty('--plant-zoom',String((narrow.matches ? .82 : .87) + turn * (narrow.matches ? .27 : .40)));
    pin.style.setProperty('--plant-x',(ease * -2)+'%');
    pin.style.setProperty('--plant-y',(-turn * 3)+'%');
    pin.style.setProperty('--plant-roll',(ease * -11)+'deg');
    pin.style.setProperty('--story-shade',ease.toFixed(3));
    if (idx !== chapterIndex) {
      chapterIndex = idx;
      storyCards.forEach((card,i) => {card.hidden = i !== idx;});
      find('#about').setAttribute('aria-labelledby',storyCards[idx].querySelector('h2,h3').id);
      storyButtons.forEach((b,i) => b.setAttribute('aria-pressed',String(i===idx)));
      find('#story-count').textContent = String(idx+1).padStart(2,'0')+' / 03';
      find('#plant-caption').textContent = ['Cotton boll','Open fibre','Indian origin'][idx];
    }
    if (!staticFrames() && p > .006) mount('boll');
    if (renderMode === 'boll') renderer.render(turn);
  }

  function update(force=false, now=performance.now()) {
    if (force && raf) cancelAnimationFrame(raf);
    raf = 0;
    if (!tracks[room] || document.hidden) {
      document.body.toggleAttribute('data-scrolled',window.scrollY>35);
      return;
    }
    if (scrollMove) {
      const t = clamp((now-scrollMove.start)/scrollMove.duration);
      window.scrollTo({top:scrollMove.from+(scrollMove.to-scrollMove.from)*smooth(t),behavior:'instant'});
      if (t===1) scrollMove=null;
    }
    document.body.toggleAttribute('data-scrolled',window.scrollY>35);
    const target = playhead();
    // Keep document scrolling native. Only the camera eases between wheel/touch samples.
    const elapsed = Math.min(48,Math.max(8,now-lastTick));
    lastTick = now;
    const direct = force || staticFrames() || lastProgress<0 || scrollMove;
    const p = direct || Math.abs(target-lastProgress)<.0007
      ? target : lastProgress+(target-lastProgress)*(1-Math.exp(-elapsed/57));
    if (force || p!==lastProgress) {
      if (room==='home') drawHome(p);
      if (room==='export') drawVoyage(p);
      if (room==='about') drawStory(p);
      lastProgress = p;
    }
    if (scrollMove || Math.abs(p-target)>.0001) schedule();
  }
  function schedule() {
    if (!raf) raf = requestAnimationFrame(time=>update(false,time));
  }

  function activate(id, index) {
    if (id === room && (id !== 'home' || stage === index)) {schedule();return;}
    generation++;
    scrollMove=null;
    enteredFromEnd=false;
    releaseRenderer();
    renderPending = false;
    renderFailed = false;
    lastProgress = -1;
    routeIndex = chapterIndex = -1;
    manual = id === 'export' && staticFrames() ? .75/marketButtons.length : 0;
    room = id;
    stage = index;
    if (id==='export') {
      delete find('#market-enquire').dataset.destination;
      delete find('#route-enquire').dataset.destination;
      find('#market-enquire').textContent='Prepare a trade enquiry';
    }
    if (id==='home') {
      const [label,title,description,action,sight,href] = fields[stage];
      find('#macro-label').textContent=label;
      find('#macro-title').textContent=title;
      find('#macro-description').textContent=description;
      find('#macro-enter span').textContent=action;
      find('#macro-enter').href=href;
      find('#sight-label').textContent=sight;
    }
    find('#globe-instruction').textContent=staticFrames()?'Choose a target market':'Scroll to trace a route';
    measure();
    update(true);
  }
  function changeMotionPreference() {
    const id = room, index = stage, progress = lastProgress;
    room = '';
    activate(id,index);
    if (tracks[id] && progress > 0) seek(Math.min(progress,.99));
  }
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',()=>{measure();schedule();},{passive:true});
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change',changeMotionPreference);
  short.addEventListener('change',changeMotionPreference);
  find('#hero-scrub').addEventListener('click',()=>seek(macroVisible ? 0 : .78));
  function rememberMarket(destination) {
    const enquiry=find('#market-enquire');
    enquiry.dataset.destination=destination;
    enquiry.textContent='Enquire for '+destination;
  }
  marketButtons.forEach((button,i)=>button.addEventListener('click',()=>{
    rememberMarket(button.textContent);
    find('#route-enquire').dataset.destination=button.textContent;
    seek((i+.75)/marketButtons.length);
  }));
  storyButtons.forEach((button,i)=>button.addEventListener('click',()=>seek(i===0?0:(i+.35)/storyCards.length)));
  find('#skip-globe').addEventListener('click',()=>{
    rememberMarket(find('#route-enquire').dataset.destination || marketButtons[routeIndex].textContent);
    const section=find('#export-process');
    interruptSeek();
    section.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});
    section.querySelector('h3').focus({preventScroll:true});
  });

  function warmRelief() {
    if (!staticFrames() && !document.hidden && (room==='about' || (room==='home' && stage!==1))) {
      const id=generation;
      const prepare=()=>{if(id===generation && !document.hidden) mount(room==='about' || stage===2?'boll':'knot');};
      if ('requestIdleCallback' in window) requestIdleCallback(prepare,{timeout:700});
      else setTimeout(prepare,120);
    }
  }
  document.addEventListener('arrivalcomplete',warmRelief);
  window.NovalynkMotion={activate,warmRelief};
})();
