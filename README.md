# 🍵 Angkringan Soemringah — Landing Page

Landing page modern untuk Angkringan Soemringah, dibangun dengan **Nuxt 3**, **TypeScript**, dan **Tailwind CSS**.

## 🚀 Setup & Jalankan

```bash
# Install dependencies
npm install

# Jalankan dev server
npm run dev

# Build untuk production
npm run build

# Generate static site
npm run generate
```

Buka di browser: `http://localhost:3000`

---

## 📁 Struktur Folder

```
nuxt-soemringah/
├── assets/
│   └── css/
│       └── main.css          ← Global CSS + Tailwind utilities
├── components/
│   ├── AppNavbar.vue         ← Navbar sticky dengan scroll-spy per section
│   ├── HeroSection.vue       ← Section Beranda (hero + animated text)
│   ├── MenuSection.vue       ← Section Menu (booklet layout)
│   ├── TentangSection.vue    ← Section Tentang Kami
│   ├── ContactSection.vue    ← Section Kontak + Maps + WhatsApp
│   └── AppFooter.vue         ← Footer
├── composables/
│   └── useActiveSection.ts   ← Logic scroll-spy + URL hash update
├── pages/
│   └── index.vue             ← Halaman utama (slug: /)
├── public/
│   ├── favicon.ico
│   └── images/               ← 📸 TARUH GAMBAR DI SINI
├── app.vue
├── nuxt.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🖼️ Gambar yang Dibutuhkan

Taruh gambar-gambar berikut di folder **`public/images/`**:

| Nama File | Dipakai di | Rekomendasi |
|---|---|---|
| `hero-bg.jpg` | Hero/Beranda background | Foto suasana angkringan malam, landscape |
| `menu-wedang.jpg` | Menu - Wedang Jahe | Foto wedang jahe / minuman hangat |
| `menu-teh.jpg` | Menu - Es Teh | Foto es teh manis |
| `menu-nasi.jpg` | Menu - Nasi Kucing | Foto nasi kucing dibungkus daun |
| `menu-gorengan.jpg` | Menu - Gorengan | Foto gorengan renyah |
| `menu-sate.jpg` | Menu - Sate Usus | Foto sate-satean angkringan |
| `menu-kopi.jpg` | Menu - Kopi | Foto kopi hitam / kopi tubruk |
| `tentang-1.jpg` | Tentang - utama | Foto suasana angkringan landscape |
| `tentang-2.jpg` | Tentang - kiri | Foto minuman / detail menu |
| `tentang-3.jpg` | Tentang - kanan | Foto pelanggan / aktivitas |

### Tips Cari Gambar Gratis:
- **Unsplash**: https://unsplash.com/s/photos/angkringan
- **Pexels**: https://www.pexels.com/search/warung/
- Keyword pencarian: `angkringan`, `warung malam`, `kopi jawa`, `nasi kucing`, `sate`, `gorengan indonesia`

---

## 🎨 Palet Warna

| Token | Hex | Dipakai untuk |
|---|---|---|
| `cream` | `#FFFAF5` | Background utama (putih warm) |
| `cream-dark` | `#F5EBD8` | Background section Menu |
| `amber-soe` | `#C8874A` | Aksen utama (coklat keemasan) |
| `brown-deep` | `#3B1F0A` | Teks heading, background gelap |
| `brown-ink` | `#1A0D05` | Background paling gelap |

---

## 📱 Fitur

- ✅ **Scroll Spy** — Navbar highlight otomatis mengikuti section yang terlihat
- ✅ **URL Hash** — URL berubah sesuai section (`/#menu`, `/#tentang`, dst)
- ✅ **Navbar Color Switch** — Warna navbar berubah per section (gelap/terang)
- ✅ **Responsive** — Mobile-first, hingga desktop 1280px+
- ✅ **Google Maps** — Embed lokasi langsung di halaman Kontak
- ✅ **WhatsApp Direct** — Tombol langsung buka chat WA
- ✅ **TypeScript** — Full typed components dan composables
- ✅ **SEO Ready** — Meta tags, canonical URL, OG tags

---

## 📞 Konfigurasi WhatsApp

Edit file `components/ContactSection.vue`, ganti nomor WA:
```ts
const waNumber = '6281234567890' // ← Ganti dengan nomor WA aktif (tanpa + dan spasi)
```
