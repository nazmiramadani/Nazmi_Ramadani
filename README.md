# Website Portofolio Pribadi

Website portofolio modern, responsif, dan interaktif menggunakan **React + Vite + Tailwind CSS + Framer Motion + Lucide React**.

## Struktur File
- `src/data/portfolioData.ts` — Pusat seluruh data dummy (profil, pendidikan, projects, certificates, awards, sosial media, komentar awal).
- `src/components/TopographyBackground.tsx` — Motif garis kontur topografi SVG untuk tema gelap dan terang.
- `src/components/Navbar.tsx` — Floating pill navbar adaptif dengan indikator aktif animasi shared layout.
- `src/components/Hero.tsx` — Section Hero full-bleed dengan scroll parallax & transisi `PORTFOLIO ↘`.
- `src/components/Portfolio.tsx` — Section Portofolio tema terang dengan 3 tab, carousel horizontal, dan modal detail proyek.
- `src/components/About.tsx` — Section About (2 kolom tanpa foto profil) dan sub-section Education.
- `src/components/Contact.tsx` — Form kirim pesan, tautan `FIND ME`, dan komentar publik (`localStorage`, tanpa upload foto profil).
- `src/components/Footer.tsx` — Footer gelap dengan navigasi, sosial media, dan tombol `Kembali ke Atas`.

## Cara Menjalankan
Pastikan **Node.js** sudah terinstal di komputer Anda, lalu jalankan di folder `d:\portofolio`:

```bash
npm install
npm run dev
```

Untuk build produksi:

```bash
npm run build
```

## Cara Mengganti Konten & Placeholder Gambar
1. Buka `src/data/portfolioData.ts` untuk mengganti nama, bio, pendidikan, daftar proyek, sertifikat, penghargaan, dan link sosial media.
2. Untuk mengisi gambar pada kartu **Projects**, **Certificates**, atau **Awards**, simpan file gambar di folder `public/images/` lalu isi properti `image` di `src/data/portfolioData.ts` (contoh: `image: '/images/project-1.jpg'`).
3. Untuk menambahkan gambar latar/siluet di **Hero**, ikuti komentar `TODO` di dalam `src/components/Hero.tsx`.
