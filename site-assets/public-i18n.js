(()=>{
 'use strict';
 let context={};try{context=JSON.parse(document.getElementById('public-page-context')?.textContent||'{}');}catch{}
 const data=Object.assign({},window.ChemnitzLocale,context);if(!data.lang)return;
 const params=new URLSearchParams(location.search);
 const hybridEntry=data.kind==='model'&&['vehicle-config-camry','vehicle-config-corolla-cross'].includes(document.documentElement.dataset.model)
  &&!params.has('trim')&&params.get('powertrain')==='2.0-hybrid';
 if(hybridEntry){
  // This script runs in <head>. Keep the default petrol snapshot out of view
  // until the official sheet resolves the range or restores the normal default.
  const guard=document.createElement('style');
  guard.textContent='#specifications > :not(h2,.variant-unavailable),#model-faq,[data-model-quote],.nav-quote{display:none!important}';
  document.head.append(guard);
  document.addEventListener('DOMContentLoaded',()=>{
   if(!guard.isConnected)return;
   document.querySelectorAll('.variant-controls,.official-source').forEach(el=>el.remove());
   document.querySelectorAll('#spec-content,#selected-version,.faq-context,.faq-list').forEach(el=>el.replaceChildren());
   document.querySelector('.faq-panel')?.removeAttribute('data-trim');
   document.querySelectorAll('[data-model-quote],.nav-quote').forEach(el=>el.removeAttribute('href'));
  },{once:true});
  document.addEventListener('chemnitz:vehicle-view',()=>guard.remove(),{once:true});
 }
 const regex=new RegExp(hybridEntry?'2\\.0 Hybrid|'+data.pattern:data.pattern,'g'),terms=data.terms||{},dictionary=data.strings||{},unknown=new Set();
 function normalize(value){const vars=[];const key=String(value).replace(/\s+/g,' ').trim().replace(regex,s=>{const n=vars.length;vars.push(s);return '{'+n+'}';});return{key,vars};}
 function text(value){if(!data.translate||typeof value!=='string'||!value.trim())return value;const raw=value.trim(),plain=raw.replace(/\s+/g,' ');if(/^\/\s+/.test(plain))return value.replace(raw,'/ '+text(plain.replace(/^\/\s+/,'')));if(Object.hasOwn(data.rawStrings||{},plain))return value.replace(raw,data.rawStrings[plain]);if(Object.hasOwn(terms,plain))return value.replace(raw,terms[plain]);const {key,vars}=normalize(raw);const translated=dictionary[key];if(translated!==undefined)return value.replace(raw,translated.replace(/\{(\d+)\}/g,(_,n)=>terms[vars[n]]??vars[n]??''));if(/[A-Za-z]{3}/.test(key.replace(/\{\d+\}/g,''))&&!/^https?:|^\//.test(key))unknown.add(key);return value;}
 function localPath(raw,lang=data.lang){try{const u=new URL(raw,location.href);if(u.origin!==location.origin)return raw;const target=data.paths[u.pathname]?.[lang];if(!target)return raw;return target+u.search+u.hash;}catch{return raw;}}
 function peers(){const trim=new URL(location.href).searchParams.get('trim');for(const a of document.querySelectorAll('[data-language-code]')){const target=data.peers[a.dataset.languageCode];if(!target)continue;const u=new URL(target,location.href);if(data.kind==='model'&&trim&&/^[a-zA-Z0-9_-]{1,100}$/.test(trim))u.searchParams.set('trim',trim);else if(hybridEntry&&!trim)u.searchParams.set('powertrain','2.0-hybrid');else if(['catalogue','brand'].includes(data.kind)){for(const k of ['brand','type','region','q','sort']){const v=new URL(location.href).searchParams.get(k);if(v)u.searchParams.set(k,v);}}const next=u.pathname+u.search;if(a.getAttribute('href')!==next)a.setAttribute('href',next);}}
 function element(el){
  if(!(el instanceof Element)||el.closest('script,style,textarea,[data-language-code],.release-links'))return;
  for(const attr of ['alt','aria-label','placeholder','title','data-title','data-description'])if(el.hasAttribute(attr)){const old=el.getAttribute(attr),next=text(old);if(next!==old)el.setAttribute(attr,next);}
  if(el.tagName==='A'&&!el.hasAttribute('data-language-code')&&!el.closest('.release-links')){const old=el.getAttribute('href');if(old){const next=localPath(old);if(next!==old)el.setAttribute('href',next);}}
  if(el.tagName==='OPTION'&&!el.hasAttribute('value'))el.setAttribute('value',el.textContent);
 }
 function isolateDates(node){if(data.lang!=='ar'||node.parentElement.closest('option,[data-ltr-date]'))return;const matches=[...node.textContent.matchAll(/\d{4}[-–]\d{2}[-–]\d{2}/g)];if(!matches.length)return;const fragment=document.createDocumentFragment();let at=0;for(const m of matches){fragment.append(document.createTextNode(node.textContent.slice(at,m.index)));const date=document.createElement('bdi');date.dir='ltr';date.dataset.ltrDate='';date.textContent=m[0];fragment.append(date);at=m.index+m[0].length;}fragment.append(document.createTextNode(node.textContent.slice(at)));node.replaceWith(fragment);}
 function visit(node){if(node.nodeType===Node.TEXT_NODE){const p=node.parentElement;if(!p||p.closest('script,style,textarea,code,[data-language-code],.release-links,[data-ltr-date]'))return;if(p.tagName==='OPTION'&&!p.hasAttribute('value'))p.setAttribute('value',p.textContent);const next=text(node.textContent);if(next!==node.textContent)node.textContent=next;isolateDates(node);return;}if(node.nodeType!==Node.ELEMENT_NODE)return;element(node);if(node.matches('script,style,textarea,code,[data-language-code],.release-links,[data-ltr-date]'))return;for(const n of [...node.childNodes])visit(n);}
 function refresh(){visit(document.documentElement);peers();for(const input of document.querySelectorAll('[data-inquiry-model][readonly]'))input.value=text(input.value);}
 const observer=new MutationObserver(records=>{for(const r of records){if(r.type==='characterData')visit(r.target);else if(r.type==='attributes')element(r.target);else for(const n of r.addedNodes)visit(n);}peers();});
 observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['href','alt','aria-label','placeholder','title','data-title','data-description']});
 document.addEventListener('DOMContentLoaded',refresh);for(const event of ['chemnitz:vehicle-view','chemnitz:variant-select'])document.addEventListener(event,refresh);
 window.ChemnitzI18n=Object.freeze({t:text,normalize,pagePath:localPath,refresh,untranslated:unknown});
 refresh();
})();
