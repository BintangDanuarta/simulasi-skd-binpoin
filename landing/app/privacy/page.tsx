import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ThemeToggle from '../components/ThemeToggle';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://127.0.0.1:8787';

export const metadata: Metadata = {
  title: 'Kebijakan Privasi — Simulasi SKD CPNS 2026 | Binpoin',
  description:
    'Kebijakan privasi Simulasi SKD CPNS 2026 by Binpoin mengenai pengelolaan data sesi tamu, Google Sign-In, penyimpanan lokal, dan riwayat latihan.',
};

export default function PrivacyPolicyPage() {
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
            <Link href="/privacy" aria-current="page">
              Kebijakan Privasi
            </Link>
            <Link href="/terms">Syarat &amp; Ketentuan</Link>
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
              <h1>Kebijakan Privasi</h1>
              <p className="legal-lead">
                Kebijakan ini menjelaskan bagaimana <strong>Simulasi SKD CPNS 2026 by Binpoin</strong> mengumpulkan,
                menggunakan, dan melindungi informasi saat Anda menggunakan situs beranda maupun web app latihan CAT SKD
                kami.
              </p>
              <div className="legal-meta">
                <span>Berlaku efektif: 15 Desember 2026</span>
                <span>Pengelola: Binpoin (binpoin.my.id)</span>
              </div>
            </header>

            <div className="legal-callout">
              <strong>Ringkasan singkat:</strong> Anda dapat berlatih tanpa membuat akun melalui mode Tamu. Kami hanya
              menyimpan data minimal yang dibutuhkan agar sesi latihan, progres materi, dan riwayat nilai Anda berfungsi.
              Kami tidak menayangkan iklan pihak ketiga dan tidak menjual data pribadi Anda.
            </div>

            <div className="legal-body">
              <section className="legal-section">
                <h2>1. Informasi yang Kami Kumpulkan</h2>
                <p>
                  Jenis data yang diproses bergantung pada cara Anda menggunakan Simulasi SKD by Binpoin:
                </p>
                <ul>
                  <li>
                    <strong>Mode Tamu (Guest):</strong> Anda tidak wajib mendaftar atau memberikan alamat email. Jika
                    Anda mengisi nama tampilan (opsional), nama tersebut hanya digunakan untuk menyapa dan menandai sesi
                    Anda di dalam aplikasi.
                  </li>
                  <li>
                    <strong>Masuk dengan Google (Opsional):</strong> Jika Anda memilih masuk menggunakan Google Sign-In,
                    kami menerima informasi profil dasar dari Google Identity Services berupa pengenal unik akun
                    (<code>sub</code>), nama tampilan, alamat email, dan tautan foto profil. Kami tidak mengakses kata
                    sandi Google, isi email, Google Drive, atau layanan Google Anda lainnya.
                  </li>
                  <li>
                    <strong>Data Latihan &amp; Simulasi:</strong> Jawaban sementara selama ujian aktif, penanda soal
                    ragu-ragu, waktu pengerjaan, skor TWK/TIU/TKP, status ambang batas, serta riwayat simulasi disimpan
                    agar Anda dapat meninjau pembahasan dan perkembangan skor.
                  </li>
                  <li>
                    <strong>Progres Materi &amp; Preferensi Lokal:</strong> Daftar modul materi selesai, kuis topik yang
                    sudah dikerjakan, dan pilihan tema terang/gelap disimpan langsung di browser Anda melalui{' '}
                    <code>localStorage</code>.
                  </li>
                  <li>
                    <strong>Log Teknis Server:</strong> Seperti layanan web pada umumnya, server dapat mencatat log
                    permintaan dasar (seperti waktu akses, jenis permintaan HTTP, dan status respons) semata-mata untuk
                    keamanan sistem dan pemecahan kendala teknis.
                  </li>
                </ul>
              </section>

              <section className="legal-section">
                <h2>2. Cookie &amp; Penyimpanan Browser</h2>
                <p>
                  Kami hanya menggunakan cookie fungsional dan penyimpanan lokal yang diperlukan untuk menjalankan
                  aplikasi, tanpa cookie periklanan atau pelacak lintas situs:
                </p>
                <div className="legal-table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Nama</th>
                        <th>Lokasi</th>
                        <th>Fungsi</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <code>skd_session</code>
                        </td>
                        <td>Cookie (HttpOnly)</td>
                        <td>Menjaga status sesi masuk Tamu atau Google selama maksimal 30 hari.</td>
                      </tr>
                      <tr>
                        <td>
                          <code>materiDone</code>, <code>kuisDone</code>
                        </td>
                        <td>localStorage</td>
                        <td>Menyimpan penanda modul materi dan kuis topik yang telah selesai di perangkat Anda.</td>
                      </tr>
                      <tr>
                        <td>
                          <code>fluentTheme</code>, <code>skd-landing-theme</code>
                        </td>
                        <td>localStorage</td>
                        <td>Mengingat pilihan tema terang atau gelap pada web app dan halaman beranda.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="legal-section">
                <h2>3. Cara Kami Menggunakan Informasi</h2>
                <p>Informasi yang terkumpul digunakan secara terbatas untuk:</p>
                <ul>
                  <li>Menyediakan sesi latihan fokus, simulasi CAT 110 soal ber-timer, dan evaluasi nilai SKD 2026.</li>
                  <li>Menampilkan riwayat pengerjaan, statistik progres, serta pembahasan per nomor soal.</li>
                  <li>Menjaga autentikasi sesi dan mencegah penyalahgunaan atau gangguan terhadap server.</li>
                  <li>Memperbaiki kualitas bank soal, materi pembelajaran, dan kestabilan antarmuka.</li>
                </ul>
              </section>

              <section className="legal-section">
                <h2>4. Berbagi Data &amp; Layanan Pihak Ketiga</h2>
                <p>
                  Kami tidak menjual, menyewakan, atau memperdagangkan data pribadi pengguna kepada pihak mana pun.
                  Integrasi pihak ketiga pada layanan ini terbatas pada:
                </p>
                <ul>
                  <li>
                    <strong>Google Identity Services:</strong> Hanya aktif apabila Anda memilih tombol masuk dengan
                    Google. Penggunaan akun Google tunduk pada kebijakan privasi Google.
                  </li>
                  <li>
                    <strong>Tautan Referensi Eksternal:</strong> Halaman beranda maupun materi dapat memuat tautan ke
                    situs resmi seperti BKN, SSCASN, atau referensi pembelajaran (misalnya video edukasi). Situs eksternal
                    memiliki kebijakan privasi masing-masing di luar kendali Binpoin.
                  </li>
                </ul>
              </section>

              <section className="legal-section">
                <h2>5. Penyimpanan, Keamanan, dan Retensi Data</h2>
                <p>
                  Cookie sesi dilindungi atribut <code>HttpOnly</code> dan <code>SameSite=Lax</code> untuk mengurangi
                  risiko akses tidak sah dari skrip sisi klien. Data sesi dipertahankan hingga Anda keluar (logout) atau
                  masa berlaku sesi berakhir. Data progres yang tersimpan di <code>localStorage</code> sepenuhnya berada
                  pada perangkat browser Anda dan dapat dihapus kapan saja melalui pengaturan browser.
                </p>
              </section>

              <section className="legal-section">
                <h2>6. Hak dan Kontrol Anda</h2>
                <ul>
                  <li>
                    <strong>Mengakhiri Sesi:</strong> Anda dapat menekan tombol Keluar (Logout) di dalam web app kapan
                    saja untuk menghapus token sesi dari server dan cookie dari browser.
                  </li>
                  <li>
                    <strong>Menghapus Data Lokal:</strong> Anda dapat menghapus data situs (<em>Clear Site Data</em>) di
                    pengaturan browser untuk mengatur ulang progres materi, kuis, dan preferensi tema.
                  </li>
                  <li>
                    <strong>Permintaan Penghapusan Data:</strong> Jika Anda ingin meminta penghapusan data sesi akun
                    Google atau memiliki pertanyaan terkait privasi, silakan hubungi kami melalui kontak di bawah.
                  </li>
                </ul>
              </section>

              <section className="legal-section">
                <h2>7. Perubahan Kebijakan Privasi</h2>
                <p>
                  Kami dapat memperbarui Kebijakan Privasi ini sewaktu-waktu seiring penambahan fitur baru atau
                  penyesuaian regulasi. Tanggal pembaruan terakhir akan selalu ditampilkan di bagian atas halaman ini.
                </p>
              </section>

              <section className="legal-section">
                <h2>8. Kontak Pengelola</h2>
                <p>
                  Jika Anda memiliki pertanyaan, masukan, atau permintaan terkait privasi data pada Simulasi SKD by
                  Binpoin, silakan hubungi kami melalui email{' '}
                  <a href="mailto:bintangdanuarta@outlook.com">bintangdanuarta@outlook.com</a> atau kunjungi{' '}
                  <a href="https://binpoin.my.id" target="_blank" rel="noopener noreferrer">
                    binpoin.my.id
                  </a>
                  .
                </p>
              </section>
            </div>

            <div className="legal-nav-cards">
              <Link href="/terms" className="btn btn-secondary btn-sm">
                Baca Syarat &amp; Ketentuan →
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
