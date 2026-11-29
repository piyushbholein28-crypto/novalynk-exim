(() => {
  const root = document.documentElement;
  const overlay = document.getElementById('arrival');
  if (!root.classList.contains('arriving')) { overlay.remove(); return; }
  const background = overlay.querySelector('.arrival-field');
  const mark = overlay.querySelector('.arrival-art');
  const image = mark.querySelector('img');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const content = [...document.querySelectorAll('.mast, main, .skip')];
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  let leaving = false, finished = false;

  function finish() {
    if (finished) return;
    finished = true;
    clearTimeout(window.arrivalDeadline);
    root.classList.remove('arriving');
    content.forEach(el => el.inert = false);
    const hadFocus = overlay.contains(document.activeElement);
    overlay.remove();
    if (hadFocus) document.querySelector('.room:not([hidden]) h1,.room:not([hidden]) h2')?.focus({preventScroll:true});
    try { sessionStorage.setItem('novalynk-arrival','1'); } catch {}
    document.dispatchEvent(new Event('arrivalcomplete'));
  }
  async function leave() {
    if (leaving || finished) return;
    leaving = true;
    if (reduced || !mark.animate) { finish(); return; }
    const intro = overlay.querySelector('button');
    intro.style.opacity = '0';
    const hero = document.querySelector('#scene-img');
    const toHero = document.body.dataset.room === 'home' && document.querySelector('#home').dataset.scene === '0';
    let transform = 'translateY(-8px) scale(1.04)';
    if (toHero) {
      const dest = hero.getBoundingClientRect(), start = mark.getBoundingClientRect();
      const dx = dest.left + dest.width/2 - start.left - start.width/2;
      const dy = dest.top + dest.height/2 - start.top - start.height/2;
      transform = 'translate('+dx+'px,'+dy+'px) scale('+dest.width/start.width+')';
    }
    const timing = {duration:toHero?510:320,easing:'cubic-bezier(.32,0,.16,1)',fill:'forwards'};
    background.animate([{opacity:1},{opacity:0}],timing);
    const flight = mark.animate([{transform:'none',opacity:1},{transform,opacity:0}],timing);
    await flight.finished.catch(()=>{});
    finish();
  }
  content.forEach(el => el.inert = true);
  document.addEventListener('arrivaltimeout',finish,{once:true});
  window.addEventListener('hashchange',finish,{once:true});
  window.addEventListener('pagehide',finish,{once:true});
  overlay.querySelector('button').onclick = finish;
  overlay.addEventListener('keydown',event => { if (event.key==='Escape') finish(); });
  const imageReady = image.decode().catch(async () => {
    image.src = 'assets/cotton-orbit-580.webp';
    await image.decode().catch(()=>{});
  });
  imageReady.then(() => {
    const active = document.querySelector('.room:not([hidden]) #scene-img,.room:not([hidden]) #detail-photo,.room:not([hidden]) .is-current img');
    const ready = active?.decode().catch(()=>{});
    return Promise.all([Promise.race([ready,wait(650)]),wait(reduced?0:560)]);
  }).then(leave);
})();
