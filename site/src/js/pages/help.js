'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const d = [...document.querySelectorAll('#faqs details')];
  document.getElementById('hq').addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    d.forEach(x => x.style.display = !q || x.textContent.toLowerCase().includes(q) ? '' : 'none');
  });
  if(location.hash){ try{ const t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if(t && t.tagName === 'DETAILS') t.open = true; }catch(e){} }
  document.querySelectorAll('#topics .hcard').forEach((c, i) => c.addEventListener('click', () => { const t = d[[0,1,2][i]]; t.open = true; t.scrollIntoView({behavior:'smooth', block:'center'}); }));
});
