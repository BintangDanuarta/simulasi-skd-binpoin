'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Badge,
  Button,
} from '@fluentui/react-components';
import {
  ArrowDown16Regular,
  ArrowRight16Regular,
  Navigation20Regular,
  Dismiss20Regular,
} from '@fluentui/react-icons';
import FluentLandingProvider from './components/FluentLandingProvider';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || '/app/';
const BINPOIN_URL = 'https://binpoin.my.id/';

const faqs = [
  {
    id: 'faq-0',
    question: 'Apa yang bisa dipelajari di aplikasi ini?',
    answer:
      'Aplikasi menyediakan 23 modul materi, video pembahasan, latihan fokus per topik, dan simulasi CAT untuk seluruh 21 sub-materi resmi TWK, TIU, dan TKP sesuai KepmenPAN-RB No. 674 Tahun 2026.',
  },
  {
    id: 'faq-1',
    question: 'Bagaimana susunan materi belajarnya?',
    answer:
      'Materi dikelompokkan per kategori (TWK, TIU, TKP) dan sub-materi resmi 2026 — termasuk Penalaran Induktif, Perbandingan Kuantitatif 2–3 data, dan Figural Penalaran Matriks 3×3. Semua topik terbuka tanpa terkunci.',
  },
  {
    id: 'faq-2',
    question: 'Apakah ada simulasi dengan batas waktu standar CAT BKN?',
    answer:
      'Ya. Tersedia simulasi penuh 110 soal (30 TWK, 35 TIU, 45 TKP) dengan timer 100 menit, penanda ragu-ragu, bobot nilai TKP 1–5, dan analisis passing grade otomatis.',
  },
  {
    id: 'faq-3',
    question: 'Apakah perlu membuat akun untuk mulai berlatih?',
    answer:
      'Kamu bisa langsung masuk menggunakan akun Google (SSO) untuk menyimpan identitas sesi, atau langsung mulai latihan sebagai Tamu tanpa registrasi.',
  },
  {
    id: 'faq-4',
    question: 'Apakah gratis dan bisa dibuka di ponsel maupun laptop?',
    answer:
      'Sepenuhnya gratis, tanpa iklan, dan berjalan langsung di browser Chrome, Safari, maupun Edge pada laptop, tablet, dan ponsel dengan dukungan tema terang serta gelap.',
  },
];

function ProductShot({
  src,
  alt,
  label,
  priority = false,
  className = '',
}: {
  src: string;
  alt: string;
  label: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={`min-w-0 ${className}`}>
      <div className="overflow-hidden rounded-xl border border-[#d5d1d1] bg-white shadow-[0_14px_38px_-12px_rgba(20,19,20,0.22)]">
        <div
          className="flex h-10 items-center gap-2 border-b border-[#e3e0e0] bg-[#f8f7f7] px-4"
          aria-hidden="true"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
          <span className="ml-3 truncate text-[11px] font-medium text-[#5d5d5d]">
            skd.binpoin.my.id/app · {label}
          </span>
        </div>
        <Image
          src={src}
          alt={alt}
          width={2560}
          height={1600}
          priority={priority}
          unoptimized
          className="block h-auto w-full"
        />
      </div>
      <figcaption className="mt-3 text-xs leading-5 text-[#5d5d5d]">
        Tampilan aplikasi · {label}
      </figcaption>
    </figure>
  );
}

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => window.removeEventListener('scroll', updateHeader);
  }, []);

  return (
    <FluentLandingProvider>
      <main
        className="min-h-screen bg-[#fefdfd] text-[#1a181a]"
        style={{ fontFamily: '"Instrument Sans", ui-sans-serif, system-ui, sans-serif' }}
      >
        <a
          href="#konten"
          className="sr-only z-[60] rounded-md bg-white p-3 text-[#1a181a] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:outline-2 focus:outline-[#106642]"
        >
          Langsung ke konten
        </a>

        {/* ================= EDITORIAL STICKY HEADER ================= */}
        <header
          className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
            scrolled
              ? 'border-[#dfdede] bg-[#fefdfd]/95 backdrop-blur-xs text-[#1a181a] shadow-xs'
              : 'border-[#2f2d30] bg-[#141314] text-[#fcfcfd]'
          }`}
        >
          <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-4 px-6 lg:px-12">
            <a
              href="#awal"
              className="flex shrink-0 items-center gap-3 no-underline"
              aria-label="Simulasi SKD — Bintang Danuarta (binpoin.my.id)"
            >
              <Image
                src="/binpoin-logo.png"
                alt=""
                width={38}
                height={38}
                className="h-[38px] w-[38px] rounded-lg object-contain"
                unoptimized
              />
              <span className="leading-tight">
                <strong className="block text-base tracking-[-0.03em]">Simulasi SKD</strong>
                <span className={`text-xs ${scrolled ? 'text-[#464646]' : 'text-[#d5d1d1]'}`}>
                  Bintang Danuarta (binpoin.my.id)
                </span>
              </span>
            </a>

            <nav
              className={`hidden items-center gap-8 text-sm lg:flex ${
                scrolled ? 'text-[#464646]' : 'text-[#e1dede]'
              }`}
              aria-label="Navigasi utama"
            >
              <a className="underline-offset-4 hover:text-[#106642] hover:underline" href="#fitur">
                Fitur
              </a>
              <a className="underline-offset-4 hover:text-[#106642] hover:underline" href="#alur">
                Alur belajar
              </a>
              <a className="underline-offset-4 hover:text-[#106642] hover:underline" href="#faq">
                Pertanyaan umum
              </a>
            </nav>

            <div className="hidden items-center gap-4 lg:flex">
              <Button
                as="a"
                href={APP_URL}
                appearance="subtle"
                size="medium"
                style={{
                  color: scrolled ? '#1a181a' : '#fcfcfd',
                  fontWeight: 600,
                }}
              >
                Masuk
              </Button>
              <Button
                as="a"
                href={APP_URL}
                appearance="primary"
                size="large"
                icon={<ArrowRight16Regular />}
                iconPosition="after"
                style={{
                  minHeight: '42px',
                  borderRadius: '10px',
                  fontWeight: 600,
                }}
              >
                Mulai Latihan
              </Button>
            </div>

            <Button
              appearance="outline"
              size="medium"
              icon={menuOpen ? <Dismiss20Regular /> : <Navigation20Regular />}
              aria-label={menuOpen ? 'Tutup navigasi' : 'Buka navigasi'}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={() => setMenuOpen((open) => !open)}
              className="lg:hidden!"
              style={{
                minWidth: '42px',
                minHeight: '42px',
                borderColor: scrolled ? '#777273' : '#6e6a70',
                color: scrolled ? '#1a181a' : '#fcfcfd',
                backgroundColor: 'transparent',
              }}
            />
          </div>

          {menuOpen && (
            <nav
              id="site-menu"
              className={`grid gap-1 border-t px-6 py-4 lg:hidden ${
                scrolled
                  ? 'border-[#dfdede] bg-[#fefdfd] text-[#1a181a]'
                  : 'border-[#2f2d30] bg-[#141314] text-[#fcfcfd]'
              }`}
              aria-label="Navigasi seluler"
            >
              <a
                className="rounded-md px-3 py-3 text-sm hover:bg-[#777273]/15"
                href="#fitur"
                onClick={() => setMenuOpen(false)}
              >
                Fitur
              </a>
              <a
                className="rounded-md px-3 py-3 text-sm hover:bg-[#777273]/15"
                href="#alur"
                onClick={() => setMenuOpen(false)}
              >
                Alur belajar
              </a>
              <a
                className="rounded-md px-3 py-3 text-sm hover:bg-[#777273]/15"
                href="#faq"
                onClick={() => setMenuOpen(false)}
              >
                Pertanyaan umum
              </a>
              <div className="mt-2">
                <Button
                  as="a"
                  href={APP_URL}
                  appearance="primary"
                  size="large"
                  icon={<ArrowRight16Regular />}
                  iconPosition="after"
                  style={{ width: '100%', minHeight: '44px', borderRadius: '10px', fontWeight: 600 }}
                >
                  Buka Aplikasi SKD
                </Button>
              </div>
            </nav>
          )}
        </header>

        <div id="konten">
          {/* ================= DARK EDITORIAL HERO ================= */}
          <section id="awal" className="scroll-mt-20 bg-[#141314] text-[#fcfcfd]">
            <div className="mx-auto grid max-w-[1440px] gap-12 px-6 pb-16 pt-14 sm:px-10 sm:pb-20 sm:pt-20 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:gap-14 lg:px-12 lg:py-24">
              <div className="max-w-[590px]">
                <div className="mb-6">
                  <Badge
                    appearance="tint"
                    color="brand"
                    shape="rounded"
                    size="large"
                    style={{
                      backgroundColor: 'rgba(20, 122, 80, 0.22)',
                      color: '#B5ECD3',
                      border: '1px solid rgba(106, 212, 167, 0.35)',
                      padding: '5px 12px',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      fontSize: '11px',
                    }}
                  >
                    Ruang Belajar SKD CPNS 2026
                  </Badge>
                </div>

                <h1
                  className="max-w-[620px] text-[clamp(3.1rem,7vw,6.2rem)] font-medium leading-[0.95] tracking-[-0.055em]"
                  style={{ fontFamily: '"Host Grotesk", ui-sans-serif, system-ui, sans-serif' }}
                >
                  Belajar terarah.
                  <br />
                  Hadapi SKD
                  <br />
                  dengan tenang.
                </h1>

                <p className="mt-7 max-w-[530px] text-base leading-7 text-[#e1dede] sm:text-lg sm:leading-8">
                  Pelajari 23 modul materi TWK, TIU, dan TKP sesuai KepmenPAN-RB No. 674/2026. Lanjutkan
                  dengan latihan fokus 1.319 soal, lalu uji diri lewat simulasi CAT 100 menit.
                </p>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button
                    as="a"
                    href={APP_URL}
                    appearance="primary"
                    size="large"
                    icon={<ArrowRight16Regular />}
                    iconPosition="after"
                    style={{
                      minHeight: '48px',
                      paddingLeft: '24px',
                      paddingRight: '24px',
                      borderRadius: '10px',
                      fontWeight: 600,
                    }}
                  >
                    Mulai Simulasi Gratis
                  </Button>
                  <Button
                    as="a"
                    href="#fitur"
                    appearance="outline"
                    size="large"
                    icon={<ArrowDown16Regular />}
                    iconPosition="after"
                    style={{
                      minHeight: '48px',
                      paddingLeft: '24px',
                      paddingRight: '24px',
                      borderRadius: '10px',
                      borderColor: '#7f7b82',
                      color: '#fcfcfd',
                      backgroundColor: 'transparent',
                      fontWeight: 600,
                    }}
                  >
                    Lihat Tampilan Aplikasi
                  </Button>
                </div>
              </div>

              <ProductShot
                src="/screenshots/beranda.png"
                alt="Tampilan beranda aplikasi Simulasi SKD dengan progres materi, kuis, dan simulasi"
                label="Beranda"
                priority
                className="lg:translate-y-4"
              />
            </div>
          </section>

          {/* ================= 6-COLUMN COVERAGE BAND ================= */}
          <section aria-labelledby="cakupan-title" className="bg-[#f5f4f4]">
            <div className="mx-auto max-w-[1440px] px-6 py-10 sm:px-10 lg:px-12">
              <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#5d5d5d]">
                    Isi aplikasi
                  </p>
                  <h2 id="cakupan-title" className="mt-2 text-2xl font-medium tracking-tight sm:text-3xl">
                    Satu tempat untuk seluruh persiapan SKD 2026.
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-6 text-[#464646]">
                  1.319 soal tervalidasi, 23 modul materi, video pembahasan, latihan fokus, dan simulasi CAT 110 soal.
                </p>
              </div>
              <div className="mt-7 grid grid-cols-2 border-y border-[#c9c6c6] sm:grid-cols-3 lg:grid-cols-6">
                {['TWK · 431 Soal', 'TIU · 287 Soal', 'TKP · 601 Soal', '23 Modul Materi', 'Latihan Fokus', 'Simulasi CAT'].map(
                  (item, index) => (
                    <div
                      key={item}
                      className={`flex min-h-16 items-center justify-center px-3 text-center text-sm font-semibold tracking-wide text-[#1a181a] ${
                        index > 0 ? 'border-l border-[#c9c6c6]' : ''
                      } ${index === 2 ? 'max-sm:border-l-0' : ''} ${
                        index >= 3 ? 'max-sm:border-t max-sm:border-[#c9c6c6]' : ''
                      }`}
                    >
                      {item}
                    </div>
                  ),
                )}
              </div>
            </div>
          </section>

          {/* ================= EDITORIAL FEATURE SHOWCASE (ALL 4 UPDATED SCREENSHOTS) ================= */}
          <section id="fitur" aria-labelledby="fitur-title" className="scroll-mt-20 bg-[#fefdfd]">
            <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-24 lg:px-12 lg:py-28">
              <div className="grid gap-5 lg:grid-cols-[0.7fr_0.3fr] lg:items-end">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#5d5d5d]">
                    Yang bisa dilakukan
                  </p>
                  <h2
                    id="fitur-title"
                    className="mt-3 max-w-3xl text-4xl font-medium leading-[1.02] tracking-[-0.045em] sm:text-5xl"
                    style={{ fontFamily: '"Host Grotesk", ui-sans-serif, system-ui, sans-serif' }}
                  >
                    Belajar topik, berlatih, lalu tinjau hasilnya.
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-6 text-[#464646]">
                  Tampilan asli web app Simulasi SKD dengan komponen Fluent UI yang tenang dan responsif.
                </p>
              </div>

              {/* 01 / Materi */}
              <article className="mt-14 grid gap-8 border-t border-[#dfdede] pt-8 lg:grid-cols-[0.35fr_0.65fr] lg:gap-14 lg:pt-10">
                <div className="max-w-md">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#5d5d5d]">
                    01 / Materi &amp; Video
                  </p>
                  <h3
                    className="mt-4 text-3xl font-medium tracking-tight"
                    style={{ fontFamily: '"Host Grotesk", ui-sans-serif, system-ui, sans-serif' }}
                  >
                    Pilih topik yang ingin dipelajari.
                  </h3>
                  <p className="mt-4 text-base leading-7 text-[#464646]">
                    23 modul materi disusun menurut seluruh 21 sub-materi resmi KepmenPAN-RB No. 674/2026,
                    dilengkapi contoh soal, trik cepat, kuis pemahaman, dan koleksi video pembahasan.
                  </p>
                  <div className="mt-6">
                    <Button
                      as="a"
                      href={APP_URL}
                      appearance="subtle"
                      icon={<ArrowRight16Regular />}
                      iconPosition="after"
                      style={{ paddingLeft: 0, fontWeight: 700, color: '#106642' }}
                    >
                      Buka materi belajar
                    </Button>
                  </div>
                </div>
                <ProductShot
                  src="/screenshots/materi.png"
                  alt="Halaman materi menampilkan modul TWK, TIU, TKP, video pembahasan, dan progres belajar"
                  label="Materi Belajar"
                />
              </article>

              {/* 02 / Simulasi */}
              <article className="mt-16 grid gap-8 border-t border-[#dfdede] pt-8 lg:grid-cols-[0.65fr_0.35fr] lg:gap-14 lg:pt-10">
                <ProductShot
                  src="/screenshots/simulasi.png"
                  alt="Tampilan simulasi CAT BKN 110 soal dengan timer 100 menit, navigasi soal, dan penanda ragu-ragu"
                  label="Simulasi CAT BKN"
                />
                <div className="max-w-md lg:col-start-2 lg:row-start-1 lg:pl-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#5d5d5d]">
                    02 / Simulasi CAT
                  </p>
                  <h3
                    className="mt-4 text-3xl font-medium tracking-tight"
                    style={{ fontFamily: '"Host Grotesk", ui-sans-serif, system-ui, sans-serif' }}
                  >
                    Kerjakan 110 soal dalam tampilan ujian asli.
                  </h3>
                  <p className="mt-4 text-base leading-7 text-[#464646]">
                    Timer 100 menit standar BKN, navigasi nomor cepat, tombol ragu-ragu, pintasan keyboard
                    A–E, dan ilustrasi SVG tajam untuk soal Figural Serial, Analogi, serta Matriks 3×3.
                  </p>
                  <div className="mt-6">
                    <Button
                      as="a"
                      href={APP_URL}
                      appearance="subtle"
                      icon={<ArrowRight16Regular />}
                      iconPosition="after"
                      style={{ paddingLeft: 0, fontWeight: 700, color: '#106642' }}
                    >
                      Mulai simulasi
                    </Button>
                  </div>
                </div>
              </article>

              {/* 03 / Hasil & Pembahasan */}
              <article className="mt-16 grid gap-8 border-t border-[#dfdede] pt-8 lg:grid-cols-[0.35fr_0.65fr] lg:gap-14 lg:pt-10">
                <div className="max-w-md">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#5d5d5d]">
                    03 / Hasil &amp; Evaluasi
                  </p>
                  <h3
                    className="mt-4 text-3xl font-medium tracking-tight"
                    style={{ fontFamily: '"Host Grotesk", ui-sans-serif, system-ui, sans-serif' }}
                  >
                    Evaluasi passing grade dan pembahasan per nomor.
                  </h3>
                  <p className="mt-4 text-base leading-7 text-[#464646]">
                    Skor TWK (min. 65), TIU (min. 80), dan TKP berbobot asli 1–5 (min. 166) langsung
                    dihitung otomatis lengkap dengan pembahasan terstruktur tiap butir soal.
                  </p>
                  <div className="mt-6">
                    <Button
                      as="a"
                      href={APP_URL}
                      appearance="subtle"
                      icon={<ArrowRight16Regular />}
                      iconPosition="after"
                      style={{ paddingLeft: 0, fontWeight: 700, color: '#106642' }}
                    >
                      Coba hitung skor Anda
                    </Button>
                  </div>
                </div>
                <ProductShot
                  src="/screenshots/hasil.png"
                  alt="Tampilan hasil simulasi dengan analisis passing grade TWK, TIU, TKP dan pembahasan per nomor"
                  label="Hasil & Pembahasan"
                />
              </article>

              {/* 04 / Beranda & Progres */}
              <article className="mt-16 grid gap-8 border-t border-[#dfdede] pt-8 lg:grid-cols-[0.65fr_0.35fr] lg:gap-14 lg:pt-10">
                <ProductShot
                  src="/screenshots/beranda.png"
                  alt="Tampilan beranda aplikasi dengan ringkasan progres materi, kuis, dan riwayat simulasi"
                  label="Beranda & Progres"
                />
                <div className="max-w-md lg:col-start-2 lg:row-start-1 lg:pl-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#5d5d5d]">
                    04 / Progres
                  </p>
                  <h3
                    className="mt-4 text-3xl font-medium tracking-tight"
                    style={{ fontFamily: '"Host Grotesk", ui-sans-serif, system-ui, sans-serif' }}
                  >
                    Pantau perkembangan belajarmu dari beranda.
                  </h3>
                  <p className="mt-4 text-base leading-7 text-[#464646]">
                    Beranda merangkum modul yang telah diselesaikan, kuis yang sudah dikerjakan, serta
                    riwayat nilai simulasi agar kamu tahu persis topik mana yang perlu diperkuat.
                  </p>
                  <div className="mt-6">
                    <Button
                      as="a"
                      href={APP_URL}
                      appearance="subtle"
                      icon={<ArrowRight16Regular />}
                      iconPosition="after"
                      style={{ paddingLeft: 0, fontWeight: 700, color: '#106642' }}
                    >
                      Masuk ke beranda
                    </Button>
                  </div>
                </div>
              </article>
            </div>
          </section>

          {/* ================= 3-STEP ALUR BELAJAR ================= */}
          <section id="alur" aria-labelledby="alur-title" className="scroll-mt-20 bg-[#f5f4f4]">
            <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-24 lg:px-12 lg:py-28">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#5d5d5d]">
                  Alur belajar
                </p>
                <h2
                  id="alur-title"
                  className="mt-3 text-4xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl"
                  style={{ fontFamily: '"Host Grotesk", ui-sans-serif, system-ui, sans-serif' }}
                >
                  Mulai dari bagian yang kamu perlukan.
                </h2>
              </div>
              <ol className="mt-12 grid gap-0 border-y border-[#c9c6c6] md:grid-cols-3">
                {[
                  ['01', 'Pelajari materi', 'Buka 23 modul materi dan tonton video pembahasan sesuai topik TWK, TIU, atau TKP.'],
                  ['02', 'Latihan fokus', 'Pilih sub-materi tertentu tanpa timer untuk memantapkan pemahaman dan baca pembahasannya.'],
                  ['03', 'Simulasi CAT', 'Uji kecepatan dan ketepatan dengan 110 soal dalam 100 menit sesuai standar ujian resmi.'],
                ].map(([number, title, description], index) => (
                  <li
                    key={number}
                    className={`py-7 md:py-8 ${
                      index > 0 ? 'border-t border-[#c9c6c6] md:border-l md:border-t-0 md:pl-8' : ''
                    } ${index < 2 ? 'md:pr-8' : ''}`}
                  >
                    <p className="tabular-nums text-xs font-semibold tracking-[0.12em] text-[#5d5d5d]">
                      {number}
                    </p>
                    <h3 className="mt-5 text-2xl font-medium tracking-tight">{title}</h3>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-[#464646]">{description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* ================= FAQ (FLUENT ACCORDION) ================= */}
          <section aria-labelledby="faq-title" id="faq" className="scroll-mt-20 bg-[#fefdfd]">
            <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-20 sm:px-10 sm:py-24 lg:grid-cols-[0.4fr_0.6fr] lg:gap-20 lg:px-12 lg:py-28">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#5d5d5d]">FAQ</p>
                <h2
                  id="faq-title"
                  className="mt-3 max-w-md text-4xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl"
                  style={{ fontFamily: '"Host Grotesk", ui-sans-serif, system-ui, sans-serif' }}
                >
                  Sebelum mulai latihan.
                </h2>
                <p className="mt-5 max-w-sm text-sm leading-6 text-[#464646]">
                  Jawaban singkat mengenai materi, fitur, dan akses aplikasi.
                </p>
              </div>
              <div className="border-t border-[#c9c6c6]">
                <Accordion collapsible defaultOpenItems={['faq-0']}>
                  {faqs.map((faq, index) => (
                    <AccordionItem
                      key={faq.id}
                      value={faq.id}
                      style={{ borderBottom: '1px solid #c9c6c6', padding: '6px 0' }}
                    >
                      <AccordionHeader size="large">
                        <span className="text-base font-semibold text-[#1a181a]">
                          <span className="mr-3 tabular-nums text-xs font-medium text-[#5d5d5d]">
                            0{index + 1}
                          </span>
                          {faq.question}
                        </span>
                      </AccordionHeader>
                      <AccordionPanel>
                        <p className="max-w-2xl pb-3 pl-8 text-sm leading-6 text-[#464646]">
                          {faq.answer}
                        </p>
                      </AccordionPanel>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </section>

          {/* ================= DARK CTA BAND ================= */}
          <section aria-labelledby="mulai-title" className="bg-[#141314] text-[#fcfcfd]">
            <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 py-16 sm:px-10 sm:py-20 md:flex-row md:items-end md:justify-between lg:px-12 lg:py-24">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#d5d1d1]">
                  Mulai belajar
                </p>
                <h2
                  id="mulai-title"
                  className="mt-3 text-4xl font-medium leading-[1.02] tracking-[-0.045em] sm:text-6xl"
                  style={{ fontFamily: '"Host Grotesk", ui-sans-serif, system-ui, sans-serif' }}
                >
                  Buka materi. Kerjakan latihan.
                </h2>
                <p className="mt-5 max-w-xl text-base leading-7 text-[#e1dede]">
                  Masuk dengan Google atau langsung mulai sebagai Tamu untuk mencoba Simulasi SKD 2026 sekarang.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  as="a"
                  href={APP_URL}
                  appearance="primary"
                  size="large"
                  icon={<ArrowRight16Regular />}
                  iconPosition="after"
                  style={{
                    minHeight: '48px',
                    paddingLeft: '24px',
                    paddingRight: '24px',
                    borderRadius: '10px',
                    fontWeight: 600,
                  }}
                >
                  Buka Aplikasi SKD
                </Button>
              </div>
            </div>
          </section>
        </div>

        {/* ================= DARK EDITORIAL FOOTER ================= */}
        <footer className="border-t border-[#2f2d30] bg-[#141314] text-[#fcfcfd]">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-12 lg:py-14">
            <div className="max-w-md">
              <a
                href="#awal"
                className="inline-flex items-center gap-3 no-underline"
                aria-label="Simulasi SKD — Bintang Danuarta (binpoin.my.id)"
              >
                <Image
                  src="/binpoin-logo.png"
                  alt=""
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-lg object-contain"
                  unoptimized
                />
                <span className="leading-tight">
                  <strong className="block text-sm text-[#fcfcfd]">Simulasi SKD</strong>
                  <span className="text-xs text-[#d5d1d1]">Bintang Danuarta (binpoin.my.id)</span>
                </span>
              </a>
              <p className="mt-4 text-sm leading-6 text-[#c5c2c2]">
                Ruang latihan terarah untuk persiapan Seleksi Kompetensi Dasar CPNS 2026 — materi ringkas, latihan fokus, dan simulasi CAT 100 menit.
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold">Jelajahi</h2>
              <ul className="mt-4 space-y-3 text-sm text-[#e1dede]">
                <li>
                  <a className="underline-offset-4 hover:underline" href="#fitur">
                    Fitur aplikasi
                  </a>
                </li>
                <li>
                  <a className="underline-offset-4 hover:underline" href="#alur">
                    Alur belajar
                  </a>
                </li>
                <li>
                  <a className="underline-offset-4 hover:underline" href="#faq">
                    Pertanyaan umum
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold">Tautan</h2>
              <ul className="mt-4 space-y-3 text-sm text-[#e1dede]">
                <li>
                  <a className="underline-offset-4 hover:underline" href={APP_URL}>
                    Buka Web App
                  </a>
                </li>
                <li>
                  <a
                    className="underline-offset-4 hover:underline"
                    href={BINPOIN_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Bintang Danuarta (binpoin.my.id)
                  </a>
                </li>
                <li>
                  <Link className="underline-offset-4 hover:underline" href="/privacy">
                    Kebijakan Privasi
                  </Link>
                </li>
                <li>
                  <Link className="underline-offset-4 hover:underline" href="/terms">
                    Syarat &amp; Ketentuan
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#2f2d30]">
            <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-6 py-5 text-xs text-[#a8a4a6] sm:px-10 md:flex-row md:items-center md:justify-between lg:px-12">
              <span>© {new Date().getFullYear()} Bintang Danuarta (binpoin.my.id)</span>
              <span>Simulasi SKD CPNS 2026</span>
            </div>
          </div>
        </footer>
      </main>
    </FluentLandingProvider>
  );
}
