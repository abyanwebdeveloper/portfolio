# Portofolio Abyan

Website portofolio pribadi Abyan sebagai **Web Developer**. Seluruh tampilan — konten, routing, dan gaya — dibangun dengan **React.js 19 + Vite** (JavaScript murni, tanpa TypeScript), plus server Node.js kecil tanpa dependensi untuk menyajikan hasil build.

## Struktur folder

```
Portofolio/
├── index.html              # Entri Vite: meta SEO + #app + /src/main.jsx
├── vite.config.js          # Konfigurasi Vite + plugin React
├── server.js               # Server produksi untuk hasil build (folder dist)
├── package.json            # Script dev/build/preview/start + dependensi
├── robots.txt              # Izin crawler mesin pencari
├── public/
│   └── assets/
│       ├── favicon.svg     # Ikon situs
│       └── foto.jpg        # Foto profil (640×640)
├── src/
│   ├── main.jsx            # Titik masuk React (createRoot)
│   ├── App.jsx             # Routing sederhana: beranda atau halaman 404
│   ├── data.js             # Semua data konten website
│   ├── styles.js           # Semua CSS (disuntikkan ke <head> oleh JS)
│   ├── hooks/
│   │   └── useActiveSection.js  # Penanda bagian aktif saat scroll
│   └── components/
│       ├── Nav.jsx
│       ├── Hero.jsx
│       ├── About.jsx
│       ├── Projects.jsx    # Muncul otomatis jika data proyek diisi
│       ├── Skills.jsx
│       ├── Services.jsx
│       ├── Process.jsx
│       ├── Footer.jsx
│       └── NotFound.jsx    # Halaman 404
├── .gitignore
└── README.md
```

Folder `dist/` dan `node_modules/` dihasilkan otomatis (tidak ikut di-commit).

## Cara menjalankan

Butuh Node.js (versi 20.19+ atau 22.12+ untuk Vite 8).

```bash
npm install        # sekali saja

# Mode pengembangan (hot reload)
npm run dev        # buka http://localhost:5173

# Mode produksi
npm run build      # hasil build ke folder dist/
npm start          # server Node di http://localhost:3000
```

Port server produksi bisa diganti, misalnya `PORT=3001 node server.js` (PowerShell: `$env:PORT=3001; node server.js`).

## Cara kerja

- **React.js** merender seluruh halaman dari komponen di `src/components/` dengan data dari `src/data.js`.
- **Vite** menangani dev server (JSX, HMR) dan build produksi ke `dist/` (satu bundle JS dengan nama ber-hash).
- **CSS** tetap berupa string JavaScript di `src/styles.js` dan disuntikkan ke `<head>` saat runtime — tidak ada file `.css` terpisah.
- **Navigasi** memakai hash (`#tentang`, `#keahlian`, `#layanan`, `#kontak`) dengan smooth scroll bawaan CSS; hook `useActiveSection` menandai tautan aktif dengan `aria-current="true"`.
- **Halaman 404**: `server.js` mengirim `dist/index.html` dengan status HTTP 404 untuk rute yang tidak dikenal, lalu React merender `NotFound` berdasarkan `location.pathname`.
- `server.js` hanya menyajikan isi `dist/` (proteksi path traversal, MIME type benar, dukungan `HEAD`, `Cache-Control`, `X-Content-Type-Options`).
- Semua teks, tautan, keahlian, layanan, dan langkah kerja diubah dari satu tempat: `src/data.js`.
- Bagian proyek muncul otomatis jika array `proyek` di `data.js` diisi (lihat contoh format di komentar file tersebut).

## Fitur

- **React.js 19 + Vite 8** — JSX, komponen, hooks, HMR saat development, bundle produksi teroptimasi.
- **Tema gelap permanen** — tidak ada mode terang dan tidak ada tombol ganti tema.
- Konten terpusat di `data.js`; aman karena React otomatis meng-escape teks.
- Gaya disimpan di `styles.js`, termasuk gaya halaman 404.
- Satu-satunya sumber eksternal adalah font Google Fonts (jika gagal dimuat, halaman memakai font sistem).
- SEO dasar tetap di `index.html`: meta description, Open Graph/Twitter Card, JSON-LD, favicon, `robots.txt`.
- Tanpa JavaScript halaman menampilkan pesan peringatan (konten tidak dirender).

## Yang masih perlu dilengkapi

- [ ] **Bagian proyek/portofolio karya** — isi array `proyek` di `src/data.js` dengan `{ judul, deskripsi, demo, kode }`; bagiannya tampil otomatis.
- [ ] **Domain** — setelah dipasang, lengkapi `canonical`, `og:url`, `og:image` di `index.html` dan tambahkan `sitemap.xml`.
- [ ] **Konten tambahan** (opsional): pengalaman/pendidikan, testimoni, tombol unduh CV, tautan LinkedIn/Instagram.
- [ ] **Deploy** — unggah hasil `npm run build` (folder `dist/`) ke hosting statis, atau jalankan `npm start` di server/VPS. Untuk hosting statis murni (GitHub Pages, Netlify, Vercel, Cloudflare Pages) atur agar rute tak dikenal diarahkan ke `index.html` supaya halaman 404 React tetap tampil.
