# Suitmedia Frontend Test

Halaman daftar artikel "Ideas" yang dibangun menggunakan Next.js (App Router), React, TypeScript, dan Tailwind CSS.

## Menjalankan

```bash
npm install
npm run dev      # development server di http://localhost:3000
npm run lint     # cek linting ESLint
npm run build    # type-check TypeScript + production build
npm run start    # jalankan hasil production build
```

## Struktur

| Lokasi | Isi |
| --- | --- |
| `next.config.ts` | Konfigurasi `rewrites` proxy `/api/*` ke API Suitmedia |
| `src/app/layout.tsx` | Root layout, font `Plus Jakarta Sans`, `Header`, dan footer |
| `src/app/ideas/page.tsx` | Route `/ideas` dengan `<Suspense>` untuk pembacaan query params |
| `src/app/[section]/page.tsx` | Route menu navigasi lainnya (`/work`, `/about`, `/services`, `/careers`, `/contact`) |
| `src/components/Header.tsx` | Header fixed dengan scroll hide/show, latar semi-transparan, active state, dan drawer mobile |
| `src/components/Banner.tsx` | Banner CMS-ready dengan sisi bawah miring (`clip-path`) dan efek parallax |
| `src/components/IdeasContent.tsx` | Komposisi halaman Ideas: banner, kontrol list, grid card, state loading/error/kosong, dan pagination |
| `src/components/ListControls.tsx` | Status jumlah item, pilihan `Show per page` (`10`, `20`, `50`), dan `Sort by` (`Newest`, `Oldest`) |
| `src/components/PostCard.tsx` | Card artikel dengan rasio thumbnail `4:3`, lazy loading, dan batas judul 3 baris |
| `src/components/Pagination.tsx` | Navigasi halaman (first, previous, nomor halaman, next, last) |
| `src/hooks/useIdeasQuery.ts` | Sinkronisasi `page`, `size`, dan `sort` di URL serta pengambilan data artikel |
| `src/hooks/useScrollDirection.ts` | Deteksi arah dan posisi scroll untuk perilaku header |
| `src/services/ideasApi.ts` | Pemanggilan endpoint `/api/ideas` via proxy |

## Keputusan Teknis

- **State di URL.** Parameter `page`, `size`, dan `sort` disimpan di query string (`/ideas?page=...&size=...&sort=...`), sehingga state tetap bertahan saat halaman di-refresh dan tautannya bisa langsung dibagikan. Perubahan sort atau jumlah item per halaman otomatis mengembalikan ke halaman 1.
- **Banner miring dengan `clip-path`.** Sisi bawah miring diterapkan pada container lewat CSS, jadi gambar dari CMS tidak perlu diedit miring terlebih dahulu. Efek parallax antara gambar dan teks dijalankan dengan `requestAnimationFrame` dan menghormati preferensi `prefers-reduced-motion`.
- **Proxy API terpusat.** `rewrites` di `next.config.ts` meneruskan `/api/:path*` ke `https://suitmedia-backend.suitdev.com/api/:path*`, sehingga konfigurasi lokal dan production di Vercel tetap sama tanpa file proxy tambahan.
- **Konsistensi card.** Setiap thumbnail dikunci pada rasio `4:3` dengan `object-cover` dan `loading="lazy"`, sementara judul dibatasi maksimal 3 baris (`line-clamp-3`) agar tinggi kartu tetap sejajar.

## Catatan

Saat pengujian dilakukan, domain gambar dari respons API (`assets.suitdev.com`) mengembalikan status `403`. Agar tampilan daftar artikel tetap stabil dan tidak menampilkan gambar rusak, card menggunakan dua aset thumbnail lokal di `public/images/` secara bergantian.
