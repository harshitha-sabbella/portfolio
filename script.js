const menu=document.querySelector('.menu'),nav=document.querySelector('.navlinks');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus()}});document.getElementById('print').addEventListener('click',()=>window.print());

/* Decorative cursor effect; never intercepts input and respects reduced motion. */
(() => {
  const media = window.matchMedia('(any-hover:hover) and (any-pointer:fine) and (prefers-reduced-motion:no-preference)');
  const glow = document.createElement('div');
  glow.className = 'cursor-spotlight';
  glow.setAttribute('aria-hidden', 'true');
  document.body.appendChild(glow);
  let frame = 0, point = null, activeButton = null;
  function clearButton() {
    if (!activeButton) return;
    activeButton.removeAttribute('data-cursor-glass');
    activeButton.style.removeProperty('--glass-x');
    activeButton.style.removeProperty('--glass-y');
    activeButton = null;
  }
  function hide() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0; point = null;
    glow.classList.remove('is-visible', 'is-interactive');
    clearButton();
  }
  function paint() {
    frame = 0;
    if (!point || !media.matches) return;
    const { x, y, target } = point;
    glow.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) translate(-50%,-50%)';
    glow.classList.add('is-visible');
    glow.classList.toggle('is-interactive', !!target?.closest('a,button'));
    const button = target?.closest('.button') || null;
    if (button !== activeButton) { clearButton(); activeButton = button; }
    if (activeButton) {
      const rect = activeButton.getBoundingClientRect();
      activeButton.setAttribute('data-cursor-glass', '');
      activeButton.style.setProperty('--glass-x', (x - rect.left) + 'px');
      activeButton.style.setProperty('--glass-y', (y - rect.top) + 'px');
    }
  }
  window.addEventListener('pointermove', (event) => {
    if (!media.matches || event.pointerType !== 'mouse') { hide(); return; }
    point = { x:event.clientX, y:event.clientY, target:event.target instanceof Element ? event.target : null };
    if (!frame) frame = requestAnimationFrame(paint);
  }, { passive:true });
  document.addEventListener('pointerout', (event) => { if (!event.relatedTarget) hide(); });
  window.addEventListener('blur', hide);
  document.addEventListener('visibilitychange', () => { if (document.hidden) hide(); });
  media.addEventListener('change', hide);
})();
