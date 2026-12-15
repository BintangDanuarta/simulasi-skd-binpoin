'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Badge,
  Button,
  Card,
  Tab,
  TabList,
  type SelectTabData,
  type SelectTabEvent,
} from '@fluentui/react-components';
import {
  ArrowDownload20Regular,
  ArrowRight16Regular,
  BookOpen24Regular,
  CheckmarkCircle16Filled,
  CompassNorthwest24Regular,
  Desktop20Regular,
  Flash24Regular,
  Globe24Regular,
  Open16Regular,
  Play20Filled,
  ShieldCheckmark24Regular,
} from '@fluentui/react-icons';
import { WindowsFilled, AppleFilled } from '@ant-design/icons';
import FluentLandingProvider from './components/FluentLandingProvider';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://127.0.0.1:8787';

const RELEASE_DOWNLOAD_BASE =
  'https://github.com/BintangDanuarta/simulasi-skd-binpoin/releases/download/v0.1.0-beta.3';
const RELEASES_PAGE =
  'https://github.com/BintangDanuarta/simulasi-skd-binpoin/releases/tag/v0.1.0-beta.3';

const DOWNLOAD_LINKS = {
  windows: `${RELEASE_DOWNLOAD_BASE}/simulasi-skd-binpoin-0.1.0-beta.3-x86_64-pc-windows-msvc.zip`,
  macArm: `${RELEASE_DOWNLOAD_BASE}/simulasi-skd-binpoin-0.1.0-beta.3-aarch64-apple-darwin.tar.gz`,
  macIntel: `${RELEASE_DOWNLOAD_BASE}/simulasi-skd-binpoin-0.1.0-beta.3-x86_64-apple-darwin.tar.gz`,
};

const SCREENSHOT_TABS = [
  {
    id: 'beranda',
    label: 'Beranda & Progres',
    tag: 'Dashboard Belajar',
    title: 'Pantau Progres Belajar Secara Visual',
    desc: 'Roadmap belajar terarah: Pelajari Modul, Kuis Pemahaman, Latihan Fokus, dan Simulasi Penuh dengan statistik 1.319 soal tervalidasi 2026.',
    src: '/screenshots/beranda.png',
  },
  {
    id: 'materi',
    label: '23 Modul Materi',
    tag: 'Kurikulum 2026',
    title: 'Materi Terstruktur Tanpa Terkunci',
    desc: 'Rangkuman lengkap 21 sub-materi KepmenPAN-RB No. 674/2026 (TWK, TIU, TKP) lengkap dengan contoh, rumus, dan kuis pemahaman.',
    src: '/screenshots/materi.png',
  },
  {
    id: 'simulasi',
    label: 'Simulasi CAT BKN',
    tag: 'Standar Ujian Resmi',
    title: 'Ujian Ber-timer Persis Sistem CAT Asli',
    desc: 'Format 110 soal dengan timer 100 menit, navigasi nomor cepat, penanda ragu-ragu, pintasan keyboard A–E, dan visual SVG tajam untuk Figural.',
    src: '/screenshots/simulasi.png',
  },
  {
    id: 'hasil',
    label: 'Hasil & Pembahasan',
    tag: 'Evaluasi & Solusi',
    title: 'Analisis Passing Grade & Kunci Jawaban',
    desc: 'Langsung ketahui status kelulusan passing grade TWK (65), TIU (80), TKP (166) berbobot asli 1–5, disertai pembahasan lengkap setiap nomor.',
    src: '/screenshots/hasil.png',
  },
];

const SYLLABUS = {
  TWK: [
    ['Nasionalisme', 55],
    ['Integritas', 74],
    ['Bela Negara', 70],
    ['Empat Konsensus Kebangsaan', 170],
    ['Bahasa Indonesia', 62],
  ],
  TIU: [
    ['Silogisme', 27],
    ['Penalaran Induktif', 25],
    ['Analitis', 25],
    ['Berhitung', 30],
    ['Deret Angka', 28],
    ['Perbandingan Kuantitatif', 25],
    ['Soal Cerita', 82],
    ['Figural Serial', 15],
    ['Figural Analogi', 15],
    ['Penalaran Matriks', 15],
  ],
  TKP: [
    ['Pelayanan Publik', 57],
    ['Jejaring Kerja', 63],
    ['Sosial Budaya', 94],
    ['Adaptasi TIK', 89],
    ['Profesionalisme', 233],
    ['Anti Radikalisme', 65],
  ],
} as const;

const FAQ_ITEMS = [
  {
    id: 'faq-0',
    q: 'Apakah aplikasi ini benar-benar gratis?',
    a: 'Ya, Simulasi SKD by Binpoin sepenuhnya gratis untuk digunakan langsung di browser (Web App) maupun diunduh sebagai aplikasi desktop beta untuk persiapan belajar mandiri.',
  },
  {
    id: 'faq-1',
    q: 'Apakah materi dan bank soal sudah mengikuti kisi-kisi CPNS 2026 terbaru?',
    a: 'Sudah. Seluruh 1.319 soal dan 23 modul materi telah diselaraskan dengan KepmenPAN-RB Nomor 674 Tahun 2026, termasuk pembaruan Empat Konsensus Kebangsaan, TIU Penalaran Induktif, Perbandingan Kuantitatif 2–3 data, Figural Penalaran Matriks 3×3, dan Adaptasi TIK.',
  },
  {
    id: 'faq-2',
    q: 'Bisa langsung latihan di browser atau harus unduh desktop?',
    a: 'Keduanya tersedia. Anda bisa langsung membuka Web App di Chrome, Safari, atau Edge dari laptop maupun ponsel tanpa instalasi, atau mengunduh paket desktop Windows/Mac jika ingin berlatih 100% offline.',
  },
  {
    id: 'faq-3',
    q: 'Apakah aplikasi ini terafiliasi resmi dengan BKN atau menjamin kelulusan?',
    a: 'Tidak. Simulasi SKD by Binpoin adalah platform latihan mandiri independen yang merujuk pada aturan resmi KemenPAN-RB dan format CAT BKN untuk melatih penguasaan materi serta manajemen waktu 100 menit.',
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState(SCREENSHOT_TABS[0].id);
  const currentTab = SCREENSHOT_TABS.find((t) => t.id === activeTab) || SCREENSHOT_TABS[0];

  const handleTabSelect = (_: SelectTabEvent, data: SelectTabData) => {
    if (typeof data.value === 'string') {
      setActiveTab(data.value);
    }
  };

  return (
    <FluentLandingProvider>
      <div className="min-h-screen flex flex-col bg-[#fbf9f5] text-[#181512]">
        {/* ================= HEADER ================= */}
        <header className="sticky top-0 z-50 bg-[#fbf9f5]/95 backdrop-blur-xs border-b border-[#e6e0d4] shadow-xs">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <a href="#top" className="flex items-center gap-2.5 group no-underline">
              <div className="w-8 h-8 rounded-lg overflow-hidden border border-[#0154d0]/20 bg-white p-0.5 shadow-sm group-hover:border-[#0154d0] transition-colors">
                <Image
                  src="/binpoin-logo.png"
                  alt="Binpoin Logo"
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                  unoptimized
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-sm tracking-tight text-[#181512] leading-tight">
                  Simulasi SKD
                </span>
                <span className="text-[10px] text-[#625c52] font-medium leading-tight">
                  by binpoin
                </span>
              </div>
            </a>

            <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-[#625c52]">
              <a href="#preview" className="hover:text-[#0154d0] transition-colors min-h-[44px] inline-flex items-center">
                Tampilan Aplikasi
              </a>
              <a href="#fitur" className="hover:text-[#0154d0] transition-colors min-h-[44px] inline-flex items-center">
                Fitur Utama
              </a>
              <a href="#kurikulum" className="hover:text-[#0154d0] transition-colors min-h-[44px] inline-flex items-center">
                Kurikulum 2026
              </a>
              <a href="#unduh" className="hover:text-[#0154d0] transition-colors min-h-[44px] inline-flex items-center">
                Akses &amp; Unduh
              </a>
              <a href="#faq" className="hover:text-[#0154d0] transition-colors min-h-[44px] inline-flex items-center">
                FAQ
              </a>
            </nav>

            <div className="flex items-center gap-2.5">
              <Button
                as="a"
                href={APP_URL}
                appearance="primary"
                size="medium"
                icon={<Open16Regular />}
                iconPosition="after"
                style={{ fontWeight: 600 }}
              >
                Buka Web App
              </Button>
            </div>
          </div>
        </header>

        {/* ================= HERO SECTION ================= */}
        <section id="top" className="relative pt-12 pb-14 md:pt-16 md:pb-20 hero-pattern overflow-hidden">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <div className="mb-4 flex justify-center">
              <Badge
                appearance="tint"
                color="brand"
                shape="rounded"
                size="large"
                style={{
                  padding: '6px 14px',
                  fontWeight: 600,
                  border: '1px solid rgba(1, 84, 208, 0.2)',
                }}
              >
                Kisi-Kisi Resmi KepmenPAN-RB No. 674/2026
              </Badge>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#181512] leading-[1.08] mb-5 text-balance">
              Belajar terarah.{' '}
              <span className="text-[#0154d0] inline-block">Hadapi SKD</span> dengan tenang.
            </h1>

            <p className="text-base sm:text-lg text-[#625c52] max-w-2xl mx-auto leading-relaxed mb-8 text-pretty">
              TWK, TIU, dan TKP dalam satu platform yang cepat, ringan, dan bebas distraksi.
              Langsung berlatih lewat <b>Web App di browser</b> atau unduh versi <b>Desktop Offline</b> untuk{' '}
              <b>Windows</b> dan <b>Mac</b>.
            </p>

            {/* DUAL CTA WITH FLUENT BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-5">
              <Button
                as="a"
                href={APP_URL}
                appearance="primary"
                size="large"
                icon={<Play20Filled />}
                style={{
                  minHeight: '48px',
                  paddingLeft: '24px',
                  paddingRight: '24px',
                  borderRadius: '12px',
                  fontWeight: 700,
                  boxShadow: '0 6px 18px rgba(1, 84, 208, 0.22)',
                }}
                className="w-full sm:w-auto"
              >
                Mulai Simulasi di Browser (Gratis)
              </Button>

              <Button
                as="a"
                href="#unduh"
                appearance="outline"
                size="large"
                icon={<ArrowDownload20Regular />}
                style={{
                  minHeight: '48px',
                  paddingLeft: '24px',
                  paddingRight: '24px',
                  borderRadius: '12px',
                  fontWeight: 700,
                  borderColor: '#0154d0',
                  borderWidth: '2px',
                  color: '#0154d0',
                  backgroundColor: '#ffffff',
                }}
                className="w-full sm:w-auto"
              >
                Unduh Desktop (Windows / Mac)
              </Button>
            </div>

            {/* Secondary links */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#625c52] mb-10">
              <span>Unduhan cepat:</span>
              <a href={DOWNLOAD_LINKS.windows} download className="hover:text-[#0154d0] underline underline-offset-2">
                Windows (.zip)
              </a>
              <span>·</span>
              <a href={DOWNLOAD_LINKS.macArm} download className="hover:text-[#0154d0] underline underline-offset-2">
                Mac Apple Silicon
              </a>
              <span>·</span>
              <a href={DOWNLOAD_LINKS.macIntel} download className="hover:text-[#0154d0] underline underline-offset-2">
                Mac Intel
              </a>
              <span>·</span>
              <a href="#preview" className="font-semibold text-[#0154d0] hover:underline underline-offset-2">
                Lihat Tampilan Aplikasi ↓
              </a>
            </div>

            {/* Micro-trust indicators */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 pt-6 border-t border-[#e6e0d4]/80 text-left sm:text-center">
              <div className="p-2">
                <div className="font-extrabold text-xl sm:text-2xl text-[#181512]">1.319</div>
                <div className="text-xs text-[#625c52] font-medium">Soal Terverifikasi 2026</div>
              </div>
              <div className="p-2">
                <div className="font-extrabold text-xl sm:text-2xl text-[#181512]">23 Modul</div>
                <div className="text-xs text-[#625c52] font-medium">21 Sub-Materi Resmi</div>
              </div>
              <div className="p-2">
                <div className="font-extrabold text-xl sm:text-2xl text-[#181512]">100 Menit</div>
                <div className="text-xs text-[#625c52] font-medium">Timer Standar CAT BKN</div>
              </div>
              <div className="p-2">
                <div className="font-extrabold text-xl sm:text-2xl text-[#0154d0]">Web &amp; Offline</div>
                <div className="text-xs text-[#625c52] font-medium">Gratis &amp; Bebas Iklan</div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= APP SHOWCASE SECTION (ALL 4 UPDATED SCREENSHOTS) ================= */}
        <section id="preview" className="py-14 md:py-20 bg-white border-y border-[#e6e0d4]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mx-auto text-center mb-8">
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#181512] mt-2 mb-3">
                Antarmuka Bersih. Fokus Pada Latihan.
              </h2>
              <p className="text-sm sm:text-base text-[#625c52]">
                Didesain khusus untuk belajar mandiri dengan komponen Fluent UI tanpa gangguan iklan, pop-up, atau antarmuka yang rumit.
              </p>
            </div>

            {/* Fluent UI TabList for screenshots */}
            <div className="flex justify-start sm:justify-center overflow-x-auto pb-3 mb-6">
              <TabList
                selectedValue={activeTab}
                onTabSelect={handleTabSelect}
                appearance="subtle"
                size="large"
                aria-label="Pilih tampilan aplikasi"
                style={{
                  gap: '6px',
                  backgroundColor: '#fbf9f5',
                  padding: '6px',
                  borderRadius: '14px',
                  border: '1px solid #e6e0d4',
                }}
              >
                {SCREENSHOT_TABS.map((tab) => (
                  <Tab
                    key={tab.id}
                    value={tab.id}
                    style={{
                      fontWeight: activeTab === tab.id ? 700 : 600,
                      borderRadius: '10px',
                      backgroundColor: activeTab === tab.id ? '#0154d0' : 'transparent',
                      color: activeTab === tab.id ? '#ffffff' : '#625c52',
                      paddingLeft: '16px',
                      paddingRight: '16px',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {tab.label}
                  </Tab>
                ))}
              </TabList>
            </div>

            {/* Window Mockup Frame */}
            <div className="mockup-window rounded-2xl bg-white border border-[#e6e0d4] overflow-hidden">
              {/* Window title bar */}
              <div className="bg-[#f5f1e8] border-b border-[#e6e0d4] px-4 py-2.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 flex-none">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f56] inline-block border border-[#e0443e]" />
                  <span className="w-3 h-3 rounded-full bg-[#ffbd2e] inline-block border border-[#dea123]" />
                  <span className="w-3 h-3 rounded-full bg-[#27c93f] inline-block border border-[#1aab29]" />
                </div>

                {/* Browser address bar */}
                <div className="bg-white/85 border border-[#e6e0d4] rounded-md px-3 py-1 text-[11px] font-mono text-[#625c52] max-w-sm w-full text-center truncate">
                  skd.binpoin.my.id/app · {currentTab.label}
                </div>

                <Badge
                  appearance="tint"
                  color="brand"
                  shape="rounded"
                  size="medium"
                  style={{ fontWeight: 700, whiteSpace: 'nowrap', flexShrink: 0 }}
                >
                  {currentTab.tag}
                </Badge>
              </div>

              {/* Window Content / Screenshot */}
              <div className="relative bg-[#fbf9f5] p-2 sm:p-4 flex flex-col justify-center">
                <div className="rounded-xl overflow-hidden border border-[#e6e0d4] shadow-sm bg-white">
                  <Image
                    key={currentTab.id}
                    src={currentTab.src}
                    alt={currentTab.title}
                    width={2560}
                    height={1600}
                    className="w-full h-auto object-cover transition-opacity duration-200"
                    priority
                    unoptimized
                  />
                </div>
              </div>

              {/* Contextual caption below screenshot */}
              <div className="bg-[#fbf9f5] border-t border-[#e6e0d4] px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-sm text-[#181512]">{currentTab.title}</h3>
                  <p className="text-xs text-[#625c52] mt-0.5">{currentTab.desc}</p>
                </div>
                <Button
                  as="a"
                  href={APP_URL}
                  appearance="subtle"
                  size="small"
                  icon={<ArrowRight16Regular />}
                  iconPosition="after"
                  style={{ color: '#0154d0', fontWeight: 700, whiteSpace: 'nowrap' }}
                >
                  Coba Sekarang
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FEATURES SECTION ================= */}
        <section id="fitur" className="py-14 md:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mx-auto text-center mb-12">
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#181512] mt-2 mb-3">
                Semua Kebutuhan SKD dalam Satu Paket
              </h2>
              <p className="text-sm sm:text-base text-[#625c52]">
                Tidak perlu langganan bulanan mahal. Bank soal, materi 2026, latihan fokus, dan simulasi CAT siap dipakai kapan saja.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Card 1 */}
              <Card
                appearance="outline"
                style={{
                  padding: '26px',
                  borderRadius: '16px',
                  backgroundColor: '#ffffff',
                  borderColor: '#e6e0d4',
                }}
              >
                <div className="w-10 h-10 rounded-xl bg-[#0154d0]/10 text-[#0154d0] flex items-center justify-center mb-4">
                  <BookOpen24Regular />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#181512] mb-2">
                  1.319 Bank Soal Terkurasi 2026
                </h3>
                <p className="text-xs sm:text-sm text-[#625c52] leading-relaxed mb-4">
                  Selaras dengan KepmenPAN-RB No. 674/2026, termasuk Penalaran Induktif, Perbandingan Kuantitatif 2–3 data, dan Figural Matriks 3×3 lengkap dengan kunci dan pembahasan.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge appearance="tint" color="brand" shape="rounded" size="medium" style={{ fontWeight: 600 }}>
                    431 TWK
                  </Badge>
                  <Badge appearance="tint" color="brand" shape="rounded" size="medium" style={{ fontWeight: 600 }}>
                    287 TIU
                  </Badge>
                  <Badge appearance="tint" color="brand" shape="rounded" size="medium" style={{ fontWeight: 600 }}>
                    601 TKP
                  </Badge>
                </div>
              </Card>

              {/* Card 2 */}
              <Card
                appearance="outline"
                style={{
                  padding: '26px',
                  borderRadius: '16px',
                  backgroundColor: '#ffffff',
                  borderColor: '#e6e0d4',
                }}
              >
                <div className="w-10 h-10 rounded-xl bg-[#0154d0]/10 text-[#0154d0] flex items-center justify-center mb-4">
                  <CompassNorthwest24Regular />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#181512] mb-2">
                  Simulasi Standar Resmi CAT BKN
                </h3>
                <p className="text-xs sm:text-sm text-[#625c52] leading-relaxed mb-4">
                  Meniru alur CAT BKN: 110 soal (30 TWK, 35 TIU, 45 TKP) dalam 100 menit. Passing grade dihitung otomatis (TWK 65, TIU 80, TKP 166) dengan pembobotan TKP asli 1–5.
                </p>
                <div className="flex items-center gap-2 text-xs text-[#28744c] font-semibold">
                  <CheckmarkCircle16Filled />
                  <span>Timer akurat + penanda ragu-ragu + rekap nilai otomatis</span>
                </div>
              </Card>

              {/* Card 3 */}
              <Card
                appearance="outline"
                style={{
                  padding: '26px',
                  borderRadius: '16px',
                  backgroundColor: '#ffffff',
                  borderColor: '#e6e0d4',
                }}
              >
                <div className="w-10 h-10 rounded-xl bg-[#0154d0]/10 text-[#0154d0] flex items-center justify-center mb-4">
                  <Flash24Regular />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#181512] mb-2">
                  23 Modul Materi &amp; Latihan Fokus
                </h3>
                <p className="text-xs sm:text-sm text-[#625c52] leading-relaxed mb-4">
                  Pelajari seluruh 21 sub-materi resmi dari Empat Konsensus Kebangsaan hingga Matriks 3×3. Latih topik tertentu (5–40 soal tanpa timer) dan lihat pembahasan seketika.
                </p>
                <div className="flex items-center gap-2 text-xs text-[#28744c] font-semibold">
                  <CheckmarkCircle16Filled />
                  <span>Bebas pilih topik tanpa level atau modul terkunci</span>
                </div>
              </Card>

              {/* Card 4 */}
              <Card
                appearance="outline"
                style={{
                  padding: '26px',
                  borderRadius: '16px',
                  backgroundColor: '#ffffff',
                  borderColor: '#e6e0d4',
                }}
              >
                <div className="w-10 h-10 rounded-xl bg-[#0154d0]/10 text-[#0154d0] flex items-center justify-center mb-4">
                  <ShieldCheckmark24Regular />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#181512] mb-2">
                  Web App Cepat &amp; Desktop 100% Offline
                </h3>
                <p className="text-xs sm:text-sm text-[#625c52] leading-relaxed mb-4">
                  Dibangun dengan Rust (Axum) dan Fluent UI agar sangat ringan. Akses langsung dari browser di laptop/ponsel (Google Sign-In atau Tamu) atau pakai paket desktop offline.
                </p>
                <div className="flex items-center gap-2 text-xs text-[#28744c] font-semibold">
                  <CheckmarkCircle16Filled />
                  <span>Bebas iklan, mendukung tema terang &amp; gelap, privasi terjaga</span>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* ================= KURIKULUM 2026 SECTION ================= */}
        <section id="kurikulum" className="py-14 md:py-20 bg-white border-t border-[#e6e0d4]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mx-auto text-center mb-10">
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#181512] mt-2 mb-3">
                Kisi-Kisi &amp; Ambang Batas SKD 2026
              </h2>
              <p className="text-sm sm:text-base text-[#625c52]">
                Mengacu pada Keputusan Menteri PAN-RB Nomor 674 Tahun 2026 dengan pemetaan 21 sub-materi resmi.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <Card
                appearance="outline"
                className="lg:col-span-5"
                style={{
                  padding: '24px',
                  borderRadius: '16px',
                  backgroundColor: '#fbf9f5',
                  borderColor: '#e6e0d4',
                }}
              >
                <h3 className="font-bold text-base text-[#181512] mb-1">
                  Nilai Ambang Batas (Kebutuhan Umum)
                </h3>
                <p className="text-xs text-[#625c52] mb-4">Durasi 100 menit · Sistem CAT BKN</p>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-[#e6e0d4] text-[#625c52] text-left">
                        <th className="py-2 pr-2 font-semibold">Subtes</th>
                        <th className="py-2 px-2 font-semibold">Soal</th>
                        <th className="py-2 px-2 font-semibold">Passing Grade</th>
                        <th className="py-2 pl-2 font-semibold text-right">Skor Maks</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eee9df] text-[#181512]">
                      <tr>
                        <td className="py-2.5 pr-2 font-semibold">TWK</td>
                        <td className="py-2.5 px-2">30</td>
                        <td className="py-2.5 px-2 font-bold text-[#0154d0]">65</td>
                        <td className="py-2.5 pl-2 text-right">150</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-2 font-semibold">TIU</td>
                        <td className="py-2.5 px-2">35</td>
                        <td className="py-2.5 px-2 font-bold text-[#0154d0]">80</td>
                        <td className="py-2.5 pl-2 text-right">175</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-2 font-semibold">TKP</td>
                        <td className="py-2.5 px-2">45</td>
                        <td className="py-2.5 px-2 font-bold text-[#0154d0]">166</td>
                        <td className="py-2.5 pl-2 text-right">225</td>
                      </tr>
                      <tr className="font-bold bg-white/70">
                        <td className="py-2.5 pr-2">Total</td>
                        <td className="py-2.5 px-2">110</td>
                        <td className="py-2.5 px-2">311 (akumulasi)</td>
                        <td className="py-2.5 pl-2 text-right">550</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="text-[11px] text-[#625c52] mt-4 leading-relaxed">
                  Kebutuhan khusus: Cumlaude &amp; Diaspora (total min. 311, TIU min. 85), Disabilitas &amp; Putra/Putri Papua (total min. 286, TIU min. 60). Disabilitas netra: 130 menit.
                </p>
              </Card>

              <Card
                appearance="outline"
                className="lg:col-span-7"
                style={{
                  padding: '24px',
                  borderRadius: '16px',
                  backgroundColor: '#ffffff',
                  borderColor: '#e6e0d4',
                }}
              >
                <h3 className="font-bold text-base text-[#181512] mb-1">
                  Distribusi 21 Sub-Materi (1.319 Soal)
                </h3>
                <p className="text-xs text-[#625c52] mb-4">
                  Seluruh sub-materi tersedia di modul materi, latihan fokus, dan simulasi penuh
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {(['TWK', 'TIU', 'TKP'] as const).map((kat) => (
                    <div key={kat}>
                      <div className="mb-2.5">
                        <Badge appearance="filled" color="brand" shape="rounded" style={{ fontWeight: 700 }}>
                          {kat}
                        </Badge>
                      </div>
                      <ul className="space-y-1.5 text-xs">
                        {SYLLABUS[kat].map(([name, count]) => (
                          <li
                            key={name}
                            className="flex items-center justify-between gap-2 pb-1.5 border-b border-[#eee9df] last:border-b-0"
                          >
                            <span className="text-[#181512]">{name}</span>
                            <span className="font-semibold text-[#625c52] tabular-nums">{count}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* ================= ACCESS & DOWNLOAD SECTION ================= */}
        <section id="unduh" className="py-14 md:py-20 bg-[#fbf9f5] border-t border-[#e6e0d4]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mx-auto text-center mb-10">
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#181512] mt-2 mb-3">
                Pilih Cara Belajar Sesuai Perangkatmu
              </h2>
              <p className="text-sm sm:text-base text-[#625c52]">
                Langsung mulai lewat Web App tanpa instalasi, atau unduh paket desktop portabel v0.1.0-beta.3 untuk belajar 100% offline.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* WEB APP CARD */}
              <div className="p-6 rounded-2xl bg-white border-2 border-[#0154d0] relative flex flex-col justify-between shadow-md shadow-[#0154d0]/10">
                <div className="absolute -top-3 left-6 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#0154d0] text-white">
                  Rekomendasi · Web App
                </div>
                <div>
                  <div className="flex items-center justify-between mb-4 mt-2">
                    <div className="flex items-center gap-2.5">
                      <Globe24Regular className="text-[#0154d0]" />
                      <span className="font-extrabold text-base text-[#181512]">Langsung di Browser</span>
                    </div>
                    <Badge appearance="outline" shape="rounded" size="small">
                      Tanpa Install
                    </Badge>
                  </div>
                  <p className="text-xs text-[#625c52] leading-relaxed mb-6">
                    Berjalan di Chrome, Safari, dan Edge pada laptop, tablet, maupun ponsel. Mendukung login <b>Google Sign-In</b> maupun <b>Mode Tamu</b> dengan bank soal 2026 terbaru.
                  </p>
                </div>

                <Button
                  as="a"
                  href={APP_URL}
                  appearance="primary"
                  size="large"
                  icon={<Open16Regular />}
                  iconPosition="after"
                  style={{ width: '100%', fontWeight: 700, borderRadius: '12px' }}
                >
                  Buka Web App Sekarang
                </Button>
              </div>

              {/* WINDOWS CARD */}
              <div className="p-6 rounded-2xl bg-white border border-[#e6e0d4] hover:border-[#0154d0]/50 transition-colors relative flex flex-col justify-between shadow-sm">
                <div className="absolute -top-3 left-6 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#181512] text-white">
                  Desktop · Windows
                </div>
                <div>
                  <div className="flex items-center justify-between mb-4 mt-2">
                    <div className="flex items-center gap-2.5">
                      <WindowsFilled className="text-2xl text-[#0154d0]" />
                      <span className="font-extrabold text-base text-[#181512]">Windows 10/11</span>
                    </div>
                    <Badge appearance="outline" shape="rounded" size="small">
                      ~2.1 MB
                    </Badge>
                  </div>
                  <p className="text-xs text-[#625c52] leading-relaxed mb-6">
                    Untuk Windows 64-bit. Berisi binary executable (<code>.exe</code>) berikon Binpoin dan peluncur otomatis <code>Simulasi SKD by Binpoin.bat</code>.
                  </p>
                </div>

                <Button
                  as="a"
                  href={DOWNLOAD_LINKS.windows}
                  download
                  appearance="outline"
                  size="large"
                  icon={<ArrowDownload20Regular />}
                  style={{
                    width: '100%',
                    fontWeight: 700,
                    borderRadius: '12px',
                    borderColor: '#0154d0',
                    color: '#0154d0',
                  }}
                >
                  Unduh Windows (.ZIP)
                </Button>
              </div>

              {/* MACOS CARD */}
              <div className="p-6 rounded-2xl bg-white border border-[#e6e0d4] hover:border-[#0154d0]/50 transition-colors relative flex flex-col justify-between shadow-sm">
                <div className="absolute -top-3 left-6 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#181512] text-white">
                  Desktop · macOS
                </div>
                <div>
                  <div className="flex items-center justify-between mb-4 mt-2">
                    <div className="flex items-center gap-2.5">
                      <AppleFilled className="text-2xl text-[#0154d0]" />
                      <span className="font-extrabold text-base text-[#181512]">Mac (macOS 11+)</span>
                    </div>
                    <Badge appearance="outline" shape="rounded" size="small">
                      ~1.4 MB
                    </Badge>
                  </div>
                  <p className="text-xs text-[#625c52] leading-relaxed mb-4">
                    Binary native portabel untuk macOS. Cukup ekstrak dan jalankan binary aplikasi secara offline.
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <Button
                    as="a"
                    href={DOWNLOAD_LINKS.macArm}
                    download
                    appearance="outline"
                    size="medium"
                    icon={<ArrowDownload20Regular />}
                    style={{
                      width: '100%',
                      fontWeight: 700,
                      borderRadius: '10px',
                      borderColor: '#0154d0',
                      color: '#0154d0',
                    }}
                  >
                    Apple Silicon (M1/M2/M3/M4)
                  </Button>

                  <Button
                    as="a"
                    href={DOWNLOAD_LINKS.macIntel}
                    download
                    appearance="subtle"
                    size="medium"
                    icon={<Desktop20Regular />}
                    style={{
                      width: '100%',
                      fontWeight: 600,
                      borderRadius: '10px',
                      border: '1px solid #e6e0d4',
                    }}
                  >
                    Mac Intel (.TAR.GZ)
                  </Button>
                </div>
              </div>
            </div>

            {/* Quick instructions for Windows & Mac */}
            <div className="mt-8 p-5 rounded-xl bg-white border border-[#e6e0d4] text-xs text-[#625c52] grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <b className="text-[#181512] block mb-2 font-semibold">
                  ⊞ Cara Menjalankan Versi Desktop Windows:
                </b>
                <ol className="list-decimal pl-4 space-y-1">
                  <li>Unduh file paket Windows (.ZIP).</li>
                  <li>Ekstrak folder hasil unduhan ke komputer Anda.</li>
                  <li>Jalankan file <code>Simulasi SKD by Binpoin.bat</code> atau <code>.exe</code>.</li>
                  <li>Browser akan otomatis membuka <code>http://localhost:8787</code>.</li>
                </ol>
              </div>

              <div>
                <b className="text-[#181512] block mb-2 font-semibold">
                   Cara Menjalankan Versi Desktop Mac:
                </b>
                <ol className="list-decimal pl-4 space-y-1">
                  <li>Unduh paket (.TAR.GZ) sesuai arsitektur (Apple Silicon / Intel).</li>
                  <li>Ekstrak file tar.gz (cukup dobel klik di Finder).</li>
                  <li>Buka terminal di folder tersebut lalu jalankan <code>./simulasi-skd-binpoin</code>.</li>
                  <li>Buka <code>http://localhost:8787</code> di Safari atau Chrome.</li>
                </ol>
              </div>
            </div>

            <div className="mt-4 text-center">
              <a
                href={RELEASES_PAGE}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-[#625c52] hover:text-[#0154d0] underline underline-offset-2"
              >
                Lihat seluruh arsip rilis di GitHub Releases ↗
              </a>
            </div>
          </div>
        </section>

        {/* ================= FAQ SECTION (FLUENT ACCORDION) ================= */}
        <section id="faq" className="py-14 md:py-18 bg-white border-t border-[#e6e0d4]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#181512]">
                Pertanyaan yang Sering Diajukan
              </h2>
            </div>

            <Card
              appearance="outline"
              style={{
                padding: '8px 12px',
                borderRadius: '16px',
                backgroundColor: '#fbf9f5',
                borderColor: '#e6e0d4',
              }}
            >
              <Accordion collapsible defaultOpenItems={['faq-0']}>
                {FAQ_ITEMS.map((item) => (
                  <AccordionItem key={item.id} value={item.id}>
                    <AccordionHeader
                      size="large"
                      style={{ fontWeight: 700, color: '#181512' }}
                    >
                      <span className="text-sm font-bold text-[#181512]">{item.q}</span>
                    </AccordionHeader>
                    <AccordionPanel>
                      <p className="text-xs sm:text-sm text-[#625c52] leading-relaxed pb-2">
                        {item.a}
                      </p>
                    </AccordionPanel>
                  </AccordionItem>
                ))}
              </Accordion>
            </Card>
          </div>
        </section>

        {/* ================= FOOTER ================= */}
        <footer className="border-t border-[#e6e0d4] bg-[#fbf9f5] py-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#625c52]">
            <div className="flex items-center gap-2">
              <Image
                src="/binpoin-logo.png"
                alt="Binpoin Logo"
                width={20}
                height={20}
                className="w-5 h-5 object-contain"
                unoptimized
              />
              <span className="font-semibold text-[#181512]">Binpoin</span>
              <span>— Belajar yang punya arah.</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5">
              <a href={APP_URL} className="hover:text-[#0154d0] transition-colors min-h-[36px] inline-flex items-center">
                Web App
              </a>
              <Link href="/privacy" className="hover:text-[#0154d0] transition-colors min-h-[36px] inline-flex items-center">
                Kebijakan Privasi
              </Link>
              <Link href="/terms" className="hover:text-[#0154d0] transition-colors min-h-[36px] inline-flex items-center">
                Syarat &amp; Ketentuan
              </Link>
              <a
                href="https://binpoin.my.id"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#0154d0] transition-colors min-h-[36px] inline-flex items-center"
              >
                Situs Utama binpoin.my.id ↗
              </a>
            </div>

            <div>© {new Date().getFullYear()} Binpoin. Hak cipta dilindungi.</div>
          </div>
        </footer>
      </div>
    </FluentLandingProvider>
  );
}
