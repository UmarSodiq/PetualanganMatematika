# Petualangan Matematika Cilik

Game edukasi matematika interaktif untuk siswa SD (Kelas 1–6) dengan **Smart Adaptive Difficulty**, materi kontekstual Indonesia (pecahan uang Rupiah spesimen Bank Indonesia TE 2022, pecahan makanan, baca jam, dan bangun datar), **Peta Petualangan & Boss Battle**, **Teka-Teki Logika**, **Tabel Perkalian 1–10**, **Toko Kostum Maskot**, serta sistem **Lencana Prestasi** & **Piagam Sertifikat**.

## Menjalankan Secara Lokal

**Prasyarat:** Node.js 18+

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

## Validasi & Build Produksi

```bash
npm run lint   # Cek tipe TypeScript (tsc --noEmit)
npm run build  # Build produksi ke folder dist/
npm run preview
```

## Deploy ke Hosting Statis

Proyek ini 100% berjalan di sisi klien (SPA statis tanpa backend) dan sudah dikonfigurasi dengan path relatif (`base: './'`) agar kompatibel di root domain maupun subpath:

- **Vercel / Netlify / Cloudflare Pages**: build command `npm run build`, output directory `dist`.
- **Netlify Drop**: langsung seret folder `dist/` setelah menjalankan `npm run build`.
- **GitHub Pages**: publikasikan isi folder `dist/` (atau set `VITE_BASE_PATH=/nama-repo/` jika diperlukan).
