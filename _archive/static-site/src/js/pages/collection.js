'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const tabs = [['all','All'],['sets','Sets'],['purdah','Purdah'],['overlayers','Overlayers'],['hijabs','Hijabs'],['occasion','Occasion']];
  const labels = {'sleeve:full':'Full sleeve','length:ankle':'Ankle length','length:floor':'Floor length','length:knee':'Knee length','lining:lined':'Lined','sheer:opaque':'Opaque','sheer:semi':'Semi-sheer'};
  const sel = new Set(); let tab = 'all';
  const q = new URLSearchParams(location.search);
  if(tabs.some(t => t[0] === q.get('tab'))) tab = q.get('tab');
  (q.get('f')||'').split(',').filter(x => labels[x]).forEach(x => sel.add(x));
  const map = {sleeve:p=>p.sleeve==='Full sleeve'?'full':null, length:p=>p.length?p.length.toLowerCase():null, lining:p=>p.lining==='Lined'?'lined':null, sheer:p=>p.sheer==='Opaque'?'opaque':(p.sheer==='Semi-sheer'?'semi':null)};
  const order = []; // for undo
  function match(p){
    const groups = {}; sel.forEach(s => { const [k,v] = s.split(':'); (groups[k] = groups[k] || []).push(v); });
    return Object.entries(groups).every(([k,vs]) => vs.includes(map[k](p)));
  }
  const list = () => PRODUCTS.filter(p => (tab==='all' || p.cat===tab) && match(p));
  function render(){
    const l = list();
    document.getElementById('grid').innerHTML = l.map(cardHTML).join('');
    document.getElementById('undo').style.display = l.length ? 'none' : 'block';
    document.getElementById('count').textContent = l.length + (l.length === 1 ? ' piece' : ' pieces');
    document.getElementById('show-label').textContent = 'Show ' + l.length + (l.length === 1 ? ' piece' : ' pieces');
    document.getElementById('applied').innerHTML = [...sel].map(s => `<button data-r="${s}" aria-label="Remove ${labels[s]}">${labels[s]}</button>`).join('');
    document.querySelectorAll('#filter .chip').forEach(c => c.setAttribute('aria-pressed', sel.has(c.parentElement.dataset.k + ':' + c.dataset.v)));
    document.querySelectorAll('#tabs .tab').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === tab));
  }
  const tabEl = document.getElementById('tabs');
  tabEl.innerHTML = tabs.map(([k,l]) => `<button class="tab" data-t="${k}" aria-pressed="false">${l}</button>`).join('');
  tabEl.addEventListener('click', e => { const b = e.target.closest('.tab'); if(b){ tab = b.dataset.t; render(); } });
  document.getElementById('filter').addEventListener('click', e => {
    const c = e.target.closest('.chip'); if(!c) return;
    const key = c.parentElement.dataset.k + ':' + c.dataset.v;
    if(sel.has(key)){ sel.delete(key); } else { sel.add(key); order.push(key); }
    render();
  });
  document.getElementById('applied').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if(b){ sel.delete(b.dataset.r); render(); } });
  document.getElementById('undo-btn').addEventListener('click', () => { const last = [...sel].pop(); if(last) sel.delete(last); render(); });
  document.getElementById('clear').addEventListener('click', () => { sel.clear(); render(); });
  const open = () => openSheet('filter');
  const close = () => closeSheets();
  document.getElementById('open-filter').addEventListener('click', open);
  document.getElementById('close-filter').addEventListener('click', close);
  document.getElementById('show').addEventListener('click', close);
  render();
});
