'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const PINS = {'110001':['New Delhi','Delhi'],'400001':['Mumbai','Maharashtra'],'560001':['Bengaluru','Karnataka'],'600001':['Chennai','Tamil Nadu'],'226001':['Lucknow','Uttar Pradesh'],'500001':['Hyderabad','Telangana'],'700001':['Kolkata','West Bengal']};
  const gulf = () => state.region === 'gulf';
  const money = n => gulf() ? 'AED ' + Math.round(n / 22.7).toLocaleString('en-US') : inr(n);
  let verified = false;
  const $id = id => document.getElementById(id);

  function regionUI(){
    const g = gulf();
    $id('region-note').textContent = g ? 'Shipping to the Gulf. Delivery details are confirmed at order time.' : 'Shipping across India.';
    $id('contact-in').style.display = g ? 'none' : 'block';
    $id('contact-gulf').style.display = g ? 'block' : 'none';
    $id('cod-opt').style.display = g ? 'none' : 'flex';
    $id('pin-label').textContent = g ? 'Postcode (optional)' : 'Pincode';
    $id('state-label').textContent = g ? 'Emirate / region' : 'State';
    $id('pin-hint').style.display = g ? 'none' : 'block';
    $id('gst-toggle').parentElement.style.display = g ? 'none' : 'block';
    if(g && document.querySelector('[name=pay]:checked').value === 'Cash on delivery') document.querySelector('[name=pay][value=UPI]').click();
    renderSummary();
  }
  function renderSummary(){
    const L = state.bag;
    if(!L.length){
      $id('lines').innerHTML = '<p class="muted" style="margin:12px 0 20px">Your bag is empty.</p><button type="button" class="cta ghost" id="addsample">Add a sample item</button> <a class="link" href="collection.html" style="margin-left:12px">Shop</a>';
      $id('totals').innerHTML = '';
      $id('addsample').addEventListener('click', () => { const p = PRODUCTS[2]; state.bag.push({id:p.id,name:p.name,price:p.price,img:p.img,size:'M',length:56,qty:1}); store.set('zay_bag', state.bag); renderBag(); renderSummary(); });
      return;
    }
    $id('lines').innerHTML = L.map(l => `<div class="line-item" style="border-color:#d9cdbd"><img src="assets/img/${esc(l.img)}-480.webp" alt="${esc(l.name)}"><div><h4>${esc(l.name)}</h4><div class="s">${l.size === 'One size' ? 'One size' : 'Size ' + esc(l.size)}${l.length ? ' · Length ' + esc(l.length) + ' in' : ''} · Qty ${esc(l.qty)}</div></div><div style="font:600 14px var(--sans)">${money(l.price * l.qty)}</div></div>`).join('');
    const sub = L.reduce((n, l) => n + l.price * l.qty, 0);
    $id('totals').innerHTML = `<div class="sum-row"><span>Subtotal</span><span>${money(sub)}</span></div><div class="sum-row"><span>Delivery</span><span>Confirmed after order</span></div><div class="sum-row t"><span>Total</span><span>${money(sub)}</span></div>`;
  }
  document.addEventListener('regionchange', regionUI);

  // OTP
  $id('send-otp').addEventListener('click', () => {
    const v = $id('mobile').value.replace(/\D/g, '');
    $id('f-mobile').classList.toggle('bad', v.length !== 10);
    if(v.length !== 10) return;
    $id('f-otp').style.display = 'flex'; $id('otp-hint').style.display = CONFIG.DEMO_MODE ? 'block' : 'none'; $id('otp').focus(); toast(CONFIG.DEMO_MODE ? 'OTP sent (demo code 123456).' : 'We have sent you a code.');
  });
  $id('otp').addEventListener('input', e => {
    const v = e.target.value.replace(/\D/g, ''); e.target.value = v;
    if(v.length === 6){
      verified = v === '123456';
      $id('f-otp').classList.toggle('bad', !verified);
      $id('otp-ok').style.display = verified ? 'block' : 'none';
      if(verified){ $id('f-otp').style.display = 'none'; $id('otp-hint').style.display = 'none'; $id('send-otp').style.display = 'none'; }
    }
  });
  // pincode auto-fill
  $id('pin').addEventListener('input', e => {
    const v = e.target.value.replace(/\D/g, ''); e.target.value = v;
    if(!gulf() && v.length === 6){
      if(PINS[v]){ $id('city').value = PINS[v][0]; $id('state').value = PINS[v][1]; $id('f-pin').classList.remove('bad'); $id('pin-hint').textContent = '✓ City and state filled in'; }
      else { $id('pin-hint').textContent = 'We could not find that pincode in the demo. Type your city and state.'; }
    }
  });
  // payment options
  document.querySelectorAll('[name=pay]').forEach(r => r.addEventListener('change', () => {
    document.querySelectorAll('#pay .opt').forEach(o => o.dataset.on = o.querySelector('input').checked);
    $id('upi-field').style.display = r.value === 'UPI' && r.checked ? 'flex' : 'none';
  }));
  $id('gst-toggle').addEventListener('click', e => { const o = $id('gst').style.display === 'none'; $id('gst').style.display = o ? 'flex' : 'none'; e.target.setAttribute('aria-expanded', o); });

  // submit
  $id('form').addEventListener('submit', e => {
    e.preventDefault();
    const bad = (id, cond) => { $id(id).classList.toggle('bad', !cond); return cond; };
    let ok = true;
    if(!state.bag.length){ toast('Add something to your bag first.'); return; }
    if(gulf()){ ok = bad('f-gmobile', $id('gmobile').value.trim().length > 5) & ok; ok = bad('f-gemail', /\S+@\S+\.\S+/.test($id('gemail').value)) & ok; }
    else { ok = bad('f-mobile', verified) & ok; if(!verified) $id('f-mobile').querySelector('.err').textContent = 'Verify your mobile number with the OTP.'; }
    ok = bad('f-name', $id('name').value.trim().length > 1) & ok;
    ok = bad('f-addr', $id('addr').value.trim().length > 3) & ok;
    ok = bad('f-city', $id('city').value.trim().length > 1) & ok;
    ok = bad('f-state', $id('state').value.trim().length > 1) & ok;
    if(!gulf()) ok = bad('f-pin', $id('pin').value.length === 6) & ok;
    if(!ok){ const f = document.querySelector('.field.bad'); f && f.scrollIntoView({behavior:'smooth', block:'center'}); return; }
    const sub = state.bag.reduce((n, l) => n + l.price * l.qty, 0);
    const orders = store.get('zay_orders', []);
    const num = 'ZAY-' + (100000 + Math.floor(Math.random() * 899999));
    orders.unshift({num, date: new Date().toISOString(), items: state.bag, total: sub, region: state.region, pay: document.querySelector('[name=pay]:checked').value, name: $id('name').value, city: $id('city').value, wa: $id('wa-upd').checked, status: 0});
    store.set('zay_orders', orders); store.set('zay_bag', []); state.bag = [];
    location.href = 'confirmation.html?o=' + num;
  });
  regionUI();
});
