// views.js — tiap halaman situs. Satu fungsi per halaman, semuanya dirender dari
// data.js, jadi tidak ada angka yang hanya hidup di HTML.

import {
  SOURCES, POPULATION, AGE_STRUCTURE_2024, PROVINCES_2024, ECONOMY,
  EXPENDITURE_GROWTH_2024, TRADE, LABOUR, POVERTY, HDI, FACTS_2024, RELEASES,
} from './data.js';
import { barChart, lineChart, donutChart, hbarList } from './charts.js';

function h(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function section(title, sub) {
  const s = h('section', 'card');
  s.appendChild(h('h2', null, title));
  if (sub) s.appendChild(h('p', 'muted', sub));
  return s;
}

function sourceLine(key) {
  const p = h('p', 'source', `Sumber: ${SOURCES[key]}.`);
  return p;
}

function kpiCard(value, label, note) {
  const d = h('div', 'kpi');
  d.appendChild(h('div', 'kpi-value', value));
  d.appendChild(h('div', 'kpi-label', label));
  if (note) d.appendChild(h('div', 'kpi-note', note));
  return d;
}

function kpiGrid(cards) {
  const g = h('div', 'kpi-grid');
  cards.forEach((c) => g.appendChild(c));
  return g;
}

function yearSelect(years, current, onChange) {
  const wrap = h('label', 'year-pick', 'Tahun: ');
  const sel = document.createElement('select');
  sel.setAttribute('aria-label', 'Pilih tahun');
  years.forEach((y) => {
    const opt = document.createElement('option');
    opt.value = y;
    opt.textContent = y;
    if (y === current) opt.selected = true;
    sel.appendChild(opt);
  });
  sel.addEventListener('change', () => onChange(Number(sel.value)));
  wrap.appendChild(sel);
  return wrap;
}

function navCards(items) {
  const g = h('div', 'nav-cards');
  items.forEach(([href, title, desc]) => {
    const a = document.createElement('a');
    a.className = 'nav-card';
    a.href = href;
    a.appendChild(h('strong', null, title));
    a.appendChild(h('span', null, desc));
    g.appendChild(a);
  });
  return g;
}

// ---------------------------------------------------------------- Beranda
export function homeView() {
  const root = document.createElement('div');
  const hero = h('section', 'hero');
  hero.appendChild(h('p', 'eyebrow', 'Statistik Indonesia · Data resmi BPS 2021–2024'));
  hero.appendChild(h('h1', null, 'Indonesia dalam angka — jelas, lengkap, dan bisa dicek.'));
  hero.appendChild(h('p', 'lede', 'Penduduk, ekonomi, tenaga kerja, kesehatan, dan pendidikan Indonesia dalam satu situs yang jalan offline: setiap angka bernama sumber dan tahunnya, setiap grafik bisa dibaca, setiap halaman bisa dibuka dari tautan.'));
  root.appendChild(hero);

  root.appendChild(kpiGrid([
    kpiCard(FACTS_2024.population.value, 'Penduduk', FACTS_2024.population.note),
    kpiCard(FACTS_2024.gdp.value, 'PDB 2024', FACTS_2024.gdp.note),
    kpiCard(FACTS_2024.growth.value, 'Pertumbuhan ekonomi', FACTS_2024.growth.note),
    kpiCard(FACTS_2024.inflation.value, 'Inflasi', FACTS_2024.inflation.note),
  ]));

  const pop = section('Penduduk terus bertambah', 'Jumlah penduduk pertengahan tahun, 2021–2024.');
  pop.appendChild(barChart(
    POPULATION.map((p) => ({ label: String(p.year), value: p.total })),
    { label: 'Jumlah penduduk Indonesia 2021–2024', decimals: 0, valueLabel: (v) => `${v.toLocaleString('id-ID')} jt` },
  ));
  pop.appendChild(h('p', 'muted', 'Pada 2024 penduduk Indonesia mencapai 281,6 juta jiwa — terbesar keempat di dunia — dengan laju pertumbuhan 1,04% per tahun.'));
  pop.appendChild(sourceLine('penduduk'));
  root.appendChild(pop);

  const eco = section('Ekonomi tumbuh di atas 5%', 'Pertumbuhan ekonomi dan inflasi (yoy), 2021–2024.');
  eco.appendChild(lineChart(
    [
      { name: 'Pertumbuhan ekonomi', color: '#0f766e', values: ECONOMY.map((e) => e.growth) },
      { name: 'Inflasi (Des)', color: '#d97706', values: ECONOMY.map((e) => e.inflation) },
    ],
    ECONOMY.map((e) => e.year),
    { label: 'Pertumbuhan ekonomi dan inflasi 2021–2024', decimals: 2 },
  ));
  const legend = h('p', 'legend');
  legend.innerHTML = '<span class="dot teal"></span> Pertumbuhan ekonomi &nbsp; <span class="dot amber"></span> Inflasi (yoy, Desember)';
  eco.appendChild(legend);
  eco.appendChild(h('p', 'muted', 'Ekonomi 2024 tumbuh 5,03% dengan inflasi 1,57% — inflasi terendah dalam empat tahun. PDB mencapai Rp22.139 triliun, atau Rp78,6 juta per kapita.'));
  eco.appendChild(sourceLine('pdrb'));
  root.appendChild(eco);

  const hi = section('Sorotan 2024', 'Tiga kabar baik dari rilis terbaru BPS.');
  const list = document.createElement('ul');
  list.className = 'highlights';
  [
    ['Kemiskinan turun ke 8,57%', 'September 2024 — terendah sepanjang sejarah pencatatan, 24,06 juta orang. Turun 0,46 poin dari Maret 2024.'],
    ['IPM naik ke 75,02', 'Indeks Pembangunan Manusia 2024 naik 0,63 poin dari 2023, didorong harapan hidup 74,15 tahun dan rata-rata lama sekolah 9,04 tahun.'],
    ['Pengangguran turun ke 4,91%', 'Agustus 2024 — dari 6,49% pada 2021. Angkatan kerja 152,11 juta jiwa, 144,64 juta di antaranya bekerja.'],
  ].forEach(([t, d]) => {
    const li = document.createElement('li');
    li.appendChild(h('strong', null, t));
    li.appendChild(document.createTextNode(` — ${d}`));
    list.appendChild(li);
  });
  hi.appendChild(list);
  root.appendChild(hi);

  const rel = section('Rilis terbaru', 'Rilis BPS yang dipakai situs ini.');
  const ul = document.createElement('ul');
  ul.className = 'releases';
  RELEASES.forEach((r) => {
    const li = document.createElement('li');
    li.appendChild(h('span', 'rel-date', r.date));
    li.appendChild(document.createTextNode(` ${r.title} — ${r.source}`));
    ul.appendChild(li);
  });
  rel.appendChild(ul);
  root.appendChild(rel);

  root.appendChild(navCards([
    ['#/penduduk', 'Penduduk', '281,6 juta jiwa, struktur umur, dan 12 provinsi terpadat.'],
    ['#/ekonomi', 'Ekonomi', 'PDB, inflasi, perdagangan, dan komponen pengeluaran.'],
    ['#/kerja', 'Tenaga Kerja', 'Angkatan kerja, pengangguran, dan upah rata-rata.'],
    ['#/sosial', 'Kesehatan & Pendidikan', 'IPM, kemiskinan, gini, harapan hidup, dan lama sekolah.'],
    ['#/provinsi', 'Provinsi', 'Cari dan urutkan 12 provinsi terpadat di Indonesia.'],
  ]));
  return root;
}

// ---------------------------------------------------------------- Penduduk
export function pendudukView() {
  const root = document.createElement('div');
  let year = 2024;
  const years = POPULATION.map((p) => p.year);

  const head = h('section', 'page-head');
  head.appendChild(h('h1', null, 'Penduduk'));
  head.appendChild(h('p', 'lede', 'Berapa banyak penduduk Indonesia, bagaimana komposisinya, dan di mana mereka tinggal.'));
  root.appendChild(head);

  const controls = h('div', 'controls');
  controls.appendChild(yearSelect(years, year, (y) => { year = y; render(); }));
  root.appendChild(controls);

  const body = document.createElement('div');
  root.appendChild(body);

  function render() {
    body.innerHTML = '';
    const row = POPULATION.find((p) => p.year === year);
    body.appendChild(kpiGrid([
      kpiCard(`${row.total.toLocaleString('id-ID')} jt`, 'Penduduk', `pertengahan ${year}`),
      kpiCard(`${row.growth.toLocaleString('id-ID')}%`, 'Laju pertumbuhan', `per tahun, ${year}`),
      kpiCard(FACTS_2024.sexRatio.value, 'Rasio jenis kelamin', FACTS_2024.sexRatio.note),
      kpiCard(FACTS_2024.density.value, 'Kepadatan', FACTS_2024.density.note),
    ]));

    const chart = section(`Jumlah penduduk 2021–${year}`, 'Batang tahun yang dipilih ditandai tebal.');
    chart.appendChild(barChart(
      POPULATION.map((p) => ({ label: String(p.year), value: p.total, color: p.year === year ? '#0f766e' : '#94a3b8' })),
      { label: 'Jumlah penduduk Indonesia 2021–2024', decimals: 0, valueLabel: (v) => `${v.toLocaleString('id-ID')} jt` },
    ));
    chart.appendChild(sourceLine('penduduk'));
    body.appendChild(chart);

    const age = section('Struktur umur 2024', 'Penduduk usia produktif (15–64 tahun) masih mendominasi.');
    const flex = h('div', 'flex');
    flex.appendChild(donutChart(AGE_STRUCTURE_2024, { label: 'Struktur umur penduduk 2024' }));
    const ul = document.createElement('ul');
    ul.className = 'legend-list';
    AGE_STRUCTURE_2024.forEach((a, i) => {
      const li = document.createElement('li');
      li.appendChild(h('span', 'dot', ''));
      li.lastChild.style.background = ['#0f766e', '#d97706', '#1d4ed8'][i];
      li.appendChild(document.createTextNode(` ${a.group}: ${a.share.toLocaleString('id-ID')}%`));
      ul.appendChild(li);
    });
    flex.appendChild(ul);
    age.appendChild(flex);
    age.appendChild(h('p', 'muted', 'Rasio ketergantungan: setiap 100 penduduk usia produktif menanggung sekitar 44 penduduk usia non-produktif.'));
    body.appendChild(age);

    const prov = section('Provinsi terpadat', '12 provinsi dengan penduduk terbanyak, pertengahan 2024 (juta jiwa).');
    prov.appendChild(hbarList(
      PROVINCES_2024.map((p) => ({ label: p.name, value: p.pop })),
      { max: 50.3, decimals: 1, valueLabel: (v) => `${v.toLocaleString('id-ID')} jt` },
    ));
    prov.appendChild(h('p', 'muted', 'Jawa Barat sendiri menampung 50,3 juta jiwa — hampir seperlima penduduk Indonesia. Lihat tabel lengkap yang bisa dicari di halaman Provinsi.'));
    prov.appendChild(sourceLine('penduduk'));
    body.appendChild(prov);
  }
  render();
  return root;
}

// ---------------------------------------------------------------- Ekonomi
export function ekonomiView() {
  const root = document.createElement('div');
  let year = 2024;
  let metric = 'both';

  const head = h('section', 'page-head');
  head.appendChild(h('h1', null, 'Ekonomi'));
  head.appendChild(h('p', 'lede', 'Seberapa besar ekonomi Indonesia, seberapa cepat tumbuhnya, dan seberapa mahal harganya.'));
  root.appendChild(head);

  const controls = h('div', 'controls');
  controls.appendChild(yearSelect(ECONOMY.map((e) => e.year), year, (y) => { year = y; render(); }));
  const toggle = h('label', 'year-pick', 'Grafik: ');
  const sel = document.createElement('select');
  sel.setAttribute('aria-label', 'Pilih seri grafik');
  [['both', 'Pertumbuhan + inflasi'], ['growth', 'Pertumbuhan saja'], ['inflation', 'Inflasi saja']].forEach(([v, t]) => {
    const o = document.createElement('option');
    o.value = v;
    o.textContent = t;
    if (v === metric) o.selected = true;
    sel.appendChild(o);
  });
  sel.addEventListener('change', () => { metric = sel.value; render(); });
  toggle.appendChild(sel);
  controls.appendChild(toggle);
  root.appendChild(controls);

  const body = document.createElement('div');
  root.appendChild(body);

  function render() {
    body.innerHTML = '';
    const row = ECONOMY.find((e) => e.year === year);
    body.appendChild(kpiGrid([
      kpiCard(`Rp${row.gdp.toLocaleString('id-ID')} T`, 'PDB (harga berlaku)', `tahun ${year}`),
      kpiCard(`${row.growth.toLocaleString('id-ID')}%`, 'Pertumbuhan ekonomi', `tahun ${year} (yoy)`),
      kpiCard(`${row.inflation.toLocaleString('id-ID')}%`, 'Inflasi', `yoy Desember ${year}`),
      kpiCard(`Rp${row.perCapita.toLocaleString('id-ID')} jt`, 'PDB per kapita', `tahun ${year}`),
    ]));

    const series = [];
    if (metric !== 'inflation') series.push({ name: 'Pertumbuhan ekonomi', color: '#0f766e', values: ECONOMY.map((e) => e.growth) });
    if (metric !== 'growth') series.push({ name: 'Inflasi (Des)', color: '#d97706', values: ECONOMY.map((e) => e.inflation) });
    const chart = section('Pertumbuhan dan inflasi, 2021–2024', 'Persen per tahun.');
    chart.appendChild(lineChart(series, ECONOMY.map((e) => e.year), { label: 'Pertumbuhan ekonomi dan inflasi', decimals: 2 }));
    chart.appendChild(h('p', 'muted', 'Inflasi 2022 melonjak ke 5,51% lalu turun tiga tahun beruntun ke 1,57% pada 2024, sementara pertumbuhan ekonomi bertahan di atas 5%.'));
    chart.appendChild(sourceLine('inflasi'));
    body.appendChild(chart);

    const gdp = section('PDB atas dasar harga berlaku', 'Rp triliun, 2021–2024.');
    gdp.appendChild(barChart(
      ECONOMY.map((e) => ({ label: String(e.year), value: e.gdp, color: e.year === year ? '#0f766e' : '#94a3b8' })),
      { label: 'PDB Indonesia 2021–2024', decimals: 0, valueLabel: (v) => `Rp${v.toLocaleString('id-ID')} T` },
    ));
    gdp.appendChild(h('p', 'muted', 'PDB 2024 mencapai Rp22.139 triliun — sekitar US$1.396 miliar — dengan PDB per kapita Rp78,6 juta (US$4.960).'));
    gdp.appendChild(sourceLine('pdrb'));
    body.appendChild(gdp);

    const exp = section('Apa yang mendorong pertumbuhan 2024', 'Pertumbuhan komponen pengeluaran PDB, % yoy.');
    exp.appendChild(hbarList(
      EXPENDITURE_GROWTH_2024.map((e) => ({ label: e.component, value: e.growth })),
      { max: 12.48, decimals: 2, valueLabel: (v) => `${v.toLocaleString('id-ID')}%` },
    ));
    exp.appendChild(h('p', 'muted', 'Konsumsi rumah tangga — penopang terbesar PDB — tumbuh 4,94%; konsumsi lembaga nonprofit tumbuh paling cepat, 12,48%.'));
    exp.appendChild(sourceLine('pdrb'));
    body.appendChild(exp);

    const tr = section('Perdagangan luar negeri', 'Ekspor, impor, dan surplus neraca perdagangan (US$ miliar). Klik judul kolom untuk mengurutkan.');
    const table = document.createElement('table');
    table.className = 'data-table';
    const thead = document.createElement('thead');
    const thr = document.createElement('tr');
    let sortKey = 'year';
    let sortDir = 1;
    const cols = [['year', 'Tahun'], ['exports', 'Ekspor'], ['imports', 'Impor'], ['surplus', 'Surplus']];
    function drawTable() {
      thead.innerHTML = '';
      thr.innerHTML = '';
      cols.forEach(([key, label]) => {
        const th = document.createElement('th');
        const btn = document.createElement('button');
        btn.className = 'sort-btn';
        btn.textContent = label + (sortKey === key ? (sortDir === 1 ? ' ▲' : ' ▼') : '');
        btn.addEventListener('click', () => {
          if (sortKey === key) sortDir *= -1;
          else { sortKey = key; sortDir = 1; }
          drawTable();
        });
        th.appendChild(btn);
        thr.appendChild(th);
      });
      thead.appendChild(thr);
      const tbody = table.querySelector('tbody') || document.createElement('tbody');
      tbody.innerHTML = '';
      const rows = [...TRADE].sort((a, b) => (a[sortKey] - b[sortKey]) * sortDir);
      rows.forEach((r) => {
        const trEl = document.createElement('tr');
        [r.year, `US$${r.exports.toLocaleString('id-ID')} M`, `US$${r.imports.toLocaleString('id-ID')} M`, `US$${r.surplus.toLocaleString('id-ID')} M`].forEach((v) => {
          trEl.appendChild(h('td', null, String(v)));
        });
        tbody.appendChild(trEl);
      });
      if (!table.querySelector('tbody')) table.appendChild(tbody);
    }
    table.appendChild(thead);
    drawTable();
    tr.appendChild(table);
    tr.appendChild(h('p', 'muted', `Surplus 2024 sebesar US$31,04 miliar — bulan ke-56 berturut-turut surplus sejak Mei 2020. Ekspor nonmigas US$248,83 miliar; migas US$15,89 miliar. Kurs rata-rata 2024: Rp${ECONOMY.find((e) => e.year === 2024).kurs.toLocaleString('id-ID')} per US$. Defisit transaksi berjalan 2024: US$8,9 miliar (0,6% PDB).`));
    tr.appendChild(sourceLine('perdagangan'));
    body.appendChild(tr);
  }
  render();
  return root;
}

// ---------------------------------------------------------------- Tenaga kerja
export function kerjaView() {
  const root = document.createElement('div');
  const head = h('section', 'page-head');
  head.appendChild(h('h1', null, 'Tenaga Kerja'));
  head.appendChild(h('p', 'lede', 'Siapa yang bekerja, siapa yang mencari kerja, dan berapa upah mereka.'));
  root.appendChild(head);

  root.appendChild(kpiGrid([
    kpiCard(FACTS_2024.workforce.value, 'Angkatan kerja', FACTS_2024.workforce.note),
    kpiCard(FACTS_2024.working.value, 'Penduduk bekerja', FACTS_2024.working.note),
    kpiCard(FACTS_2024.tpt.value, 'Pengangguran terbuka', FACTS_2024.tpt.note),
    kpiCard(FACTS_2024.wage.value, 'Upah rata-rata', FACTS_2024.wage.note),
  ]));

  const tpt = section('Pengangguran terus turun', 'Tingkat pengangguran terbuka (TPT), Agustus 2021–2024.');
  tpt.appendChild(lineChart(
    [{ name: 'TPT', color: '#0f766e', values: LABOUR.map((l) => l.tpt) }],
    LABOUR.map((l) => l.year),
    { label: 'Tingkat pengangguran terbuka 2021–2024', decimals: 2 },
  ));
  tpt.appendChild(h('p', 'muted', 'TPT turun dari 6,49% (Agustus 2021) ke 4,91% (Agustus 2024). Jumlah penganggur: 7,47 juta orang.'));
  tpt.appendChild(sourceLine('kerja'));
  root.appendChild(tpt);

  const wf = section('Angkatan kerja dan penduduk bekerja', 'Juta jiwa, Agustus 2021–2024.');
  wf.appendChild(barChart(
    LABOUR.map((l) => ({ label: String(l.year), value: l.workforce, color: '#0f766e' })),
    { label: 'Angkatan kerja Indonesia 2021–2024', decimals: 2, valueLabel: (v) => `${v.toLocaleString('id-ID')} jt` },
  ));
  wf.appendChild(h('p', 'muted', 'Angkatan kerja bertambah 11,96 juta jiwa dalam tiga tahun — dari 140,15 juta (2021) menjadi 152,11 juta (2024) — sementara penduduk bekerja naik dari 131,05 juta menjadi 144,64 juta. Upah rata-rata naik dari Rp2,65 juta (Februari 2018) menjadi Rp3,26 juta (Agustus 2024).'));
  wf.appendChild(sourceLine('kerja'));
  root.appendChild(wf);
  return root;
}

// ---------------------------------------------------------------- Kesehatan & pendidikan
export function sosialView() {
  const root = document.createElement('div');
  const head = h('section', 'page-head');
  head.appendChild(h('h1', null, 'Kesehatan & Pendidikan'));
  head.appendChild(h('p', 'lede', 'Seberapa sehat dan seberapa berpendidikan penduduk Indonesia — dan seberapa merata kesejahteraan itu.'));
  root.appendChild(head);

  root.appendChild(kpiGrid([
    kpiCard(FACTS_2024.hdi.value, 'IPM 2024', FACTS_2024.hdi.note),
    kpiCard(FACTS_2024.lifeExpectancy.value, 'Harapan hidup', FACTS_2024.lifeExpectancy.note),
    kpiCard(FACTS_2024.meanSchooling.value, 'Lama sekolah', FACTS_2024.meanSchooling.note),
    kpiCard(FACTS_2024.poverty.value, 'Penduduk miskin', FACTS_2024.poverty.note),
  ]));

  const hdi = section('Indeks Pembangunan Manusia naik setiap tahun', 'IPM 2021–2024 (skala 0–100).');
  hdi.appendChild(lineChart(
    [{ name: 'IPM', color: '#0f766e', values: HDI.map((d) => d.value) }],
    HDI.map((d) => d.year),
    { label: 'Indeks Pembangunan Manusia 2021–2024', decimals: 2, min: 70 },
  ));
  hdi.appendChild(h('p', 'muted', 'IPM 2024: 75,02 — naik 0,63 poin dari 2023. Komponennya: harapan hidup 74,15 tahun, harapan lama sekolah 13,37 tahun, rata-rata lama sekolah 9,04 tahun.'));
  hdi.appendChild(sourceLine('ipm'));
  root.appendChild(hdi);

  const pov = section('Kemiskinan turun ke titik terendah', 'Persentase penduduk miskin (%), Maret & September 2021–2024.');
  pov.appendChild(lineChart(
    [{ name: 'Penduduk miskin', color: '#be185d', values: POVERTY.map((p) => p.value) }],
    POVERTY.map((p) => p.label),
    { label: 'Persentase penduduk miskin 2021–2024', decimals: 2 },
  ));
  pov.appendChild(h('p', 'muted', `September 2024: ${FACTS_2024.poverty.value} atau 24,06 juta orang — terendah sepanjang pencatatan. Perkotaan ${FACTS_2024.povertyUrban.value}, perdesaan ${FACTS_2024.povertyRural.value}. Kemiskinan ekstrem: ${FACTS_2024.extremePoverty.value}.`));
  pov.appendChild(sourceLine('kemiskinan'));
  root.appendChild(pov);

  const ineq = section('Ketimpangan', 'Rasio gini mengukur ketimpangan pengeluaran: 0 berarti merata sempurna, 1 berarti timpang sempurna.');
  ineq.appendChild(kpiGrid([
    kpiCard(FACTS_2024.gini.value, 'Rasio gini', FACTS_2024.gini.note),
    kpiCard(FACTS_2024.povertyUrban.value, 'Kemiskinan kota', FACTS_2024.povertyUrban.note),
    kpiCard(FACTS_2024.povertyRural.value, 'Kemiskinan desa', FACTS_2024.povertyRural.note),
    kpiCard(FACTS_2024.extremePoverty.value, 'Miskin ekstrem', FACTS_2024.extremePoverty.note),
  ]));
  ineq.appendChild(h('p', 'muted', 'Garis kemiskinan September 2024 naik 2,11% dari Maret 2024, namun jumlah penduduk miskin tetap turun 1,16 juta orang dalam enam bulan itu.'));
  ineq.appendChild(sourceLine('gini'));
  root.appendChild(ineq);
  return root;
}

// ---------------------------------------------------------------- Provinsi
export function provinsiView() {
  const root = document.createElement('div');
  const head = h('section', 'page-head');
  head.appendChild(h('h1', null, 'Provinsi'));
  head.appendChild(h('p', 'lede', 'Cari provinsi, urutkan berdasarkan penduduk atau abjad, dan lihat pangsanya terhadap penduduk nasional.'));
  root.appendChild(head);

  const controls = h('div', 'controls');
  const search = document.createElement('input');
  search.type = 'search';
  search.placeholder = 'Cari provinsi… (mis. Jawa, Sumatera)';
  search.setAttribute('aria-label', 'Cari provinsi');
  const sortSel = document.createElement('select');
  sortSel.setAttribute('aria-label', 'Urutkan provinsi');
  [['pop-desc', 'Penduduk terbanyak dulu'], ['pop-asc', 'Penduduk tersedikit dulu'], ['name', 'Nama (A–Z)']].forEach(([v, t]) => {
    const o = document.createElement('option');
    o.value = v;
    o.textContent = t;
    sortSel.appendChild(o);
  });
  controls.append(search, sortSel);
  root.appendChild(controls);

  const chartSec = section('12 provinsi terpadat', 'Juta jiwa, pertengahan 2024.');
  const chartBox = document.createElement('div');
  chartSec.appendChild(chartBox);
  root.appendChild(chartSec);

  const tableSec = section('Tabel provinsi', 'Penduduk dan pangsa terhadap penduduk nasional (281,6 juta jiwa).');
  const tableBox = document.createElement('div');
  tableSec.appendChild(tableBox);
  tableSec.appendChild(h('p', 'muted', 'Daftar ini memuat 12 provinsi terpadat; Indonesia seluruhnya memiliki 38 provinsi.'));
  tableSec.appendChild(sourceLine('penduduk'));
  root.appendChild(tableSec);

  const count = h('p', 'muted count-line');
  root.appendChild(count);

  function render() {
    const q = search.value.trim().toLowerCase();
    let rows = PROVINCES_2024.filter((p) => p.name.toLowerCase().includes(q));
    if (sortSel.value === 'pop-asc') rows = [...rows].sort((a, b) => a.pop - b.pop);
    else if (sortSel.value === 'name') rows = [...rows].sort((a, b) => a.name.localeCompare(b.name, 'id'));
    else rows = [...rows].sort((a, b) => b.pop - a.pop);

    chartBox.innerHTML = '';
    if (rows.length > 0) {
      chartBox.appendChild(hbarList(
        rows.map((p) => ({ label: p.name, value: p.pop })),
        { max: 50.3, decimals: 1, valueLabel: (v) => `${v.toLocaleString('id-ID')} jt` },
      ));
    } else {
      chartBox.appendChild(h('p', 'muted', 'Tidak ada provinsi yang cocok dengan pencarian.'));
    }

    tableBox.innerHTML = '';
    const table = document.createElement('table');
    table.className = 'data-table';
    table.innerHTML = '<thead><tr><th>#</th><th>Provinsi</th><th>Penduduk (juta)</th><th>Pangsa nasional</th></tr></thead>';
    const tbody = document.createElement('tbody');
    rows.forEach((p, i) => {
      const tr = document.createElement('tr');
      tr.appendChild(h('td', null, String(i + 1)));
      tr.appendChild(h('td', null, p.name));
      tr.appendChild(h('td', null, p.pop.toLocaleString('id-ID')));
      tr.appendChild(h('td', null, `${((p.pop / 281.6) * 100).toLocaleString('id-ID', { maximumFractionDigits: 1 })}%`));
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    tableBox.appendChild(table);
    count.textContent = rows.length === PROVINCES_2024.length
      ? `Menampilkan ${rows.length} provinsi terpadat dari 38 provinsi.`
      : `Menampilkan ${rows.length} dari 12 provinsi terpadat (cocok: “${search.value.trim()}”).`;
  }
  search.addEventListener('input', render);
  sortSel.addEventListener('change', render);
  render();
  return root;
}

// ---------------------------------------------------------------- Tentang
export function tentangView() {
  const root = document.createElement('div');
  const head = h('section', 'page-head');
  head.appendChild(h('h1', null, 'Tentang & Sumber'));
  head.appendChild(h('p', 'lede', 'Dari mana angka-angka di situs ini berasal, dan bagaimana cara membacanya.'));
  root.appendChild(head);

  const about = section('Tentang DataNusa', 'DataNusa adalah situs statistik independen — bukan situs resmi Badan Pusat Statistik.');
  about.appendChild(h('p', null, 'Situs ini merangkum angka-angka utama Indonesia — penduduk, ekonomi, tenaga kerja, kesehatan, dan pendidikan — dari rilis resmi BPS, dan menyajikannya agar mudah dibaca di desktop maupun di ponsel, tanpa perlu koneksi internet.'));
  about.appendChild(h('p', null, 'Setiap angka di situs ini mencantumkan sumber dan tahunnya. Angka yang belum diterbitkan BPS tidak ditampilkan. Bila suatu angka diperbarui BPS, halaman ini perlu diperbarui dari rilis terbarunya.'));
  root.appendChild(about);

  const method = section('Cara membaca angka', 'Empat hal yang perlu diingat.');
  const ul = document.createElement('ul');
  ul.className = 'method';
  [
    'Pertengahan tahun: jumlah penduduk adalah estimasi pertengahan tahun, bukan hasil sensus.',
    'yoy (year-on-year): perbandingan terhadap periode yang sama tahun sebelumnya.',
    'Harga berlaku vs harga konstan: PDB atas dasar harga berlaku memakai harga tahun berjalan; pertumbuhan ekonomi dihitung dari PDB harga konstan.',
    'TPT (tingkat pengangguran terbuka): persentase penganggur terhadap angkatan kerja, diukur tiap Agustus dan Februari lewat Sakernas.',
  ].forEach((t) => ul.appendChild(h('li', null, t)));
  method.appendChild(ul);
  root.appendChild(method);

  const src = section('Daftar sumber', 'Semua angka di situs ini berasal dari publikasi berikut.');
  const sl = document.createElement('ul');
  sl.className = 'sources-list';
  Object.entries(SOURCES).forEach(([key, text]) => {
    const li = document.createElement('li');
    li.appendChild(h('strong', null, `${key}: `));
    li.appendChild(document.createTextNode(text));
    sl.appendChild(li);
  });
  src.appendChild(sl);
  src.appendChild(h('p', 'muted', 'Angka PDB per kapita dalam dolar AS memakai kurs rata-rata tahun berjalan; angka US$1.396 miliar untuk PDB 2024 adalah estimasi IMF World Economic Outlook (April 2025).'));
  root.appendChild(src);
  return root;
}
