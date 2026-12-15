import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#141314',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'Simulasi SKD CPNS 2026 — Bintang Danuarta (binpoin.my.id)',
  description:
    'Web app latihan CAT SKD CPNS 2026 mandiri oleh Bintang Danuarta (binpoin.my.id). 1.319 soal terverifikasi, 23 modul materi, latihan fokus, dan simulasi 110 soal langsung di browser.',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/binpoin-logo.png',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" href="/binpoin-logo.png" />
        <link rel="apple-touch-icon" href="/binpoin-logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500;600;700&family=Instrument+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body style={{ backgroundColor: '#141314', color: '#1a181a' }}>{children}</body>
    </html>
  );
}
