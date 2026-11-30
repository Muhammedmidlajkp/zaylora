'use strict';
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('call').addEventListener('submit', e => {
    e.preventDefault();
    const a = document.getElementById('n').value.trim().length > 1, b = document.getElementById('m').value.replace(/\D/g, '').length >= 8;
    document.getElementById('c-n').classList.toggle('bad', !a); document.getElementById('c-m').classList.toggle('bad', !b);
    if(a && b){ document.getElementById('call').style.display = 'none'; document.getElementById('ok').style.display = 'block'; }
  });
});
