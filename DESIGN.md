# DESIGN.md — Simulasi SKD CPNS 2026

> Sumber arah desain UI: **Microsoft Fluent 2 Design System** (`@fluentui/react-components` v9), dipilih langsung oleh pengguna.

## Sistem Desain & Tema
- Menggunakan `FluentProvider` dengan `webLightTheme` (default) dan `webDarkTheme` (toggle tema terang/gelap yang bekerja penuh).
- Seluruh warna permukaan, teks, border, dan state diambil dari semantic design tokens Fluent 2 (`colorNeutralBackground1/2/3`, `colorNeutralForeground1/2/3`, `colorBrandBackground`, `colorPaletteGreen*`, `colorPaletteMarigold*`, `colorPaletteRed*`) untuk menjamin kontras WCAG AA di kedua tema.
- Aset diagram SVG Figural (Serial, Analogi, Penalaran Matriks) selalu duduk di atas kanvas putih bersih (`#ffffff`) agar garis dan bentuk tetap kontras tinggi di tema terang maupun gelap.

## Hierarki, Elevasi & Radius
- Elevasi selektif Fluent 2: `shadow2` pada header sticky, `shadow4` pada kartu hero dan command bar ujian, `DialogSurface` native untuk modal.
- Border radius mengikuti token Fluent 2 (`borderRadiusSmall`, `borderRadiusMedium`, `borderRadiusLarge`, `borderRadiusXLarge`).

## Ikonografi & Tipografi
- Ikon menggunakan `@fluentui/react-icons` yang selaras dengan Fluent 2 (tanpa emoji dekoratif).
- Tipografi standar Fluent 2 (`Segoe UI Variable` / system sans stack) dengan `fontVariantNumeric: tabular-nums` pada timer ujian, nomor soal, dan skor.

## Kejujuran Data & Aksesibilitas
- Seluruh angka statistik bersumber dari `/api/meta` dan `/api/riwayat`.
- Seluruh halaman data menyediakan state Loading (`Spinner`), Error (`MessageBar` + tombol coba ulang), dan Empty state dengan tindakan lanjutan.
- Navigasi keyboard penuh (`Tab`, `Enter`/`Space`, `Escape` pada Dialog, dan pintasan `A-E` serta panah kiri/kanan pada layar ujian).
