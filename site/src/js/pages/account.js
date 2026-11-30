'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('root');
  const STEPS = ['Placed','Packed','Shipped','Delivered'];
  let tab = (location.hash || '#orders').slice(1);
  const user = () => store.get('zay_user', null);
  const money = (n, r) => r === 'gulf' ? 'AED ' + Math.round(n / 22.7).toLocaleString('en-US') : inr(n);

  function signIn(){
    root.innerHTML = `<div class="done" style="text-align:left;max-width:460px"><h1 style="font-size:44px">Sign in</h1><p class="muted">Use your mobile number. We will send a one-time code.</p>
      <div class="field" id="f-m" style="margin-top:24px"><label for="m">Mobile number</label><input id="m" inputmode="numeric" maxlength="10" placeholder="10-digit mobile number"><span class="err">Enter a 10-digit mobile number.</span></div>
      <div class="field" id="f-o" style="display:none"><label for="o">OTP</label><input id="o" inputmode="numeric" maxlength="6" placeholder="6-digit code">${CONFIG.DEMO_MODE ? '<span class="hint">Demo: use code 123456</span>' : ''}<span class="err">That code is not right.</span></div>
      <button class="cta block" id="go">Send OTP</button></div>`;
    let sent = false;
    document.getElementById('go').addEventListener('click', () => {
      const m = document.getElementById('m').value.replace(/\D/g, '');
      if(!sent){ document.getElementById('f-m').classList.toggle('bad', m.length !== 10); if(m.length !== 10) return; sent = true; document.getElementById('f-o').style.display = 'flex'; document.getElementById('go').textContent = 'Verify and sign in'; document.getElementById('o').focus(); return; }
      if(document.getElementById('o').value === '123456'){ store.set('zay_user', {mobile: m}); view(); }
      else document.getElementById('f-o').classList.add('bad');
    });
  }

  function orders(){
    const O = store.get('zay_orders', []);
    if(!O.length) return `<h2 style="font:500 32px var(--serif)">Orders</h2><div class="box" style="margin-top:16px"><p class="muted">No orders yet.</p><p style="margin-top:16px"><a class="cta" href="collection.html">Shop new pieces</a></p></div>`;
    return `<h2 style="font:500 32px var(--serif);margin-bottom:16px">Orders</h2>` + O.map((o, i) => `<div class="box"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px"><h3>${esc(o.num)}</h3><span class="muted" style="font-size:14px">${new Date(o.date).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})} · ${money(o.total, o.region)}</span></div>
      <div class="timeline" aria-label="Order status">${STEPS.map((s, k) => `<div class="${k <= o.status ? 'on' : ''}">${s}</div>`).join('')}</div>
      ${o.items.map(l => `<div class="line-item"><img src="assets/img/${esc(l.img)}-480.webp" alt="${esc(l.name)}"><div><h4>${esc(l.name)}</h4><div class="s">${l.size === 'One size' ? 'One size' : 'Size ' + esc(l.size)}${l.length ? ' · Length ' + esc(l.length) + ' in' : ''} · Qty ${esc(l.qty)}</div></div><div></div></div>`).join('')}
      <p style="margin-top:16px;display:flex;gap:24px;flex-wrap:wrap"><a class="link" href="#exchanges" data-go="exchanges" data-o="${i}">Start an exchange</a>${CONFIG.DEMO_MODE && o.status < 3 ? `<button class="link" data-adv="${i}">Demo: move to next step</button>` : ''}</p></div>`).join('');
  }
  function exchanges(pre){
    const O = store.get('zay_orders', []), X = store.get('zay_ex', []);
    const opts = O.flatMap((o, oi) => o.items.map((l, li) => `<option value="${oi}:${li}" ${pre == oi ? 'selected' : ''}>${esc(o.num)}: ${esc(l.name)} (size ${esc(l.size)}${l.length ? ', ' + esc(l.length) + ' in' : ''})</option>`)).join('');
    return `<h2 style="font:500 32px var(--serif);margin-bottom:16px">Exchanges</h2>
      ${O.length ? `<div class="box"><h3>Start an exchange</h3><p class="muted" style="font-size:14px;margin:8px 0 16px">Choose the piece, tell us why, and pick the size and length you would like instead.</p>
        <div class="field"><label for="x-item">Piece</label><select id="x-item">${opts}</select></div>
        <div class="field"><label for="x-why">Reason</label><select id="x-why"><option>Size is not right</option><option>Length is not right</option><option>Something else</option></select></div>
        <div class="two"><div class="field"><label for="x-size">New size</label><select id="x-size"><option>XS</option><option>S</option><option>M</option><option>L</option><option>XL</option></select></div>
        <div class="field"><label for="x-len">New length (purdah)</label><select id="x-len"><option value="">Not needed</option><option>52</option><option>54</option><option>56</option><option>58</option></select></div></div>
        <button class="cta" id="x-go">Request exchange</button></div>` : `<div class="box"><p class="muted">You can start an exchange once you have an order.</p></div>`}
      ${X.length ? '<h3 style="font:500 24px var(--serif);margin:24px 0 12px">Your requests</h3>' + X.map(x => `<div class="box"><b>${esc(x.item)}</b><div class="muted" style="font-size:14px">${esc(x.why)}. New size ${esc(x.size)}${x.len ? ', length ' + esc(x.len) + ' in' : ''}</div><div class="ok" style="margin-top:8px">Status: Requested</div></div>`).join('') : ''}`;
  }
  function wishlist(){
    const W = store.get('zay_wish', []);
    return `<h2 style="font:500 32px var(--serif);margin-bottom:16px">Saved pieces</h2>` + (W.length ? `<div class="grid" style="grid-template-columns:repeat(2,1fr)">${W.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean).map(cardHTML).join('')}</div>` : `<div class="box"><p class="muted">Nothing saved yet. Use “Save for later” on a product page.</p><p style="margin-top:16px"><a class="link" href="product.html">View a product</a></p></div>`);
  }
  function details(){
    const u = user() || {}, d = store.get('zay_details', {});
    return `<h2 style="font:500 32px var(--serif);margin-bottom:16px">Details</h2><div class="box" style="max-width:520px">
      <div class="field"><label>Mobile</label><input value="${esc(u.mobile || '')}" disabled></div>
      <div class="field"><label for="d-n">Name</label><input id="d-n" value="${esc(d.name || '')}"></div>
      <div class="field"><label for="d-a">Address</label><textarea id="d-a">${esc(d.addr || '')}</textarea></div>
      <button class="cta" id="d-save">Save</button> <button class="link" id="out" style="margin-left:16px">Sign out</button></div>`;
  }
  function view(){
    if(!user()) return signIn();
    const tabs = [['orders','Orders'],['exchanges','Exchanges'],['wishlist','Saved'],['details','Details']];
    root.innerHTML = `<div class="acct"><nav aria-label="Account">${tabs.map(([k,l]) => `<button data-t="${k}" aria-pressed="${k === tab}">${l}</button>`).join('')}</nav><section id="panel"></section></div>`;
    const panel = document.getElementById('panel');
    panel.innerHTML = tab === 'exchanges' ? exchanges() : tab === 'wishlist' ? wishlist() : tab === 'details' ? details() : orders();
    root.querySelectorAll('nav button').forEach(b => b.addEventListener('click', () => { tab = b.dataset.t; history.replaceState(null, '', '#' + tab); view(); }));
    panel.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); tab = 'exchanges'; history.replaceState(null, '', '#exchanges'); view(); document.getElementById('x-item').value = a.dataset.o + ':0'; }));
    panel.querySelectorAll('[data-adv]').forEach(b => b.addEventListener('click', () => { const O = store.get('zay_orders', []); O[+b.dataset.adv].status = Math.min(3, O[+b.dataset.adv].status + 1); store.set('zay_orders', O); view(); }));
    const xg = document.getElementById('x-go');
    if(xg) xg.addEventListener('click', () => {
      const O = store.get('zay_orders', []); const [oi, li] = document.getElementById('x-item').value.split(':').map(Number); const l = O[oi].items[li];
      const X = store.get('zay_ex', []); X.unshift({item: l.name, why: document.getElementById('x-why').value, size: document.getElementById('x-size').value, len: document.getElementById('x-len').value}); store.set('zay_ex', X); toast('Exchange requested.'); view();
    });
    const ds = document.getElementById('d-save');
    if(ds) ds.addEventListener('click', () => { store.set('zay_details', {name: document.getElementById('d-n').value, addr: document.getElementById('d-a').value}); toast('Saved.'); });
    const out = document.getElementById('out');
    if(out) out.addEventListener('click', () => { store.set('zay_user', null); view(); });
  }
  view();
});
