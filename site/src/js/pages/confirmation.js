'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const num = new URLSearchParams(location.search).get('o');
  const o = store.get('zay_orders', []).find(x => x.num === num) || store.get('zay_orders', [])[0];
  const el = document.getElementById('done');
  if(!o){ el.innerHTML = '<h1>No order found</h1><p class="muted">This is a demo. Place an order from the checkout to see this page.</p><p style="margin-top:24px"><a class="cta" href="collection.html">Shop new pieces</a></p>'; return; }
  const g = o.region === 'gulf';
  const money = n => g ? 'AED ' + Math.round(n / 22.7).toLocaleString('en-US') : inr(n);
  el.innerHTML = `
    <span class="diamond"></span>
    <h1>Thank you. Your order is placed.</h1>
    <p class="muted">Order number <b style="color:var(--espresso)">${esc(o.num)}</b></p>
    <div class="box" style="margin-top:32px">
      <h3>Your pieces</h3>
      ${o.items.map(l => `<div class="line-item"><img src="assets/img/${esc(l.img)}-480.webp" alt="${esc(l.name)}"><div><h4>${esc(l.name)}</h4><div class="s">${l.size === 'One size' ? 'One size' : 'Size ' + esc(l.size)}${l.length ? ' · Length ' + esc(l.length) + ' in' : ''} · Qty ${esc(l.qty)}</div></div><div style="font:600 14px var(--sans)">${money(l.price * l.qty)}</div></div>`).join('')}
      <div class="sum-row t" style="margin-top:8px"><span>Total</span><span>${money(o.total)}</span></div>
      <p class="muted" style="font-size:14px;margin-top:8px">Payment: ${esc(o.pay)}. Delivering to ${esc(o.city)}.</p>
    </div>
    <div class="box"><h3>What happens next</h3>
      <div class="points" style="border-top:0"><div><b>1.</b> We pack your order and confirm dispatch.</div><div><b>2.</b> ${o.wa ? 'We will send updates on WhatsApp.' : 'We will email you updates.'}</div><div><b>3.</b> Not the right size or length? Exchanges are easy. <a class="link" href="help.html#exchanges">How exchanges work</a></div></div>
    </div>
    <p style="margin-top:24px;display:flex;gap:16px;justify-content:center;flex-wrap:wrap"><a class="cta" href="account.html#orders">Track your order</a><a class="cta ghost wa-link" href="#" data-msg="Hi ZAYLORA, I just placed order ${esc(o.num)}. Can you help me?">Message us on WhatsApp</a></p>`;
  wireWA(el);
});
