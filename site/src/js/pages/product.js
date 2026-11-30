'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const id = new URLSearchParams(location.search).get('id');
  const p = id && productById(id);
  if(!p){ location.replace('404.html'); return; }

  document.title = p.name + ' | ZAYLORA';
  const md = document.querySelector('meta[name=description]');
  if(md) md.setAttribute('content', p.name + '. ' + p.spec + '. Choose your size' + (p.lengths.length ? ' and length' : '') + '.');

  const $id = x => document.getElementById(x);
  const catLabel = {sets:'Everyday sets', purdah:'Purdah', overlayers:'Overlayers', occasion:'Occasion wear', hijabs:'Hijabs'};
  const needLen = p.lengths.length > 0;
  let size = p.sizes.length === 1 ? p.sizes[0] : null, len = null;

  /* content from data */
  $id('crumb').innerHTML = `<a href="collection.html">All pieces</a> / <a href="collection.html?tab=${esc(p.cat)}">${esc(catLabel[p.cat] || p.cat)}</a>`;
  $id('p-name').textContent = p.name;
  $id('p-price').textContent = inr(p.price);
  $id('p-colour-name').textContent = p.colour.name;
  $id('p-swatch').innerHTML = `<button type="button" class="sw" data-hex="${esc(p.colour.hex)}" aria-pressed="true" aria-label="${esc(p.colour.name)}"></button>`;
  $id('p-swatch').firstChild.style.background = p.colour.hex;
  const gsz = '(min-width:900px) 40vw, 88vw';
  const first = `<img class="big r45" src="assets/img/${p.img}-800.webp" srcset="assets/img/${p.img}-480.webp 480w, assets/img/${p.img}-800.webp 800w, assets/img/${p.img}-1200.webp 1200w, assets/img/${p.img}-1600.webp 1600w" sizes="${(gsz)}" alt="${esc(p.name)}, full length" width="1920" height="2400" fetchpriority="high" decoding="async">`;
  $id('gallery').innerHTML = first + p.gallery.map((g, i) => `<img class="r11" src="assets/img/${g}-800.webp" srcset="assets/img/${g}-480.webp 480w, assets/img/${g}-800.webp 800w, assets/img/${g}-1200.webp 1200w" sizes="${gsz}" alt="Fabric detail ${i + 1}" width="800" height="800" loading="lazy" decoding="async">`).join('');
  $id('facts').innerHTML = p.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
  $id('guide-text').textContent = needLen
    ? 'Choose your usual size, then a length from ' + p.lengths[0] + ' to ' + p.lengths[p.lengths.length - 1] + ' inches. To find your length, measure from the top of your shoulder to the floor in the shoes you will wear. Unsure? Message our stylists on WhatsApp and we will help you pick.'
    : (p.sizes.length === 1 ? 'This piece comes in one size. Unsure how it will sit with your outfit? Message our stylists on WhatsApp.' : 'Choose your usual size. Unsure? Message our stylists on WhatsApp and we will help you pick.');
  $id('len-block').hidden = !needLen;

  const sizesEl = $id('sizes'), ticks = $id('ticks'), add = $id('add'), wa = $id('wa'), sticky = $id('sticky');
  sizesEl.innerHTML = p.sizes.map(s => `<button type="button" class="chip" aria-pressed="false" data-s="${esc(s)}">${esc(s)}</button>`).join('');
  ticks.innerHTML = p.lengths.map(l => `<button type="button" class="tick" aria-pressed="false" data-l="${l}" aria-label="${l} inches"><i></i><span>${l}"</span></button>`).join('');

  function label(){
    if(!size && needLen && !len) return 'Select size and length';
    if(!size) return 'Select a size';
    if(needLen && !len) return 'Select a length';
    return 'Add to bag';
  }
  function ready(){ return !!size && (!needLen || !!len); }
  function update(){
    sizesEl.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.s === size));
    ticks.querySelectorAll('.tick').forEach(t => t.setAttribute('aria-pressed', +t.dataset.l === len));
    $id('len-sel').textContent = len ? len + ' in' : 'Choose a length';
    add.disabled = !ready(); add.textContent = label();
    const msg = `Hi ZAYLORA, I'm looking at the ${p.name}${size && size !== 'One size' ? ', size ' + size : ''}${len ? ', length ' + len + ' in' : ''}. Can you help me with fit?`;
    wa.href = waLink(msg); wa.target = '_blank'; wa.rel = 'noopener noreferrer';
    sticky.innerHTML = `<div><div class="st-name">${esc(p.name)}</div><div class="muted st-price">${inr(p.price)}</div></div><button type="button" class="cta" id="add2" ${ready() ? '' : 'disabled'}>${esc(label())}</button>`;
    $id('add2').addEventListener('click', doAdd);
  }
  function doAdd(){
    if(!ready()){ $id('fit').scrollIntoView({behavior:'smooth', block:'center'}); toast(needLen ? 'Choose a size and a length first.' : 'Choose a size first.'); return; }
    addToBag(p, size, len);
  }
  sizesEl.addEventListener('click', e => { const c = e.target.closest('.chip'); if(c){ size = c.dataset.s; update(); } });
  ticks.addEventListener('click', e => { const t = e.target.closest('.tick'); if(t){ len = +t.dataset.l; update(); } });
  add.addEventListener('click', doAdd);

  /* sticky bar (phones): only visible once the size and length block has scrolled out of view, so it never covers the chips */
  document.body.classList.add('has-sticky');
  if('IntersectionObserver' in window){
    new IntersectionObserver(es => { sticky.hidden = es[0].isIntersecting; }, {threshold: 0}).observe($id('fit'));
  } else { sticky.hidden = false; }

  /* save for later */
  const sv = $id('save');
  const paintSave = () => { const on = store.get('zay_wish', []).includes(p.id); sv.setAttribute('aria-pressed', on); sv.textContent = on ? 'Saved' : 'Save for later'; };
  sv.addEventListener('click', () => { let W = store.get('zay_wish', []); W = W.includes(p.id) ? W.filter(x => x !== p.id) : [...W, p.id]; store.set('zay_wish', W); paintSave(); });
  paintSave();

  $id('guide-link').addEventListener('click', e => { e.preventDefault(); const d = $id('fit-guide'); d.open = true; d.scrollIntoView({behavior:'smooth', block:'center'}); });
  function deliv(){
    $id('deliv-text').textContent = state.region === 'india' ? 'Cash on delivery available.' : 'Gulf delivery: details are shown at checkout.';
    $id('deliv-more').textContent = state.region === 'india'
      ? 'Cash on delivery, and easy exchanges if the size or length is not right. Full terms are shown here once confirmed.'
      : 'Delivery details for the Gulf are shown at checkout. Easy exchanges if the size is not right.';
  }
  deliv(); document.addEventListener('regionchange', deliv);

  /* wear it with: a matched hijab first (or a set, if this is a hijab), then the next piece in the range */
  const others = PRODUCTS.filter(x => x.id !== p.id);
  const lead = p.cat === 'hijabs' ? others.find(x => x.cat === 'sets') : others.find(x => x.cat === 'hijabs');
  const rest = others.filter(x => x !== lead);
  const idx = PRODUCTS.indexOf(p);
  const next = rest.find(x => PRODUCTS.indexOf(x) > idx) || rest[0];
  $id('wear').innerHTML = [lead, next].filter(Boolean).map(cardHTML).join('');
  update();
});
