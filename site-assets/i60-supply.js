(() => {
  'use strict';
  const panel = document.querySelector('#supply.i60-supply');
  if (!panel) return;
  const quantity = panel.querySelector('#batch-units');
  const buttons = panel.querySelectorAll('[data-unit]');
  const links = document.querySelectorAll('a.i60-quote');
  const quote = new URL(panel.querySelector('a.i60-quote').href);
  const valid = q => /^[1-9]\d*$/.test(q) && Number.isSafeInteger(Number(q));
  const initial = new URLSearchParams(location.search).get('qty');
  if (valid(initial)) quantity.value = initial;

  function sync() {
    const q = quantity.value;
    const ok = valid(q);
    quantity.setCustomValidity(ok ? '' : quantity.labels[0].textContent + ': 1, 2, 3, …');
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.unit === q)));
    if (ok) quote.searchParams.set('qty', q);
    for (const a of links) {
      a.setAttribute('href', ok ? quote.pathname + quote.search : '#supply');
    }
  }
  buttons.forEach(b => b.addEventListener('click', () => {
    quantity.value = b.dataset.unit;
    sync();
  }));
  quantity.addEventListener('input', sync);
  quantity.addEventListener('change', sync);
  links.forEach(a => a.addEventListener('click', event => {
    sync();
    if (!quantity.reportValidity()) event.preventDefault();
  }));
  // Let the site build peer links (including the selected trim), then carry only units.
  document.querySelectorAll('a[data-language-switch]').forEach(a => a.addEventListener('click', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        !valid(quantity.value) || quantity.value === '1') return;
    const peer = new URL(a.href);
    peer.searchParams.set('qty', quantity.value);
    peer.hash = 'supply';
    event.preventDefault();
    location.assign(peer.href);
  }));
  window.addEventListener('pageshow', sync);
  sync();
})();
