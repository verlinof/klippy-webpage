# Klippy Webpage

Landing page untuk **Klippy** — catat mutasi bank tanpa server, tanpa ribet.
*Landing page for **Klippy** — track bank statements without a server, without the hassle.*

## Development / Pengembangan

Pastikan `pnpm` sudah terpasang, lalu jalankan:
*Make sure `pnpm` is installed, then run:*

```bash
pnpm install
pnpm dev
```

Buka `http://localhost:3000` di browser. / *Open `http://localhost:3000` in your browser.*

## Scripts / Perintah

| Perintah / Command | Fungsi / Description |
| --- | --- |
| `pnpm dev` | Menjalankan server development (`next dev`). / *Start the development server.* |
| `pnpm typecheck` | Memeriksa tipe TypeScript (`tsc --noEmit`). / *Run TypeScript type checking.* |
| `pnpm build` | Membuild aplikasi untuk produksi (`next build`). / *Build the app for production.* |
| `pnpm start` | Menjalankan hasil build produksi (`next start`). / *Serve the production build.* |
| `pnpm lint` | Menjalankan linter (`next lint`). / *Run ESLint.* |

## Mengganti URL APK & GitHub / Replacing APK & GitHub URLs

Edit file [`src/lib/site.ts`](src/lib/site.ts) dan perbarui nilai di dalam objek `SITE`:
*Edit [`src/lib/site.ts`](src/lib/site.ts) and update the values inside the `SITE` object:*

```ts
export const SITE = {
  name: "Klippy",
  version: "v0.1.0",
  tagline: "Catat mutasi bank tanpa server, tanpa ribet.",
  // Ganti kedua URL ini saat APK rilis & repo publik sudah siap.
  apkUrl: "#download",
  githubUrl: "https://github.com",
} as const;
```

- `apkUrl`: tautan unduhan file APK rilis. / *Release APK download URL.*
- `githubUrl`: tautan repositori GitHub publik. / *Public GitHub repository URL.*
- `version`: versi rilis yang ditampilkan di halaman. / *Release version shown on the page.*
