(() => {
  const menu = document.getElementById('mnav');
  const toggle = document.querySelector('.burger');
  document.addEventListener('focusin', event => {
    if (!menu.hidden && !menu.contains(event.target) && !toggle.contains(event.target)) {
      toggle.click();
    }
  });

  const panel = document.querySelector('.requests');
  const play = panel.querySelector('.play');
  const next = panel.querySelector('.next');
  const items = [...panel.querySelectorAll('li')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, timer;
  function advance() {
    items[index].hidden = true;
    index = (index + 1) % items.length;
    items[index].hidden = false;
  }
  function setPlaying(on) {
    clearInterval(timer);
    panel.classList.toggle('paused', !on);
    play.textContent = on ? 'Ⅱ' : '▶';
    play.setAttribute('aria-label', on ? play.dataset.stop : play.dataset.start);
    panel.querySelector('ul').setAttribute('aria-live', on ? 'off' : 'polite');
    if (on) timer = setInterval(advance, 5200);
  }
  play.onclick = () => setPlaying(panel.classList.contains('paused'));
  next.onclick = () => { setPlaying(false); advance(); };
  motion.addEventListener('change', () => setPlaying(!motion.matches));
  setPlaying(!motion.matches);
  panel.querySelector('.sample-buttons').hidden = false;
  // Bring the chosen service into a fresh inquiry, always preserving the visitor's edits.
  const message = document.querySelector('#contact textarea[data-interest]');
  let suggestion = '';
  document.querySelectorAll('#order .direct a[href="#contact"], [data-service]').forEach(link => {
    link.addEventListener('click', () => {
      if (!message || (message.value && message.value !== suggestion)) return;
      const name = link.dataset.service || link.querySelector('.name').firstChild.textContent.trim();
      suggestion = message.dataset.interest + ' ' + name + '.\n';
      message.value = suggestion;
    });
  });
})();
