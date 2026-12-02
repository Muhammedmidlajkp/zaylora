/* ZAYLORA demo site: shared behaviour (header, bag, search, region, helpers).
   The header, footer and drawers are already in the HTML (build.py pre-renders them).
   This file only wires them up. */
'use strict';

/* ================= CONFIG: change these two values before going live ================= */
const CONFIG = {
  // WhatsApp business number: country code + number, digits only, e.g. '919000000000'.
  // While this is empty, every WhatsApp button opens a chat chooser (wa.me/?text=...) and still works.
  WA_NUMBER: '',
  // true  = show the "Demo site" notice, demo hints (OTP code) and the demo buttons on the account page.
  // false = hide all of them. This is the only switch you need for going live.
  DEMO_MODE: true
};
/* ===================================================================================== */

const PRODUCTS = JSON.parse(document.getElementById('products-data').textContent);
const inr = n => '₹' + n.toLocaleString('en-IN');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
};
const state = { bag: store.get('zay_bag', []), region: store.get('zay_region', 'india') };
const productById = id => PRODUCTS.find(p => p.id === id);
const productUrl = p => 'product.html?id=' + encodeURIComponent(p.id);

/* demo flag: everything marked data-demo is hidden when DEMO_MODE is false */
$$('[data-demo]').forEach(el => { el.hidden = !CONFIG.DEMO_MODE; });

/* responsive image helper (same markup the build writes) */
function imgTag(name, sizes, alt, opts = {}){
  const w = opts.w || 800, h = opts.h || 1000;
  return `<img src="assets/img/${name}-800.webp" srcset="assets/img/${name}-480.webp 480w, assets/img/${name}-800.webp 800w, assets/img/${name}-1200.webp 1200w" sizes="${sizes}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async">`;
}
function cardHTML(p){
  const sz = '(min-width:900px) 25vw, 50vw';
  return `<article class="card" data-cat="${esc(p.cat)}"><a href="${productUrl(p)}"><div class="ph">${imgTag(p.img, sz, p.name)}${imgTag(p.hover, sz, '', {h:800})}</div>
  <h3>${esc(p.name)}</h3><div class="price">${inr(p.price)}</div><div class="spec">${esc(p.spec)}</div></a></article>`;
}

/* region */
function serviceText(){
  return state.region === 'india'
    ? 'Cash on delivery &nbsp;·&nbsp; Easy exchanges<span class="wa-part"> &nbsp;·&nbsp; WhatsApp styling help</span>'
    : 'Gulf delivery: details at checkout<span class="wa-part"> &nbsp;·&nbsp; WhatsApp styling help</span>';
}

/* WhatsApp */
function waLink(msg){
  return 'https://wa.me/' + CONFIG.WA_NUMBER + '?text=' + encodeURIComponent(msg || "Hi ZAYLORA, I'd like some styling help.");
}
function wireWA(root){ $$('.wa-link', root).forEach(a => { a.href = waLink(a.dataset.msg); a.target = '_blank'; a.rel = 'noopener noreferrer'; }); }

/* drawers with focus management */
const INERT = ['.service', 'header.site', 'main', 'footer.site', '#mnav'];
let lastFocus = null;
function setInert(on){ INERT.forEach(s => $$(s).forEach(el => { if(on) el.setAttribute('inert', ''); else el.removeAttribute('inert'); })); }
function openSheet(id){
  closeSheets(true);
  lastFocus = document.activeElement;
  const s = $('#' + id); s.classList.add('open'); $('#overlay').classList.add('open'); setInert(true);
  const target = id === 'search' ? $('#q') : (s.querySelector('button, a, input'));
  setTimeout(() => target && target.focus(), 60);
}
function closeSheets(silent){
  const open = $$('.sheet.open'); if(!open.length) return;
  open.forEach(s => s.classList.remove('open')); $('#overlay').classList.remove('open'); setInert(false);
  if(!silent && lastFocus && lastFocus.focus) lastFocus.focus();
}
function toast(msg){ const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 3200); }

/* bag */
function renderBag(){
  $('#bag-count').textContent = state.bag.reduce((n, l) => n + l.qty, 0);
  const body = $('#bag-body');
  if(!state.bag.length){
    body.innerHTML = '<div class="empty">Your bag is empty.<br><br><a class="link" href="collection.html">Shop new pieces</a><br><br><a class="link wa-link" href="#">Ask our stylists on WhatsApp</a></div>';
    $('#bag-total').textContent = '₹0'; wireWA(body); return;
  }
  body.innerHTML = state.bag.map((l, i) => `<div class="line-item"><img src="assets/img/${esc(l.img)}-480.webp" alt="${esc(l.name)}" width="72" height="90"><div><h4>${esc(l.name)}</h4><div class="s">${l.size !== 'One size' ? 'Size ' + esc(l.size) : 'One size'}${l.length ? ' · Length ' + esc(l.length) + ' in' : ''}</div><div class="s">Qty ${l.qty}</div><button type="button" class="link rm" data-rm="${i}">Remove</button></div><div class="amt">${inr(l.price * l.qty)}</div></div>`).join('');
  $$('[data-rm]', body).forEach(b => b.addEventListener('click', () => { state.bag.splice(+b.dataset.rm, 1); store.set('zay_bag', state.bag); renderBag(); }));
  $('#bag-total').textContent = inr(state.bag.reduce((n, l) => n + l.price * l.qty, 0));
}
function addToBag(p, size, length){
  const f = state.bag.find(l => l.id === p.id && l.size === size && l.length === length);
  if(f) f.qty++; else state.bag.push({id:p.id, name:p.name, price:p.price, img:p.img, size, length, qty:1});
  store.set('zay_bag', state.bag); renderBag(); openSheet('bag');
}

/* search */
function renderSearch(q){
  const r = $('#results'); q = q.trim().toLowerCase();
  if(!q){ r.innerHTML = ''; return; }
  const hit = PRODUCTS.filter(p => (p.name + ' ' + p.spec + ' ' + p.cat).toLowerCase().includes(q));
  r.innerHTML = hit.length
    ? hit.map(p => `<a class="line-item sr-row" href="${productUrl(p)}"><img src="assets/img/${esc(p.img)}-480.webp" alt="" width="56" height="70"><div><h4>${esc(p.name)}</h4><div class="s">${esc(p.spec)}</div></div><div class="amt">${inr(p.price)}</div></a>`).join('')
    : `<p class="muted">No pieces match “${esc(q)}”. Try “purdah” or “full sleeve”, or ask our stylists on WhatsApp.</p>`;
}

/* init */
(function init(){
  const region = $('#region');
  region.value = state.region; $('#service-text').innerHTML = serviceText();
  region.addEventListener('change', e => { state.region = e.target.value; store.set('zay_region', state.region); $('#service-text').innerHTML = serviceText(); document.dispatchEvent(new Event('regionchange')); });

  const menu = $('#menu-btn'), mnav = $('#mnav');
  menu.addEventListener('click', () => { const o = mnav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; });
  $('#bag-btn').addEventListener('click', () => openSheet('bag'));
  $('#search-btn').addEventListener('click', () => openSheet('search'));
  $$('.sheet [data-close]').forEach(b => b.addEventListener('click', () => closeSheets()));
  $('#overlay').addEventListener('click', () => closeSheets());
  document.addEventListener('keydown', e => {
    if(e.key === 'Tab'){
      const sh = $('.sheet.open'); if(!sh) return;
      const f = $$('a[href], button:not([disabled]), input:not([disabled]), select, textarea', sh).filter(el => el.getClientRects().length > 0);
      if(!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
      return;
    }
    if(e.key !== 'Escape') return;
    if($('.sheet.open')) closeSheets();
    else if(mnav.classList.contains('open')){ mnav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.textContent = 'Menu'; menu.focus(); }
  });
  $('#checkout').addEventListener('click', () => { if(!state.bag.length){ toast('Your bag is empty.'); return; } location.href = 'checkout.html'; });
  $('#q').addEventListener('input', e => renderSearch(e.target.value));
  $('#news').addEventListener('submit', e => { e.preventDefault(); if($('#em').checkValidity()){ toast(CONFIG.DEMO_MODE ? 'Thank you. This is a demo: nothing was sent.' : 'Thank you for subscribing.'); $('#em').value = ''; } else { toast('Please enter a valid email.'); } });
  wireWA(document);
  renderBag();
})();
