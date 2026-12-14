# WebGIS Bali 2025 — Editorial Cartographic Atlas (SENS 11)

Portal WebGIS pendamping makalah **Science and Engineering National Seminar 11 (SENS 11)**, Semarang, 22 Desember 2026 (E-ISSN: 2985-3532):

> **Analisis Geospasial Ketersediaan Tempat Peribadatan dan Pemeluk Agama di Provinsi Bali Tahun 2025**  
> Ridho Dwiki Zakaria, Bambang Agus Herlambang, S.Kom., M.Kom, dan Ahmad Khoirul Anam, S.Kom  
> Jurusan Informatika, Fakultas Teknik dan Informatika, Universitas PGRI Semarang

- **Live WebGIS (GitHub Pages):** https://ridhodwiki.github.io/webgis-bali-2025/
- **Repositori GitHub:** https://github.com/ridhodwiki/webgis-bali-2025

## Fitur Utama
- **Studio Peta Interaktif (`qgis2web` OpenLayers):** Peta koroplet Jumlah Pemeluk Agama (hijau) & Tempat Peribadatan (biru), Mode Berdampingan, Layar Penuh, **Zoom Fit to Layer**, dan **Auto-Zoom per Kabupaten/Kota** dari Inspektur Cepat.
- **Data & Statistik BPS Bali 2025:** 4 grafik interaktif `Chart.js` (dibundel lokal agar siap offline), tabel atribut dapat dicari & diurutkan, ekspor CSV UTF-8, serta lampiran tangkapan layar BPS & QGIS.
- **Arsip Ilmiah Lengkap:** Makalah DOCX, dek presentasi 12 slide PPTX, sitasi 1-klik (APA 7 & BibTeX), dan 26 referensi berfilter.

## Menjalankan Lokal
Proyek bersifat statis murni tanpa proses build:

```powershell
python -m http.server 8000
# atau
npx serve .
```

Atau buka langsung [index.html](index.html) di browser.
