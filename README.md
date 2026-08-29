# 🎵 TikTok Video & Audio Downloader

Aplikasi web modern, cepat, dan responsif untuk mengunduh video TikTok tanpa watermark (MP4) serta mengekstrak audio (MP3) secara gratis. Dibuat menggunakan **Next.js (App Router)**, **TypeScript**, dan **Tailwind CSS** dengan tampilan berdesain *Glassmorphism*.
[TikTok Downloader Preview](https://via.placeholder.com/800x400?text=TikTok+Downloader+Preview)

## ✨ Fitur Utama

- 🚀 **Tanpa Watermark**: Unduh video TikTok berkualitas HD tanpa watermark.
- 🎵 **Ekstrak MP3**: Ambil dan unduh audio/musik dari video secara terpisah.
- 🎨 **Desain Glassmorphism**: Antarmuka pengguna modern dengan latar belakang gradien dan efek blur transparan.
- 📱 **Responsif Sepenuhnya**: Tampilan optimal di perangkat seluler, tablet, maupun desktop.
- ⚡ **Proses Cepat & Aman**: Memanfaatkan API Route Next.js sebagai backend proxy untuk keamanan dan pencegahan isu CORS.

## 🛠️ Teknologi yang Digunakan

- **Framework**: [Next.js 14/15 (App Router)](https://nextjs.org/)
- **Bahasa Pemrograman**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Deployment Platform**: [Vercel](https://vercel.com/)

## 🚀 Cara Menjalankan Project di Lokal

Ikuti langkah-langkah berikut untuk menjalankan project ini di komputer Anda:

### 1. Prasyarat
Pastikan Anda sudah menginstal **Node.js** (versi 18.x atau yang lebih baru) dan **npm** di komputer Anda.

### 2. Clone Repositori
git clone [https://github.com/username-anda/tiktok-downloader.git](https://github.com/username-anda/tiktok-downloader.git)
cd tiktok-downloader
3. Instal Dependensi
npm install
4. Jalankan Server Pengembang (Development)
npm run dev
Buka browser Anda dan akses http://localhost:3000 untuk melihat hasilnya.

📁 Struktur Folder Project
Plaintext
tiktok-downloader/
├── app/
│   ├── api/
│   │   └── download/
│   │       └── route.ts     # Backend API Route (Proxy & Scraping)
│   ├── globals.css          # Tailwind Directives & Global Styling
│   ├── layout.tsx           # Main Root Layout
│   └── page.tsx             # Frontend Downloader (UI Glassmorphism)
├── public/                  # Asset Statis
├── package.json             # Dependensi Project
├── tsconfig.json            # Konfigurasi TypeScript
└── tailwind.config.ts       # Konfigurasi Tailwind CSS
### Cara Deploy ke Vercel
1.Push project Anda ke repositori GitHub.
2.Masuk ke Vercel Dashboard dan klik Add New Project.
3.Import repositori GitHub Anda.
4.Pilih Framework Preset: Next.js.
5.Klik Deploy.
