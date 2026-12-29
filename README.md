# Suitmedia Frontend Test (Ideas)

Aplikasi frontend halaman **Ideas** menggunakan **Next.js (App Router) + React + TypeScript + Tailwind CSS v4**.

## Fitur Utama

1. **Header**: posisi `fixed`, menghilang saat scroll ke bawah, muncul kembali semi-transparan (`backdrop-blur-sm`) saat scroll ke atas, active state menu mengikuti halaman aktif, dan drawer mobile yang aksesibel.
2. **Banner**: gambar dari konfigurasi CMS-ready dengan potongan miring bawah murni CSS (`clip-path`) serta efek parallax antara gambar dan teks saat scroll (menghormati `prefers-reduced-motion`).
3. **List Post**:
   - Status item dinamis (`Showing X - Y of Z`)
   - Dropdown `Show per page`: `[10, 20, 50]`
   - Dropdown `Sort by`: `Newest` (`-published_at`) dan `Oldest` (`published_at`)
   - Persistensi state `page`, `size`, dan `sort` di URL query params saat refresh
   - Aspect ratio thumbnail konsisten (`aspect-[4/3]`), lazy loading (`loading="lazy"`), fallback gambar, dan title dibatasi maksimal 3 baris dengan ellipsis (`line-clamp-3`)
4. **API Proxy**: `rewrites()` di `next.config.ts` meneruskan `/api/*` ke `https://suitmedia-backend.suitdev.com/api/*` di lokal maupun production (Vercel).

## Menjalankan Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` (otomatis diarahkan ke `/ideas`).

## Scripts

```bash
npm run dev    # Development server
npm run lint   # ESLint check
npm run build  # TypeScript check + production build
npm run start  # Production server
```

## Format Deliverable

```text
Url repository = gitlab.com/[username]/project-test-[nama]
Url deployment = project-test-[nama].vercel.app
```
