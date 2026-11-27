/* ===== Dossier — comportamiento =====
   El amanecer del hero se anima solo con CSS (SVG en línea, funciona sin servidor).
   Este archivo maneja: menú activo, aparición al scroll, barras animadas y el comparador libro/película. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Comparador antes / después
  $$('.cmp').forEach((box) => {
    const range = $('.cmp__range', box);
    const set = () => box.style.setProperty('--pos', range.value + '%');
    range.addEventListener('input', set); set();
  });

  // Menú activo
  const links = $$('.top a[data-id]');
  $$('.sec').forEach((s) => new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle('is-active', a.dataset.id === s.id));
  }), { rootMargin: '-45% 0px -50% 0px' }).observe(s));

  // Aparición al hacer scroll (también dispara las barras de los gráficos)
  const rv = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); rv.unobserve(e.target); }
  }), { threshold: 0.15 });
  $$('.reveal').forEach((el) => rv.observe(el));
})();
