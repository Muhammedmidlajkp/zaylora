/* ZAYLORA redesign prototype: shared header, footer, bag, search, region. No external deps. */
const PRODUCTS = [
  {id:'noor',  name:'Noor Chikankari Kurta Set', price:4290, cat:'sets',      img:'cat-sets',     hover:'fabric-macro-2', spec:'Full sleeve · Ankle length · Lined',               sleeve:'Full sleeve', length:'Ankle', lining:'Lined',   sheer:null,     isNew:true},
  {id:'inaya', name:'Inaya Plissé Set',          price:3490, cat:'sets',      img:'cat-pleated',  hover:'fabric-macro-1', spec:'Full sleeve · Ankle length · Opaque',              sleeve:'Full sleeve', length:'Ankle', lining:null,      sheer:'Opaque', isNew:false},
  {id:'mehr',  name:'Mehr Pleated Purdah',       price:3990, cat:'purdah',    img:'cat-purdah',   hover:'fabric-macro-1', spec:'Full length · Pleated · Snap front',               sleeve:null,          length:'Floor', lining:null,      sheer:null,     isNew:true},
  {id:'safa',  name:'Safa Chanderi Overlayer',   price:4590, cat:'overlayers',img:'cat-overlayer',hover:'fabric-macro-2', spec:'Full sleeve · Knee length · Sheer Chanderi',       sleeve:'Full sleeve', length:'Knee',  lining:null,      sheer:'Semi-sheer', isNew:true},
  {id:'amara', name:'Amara Occasion Anarkali',   price:7490, cat:'occasion',  img:'cat-occasion', hover:'fabric-macro-1', spec:'Full sleeve · Floor length · Lined',               sleeve:'Full sleeve', length:'Floor', lining:'Lined',   sheer:null,     isNew:false}
];
const inr = n => '₹' + n.toLocaleString('en-IN');
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const store = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
};
const state = { bag: store.get('zay_bag', []), region: store.get('zay_region', 'india') };

function serviceText(){
  return state.region === 'india'
    ? 'Cash on delivery &nbsp;·&nbsp; Easy exchanges<span class="wa-part"> &nbsp;·&nbsp; WhatsApp styling help</span>'
    : 'Gulf delivery: details at checkout<span class="wa-part"> &nbsp;·&nbsp; WhatsApp styling help</span>';
}
function mountChrome(){
  document.body.insertAdjacentHTML('afterbegin', `
  <a class="sr" href="#main">Skip to content</a>
  <div class="service" id="service"><span id="service-text">${serviceText()}</span>
    <label class="sr" for="region">Region</label>
    <select id="region" aria-label="Region"><option value="india">India (₹)</option><option value="gulf">Gulf</option></select></div>
  <header class="site"><div class="bar">
    <nav aria-label="Primary"><a href="collection.html">Shop</a><a href="atelier.html">Atelier</a><a href="journal.html">Journal</a><a href="help.html">Help</a></nav>
    <button class="tool menu-btn" id="menu-btn" aria-expanded="false" aria-controls="mnav">Menu</button>
    <a class="logo" href="index.html" aria-label="ZAYLORA home"><img src="img/logo-0.png" alt="ZAYLORA" width="206" height="56"></a>
    <div class="tools"><button class="tool hide-s" id="search-btn">Search</button><a class="tool hide-s" href="account.html">Account</a><button class="tool" id="bag-btn" aria-label="Open bag">Bag (<span id="bag-count">0</span>)</button></div>
  </div></header>
  <div class="mnav" id="mnav"><a href="collection.html">Shop all</a><a href="collection.html?tab=purdah">Purdah</a><a href="atelier.html">The Atelier</a><a href="journal.html">Journal</a><a href="help.html">Help</a><a href="account.html">Account</a></div>
  <div class="overlay" id="overlay"></div>
  <aside class="sheet bag" id="bag" aria-label="Bag"><header><h2>Your bag</h2><button class="tool" data-close>Close</button></header><div class="body" id="bag-body"></div>
    <footer><div><div class="caps muted">Subtotal</div><div id="bag-total" style="font:600 18px var(--sans)"></div></div><button class="cta" id="checkout">Checkout</button></footer></aside>
  <aside class="sheet search" id="search" aria-label="Search"><header><h2>Search</h2><button class="tool" data-close>Close</button></header><div class="body">
    <label class="sr" for="q">Search ZAYLORA</label><input class="sinput" id="q" placeholder="Search pieces, fabrics, lengths" autocomplete="off">
    <div class="sugs" id="sugs"><a class="chip" href="collection.html?tab=purdah">Purdah</a><a class="chip" href="collection.html?tab=overlayers">Overlayers</a><a class="chip" href="collection.html">Full sleeve</a><a class="chip" href="collection.html">Chanderi</a></div>
    <div id="results" style="margin-top:24px"></div></div></aside>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>`);
  document.body.insertAdjacentHTML('beforeend', `
  <footer class="site"><div class="wrap">
    <img class="logo-f" src="img/logo-1.png" alt="ZAYLORA" width="206" height="56">
    <div class="fgrid">
      <div><h4>Shop</h4><ul><li><a href="collection.html">All pieces</a></li><li><a href="collection.html?tab=sets">Everyday sets</a></li><li><a href="collection.html?tab=purdah">Purdah</a></li><li><a href="collection.html?tab=overlayers">Overlayers</a></li><li><a href="collection.html?tab=occasion">Occasion wear</a></li></ul></div>
      <div><h4>Help</h4><ul><li><a href="help.html">Order, COD and exchanges</a></li><li><a href="help.html#sizing">Size and length guide</a></li><li><a href="atelier.html">Book a styling call</a></li><li><a href="#" class="wa-link">WhatsApp stylists</a></li></ul></div>
      <div><h4>Region</h4><ul><li class="muted" style="color:#D9CFC1;font-size:14px">India (₹) or Gulf. Gulf delivery details are shown at checkout.</li></ul></div>
      <div><h4>Newsletter</h4><form class="news" onsubmit="event.preventDefault();toast('Thank you. This is a prototype: nothing was sent.')"><label class="sr" for="em">Email</label><input id="em" type="email" placeholder="Your email" required><button>Subscribe</button></form></div>
    </div>
    <div class="fine"><span>© ZAYLORA</span><span>Demo site · sample content and temporary photos</span></div>
  </div></footer>
  <div class="sticky-bar" id="sticky" hidden></div>`);
  $('#region').value = state.region;
  $('#region').addEventListener('change', e => { state.region = e.target.value; store.set('zay_region', state.region); $('#service-text').innerHTML = serviceText(); document.dispatchEvent(new Event('regionchange')); });
  const menu = $('#menu-btn'), mnav = $('#mnav');
  menu.addEventListener('click', () => { const o = mnav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; });
  $('#bag-btn').addEventListener('click', () => openSheet('bag'));
  $('#search-btn').addEventListener('click', () => openSheet('search'));
  $$('.sheet [data-close]').forEach(b => b.addEventListener('click', closeSheets));
  $('#overlay').addEventListener('click', closeSheets);
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeSheets(); });
  $('#checkout').addEventListener('click', () => { if(!state.bag.length){ toast('Your bag is empty.'); return; } location.href = 'checkout.html'; });
  wireWA(document);
  $('#q').addEventListener('input', e => renderSearch(e.target.value));
  renderBag();
}
function waLink(msg){ return 'https://wa.me/?text=' + encodeURIComponent(msg || "Hi ZAYLORA, I'd like some styling help."); }
function wireWA(root){ $$('.wa-link', root).forEach(a => { a.href = waLink(a.dataset.msg); a.target = '_blank'; a.rel = 'noopener'; }); }
function openSheet(id){ closeSheets(); $('#' + id).classList.add('open'); $('#overlay').classList.add('open'); if(id==='search') setTimeout(()=>$('#q').focus(), 200); }
function closeSheets(){ $$('.sheet.open').forEach(s => s.classList.remove('open')); $('#overlay').classList.remove('open'); }
function toast(msg){ const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 3200); }
function renderBag(){
  $('#bag-count').textContent = state.bag.reduce((n, l) => n + l.qty, 0);
  const body = $('#bag-body');
  if(!state.bag.length){ body.innerHTML = `<div class="empty">Your bag is empty.<br><br><a class="link" href="collection.html">Shop new pieces</a><br><br><a class="link wa-link" href="#">Ask our stylists on WhatsApp</a></div>`; $('#bag-total').textContent = '₹0'; wireWA(body); return; }
  body.innerHTML = state.bag.map((l, i) => `<div class="line-item"><img src="img/${l.img}.webp" alt="${l.name}"><div><h4>${l.name}</h4><div class="s">Size ${l.size}${l.length ? ' · Length ' + l.length + ' in' : ''}</div><div class="s">Qty ${l.qty}</div><button class="link" data-rm="${i}" style="margin-top:8px;padding:4px 0">Remove</button></div><div style="font:600 14px var(--sans)">${inr(l.price * l.qty)}</div></div>`).join('');
  $$('[data-rm]', body).forEach(b => b.addEventListener('click', () => { state.bag.splice(+b.dataset.rm, 1); store.set('zay_bag', state.bag); renderBag(); }));
  $('#bag-total').textContent = inr(state.bag.reduce((n, l) => n + l.price * l.qty, 0));
}
function addToBag(p, size, length){
  const f = state.bag.find(l => l.id === p.id && l.size === size && l.length === length);
  if(f) f.qty++; else state.bag.push({id:p.id, name:p.name, price:p.price, img:p.img, size, length, qty:1});
  store.set('zay_bag', state.bag); renderBag(); openSheet('bag');
}
function renderSearch(q){
  const r = $('#results'); q = q.trim().toLowerCase();
  if(!q){ r.innerHTML = ''; return; }
  const hit = PRODUCTS.filter(p => (p.name + ' ' + p.spec + ' ' + p.cat).toLowerCase().includes(q));
  r.innerHTML = hit.length ? hit.map(p => `<a class="line-item" href="product.html" style="grid-template-columns:56px 1fr auto"><img src="img/${p.img}.webp" alt="" style="width:56px"><div><h4>${p.name}</h4><div class="s">${p.spec}</div></div><div style="font:600 14px var(--sans)">${inr(p.price)}</div></a>`).join('') : `<p class="muted">No pieces match “${q.replace(/[<>&]/g,'')}”. Try “purdah” or “full sleeve”, or ask our stylists on WhatsApp.</p>`;
}
function cardHTML(p){
  return `<article class="card" data-cat="${p.cat}"><a href="product.html" aria-label="${p.name}"><div class="ph"><img src="img/${p.img}.webp" alt="${p.name}" loading="lazy"><img src="img/${p.hover}.webp" alt="" loading="lazy"></div>
  <h3>${p.name}</h3><div class="price">${inr(p.price)}</div><div class="spec">${p.spec}</div></a></article>`;
}
document.addEventListener('DOMContentLoaded', mountChrome);
