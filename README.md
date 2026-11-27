# DataNusa — Statistik Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/hozin-king/makefun-national-stats-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/hozin-king/makefun-national-stats-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

DataNusa adalah situs statistik nasional Indonesia yang jalan offline dari file statis: penduduk, ekonomi, tenaga kerja, kesehatan, dan pendidikan — semuanya dari angka resmi Badan Pusat Statistik (BPS) 2021–2024, lengkap dengan sumber dan tahunnya.

## Yang ada di situs ini

- **Beranda** — angka utama 2024 (penduduk 281,6 juta, PDB Rp22.139 triliun, pertumbuhan 5,03%, inflasi 1,57%), grafik penduduk dan ekonomi, sorotan, dan rilis terbaru.
- **Penduduk** — pemilih tahun 2021–2024, grafik jumlah penduduk, struktur umur 2024, dan 12 provinsi terpadat.
- **Ekonomi** — pemilih tahun dan pemilih seri grafik (pertumbuhan/inflasi), PDB, komponen pengeluaran 2024, dan tabel perdagangan luar negeri yang bisa diurutkan.
- **Tenaga Kerja** — angkatan kerja 152,11 juta, TPT 4,91% (Agustus 2024), upah rata-rata Rp3,26 juta/bulan.
- **Kesehatan & Pendidikan** — IPM 75,02, kemiskinan 8,57% (September 2024), gini 0,381, harapan hidup 74,15 tahun.
- **Provinsi** — pencarian dan pengurutan 12 provinsi terpadat beserta pangsanya terhadap penduduk nasional.
- **Tentang & Sumber** — metodologi, cara membaca angka, dan daftar sumber BPS.

Setiap halaman bisa dibuka lewat tautan (`#/`, `#/penduduk`, `#/ekonomi`, `#/kerja`, `#/sosial`, `#/provinsi`, `#/tentang`). Semua kontrol berfungsi: pemilih tahun, pemilih seri grafik, pencarian provinsi, dan pengurutan tabel.

## Run it

```sh
node serve.ts
# lalu buka http://localhost:8080
```

Atau buka `app/index.html` langsung di browser — situs ini tidak butuh server dan tidak memuat apa pun dari internet. Untuk menyerahkan situs (seperti yang dilakukan grader):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Data

Semua angka adalah angka yang diterbitkan BPS (rilis Januari–Februari 2025 dan sebelumnya): jumlah penduduk pertengahan tahun, PDB, inflasi, ekspor-impor, Sakernas Agustus 2024, profil kemiskinan Maret/September 2024, dan IPM 2024. Situs ini independen dan bukan situs resmi BPS.

---

<sub>Entered on [make.fun](https://make.fun/?ref=adzszaeb&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
