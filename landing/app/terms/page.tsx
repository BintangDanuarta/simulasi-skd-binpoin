import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ThemeToggle from '../components/ThemeToggle';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://127.0.0.1:8787';

export const metadata: Metadata = {
  title: 'Syarat & Ketentuan — Simulasi SKD CPNS 2026 | Binpoin',
  description:
    'Syarat dan ketentuan penggunaan platform latihan mandiri Simulasi SKD CPNS 2026 by Binpoin.',
};

export default function TermsOfServicePage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Lewati ke konten utama
      </a>

      <header className="topbar">
        <div className="container topbar-inner">
          <Link href="/" className="brand">
            <span className="brand-mark">
              <Image src="/binpoin-logo.png" alt="Logo Binpoin" width={28} height={28} unoptimized />
            </span>
            <span>
              <span className="brand-name">Simulasi SKD</span>
              <span className="brand-by">by binpoin</span>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Navigasi dokumen">
            <Link href="/">Beranda</Link>
            <Link href="/privacy">Kebijakan Privasi</Link>
            <Link href="/terms" aria-current="page">
              Syarat &amp; Ketentuan
            </Link>
          </nav>

          <div className="nav-actions">
            <ThemeToggle />
            <a href={APP_URL} className="btn btn-primary btn-sm">
              Buka Web App
            </a>
          </div>
        </div>
      </header>

      <main id="main" className="legal-main">
        <div className="container">
          <article className="legal-shell">
            <Link href="/" className="legal-breadcrumb">
              ← Kembali ke Beranda
            </Link>

            <header className="legal-header">
              <span className="eyebrow">Dokumen Legal</span>
              <h1>Syarat &amp; Ketentuan</h1>
              <p className="legal-lead">
                Dengan mengakses atau menggunakan situs dan web app <strong>Simulasi SKD CPNS 2026 by Binpoin</strong>,
                Anda menyetujui syarat dan ketentuan penggunaan berikut.
              </p>
              <div className="legal-meta">
                <span>Berlaku efektif: 15 Desember 2026</span>
                <span>Pengelola: Binpoin (binpoin.my.id)</span>
              </div>
            </header>

            <div className="legal-callout">
              <strong>Pemberitahuan penting:</strong> Simulasi SKD by Binpoin adalah platform latihan mandiri buatan
              independen dan <strong>bukan situs resmi BKN, SSCASN, maupun KemenPAN-RB</strong>. Seluruh nilai simulasi
              bersifat edukatif untuk persiapan belajar.
            </div>

            <div className="legal-body">
              <section className="legal-section">
                <h2>1. Ruang Lingkup Layanan</h2>
                <p>
                  Simulasi SKD by Binpoin menyediakan layanan persiapan Seleksi Kompetensi Dasar (SKD) CPNS berbasis web,
                  mencakup:
                </p>
                <ul>
                  <li>Bank soal latihan TWK, TIU, dan TKP yang disusun mengacu pada kisi-kisi SKD CPNS 2026.</li>
                  <li>23 modul materi pembelajaran ringkas beserta kuis pemahaman per topik.</li>
                  <li>Mode latihan fokus tanpa batas waktu dengan pembahasan langsung per nomor.</li>
                  <li>Mode simulasi CAT 110 soal ber-timer 100 menit lengkap dengan evaluasi ambang batas.</li>
                </ul>
              </section>

              <section className="legal-section">
                <h2>2. Akses Akun &amp; Sesi Pengguna</h2>
                <p>
                  Anda dapat menggunakan layanan melalui mode Tamu maupun masuk dengan akun Google. Anda bertanggung jawab
                  menjaga keamanan perangkat dan sesi browser yang digunakan untuk mengakses layanan. Kami berhak
                  membatasi atau menghentikan sesi apabila ditemukan aktivitas yang melanggar ketentuan ini atau
                  mengganggu kestabilan server.
                </p>
              </section>

              <section className="legal-section">
                <h2>3. Penggunaan yang Diperbolehkan &amp; Larangan</h2>
                <p>
                  Layanan ini disediakan untuk keperluan belajar dan persiapan ujian secara pribadi (non-komersial). Saat
                  menggunakan layanan, Anda setuju untuk <strong>tidak</strong>:
                </p>
                <ul>
                  <li>
                    Menyalin massal, melakukan <em>scraping</em> otomatis, atau mengunduh ulang seluruh bank soal dan
                    materi untuk didistribusikan atau diperjualbelikan tanpa izin tertulis dari Binpoin.
                  </li>
                  <li>
                    Mencoba mengakses endpoint internal, memanipulasi sesi autentikasi, membebani server secara tidak
                    wajar, atau mengganggu ketersediaan layanan bagi pengguna lain.
                  </li>
                  <li>
                    Menggunakan nama, logo, atau tampilan Simulasi SKD by Binpoin secara menyesatkan seolah-olah
                    terafiliasi dengan instansi pemerintah.
                  </li>
                </ul>
              </section>

              <section className="legal-section">
                <h2>4. Sangkalan Akademis &amp; Afiliasi</h2>
                <p>
                  Meski kami berupaya menyelaraskan bank soal, bobot penilaian TKP (skala 1 sampai 5), dan ambang batas
                  dengan ketentuan resmi terbaru (seperti KepmenPAN-RB Nomor 674 Tahun 2026), soal pada platform ini
                  adalah materi latihan dan bukan bocoran soal resmi negara.
                </p>
                <p>
                  Kelulusan pada simulasi ini tidak menjamin kelulusan pada seleksi CPNS resmi. Untuk informasi
                  pendaftaran, jadwal, dan regulasi mengikat, selalu rujuk portal resmi{' '}
                  <a href="https://sscasn.bkn.go.id/" target="_blank" rel="noopener noreferrer">
                    SSCASN BKN
                  </a>{' '}
                  dan{' '}
                  <a href="https://cat.bkn.go.id/" target="_blank" rel="noopener noreferrer">
                    CAT BKN
                  </a>
                  .
                </p>
              </section>

              <section className="legal-section">
                <h2>5. Hak Kekayaan Intelektual</h2>
                <p>
                  Desain antarmuka, kode aplikasi, kompilasi modul materi, pembahasan soal, ilustrasi figural SVG, serta
                  identitas merek Binpoin merupakan milik pengelola Binpoin atau digunakan sesuai lisensi yang berlaku.
                  Pengutipan peraturan perundang-undangan dan dokumen publik tetap menjadi milik publik sesuai hukum yang
                  berlaku.
                </p>
              </section>

              <section className="legal-section">
                <h2>6. Ketersediaan Layanan &amp; Batasan Tanggung Jawab</h2>
                <p>
                  Layanan disediakan dalam kondisi &ldquo;sebagaimana adanya&rdquo; (<em>as is</em>) dan
                  &ldquo;sebagaimana tersedia&rdquo; (<em>as available</em>). Kami dapat melakukan pemeliharaan berkala,
                  pembaruan bank soal, atau perubahan fitur sewaktu-waktu tanpa pemberitahuan sebelumnya.
                </p>
                <p>
                  Sejauh diizinkan oleh hukum yang berlaku, Binpoin tidak bertanggung jawab atas kerugian tidak langsung,
                  kehilangan progres yang tersimpan di penyimpanan lokal browser perangkat Anda, atau gangguan koneksi
                  jaringan selama pengerjaan simulasi.
                </p>
              </section>

              <section className="legal-section">
                <h2>7. Privasi</h2>
                <p>
                  Pengelolaan data sesi, cookie, dan progres belajar Anda diatur secara rinci dalam{' '}
                  <Link href="/privacy">Kebijakan Privasi</Link> kami, yang menjadi bagian tidak terpisahkan dari Syarat
                  &amp; Ketentuan ini.
                </p>
              </section>

              <section className="legal-section">
                <h2>8. Perubahan Ketentuan &amp; Hukum yang Berlaku</h2>
                <p>
                  Kami dapat memperbarui Syarat &amp; Ketentuan ini dari waktu ke waktu. Penggunaan layanan secara
                  berkelanjutan setelah pembaruan dianggap sebagai persetujuan Anda terhadap ketentuan terbaru. Syarat
                  dan Ketentuan ini tunduk pada serta ditafsirkan berdasarkan hukum yang berlaku di Republik Indonesia.
                </p>
              </section>

              <section className="legal-section">
                <h2>9. Kontak</h2>
                <p>
                  Apabila Anda menemukan kekeliruan soal/materi atau memiliki pertanyaan mengenai ketentuan ini, silakan
                  hubungi kami melalui email{' '}
                  <a href="mailto:bintangdanuarta@outlook.com">bintangdanuarta@outlook.com</a> atau kunjungi{' '}
                  <a href="https://binpoin.my.id" target="_blank" rel="noopener noreferrer">
                    binpoin.my.id
                  </a>
                  .
                </p>
              </section>
            </div>

            <div className="legal-nav-cards">
              <Link href="/privacy" className="btn btn-secondary btn-sm">
                ← Baca Kebijakan Privasi
              </Link>
              <a href={APP_URL} className="btn btn-primary btn-sm">
                Buka Web App →
              </a>
            </div>
          </article>
        </div>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} Binpoin · Simulasi SKD adalah platform latihan mandiri, bukan situs resmi BKN.
          </span>
          <div className="footer-links">
            <Link href="/">Beranda</Link>
            <a href={APP_URL}>Web App</a>
            <Link href="/privacy">Kebijakan Privasi</Link>
            <Link href="/terms">Syarat &amp; Ketentuan</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
