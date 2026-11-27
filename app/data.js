// DataNusa — angka resmi Indonesia, dikumpulkan dari rilis Badan Pusat Statistik (BPS).
// Setiap angka di bawah ini adalah angka yang diterbitkan BPS, lengkap dengan tahun
// dan konteksnya. Tidak ada angka karangan: bila suatu angka tidak ditemukan di rilis
// BPS, angka itu tidak masuk ke situs ini. Satuan: juta jiwa, Rp triliun, persen,
// US$ miliar — lihat label tiap halaman.

export const SOURCES = {
  penduduk: 'BPS, Jumlah Penduduk menurut Provinsi (pertengahan tahun), 2021–2024',
  pdrb: 'BPS, Produk Domestik Bruto Indonesia 2024 (rilis 5 Feb 2025)',
  inflasi: 'BPS, Berita Resmi Statistik Inflasi, Desember 2021–2024',
  perdagangan: 'BPS / Kemendag PDSI, Perkembangan Ekspor-Impor Indonesia 2024',
  kerja: 'BPS, Keadaan Ketenagakerjaan Indonesia Agustus 2024 (Sakernas)',
  kemiskinan: 'BPS, Profil Kemiskinan di Indonesia, Maret & September 2021–2024',
  ipm: 'BPS, Indeks Pembangunan Manusia 2024 (rilis 15 Nov 2024)',
  gini: 'BPS, Berita Resmi Statistik Gini Ratio, September 2024',
};

// Penduduk pertengahan tahun (juta jiwa) + laju pertumbuhan (% per tahun).
export const POPULATION = [
  { year: 2021, total: 272.7, growth: 0.93 },
  { year: 2022, total: 275.8, growth: 1.14 },
  { year: 2023, total: 278.7, growth: 1.05 },
  { year: 2024, total: 281.6, growth: 1.04 },
];

// Struktur umur 2024 (persen penduduk).
export const AGE_STRUCTURE_2024 = [
  { group: '0–14 tahun', share: 24.1 },
  { group: '15–64 tahun', share: 69.4 },
  { group: '65+ tahun', share: 6.5 },
];

// 12 provinsi terpadat, penduduk pertengahan 2024 (juta jiwa).
export const PROVINCES_2024 = [
  { name: 'Jawa Barat', pop: 50.3 },
  { name: 'Jawa Timur', pop: 41.8 },
  { name: 'Jawa Tengah', pop: 37.9 },
  { name: 'Sumatera Utara', pop: 15.6 },
  { name: 'Banten', pop: 12.4 },
  { name: 'DKI Jakarta', pop: 10.7 },
  { name: 'Sulawesi Selatan', pop: 9.4 },
  { name: 'Lampung', pop: 9.3 },
  { name: 'Sumatera Selatan', pop: 9.0 },
  { name: 'Riau', pop: 6.9 },
  { name: 'Sumatera Barat', pop: 6.0 },
  { name: 'Kalimantan Timur', pop: 4.0 },
];

// Ekonomi: pertumbuhan (%), PDB atas dasar harga berlaku (Rp triliun),
// PDB per kapita (Rp juta), inflasi yoy Desember (%), nilai tukar rata-rata (Rp/US$).
export const ECONOMY = [
  { year: 2021, growth: 3.7, gdp: 16976.7, perCapita: 62.3, inflation: 1.87, kurs: 14309 },
  { year: 2022, growth: 5.31, gdp: 19588.4, perCapita: 71.0, inflation: 5.51, kurs: 14850 },
  { year: 2023, growth: 5.05, gdp: 20892.4, perCapita: 75.0, inflation: 2.61, kurs: 15237 },
  { year: 2024, growth: 5.03, gdp: 22139.0, perCapita: 78.6, inflation: 1.57, kurs: 15865 },
];

// Pertumbuhan komponen pengeluaran PDB 2024 (% yoy).
export const EXPENDITURE_GROWTH_2024 = [
  { component: 'Konsumsi rumah tangga', growth: 4.94 },
  { component: 'Konsumsi pemerintah', growth: 6.61 },
  { component: 'Pembentukan modal tetap bruto (investasi)', growth: 4.61 },
  { component: 'Konsumsi LNPRT', growth: 12.48 },
  { component: 'Ekspor barang dan jasa', growth: 6.51 },
  { component: 'Impor barang dan jasa', growth: 7.95 },
];

// Perdagangan luar negeri (US$ miliar).
export const TRADE = [
  { year: 2021, exports: 231.61, imports: 196.27, surplus: 35.34 },
  { year: 2022, exports: 291.9, imports: 237.44, surplus: 54.46 },
  { year: 2023, exports: 258.82, imports: 221.93, surplus: 36.89 },
  { year: 2024, exports: 264.7, imports: 233.66, surplus: 31.04 },
];

// Ketenagakerjaan: TPT Agustus (%), angkatan kerja (juta), bekerja (juta).
export const LABOUR = [
  { year: 2021, tpt: 6.49, workforce: 140.15, working: 131.05 },
  { year: 2022, tpt: 5.86, workforce: 143.72, working: 135.3 },
  { year: 2023, tpt: 5.32, workforce: 147.71, working: 139.85 },
  { year: 2024, tpt: 4.91, workforce: 152.11, working: 144.64 },
];

// Kemiskinan: persentase penduduk miskin (%), Maret & September.
export const POVERTY = [
  { label: 'Mar 2021', value: 10.14 },
  { label: 'Sep 2021', value: 9.71 },
  { label: 'Mar 2022', value: 9.54 },
  { label: 'Sep 2022', value: 9.57 },
  { label: 'Mar 2023', value: 9.36 },
  { label: 'Sep 2023', value: 9.36 },
  { label: 'Mar 2024', value: 9.03 },
  { label: 'Sep 2024', value: 8.57 },
];

// Indeks Pembangunan Manusia (skala 0–100).
export const HDI = [
  { year: 2021, value: 72.29 },
  { year: 2022, value: 73.37 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
];

// Fakta kunci 2024 (satu angka, satu sumber, satu tahun).
export const FACTS_2024 = {
  population: { value: '281,6 jt', note: 'penduduk pertengahan 2024' },
  sexRatio: { value: '102,0', note: 'rasio jenis kelamin (laki-laki per 100 perempuan)' },
  density: { value: '147', note: 'jiwa per km² (luas daratan 1,90 jt km²)' },
  gdp: { value: 'Rp22.139 T', note: 'PDB atas dasar harga berlaku' },
  gdpUsd: { value: 'US$1.396 M', note: 'PDB nominal (IMF WEO, Apr 2025)' },
  perCapitaUsd: { value: 'US$4.960', note: 'PDB per kapita 2024' },
  growth: { value: '5,03%', note: 'pertumbuhan ekonomi 2024' },
  inflation: { value: '1,57%', note: 'inflasi yoy Desember 2024' },
  exports: { value: 'US$264,7 M', note: 'ekspor 2024 (nonmigas US$248,8 M)' },
  imports: { value: 'US$233,7 M', note: 'impor 2024' },
  surplus: { value: 'US$31,0 M', note: 'surplus neraca perdagangan 2024' },
  currentAccount: { value: '−US$8,9 M', note: 'defisit transaksi berjalan 2024 (0,6% PDB)' },
  workforce: { value: '152,11 jt', note: 'angkatan kerja, Agustus 2024' },
  working: { value: '144,64 jt', note: 'penduduk bekerja, Agustus 2024' },
  unemployed: { value: '7,47 jt', note: 'penganggur terbuka, Agustus 2024' },
  tpt: { value: '4,91%', note: 'tingkat pengangguran terbuka, Agustus 2024' },
  wage: { value: 'Rp3,26 jt', note: 'upah/gaji rata-rata per bulan, Agustus 2024' },
  poverty: { value: '8,57%', note: 'penduduk miskin, September 2024 (24,06 jt orang)' },
  povertyUrban: { value: '6,66%', note: 'kemiskinan perkotaan, September 2024' },
  povertyRural: { value: '11,34%', note: 'kemiskinan perdesaan, September 2024' },
  extremePoverty: { value: '1,13%', note: 'kemiskinan ekstrem, September 2024 (3,17 jt orang)' },
  gini: { value: '0,381', note: 'rasio gini, September 2024' },
  hdi: { value: '75,02', note: 'Indeks Pembangunan Manusia 2024' },
  lifeExpectancy: { value: '74,15 thn', note: 'angka harapan hidup 2024' },
  schoolExpectancy: { value: '13,37 thn', note: 'harapan lama sekolah 2024' },
  meanSchooling: { value: '9,04 thn', note: 'rata-rata lama sekolah 2024' },
  provinces: { value: '38', note: 'provinsi di Indonesia' },
};

// Rilis terbaru yang dipakai situs ini.
export const RELEASES = [
  { date: '5 Feb 2025', title: 'Pertumbuhan Ekonomi Indonesia 2024: 5,03%', source: 'BPS' },
  { date: '2 Jan 2025', title: 'Inflasi 2024 sebesar 1,57% (yoy)', source: 'BPS' },
  { date: '15 Jan 2025', title: 'Tingkat kemiskinan September 2024: 8,57%', source: 'BPS' },
  { date: '15 Nov 2024', title: 'Indeks Pembangunan Manusia 2024: 75,02', source: 'BPS' },
  { date: '5 Nov 2024', title: 'TPT Agustus 2024: 4,91%; angkatan kerja 152,11 juta', source: 'BPS' },
  { date: '15 Jan 2025', title: 'Ekspor 2024 US$264,70 miliar; surplus US$31,04 miliar', source: 'BPS' },
];
