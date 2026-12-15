import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f8f7' },
    { media: '(prefers-color-scheme: dark)', color: '#0e1315' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'Simulasi SKD CPNS 2026 — Web App Latihan CAT Mandiri | Binpoin',
  description:
    'Web app latihan CAT SKD CPNS 2026 mandiri. 1.319 soal terverifikasi, 23 modul materi, latihan fokus, dan simulasi 110 soal langsung di browser.',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/binpoin-logo.png',
  },
};

const themeScript = `(function(){try{var t=localStorage.getItem("skd-landing-theme");document.documentElement.setAttribute("data-theme",t==="dark"?"dark":"light")}catch(e){document.documentElement.setAttribute("data-theme","light")}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" href="/binpoin-logo.png" />
        <link rel="apple-touch-icon" href="/binpoin-logo.png" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
