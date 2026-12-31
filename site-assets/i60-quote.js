// Only loaded for the dedicated i60 batch path. Reuse the production consent,
// contact routing, per-tab expiry and WhatsApp handoff with a separate draft.
import './inquiry-draft.js?v=wholesale1231';

const labels = {
  "zh": {
    "badge": "优势车源",
    "tagline": "19 寸轮毂免加价",
    "route": "霍尔果斯 · 中国侧",
    "model": "2027 款 700 激光雷达版 · 中规纯电",
    "view": "查看供货条件",
    "time": "希望在霍尔果斯提车的时间",
    "draft": "预览询价消息",
    "draftTitle": "询价草稿",
    "copy": "复制询价",
    "copied": "已复制，未发送",
    "exclude": "不含充电桩和脚垫",
    "fallback": "请选中文字后复制",
    "ask": "请确认美元单价、整批总价、提车日期和目的国售后条款。",
    "ref": "图片为车型示意，实际配置以订单为准。",
    "selected": "本次询价",
    "quantity": "采购数量（台）",
    "dest": "最终目的国及城市",
    "company": "公司名称（选填）",
    "remarks": "其他需求（选填）",
    "valid": "请填写目的国、城市、数量和提车时间。",
    "clear": "清空",
    "orderText": "按单供货，需提前 15 天向厂家下单。具体交车日期另行确认。",
    "greeting": "您好，想咨询以下车辆的批发报价。",
    "companyLabel": "公司",
    "remarksLabel": "备注"
  },
  "ru": {
    "badge": "Спецпредложение",
    "tagline": "Диски R19 без доплаты",
    "route": "Хоргос · Китай",
    "model": "2027 · 700 LiDAR · Электромобиль для рынка Китая",
    "view": "Условия поставки",
    "time": "Когда хотите забрать авто в Хоргосе?",
    "draft": "Посмотреть запрос",
    "draftTitle": "Черновик запроса",
    "copy": "Скопировать запрос",
    "copied": "Скопировано, не отправлено",
    "exclude": "Без зарядной станции и ковриков",
    "fallback": "Выделите текст и скопируйте",
    "ask": "Укажите цену в USD за автомобиль и за партию. Подтвердите дату передачи и условия сервиса в стране назначения.",
    "ref": "Фото для примера. Комплектация уточняется при заказе.",
    "selected": "Ваш запрос",
    "quantity": "Количество автомобилей",
    "dest": "Страна и город назначения",
    "company": "Компания (необязательно)",
    "remarks": "Пожелания (необязательно)",
    "valid": "Укажите страну, город, количество и срок.",
    "clear": "Очистить",
    "orderText": "Автомобили поставляются под заказ. Заявку на завод подаём за 15 дней. Дату передачи согласуем отдельно.",
    "greeting": "Здравствуйте! Просьба рассчитать оптовую цену на эту партию.",
    "companyLabel": "Компания",
    "remarksLabel": "Примечание"
  },
  "en": {
    "badge": "Featured offer",
    "tagline": "19-inch wheels at no extra cost",
    "route": "Khorgos · China",
    "model": "2027 · 700 LiDAR · China-spec EV",
    "view": "View supply terms",
    "time": "Preferred pickup window in Khorgos",
    "draft": "Preview inquiry",
    "draftTitle": "Inquiry draft",
    "copy": "Copy inquiry",
    "copied": "Copied, not sent",
    "exclude": "Wall charger and floor mats excluded",
    "fallback": "Select the text and copy it",
    "ask": "Please confirm the unit and total price in USD, pickup date and manufacturer service terms for our destination.",
    "ref": "Images are illustrative. Confirm the actual configuration when ordering.",
    "selected": "Your selection",
    "quantity": "Quantity (vehicles)",
    "dest": "Final destination country and city",
    "company": "Company (optional)",
    "remarks": "Other requirements (optional)",
    "valid": "Enter the country, city, quantity and pickup window.",
    "clear": "Clear",
    "orderText": "Vehicles are supplied to order. We place the factory order 15 days in advance and confirm the handover date separately.",
    "greeting": "Hello, please quote the following vehicles for wholesale purchase.",
    "companyLabel": "Company",
    "remarksLabel": "Notes"
  },
  "es": {
    "badge": "Oferta destacada",
    "tagline": "Rines de 19 pulgadas sin costo adicional",
    "route": "Khorgos, lado chino",
    "model": "Modelo 2027 700 LiDAR · 100 % eléctrico · Versión para China",
    "view": "Ver condiciones de suministro",
    "time": "Fecha de retiro deseada",
    "draft": "Vista previa de la solicitud",
    "draftTitle": "Borrador de la solicitud de cotización",
    "copy": "Copiar solicitud",
    "copied": "Solicitud copiada, sin enviar",
    "exclude": "No incluye estación de carga ni tapetes",
    "fallback": "Seleccione el texto y cópielo",
    "ask": "Confirmen el precio unitario y el total del lote en USD, la fecha de entrega y las condiciones del servicio posventa en el país de destino.",
    "ref": "Las imágenes son ilustrativas. La configuración definitiva será la indicada en el pedido.",
    "selected": "Su solicitud",
    "quantity": "Cantidad",
    "dest": "País y ciudad de destino final",
    "company": "Empresa (opcional)",
    "remarks": "Otros requisitos (opcional)",
    "valid": "Indique el país y la ciudad de destino, la cantidad y la fecha de retiro deseada.",
    "clear": "Limpiar",
    "orderText": "Suministro bajo pedido. La solicitud debe enviarse a fábrica con 15 días de antelación. La fecha de entrega se confirma por separado.",
    "greeting": "Hola. Quisiera solicitar una cotización al por mayor.",
    "companyLabel": "Empresa",
    "remarksLabel": "Notas"
  },
  "fr": {
    "badge": "Offre à la une",
    "tagline": "Jantes de 19 pouces sans supplément",
    "route": "Khorgos, côté chinois",
    "model": "Millésime 2027 700 LiDAR · 100 % électrique · Version pour le marché chinois",
    "view": "Voir les conditions de fourniture",
    "time": "Date d’enlèvement souhaitée",
    "draft": "Prévisualiser la demande",
    "draftTitle": "Brouillon de la demande de devis",
    "copy": "Copier la demande",
    "copied": "Demande copiée, non envoyée",
    "exclude": "Borne de recharge et tapis de sol non inclus",
    "fallback": "Sélectionnez le texte et copiez-le",
    "ask": "Merci de confirmer le prix unitaire et le montant total du lot en USD, la date de remise et les conditions du service après-vente dans le pays de destination.",
    "ref": "Photos à titre indicatif. La configuration retenue est celle du bon de commande.",
    "selected": "Votre demande",
    "quantity": "Quantité",
    "dest": "Pays et ville de destination finale",
    "company": "Entreprise (facultatif)",
    "remarks": "Autres demandes (facultatif)",
    "valid": "Indiquez le pays et la ville de destination, la quantité et la date d’enlèvement souhaitée.",
    "clear": "Effacer",
    "orderText": "Véhicules sur commande. La commande doit être transmise à l’usine 15 jours à l’avance. La date de remise est confirmée séparément.",
    "greeting": "Bonjour, je souhaite obtenir un devis pour ce lot de véhicules.",
    "companyLabel": "Entreprise",
    "remarksLabel": "Remarques"
  },
  "ar": {
    "badge": "عرض مميز",
    "tagline": "جنوط مقاس 19 بوصة دون تكلفة إضافية",
    "route": "خورغوس، الجانب الصيني",
    "model": "موديل 2027 فئة 700 LiDAR · كهربائية بالكامل · نسخة السوق الصينية",
    "view": "عرض شروط التوريد",
    "time": "موعد الاستلام المطلوب",
    "draft": "معاينة طلب عرض السعر",
    "draftTitle": "مسودة طلب عرض السعر",
    "copy": "نسخ الطلب",
    "copied": "تم نسخ الطلب دون إرساله",
    "exclude": "لا يشمل العرض محطة الشحن أو فرش الأرضية",
    "fallback": "حدّد النص وانسخه",
    "ask": "يرجى تأكيد سعر السيارة الواحدة وإجمالي سعر الدفعة بالدولار الأمريكي وموعد التسليم وشروط خدمات ما بعد البيع في بلد الوجهة.",
    "ref": "الصور للتوضيح فقط. تُعتمد المواصفات الفعلية الواردة في الطلب.",
    "selected": "طلب عرض السعر الحالي",
    "quantity": "الكمية",
    "dest": "بلد الوجهة النهائية والمدينة",
    "company": "اسم الشركة (اختياري)",
    "remarks": "متطلبات أخرى (اختياري)",
    "valid": "يرجى إدخال بلد الوجهة والمدينة والكمية وموعد الاستلام المطلوب.",
    "clear": "مسح الحقول",
    "orderText": "التوريد حسب الطلب. يجب تقديم الطلب إلى المصنع قبل 15 يومًا، ويُؤكَّد موعد التسليم بشكل منفصل.",
    "greeting": "مرحبًا، أود طلب عرض سعر بالجملة للسيارات التالية.",
    "companyLabel": "الشركة",
    "remarksLabel": "ملاحظات"
  }
};
const model = 'GAC AION i60 · 2027 · 700 LiDAR BEV · R19';
const validQty = value => /^[1-9]\d*$/.test(value) && Number.isSafeInteger(Number(value));

export function bindI60(form, params) {
  const lang = document.documentElement.lang.split('-')[0];
  const t = labels[lang];
  const path = (lang === 'en' ? '' : '/' + lang) + '/vehicle-config-aion-i60.html';
  const field = name => form.elements.namedItem(name);
  const quantity = validQty(params.get('qty')) ? params.get('qty') : '1';
  const layout = form.closest('.quote-layout');
  layout.classList.add('i60-quote');
  layout.querySelector('.quote-copy').innerHTML = `
    <p class="eyebrow">${t.badge} / <bdi dir="ltr">R19-W</bdi></p>
    <h1><bdi dir="ltr">GAC AION i60</bdi></h1>
    <p class="i60-trim">${t.model}</p>
    <img class="i60-quote-photo" src="/site-assets/media/vehicles/aion-i60/3-1600.webp" alt="GAC AION i60">
    <p class="i60-ref">${t.ref}</p>
    <div class="i60-facts"><b>${t.tagline}</b><span>${t.route}</span><span>${t.orderText}</span><span>${t.exclude}</span></div>
    <a class="text-link" id="i60-back" href="${path}#supply">${t.view} ↗</a>`;
  layout.querySelector('.quote-card h2').textContent = t.selected;
  // Preserve the production advisor selector, consent, submit button and notice.
  const contactLabel = field('contact').closest('label');
  while (contactLabel.previousElementSibling) contactLabel.previousElementSibling.remove();
  contactLabel.insertAdjacentHTML('beforebegin', `
    <input name="model" readonly dir="ltr" aria-label="GAC AION i60" value="${model}">
    <label for="i60-qty">${t.quantity} *</label>
    <div class="i60-quantity" dir="ltr">
      ${[1, 5, 10].map(n=>`<button type="button" data-unit="${n}">${n}</button>`).join('')}
      <input id="i60-qty" type="number" name="quantity" value="1" min="1" step="1" required inputmode="numeric">
    </div>
    <label>${t.dest} *<input name="destination" type="text" required maxlength="120" dir="auto"></label>
    <label>${t.time} *<input name="time" type="text" required maxlength="90" dir="auto"></label>
    <label>${t.company}<input name="company" type="text" maxlength="110" dir="auto"></label>
    <label>${t.remarks}<textarea name="message" rows="2" maxlength="600" dir="auto"></textarea></label>
    <div class="i60-tools"><button type="button" id="preview-inquiry">${t.draft} ↓</button>
      <button type="reset">${t.clear}</button></div>
    <section id="draft-box" hidden>
      <h3 id="draft-title">${t.draftTitle}</h3>
      <textarea id="draft-text" aria-labelledby="draft-title" rows="10" readonly></textarea>
      <button type="button" id="copy-msg">${t.copy} ⧉</button>
      <span id="copy-note" role="status"></span>
    </section>`);
  const qty = field('quantity'), dest = field('destination'), time = field('time');
  const buttons = form.querySelectorAll('[data-unit]');
  const preview = form.querySelector('#draft-box');
  const draft = form.querySelector('#draft-text');
  const note = form.querySelector('#copy-note');
  const links = document.querySelectorAll('.site-language-menu [data-language-switch]');
  for (const link of links) {
    // These links already point to the peer quote. Opt out of public-i18n's
    // generic permalink rewriting; keep hreflang/lang and data-language-switch.
    link.classList.add('release-links');
    link.removeAttribute('data-language-code');
  }

  function compose() {
    const lines = [t.greeting, model + ' [R19-W]', t.tagline + ' · ' + t.route, t.exclude, '',
      t.quantity + ' — ' + qty.value, t.dest + ' — ' + dest.value.trim(), t.time + ' — ' + time.value.trim(), 'Business type — ' + field('buyerType').value.trim()];
    for (const [name, label] of [['company',t.companyLabel],['message',t.remarksLabel]]) {
      const value = field(name).value.trim();
      if (value) lines.push(label + ' — ' + value);
    }
    return [...lines, '', t.ask].join('\n');
  }
  function validate() {
    qty.setCustomValidity(validQty(qty.value) ? '' : t.valid);
    for (const control of [dest, time]) control.setCustomValidity(control.value && !control.value.trim() ? t.valid : '');
  }
  function sync() {
    preview.hidden = true;
    draft.value = '';
    note.textContent = '';
    validate();
    const units = validQty(qty.value) ? qty.value : '';
    buttons.forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.unit === units)));
    // Only publish the fixed identifier and validated quantity, never form data.
    const search = '?offer=R19-W' + (units ? '&qty=' + units : '');
    if (location.search !== search || location.hash) history.replaceState(null,'',location.pathname + search);
    links.forEach(a=>a.setAttribute('href',a.pathname + search));
    layout.querySelector('#i60-back').setAttribute('href',path + (units ? '?qty=' + units : '') + '#supply');
  }
  for (const b of buttons) b.addEventListener('click',()=>{
    qty.value = b.dataset.unit;
    qty.dispatchEvent(new Event('input',{bubbles:true}));
  });
  const edit = event => {
    if (event.target.name && event.target.name !== 'contact') sync();
  };
  form.addEventListener('input', edit);
  form.addEventListener('change', edit);
  form.addEventListener('reset',()=>queueMicrotask(()=>{
    sync();
    window.ChemnitzInquiry.save(form, 'i60');
  }));
  form.addEventListener('submit', validate, true);
  form.querySelector('#preview-inquiry').addEventListener('click',()=>{
    validate();
    if (![qty, dest, time, field('buyerType')].every(control=>control.reportValidity())) return;
    draft.value = compose();
    preview.hidden = false;
    note.textContent = '';
    draft.focus({preventScroll:true});
    preview.scrollIntoView({block:'nearest'});
  });
  form.querySelector('#copy-msg').addEventListener('click',async()=>{
    try {
      await navigator.clipboard.writeText(draft.value);
      note.textContent = t.copied;
    } catch {
      draft.focus();
      draft.select();
      note.textContent = t.fallback;
    }
  });
  window.ChemnitzInquiry.bind(form, {scope:'i60',surface:'quote',modelOverride:model,compose});
  qty.value = quantity;
  sync();
  window.addEventListener('pageshow', sync);
}
