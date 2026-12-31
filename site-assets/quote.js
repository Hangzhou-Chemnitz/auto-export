(function () {
 'use strict';
 const form = document.getElementById('quote-form'); if (!form) return;
 const script = document.currentScript;
 const params = new URLSearchParams(location.search);
 const batch = params.get('offer') === 'R19-W' && !params.has('model');
 const options = {scope:'quote',surface:'quote'};
 // A fresh explicit model (including an empty one) wins over the previous draft.
 if (params.has('model')) {
  const rawModel=params.get('model').slice(0,1000);
  options.modelOverride = window.ChemnitzI18n?.t(rawModel)||rawModel;
  form.elements.namedItem('model').value = options.modelOverride;
 }
 // Consume prefill once; never propagate personal text via URLs or referrers.
 if (location.search || location.hash) history.replaceState(null,'',location.pathname);
 if (batch) form.inert = true;
 document.querySelectorAll('.preview > a, #language-link, [data-language-switch]').forEach(link => {
  const url = new URL(link.href,location.href); url.search = ''; url.hash = ''; link.href = url.href;
 });
 const ready = batch
  ? import(new URL('i60-quote.js?v=wholesale1231',script.src).href).then(module => {
     module.bindI60(form,params);
     form.inert = false;
    }).catch(() => {
     // If the offer assets fail to load, do not submit an incomplete inquiry.
     const retry = document.createElement('a');
     retry.className = 'text-link';
     retry.href = location.pathname + '?offer=R19-W&qty=' + (/^[1-9]\d*$/.test(params.get('qty')) ? params.get('qty') : '1');
     retry.textContent = 'GAC AION i60 · R19-W ↻';
     form.hidden = true;
     form.before(retry);
    })
  : import(new URL('inquiry-draft.js?v=wholesale1231',script.src).href).then(() => window.ChemnitzInquiry.bind(form,options));
 function pending(event) { event.preventDefault(); event.stopImmediatePropagation(); ready.then(() => {form.removeEventListener('submit',pending,true);form.requestSubmit();}); }
 form.addEventListener('submit',pending,true);
 ready.then(() => form.removeEventListener('submit',pending,true));
})();
