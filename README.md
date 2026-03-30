# 3D Soccer Role Viewer

Web sederhana berbasis Next.js untuk menampilkan file 3D lapangan sepak bola dari `public/untitled.gltf`, memberi warna otomatis pada marker pemain, lalu menampilkan hasil `Pemilihan role` saat marker diklik.

## Fitur

- Menampilkan 1 lapangan penuh dalam tampilan top-down.
- Viewer dibuat dengan `three.js`, bukan iframe atau external embed.
- Marker pemain bisa dipilih langsung dari lapangan.
- Mendukung multi-select.
- Klik area kosong untuk reset semua pilihan.
- Role terpilih ditampilkan di panel kanan.

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- three.js

## Menjalankan Project

Install dependency:

```bash
npm install
```

Jalankan mode development:

```bash
npm run dev
```

Buka:

```text
http://localhost:3000
```

## Script

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Struktur File Penting

```text
app/
  components/
    field-viewer.tsx   # Viewer 3D, klik marker, highlight, dan mapping role
  globals.css          # Global styling
  layout.tsx           # Root layout
  page.tsx             # Halaman utama dan panel info

public/
  untitled.gltf        # Model lapangan 3D yang dipakai viewer
```

## Cara Kerja Singkat

1. File `public/untitled.gltf` dimuat oleh `GLTFLoader`.
2. Marker pemain pada model dipetakan ke role seperti `GK`, `CM`, `AM`, `ST`, dan lain-lain.
3. Saat marker diklik, warna marker berubah.
4. Daftar role terpilih dikirim ke panel kanan dan ditampilkan pada section `Pemilihan role`.

## Catatan

- Lapangan saat ini dibuat statis, jadi kamera tidak bisa digeser atau diputar.
- Mapping role dibuat berdasarkan posisi marker pada file GLTF saat ini. Jika model berubah, mapping mungkin perlu disesuaikan lagi.
- Jika hasil klik tidak sesuai, periksa kembali posisi marker pada file `untitled.gltf`.

## Verifikasi

Untuk cek lint:

```bash
npm run lint
```

Untuk cek build production:

```bash
npm run build
```
