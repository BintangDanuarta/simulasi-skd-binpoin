'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import MiniTryout from './components/MiniTryout';
import ThemeToggle from './components/ThemeToggle';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://127.0.0.1:8787';

const PREVIEW_TABS = [
  {
    id: 'beranda',
    label: 'Beranda & Progres',
    title: 'Ringkasan progres belajar dalam satu layar',
    desc: 'Pantau jumlah modul selesai, kuis terkerjakan, riwayat ujian, dan mulai simulasi SKD penuh atau latihan fokus.',
    src: '/screenshots/beranda.png',
  },
  {
    id: 'materi',
    label: '23 Modul Materi',
    title: 'Kurikulum terbuka tanpa syarat level',
    desc: 'Seluruh 21 sub-materi SKD 2026 dirangkum terstruktur dan langsung disertai kuis pemahaman 5 soal.',
    src: '/screenshots/materi.png',
  },
  {
    id: 'simulasi',
    label: 'Simulasi CAT',
    title: 'Mode ujian tenang standar BKN',
    desc: '110 soal dalam 100 menit, progres bar jelas, penanda ragu-ragu, pintasan keyboard A sampai E, dan visual SVG tajam untuk Figural.',
    src: '/screenshots/simulasi.png',
  },
  {
    id: 'hasil',
    label: 'Hasil & Pembahasan',
    title: 'Evaluasi ambang batas dan pembahasan per nomor',
    desc: 'Skor TWK, TIU, dan TKP (bobot asli 1 sampai 5 per opsi) dibandingkan otomatis terhadap passing grade 2026.',
    src: '/screenshots/hasil.png',
  },
];

const FEATURES = [
  {
    num: '01',
    title: 'Sesuai Kisi-Kisi SKD CPNS 2026',
    desc: 'Bank soal dan 23 modul materi telah diperbarui mengikuti kisi-kisi 2026, termasuk Penalaran Induktif, Perbandingan Kuantitatif 2 sampai 3 data, dan Figural Penalaran Matriks.',
  },
  {
    num: '02',
    title: 'Mode Latihan Fokus Tanpa Timer',
    desc: 'Pilih sub-materi tertentu yang masih lemah, atur jumlah soal 5 sampai 40 butir, dan lihat kunci jawaban beserta pembahasan seketika.',
  },
  {
    num: '03',
    title: 'Simulasi CAT 110 Soal Ber-Timer',
    desc: 'Format ujian 30 TWK, 35 TIU, dan 45 TKP dalam 100 menit dengan navigasi nomor cepat, penanda ragu-ragu, serta mode layar penuh.',
  },
  {
    num: '04',
    title: '100% Berbasis Web, Tanpa Instalasi',
    desc: 'Buka langsung dari Chrome, Safari, atau Edge di laptop maupun ponsel. Ringan, cepat, bebas iklan, dan mendukung tema terang maupun gelap.',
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
    q: 'Apakah perlu mengunduh atau menginstal aplikasi di komputer?',
    a: 'Tidak perlu. Simulasi SKD by Binpoin kini berjalan penuh sebagai web app yang bisa langsung dibuka dari browser laptop, tablet, maupun ponsel.',
  },
  {
    q: 'Apakah bank soal sudah mengikuti kisi-kisi CPNS 2026 terbaru?',
    a: 'Ya. Seluruh 1.319 soal dan 23 modul materi telah diselaraskan dengan KepmenPAN-RB Nomor 674 Tahun 2026, termasuk penambahan TIU Penalaran Induktif, Perbandingan Kuantitatif 2 sampai 3 data, dan Figural Penalaran Matriks.',
  },
  {
    q: 'Bagaimana perhitungan nilai TKP pada web app ini?',
    a: 'Setiap butir TKP memiliki bobot bertingkat asli 1 sampai 5 untuk kelima pilihan jawaban sesuai ketentuan BKN, bukan sekadar benar atau salah.',
  },
  {
    q: 'Apakah situs ini terafiliasi resmi dengan BKN?',
    a: 'Tidak. Simulasi SKD by Binpoin adalah platform latihan mandiri buatan independen yang merujuk pada aturan resmi KemenPAN-RB dan format CAT BKN.',
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState(PREVIEW_TABS[0].id);
  const currentPreview = PREVIEW_TABS.find((t) => t.id === activeTab) || PREVIEW_TABS[0];

  return (
    <>
      <a className="skip-link" href="#main">
        Lewati ke konten utama
      </a>

      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#top" className="brand">
            <span className="brand-mark">
              <Image src="/binpoin-logo.png" alt="Logo Binpoin" width={28} height={28} unoptimized />
            </span>
            <span>
              <span className="brand-name">Simulasi SKD</span>
              <span className="brand-by">by binpoin</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Navigasi utama">
            <a href="#keunggulan">Keunggulan</a>
            <a href="#tampilan">Tampilan</a>
            <a href="#kurikulum">Kurikulum 2026</a>
            <a href="#faq">FAQ</a>
          </nav>

          <div className="nav-actions">
            <ThemeToggle />
            <a href={APP_URL} className="btn btn-primary btn-sm">
              Buka Web App
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        {/* ================= HERO ================= */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div>
              <span className="eyebrow">Web App Persiapan CPNS 2026</span>
              <h1 id="hero-title">Latihan CAT SKD CPNS 2026 langsung di browser.</h1>
              <p className="hero-desc">
                1.319 soal terverifikasi, 23 modul materi, mode latihan fokus per sub-materi, dan simulasi 110 soal
                ber-timer 100 menit dalam satu web app yang tenang dan bebas distraksi.
              </p>

              <div className="hero-cta">
                <a href={APP_URL} className="btn btn-primary">
                  Mulai Simulasi Gratis →
                </a>
                <a href="#kurikulum" className="btn btn-secondary">
                  Lihat Kurikulum 2026
                </a>
              </div>

              <p className="hero-note">Tanpa instalasi · Tanpa akun wajib · Mendukung laptop &amp; ponsel</p>
            </div>

            <MiniTryout appUrl={APP_URL} />
          </div>
        </section>

        {/* ================= METRICS STRIP ================= */}
        <section className="metrics-band" aria-label="Ringkasan data bank soal">
          <div className="container metrics-grid">
            <div className="metric-item">
              <div className="metric-value">1.319</div>
              <div className="metric-label">Soal tervalidasi 2026</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">23 Modul</div>
              <div className="metric-label">Materi ringkas &amp; kuis topik</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">110 Soal</div>
              <div className="metric-label">Format CAT 100 menit</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">100% Web</div>
              <div className="metric-label">Langsung jalan di browser</div>
            </div>
          </div>
        </section>

        {/* ================= FEATURES ================= */}
        <section className="section" id="keunggulan" aria-labelledby="fitur-title">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Keunggulan Platform</span>
              <h2 id="fitur-title">Dirancang untuk fokus mengerjakan soal, bukan melawan antarmuka.</h2>
              <p>
                Setiap layar disusun ringkas agar Anda bisa membaca soal panjang TWK, menghitung TIU, dan menimbang
                kasus TKP dengan nyaman.
              </p>
            </div>

            <div className="features-grid">
              {FEATURES.map((f) => (
                <article key={f.num} className="feature-card">
                  <span className="feature-num">{f.num}</span>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= WEB APP PREVIEW ================= */}
        <section className="section section-surface" id="tampilan" aria-labelledby="tampilan-title">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Tampilan Web App</span>
              <h2 id="tampilan-title">Alur belajar dari materi hingga evaluasi nilai.</h2>
              <p>Pilih tab di bawah untuk melihat setiap bagian di dalam aplikasi web.</p>
            </div>

            <div className="preview-tabs" role="tablist" aria-label="Pilih tampilan web app">
              {PREVIEW_TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.id}
                  className={`preview-tab${activeTab === t.id ? ' is-active' : ''}`}
                  onClick={() => setActiveTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="browser-frame">
              <div className="browser-bar">
                <span className="browser-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="browser-url">skd.binpoin.my.id/app · {currentPreview.label}</span>
                <span>Web App</span>
              </div>

              <div className="browser-media">
                <Image
                  key={currentPreview.id}
                  src={currentPreview.src}
                  alt={currentPreview.title}
                  width={1600}
                  height={1000}
                  unoptimized
                />
              </div>

              <div className="browser-caption">
                <div>
                  <h3>{currentPreview.title}</h3>
                  <p>{currentPreview.desc}</p>
                </div>
                <a href={APP_URL} className="btn btn-primary btn-sm">
                  Coba Langsung →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CURRICULUM & PASSING GRADE 2026 ================= */}
        <section className="section" id="kurikulum" aria-labelledby="kurikulum-title">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Kurikulum &amp; Standar Penilaian</span>
              <h2 id="kurikulum-title">Kisi-kisi resmi SKD CPNS 2026</h2>
              <p>
                Seluruh soal dalam bank data dikelompokkan ke dalam 21 sub-materi resmi SKD CPNS 2026.
              </p>
            </div>

            <div className="curriculum-layout">
              <div className="panel-card">
                <h3>Ambang Batas &amp; Bobot Nilai</h3>
                <p className="panel-sub">Ketentuan kebutuhan umum (durasi 100 menit)</p>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Subtes</th>
                      <th>Soal</th>
                      <th>Passing Grade</th>
                      <th>Skor Maks</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>TWK</td>
                      <td>30</td>
                      <td>65</td>
                      <td>150</td>
                    </tr>
                    <tr>
                      <td>TIU</td>
                      <td>35</td>
                      <td>80</td>
                      <td>175</td>
                    </tr>
                    <tr>
                      <td>TKP</td>
                      <td>45</td>
                      <td>166</td>
                      <td>225</td>
                    </tr>
                    <tr>
                      <td>Total</td>
                      <td>110</td>
                      <td>100 menit</td>
                      <td>550</td>
                    </tr>
                  </tbody>
                </table>
                <p className="table-footnote">
                  Kebutuhan khusus: Cumlaude &amp; Diaspora (total minimal 311, TIU minimal 85), Disabilitas &amp;
                  Putra/Putri Papua (total minimal 286, TIU minimal 60). Disabilitas netra: 130 menit.
                </p>
              </div>

              <div className="panel-card">
                <h3>Distribusi 21 Sub-Materi (1.319 Soal)</h3>
                <p className="panel-sub">Jumlah butir tervalidasi pada masing-masing topik</p>
                <div className="sub-cols">
                  {(['TWK', 'TIU', 'TKP'] as const).map((kat) => (
                    <div key={kat}>
                      <div className="sub-col-head">{kat}</div>
                      <ul className="sub-list">
                        {SYLLABUS[kat].map(([name, count]) => (
                          <li key={name}>
                            <span>{name}</span>
                            <span>{count}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section className="section section-surface" id="faq" aria-labelledby="faq-title">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Tanya Jawab</span>
              <h2 id="faq-title">Pertanyaan yang sering diajukan</h2>
            </div>

            <div className="faq-wrap">
              <div className="faq-list">
                {FAQ_ITEMS.map((item, i) => (
                  <details key={item.q} className="faq-item" open={i === 0}>
                    <summary>
                      <span>{item.q}</span>
                      <span className="faq-icon" aria-hidden="true">
                        +
                      </span>
                    </summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= CTA CARD ================= */}
        <section className="section" aria-labelledby="cta-title">
          <div className="container">
            <div className="cta-card">
              <div>
                <h2 id="cta-title">Siap mengukur skor SKD 2026 Anda hari ini?</h2>
                <p>
                  Langsung buka web app di browser, pilih latihan fokus per sub-materi atau mulai simulasi 110 soal
                  sekarang juga.
                </p>
              </div>
              <a href={APP_URL} className="btn-invert">
                Buka Web App Sekarang →
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} Binpoin · Simulasi SKD adalah platform latihan mandiri, bukan situs resmi BKN.
          </span>
          <div className="footer-links">
            <a href={APP_URL}>Web App</a>
            <Link href="/privacy">Kebijakan Privasi</Link>
            <Link href="/terms">Syarat &amp; Ketentuan</Link>
            <a href="https://binpoin.my.id" target="_blank" rel="noopener noreferrer">
              binpoin.my.id
            </a>
            <a href="https://cat.bkn.go.id/" target="_blank" rel="noopener noreferrer">
              CAT BKN
            </a>
            <a href="https://sscasn.bkn.go.id/" target="_blank" rel="noopener noreferrer">
              SSCASN
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
