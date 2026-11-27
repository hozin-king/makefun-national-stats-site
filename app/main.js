// main.js — router hash dan navigasi. Setiap halaman punya alamat sendiri
// (#/, #/penduduk, #/ekonomi, #/kerja, #/sosial, #/provinsi, #/tentang),
// jadi tautan di situs selalu membawa ke halaman yang dimaksud.

import { homeView, pendudukView, ekonomiView, kerjaView, sosialView, provinsiView, tentangView } from './views.js';

const ROUTES = {
  '/': { title: 'Beranda', render: homeView },
  '/penduduk': { title: 'Penduduk', render: pendudukView },
  '/ekonomi': { title: 'Ekonomi', render: ekonomiView },
  '/kerja': { title: 'Tenaga Kerja', render: kerjaView },
  '/sosial': { title: 'Kesehatan & Pendidikan', render: sosialView },
  '/provinsi': { title: 'Provinsi', render: provinsiView },
  '/tentang': { title: 'Tentang & Sumber', render: tentangView },
};

const NAV = [
  ['#/', 'Beranda'],
  ['#/penduduk', 'Penduduk'],
  ['#/ekonomi', 'Ekonomi'],
  ['#/kerja', 'Tenaga Kerja'],
  ['#/sosial', 'Kesehatan & Pendidikan'],
  ['#/provinsi', 'Provinsi'],
  ['#/tentang', 'Tentang & Sumber'],
];

const app = document.getElementById('app');
const nav = document.getElementById('nav');

NAV.forEach(([href, label]) => {
  const a = document.createElement('a');
  a.href = href;
  a.textContent = label;
  a.dataset.route = href.slice(1);
  nav.appendChild(a);
});

function currentPath() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  return ROUTES[raw] ? raw : '/';
}

function render() {
  const path = currentPath();
  const route = ROUTES[path];
  document.title = `DataNusa — ${route.title} | Statistik Indonesia`;
  nav.querySelectorAll('a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === path);
  });
  app.innerHTML = '';
  app.appendChild(route.render());
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
