(() => {
  const menu = document.getElementById('mnav');
  const toggle = document.querySelector('.burger');
  document.addEventListener('focusin', event => {
    if (!menu.hidden && !menu.contains(event.target) && !toggle.contains(event.target)) {
      toggle.click();
    }
  });

  const panel = document.querySelector('.sb-model');
  const controls = panel.querySelector('.sb-switch');
  const buttons = controls.querySelectorAll('button');
  controls.hidden = false;
  buttons.forEach(button => button.addEventListener('click', () => {
    panel.dataset.active = button.dataset.layer;
    panel.querySelector('.sb-example').textContent = button.dataset.example;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  }));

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
