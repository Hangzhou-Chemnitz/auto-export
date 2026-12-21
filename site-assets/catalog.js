import {REGIONAL_SHORTLISTS, REVIEWED_AT} from './regional-models.js';
import {appUrl, vehicleUrl} from './site-paths.js?v=20261116-six';
import {readSearchOrder,orderModels,orderSummary} from './catalog-search-order.js?v=20261116-search';

const isZh=document.documentElement.lang==='zh-CN';
const t=(a,b)=>isZh?a:b;
const local=value=>value[isZh?'zh':'en'];
const grid=document.querySelector('.catalog-grid'),count=document.querySelector('#result-count');
const brand=document.querySelector('#brand'),type=document.querySelector('#body-type'),search=document.querySelector('#search');
const region=document.querySelector('#region'),regionPanel=document.querySelector('#region-reference');
const heading=document.querySelector('.catalog-intro h1'),intro=document.querySelector('.catalog-intro p');
const defaultHeading=heading.textContent,defaultIntro=intro.textContent;
const names={Toyota:'丰田',Nissan:'日产',Volkswagen:'大众',Geely:'吉利',Changan:'长安',Chery:'奇瑞',Jetour:'捷途',Zeekr:'极氪',Honda:'本田',Hyundai:'现代',Kia:'起亚',Audi:'奥迪',AION:'广汽埃安'};
const typeNames={Sedan:'轿车',Hatchback:'两厢车',SUV:'SUV',MPV:'MPV'};
const bodyStyles=Object.keys(typeNames);
// Search spellings only. Overseas names never change the card, trim or destination URL.
const brandSpellings={
 Toyota:['Тойота','Тоёта'], Volkswagen:['Фольксваген','VW'], JETTA:['Джетта'],
 Geely:['Джили','Джили Авто'], Zeekr:['Зикр'], Nissan:['Ниссан','Нисан'], Kia:['Киа'],
 Hyundai:['Хендай','Хундай','Хендэ'], Jetour:['Джетур'], Audi:['Ауди'], Honda:['Хонда'],
 Chery:['Чери'], MG:['МГ','Эм Джи'], Changan:['Чанган'], AION:['Айон','Аион','GAC AION','ГАК Аион']
};
const modelSpellings={
 RAV4:['РАВ4'], Corolla:['Королла'], 'Corolla Cross':['Королла Кросс'], Camry:['Камри','Кэмри'],
 Highlander:['Хайлендер'], Frontlander:['Фронтлендер'], Granvia:['Гранвия'], bZ3:['БЗ3'],
 'Teramont Pro':['Терамонт Про'], 'Tharu XR':['Тару XR'], 'T-Roc':['Ти Рок','Т Рок'], Golf:['Гольф'],
 'Jetta VS5':['VS5','ВС5','Джетта VS5'], Coolray:['Кулрей','Кулрэй'], Boyue:['Боюэ'],
 'Xingyue L':['Monjaro','Монджаро','Монжаро','Синъюэ L','星越L'],
 'Xingyue L PLUS':['Monjaro','Монджаро','Монжаро','Monjaro Plus','Монджаро Плюс','Монджаро Plus','Синъюэ L Плюс'],
 Niuzai:['Нюцзай'], 'Galaxy M9':['Галакси M9','Галакси М9'], '9X':['9Х'],
 Teana:['Теана'], N7:['Н7'], N6:['Н6'], Qashqai:['Кашкай'], 'X-Trail':['Икс Трейл','Х Трейл'],
 NX8:['НХ8'], Sylphy:['Сильфи'], Seltos:['Селтос'], KX1:['КХ1'], K3:['К3'], K5:['К5'],
 Sportage:['Спортейдж','Спортаж'], Elantra:['Элантра'], Dashing:['Дашинг'], X70:['Х70'],
 'Traveler 7':['Травелер 7'], 'Free Rider 7':['Фри Райдер 7'], Q5L:['Ку5Л'], Q3:['Ку3'], A5L:['А5Л'],
 'CR-V':['СРВ','Си Ар Ви'], 'Tiggo 3X':['Тигго 3Х','Тигго 3X'], 'Tiggo 5X':['Тигго 5Х','Тигго 5X'],
 MG5:['МГ5','5'], 'CS55 PLUS':['CS55 Плюс','ЦС55 Плюс'], 'CS75 PLUS':['CS75 Плюс','ЦС75 Плюс'],
 'X5 PLUS':['Х5 Плюс','X5 Плюс'], 'AION i60':['i60','И60','i60 R19','i60 700 LiDAR','2027 700 LiDAR'], 'AION Y':['Y','У']
};
const searchKey=value=>value.normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[\s_\p{Pd}]+/gu,'');
function searchIndex(m){
 const brands=[m.brand,m.brandGroup,names[m.brand],...(brandSpellings[m.brand]||[])].filter(Boolean).map(searchKey);
 const labels=[m.name,m.nameZh,...(m.searchAliases||[]),...(modelSpellings[m.name]||[])].filter(Boolean).map(searchKey);
 const full=new Set();
 if(m.title)full.add(searchKey(m.title));
 for(const b of new Set(brands)){
  for(const label of labels)full.add(b+label);
 }
 return {full,parts:[...brands,...labels,...full]};
}
function matchingModels(items,value){
 const q=searchKey(value);
 if(!q)return items;
 // A complete name selects the requested model, not a longer sibling (Corolla Cross, PLUS).
 const exact=items.filter(m=>m.searchIndex.full.has(q));
 return exact.length?exact:items.filter(m=>m.searchIndex.parts.some(part=>part.includes(q)));
}
const bodyStyle=label=>bodyStyles.find(style=>new RegExp('\\b'+style+'\\b','i').test(label))||label;
const selectedOption=(select,value)=>[...select.options].find(option=>option.value.toLowerCase()===(value||'').toLowerCase())?.value||'';
let models=[],searchOrder={status:'unavailable',rankedModelIds:[]};
let sort=document.querySelector('#catalog-sort');
if(!sort){const label=document.createElement('label');label.dataset.catalogSort='';label.textContent=t('排序方式','Sort by');sort=document.createElement('select');sort.id='catalog-sort';sort.add(new Option(t('官网搜索关注度','Website search attention'),'search'));sort.add(new Option(t('目录顺序','Catalogue order'),'catalog'));label.append(sort);document.querySelector('#clear-filters').before(label);}
let orderNote=document.querySelector('#catalog-order-note');
if(!orderNote){orderNote=document.createElement('div');orderNote.id='catalog-order-note';orderNote.className='catalog-order-note';document.querySelector('.catalog-toolbar').after(orderNote);}
// Keep the localized offer in the static HTML for search engines and use it again after filtering.
const offerFilter=document.querySelector('#i60-filter');
const offerCard=grid.querySelector('.catalog-card[data-featured]');
const featuredId=offerCard?.dataset.modelId;
const defaultOrder=featuredId?'featured':'search';
let onlyFeatured=false;
function renderOrderNote(){
 orderNote.hidden=sort.value==='featured';
 if(orderNote.hidden)return;
 orderNote.replaceChildren();const text=document.createElement('p');text.textContent=orderSummary(searchOrder,isZh,sort.value,!!region.value);orderNote.append(text);
 const details=document.createElement('details'),title=document.createElement('summary'),method=document.createElement('p');title.textContent=t('排序依据','How this order works');
 method.textContent=t('采用Google Search Console已完成处理的数据，合并同一车型中英文规范页面的搜索展示次数，展示次数相同再参考点击次数；最多使用近28天、新版上线后的可用记录。至少5次展示且覆盖2天后才参与前排排序；少量或未返回记录不等于零热度，其他车型保留目录顺序。这不是全网搜索量、销量或实时热门榜。','Uses finalized Google Search Console records: EN/ZH canonical-page impressions are combined per model, with clicks breaking ties. Uses up to 28 days of available post-launch data. At least 5 impressions across 2 days are required for priority ordering; limited or unreturned records are not zero interest, and other models retain catalogue order. This is not market-wide search volume, sales or a live popularity chart.');details.append(title,method);orderNote.append(details);
}
function syncFilterURL(){
 const url=new URL(location.href);
 for(const [key,value] of [['brand',brand.value],['type',type.value],['q',search.value.trim()],['region',region.value]]){
  if(value)url.searchParams.set(key,value);else url.searchParams.delete(key);
 }
 // The six-language switch carries the sort parameter across catalogue pages.
 const order=sort.value+(onlyFeatured?'-offer':'');
 if(order===defaultOrder)url.searchParams.delete('sort');else url.searchParams.set('sort',order);
 url.searchParams.delete('featured');
 if(url.href!==location.href)history.replaceState(null,'',url);
 const languageLink=document.querySelector('[data-language-peer]')||document.querySelector('.preview > a');
 if(languageLink){const target=new URL(languageLink.href,location.href);target.search=url.search;languageLink.href=target.href;}
}
function renderRegion(reference){
 const keepOpen=regionPanel.dataset.region===region.value&&regionPanel.querySelector('details')?.open;
 regionPanel.replaceChildren();regionPanel.hidden=!reference;regionPanel.dataset.region=region.value;
 heading.textContent=reference?local(reference.label)+t(' · 选车参考',' · Model shortlist'):defaultHeading;
 intro.textContent=reference?local(reference.scope):defaultIntro;
 if(!reference)return;
 const title=document.createElement('h2');title.id='region-title';title.textContent=t('为什么展示这些车型？','Why these models?');
 const note=document.createElement('p');note.textContent=local(reference.caveat);
 const details=document.createElement('details');details.open=!!keepOpen;
 const summary=document.createElement('summary');summary.textContent=reference.sources.length?t('查看市场资料与筛选依据','Market sources & selection method'):t('查看选车说明','About this selection');
 const method=document.createElement('p');method.textContent=reference.sources.length?t('根据注明国家和统计期的公开车型销量 / 登记数据，与现有目录匹配。仅选部分车型，展示顺序不是销量排名；不同国家、时期或统计口径的数据不合并计算。','Selected nameplates are matched to our catalogue using public sales/registration reports for the stated markets and periods. This is a partial shortlist, not a sales ranking; figures from different countries, periods or methods are not combined.'):t('未指定具体市场，先展示首页现有主推车型；不使用其他区域的数据推断当地热度。','With no specific market selected, this list shows the models already featured on our homepage. It does not infer local popularity from another region’s data.');
 const date=document.createElement('p');date.className='region-reviewed';date.textContent=t('资料整理：','Research reviewed: ')+REVIEWED_AT+t('；非实时榜单，最新销量和供货需另行确认。','; not a live ranking. Verify newer sales figures and availability separately.');
 details.append(summary,method);
 if(reference.sources.length){
  const list=document.createElement('ul');
  for(const source of reference.sources){
   const row=document.createElement('li'),link=document.createElement('a'),kind=document.createElement('span');
   link.href=source.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=local(source.title);
   kind.textContent=' — '+local(source.type);row.append(link,kind);list.append(row);
  }
  details.append(list);
 }
 details.append(date);regionPanel.append(title,note,details);
}
function render(){
 const reference=REGIONAL_SHORTLISTS[region.value];
 const evidence=new Map((reference?.models||[]).map(item=>[item.id,item]));
 const candidates=reference?reference.models.map(item=>models.find(model=>model.id===item.id)).filter(Boolean):models;
 const items=matchingModels(candidates,search.value).filter(m=>
  (!onlyFeatured||m.id===featuredId)&&
  (!brand.value||(m.brandGroup||m.brand)===brand.value)&&
  (!type.value||(bodyStyles.includes(type.value)?m.bodyStyle===type.value:m.type===type.value)));
 syncFilterURL();
 renderRegion(reference);
 renderOrderNote();
 count.textContent=reference?t('显示 '+items.length+' / '+candidates.length+' 款区域参考车型',items.length+' of '+candidates.length+' shortlisted models'):t('显示 '+items.length+' / '+models.length+' 款车型',items.length+' of '+models.length+' models');
 grid.replaceChildren();
 const ordered=orderModels(items,searchOrder,sort.value);
 if(sort.value==='featured'){
  const position=ordered.findIndex(m=>m.id===featuredId);
  if(position>0)ordered.unshift(...ordered.splice(position,1));
 }
 for(const m of ordered){
  if(m.id===featuredId){
   const card=offerCard.cloneNode(true),item=evidence.get(m.id);
   if(item){const p=document.createElement('p');p.className='catalog-market-note';p.dataset.match=item.match;p.textContent=local(item.evidence);card.querySelector('.catalog-body h2').after(p);}
   grid.append(card);continue;
  }
  const a=document.createElement('a');a.className='catalog-card';a.href=vehicleUrl(m.id,isZh);a.dataset.modelId=m.id;
  const photo=document.createElement('div');photo.className='catalog-photo';
  const img=document.createElement('img');img.src=m.image;img.alt=m.title;img.loading='lazy';img.width=640;img.height=480;
  const badge=document.createElement('span');badge.textContent=isZh?(typeNames[m.type]||m.type):m.type;photo.append(img,badge);
  const body=document.createElement('div');body.className='catalog-body';
  const small=document.createElement('small');small.textContent=isZh?(names[m.brand]||m.brand)+' / '+m.brand:m.brand.toUpperCase();
  const title=document.createElement('h2');title.textContent=isZh?m.nameZh||m.name:m.name;
  const note=document.createElement('p');note.textContent=m.catalogNote?local(m.catalogNote):m.commerceStatus==='presale'?t('仅大师典藏版 · 预售资料，供货与交期另行确认。','Master Collection only · Presale specifications; confirm supply and delivery.'):t('具体版本与供货情况，请询价确认。','Confirm the version and availability on inquiry.');
  const cta=document.createElement('span');cta.className='catalog-card-link';cta.textContent=t('查看车型与配置 ↗','View model & specifications ↗');
  body.append(small,title);
  if(evidence.has(m.id)){
   const item=evidence.get(m.id),marketNote=document.createElement('p');marketNote.className='catalog-market-note';marketNote.dataset.match=item.match;marketNote.textContent=local(item.evidence);body.append(marketNote);
  }
  body.append(note,cta);a.append(photo,body);grid.append(a);
 }
 if(!items.length){const e=document.createElement('div');e.className='catalog-empty';e.textContent=t('没有匹配的车型，请调整筛选或清除条件。','No matching models. Adjust or clear your filters.');grid.append(e)}
}
[brand,type,search,region,sort].forEach(e=>e.addEventListener('input',render));
document.querySelector('#clear-filters').onclick=()=>{brand.value=type.value=search.value=region.value='';sort.value=defaultOrder;onlyFeatured=false;offerFilter?.setAttribute('aria-pressed','false');render()};
(async()=>{try{
 const signal=typeof AbortSignal.timeout==='function'?AbortSignal.timeout(5000):undefined;
 const [res,attention]=await Promise.all([fetch(appUrl('data/catalog-models.json?v=20261113-aion-y-gallery')),fetch(appUrl('data/catalog-search-attention.json'),{cache:'no-cache',signal}).then(r=>r.ok?r.json():null).catch(()=>null)]);if(!res.ok)throw Error();
 const data=await res.json();
 models=data.map(m=>({...m,image:appUrl(m.image),searchIndex:searchIndex(m)}));
 searchOrder=readSearchOrder(attention,models);
 for(const control of [brand,type,region]) while(control.options.length>1)control.remove(1);
 for(const b of [...new Set(models.map(m=>m.brandGroup||m.brand))])brand.add(new Option(isZh?(names[b]||b)+' · '+b:b,b));
 for(const b of [...new Set(models.map(m=>m.type))])type.add(new Option(isZh?(typeNames[b]||b):b,b));
 for(const [key,reference] of Object.entries(REGIONAL_SHORTLISTS))region.add(new Option(local(reference.label),key));
 const params=new URLSearchParams(location.search);
 brand.value=selectedOption(brand,params.get('brand'));
 type.value=selectedOption(type,params.get('type'));
 region.value=selectedOption(region,params.get('region'));
 const requested=params.get('sort')||'';
 sort.value=selectedOption(sort,requested.replace(/-offer$/,''))||defaultOrder;
 if(offerFilter&&offerCard){
  onlyFeatured=params.get('featured')==='1'||/^(featured|catalog|search)-offer$/.test(requested);
  offerFilter.setAttribute('aria-pressed',String(onlyFeatured));
  offerFilter.onclick=()=>{onlyFeatured=!onlyFeatured;offerFilter.setAttribute('aria-pressed',String(onlyFeatured));render()};
  offerFilter.disabled=false;
 }
 search.value=params.get('q')||'';render();
 }catch(e){count.textContent=t('目录暂时无法加载','Catalogue unavailable');if(!grid.children.length)grid.textContent=t('请刷新重试，或使用页首的获取报价联系团队。','Please refresh or contact our team for a quote.')}
})();
