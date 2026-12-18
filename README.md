# 💗 Website Anniversary 2 Tahun — Savior & Valeria

Dibuat dengan **React + Vite** (HTML, CSS, JavaScript). Tema hitam-pink, dibuka dengan amplop, 7 halaman, lagu latar, dan kejutan di akhir.

## Cara menjalankan di Visual Studio Code

1. Pasang **Node.js** (versi LTS) dari https://nodejs.org
2. Buka folder proyek ini di VS Code: `File → Open Folder…`
3. Buka terminal: `Terminal → New Terminal`
4. Jalankan:

```bash
npm install      # hanya sekali, untuk mengunduh dependensi
npm run dev      # menjalankan website
```

5. Buka alamat yang muncul di terminal (biasanya http://localhost:5173).
   Setiap kali file disimpan, tampilan di browser langsung ikut berubah.

## Struktur proyek

```
index.html              ← halaman utama (judul, font)
src/
  main.jsx              ← titik awal React, memuat semua CSS
  App.jsx               ← alur: amplop → website, navigasi halaman
  data.js               ← ✏️ nama, tanggal, cerita, alasan, impian, caption foto
  utils.js              ← hitung durasi bersama, jam berdetik
  audio.js              ← pemutar lagu latar
  assets/
    batas-senja.mp3     ← lagu latar (ganti dengan file lain bila perlu)
    photos/             ← 📷 taruh foto asli di sini (1.jpg, 2.jpg, …)
  components/           ← Intro (amplop), Nav, MusicBtn, Ambient, Fireworks, Finale, Heart
  pages/                ← Hero, Counter, Timeline, Gallery, Reasons, Impian, Letter, Kejutan
  styles/               ← CSS dipecah per bagian (urutan impor di main.jsx jangan diubah)
```

## Mengubah isi

- **Nama, tanggal jadian, cerita, alasan, impian, caption foto:** edit `src/data.js`.
- **Foto:** simpan foto di `src/assets/photos/` dengan nama `1.jpg`, `2.jpg`, … sampai `12.jpg`
  (boleh juga `.png` atau `.webp`). Foto otomatis menggantikan kotak dummy.
- **Lagu:** ganti file `src/assets/batas-senja.mp3` dengan lagu lain (nama file tetap sama),
  atau ubah path impor di `src/audio.js`.
- **Surat cinta:** edit `src/pages/Letter.jsx`.
- **Pesan di halaman Kejutan:** edit `src/components/Finale.jsx`.
- **Warna:** ubah variabel `--pink`, `--bg`, dll. di `src/styles/base.css`.

## Membuat versi final untuk di-hosting

```bash
npm run build     # hasilnya di folder dist/
npm run preview   # mencoba hasil build secara lokal
```

Unggah isi folder `dist/` ke Netlify (Netlify Drop), Vercel, atau GitHub Pages.

> Font dimuat dari Google Fonts, jadi perangkat perlu terhubung ke internet saat membuka website.
> Lagu baru bisa berbunyi setelah ada sentuhan pertama (tombol "Masuk ke dalam"), karena aturan browser.
