'use strict';
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.sw').forEach(s => s.addEventListener('click', () => {
    document.querySelectorAll('.sw').forEach(x => x.setAttribute('aria-pressed', x === s));
    document.getElementById('sw-label').textContent = s.dataset.n;
  }));
});
