'use client';

import { useState } from 'react';

interface SampleQuestion {
  id: string;
  kat: 'TWK' | 'TIU' | 'TKP';
  sub: string;
  prompt: string;
  options: string[];
  correctIdx: number;
  scores?: number[];
  explanation: string;
}

const SAMPLES: SampleQuestion[] = [
  {
    id: 'twk',
    kat: 'TWK',
    sub: 'Integritas',
    prompt:
      'Saat bertugas melayani perizinan, seorang pemohon menawarkan bingkisan sebagai ucapan terima kasih atas proses yang cepat. Sikap yang paling mencerminkan integritas ASN adalah...',
    options: [
      'Menerima bingkisan agar pemohon tidak tersinggung lalu membagikannya ke rekan kerja',
      'Menolak secara santun dan menjelaskan bahwa pelayanan merupakan kewajiban ASN tanpa imbalan',
      'Menyuruh pemohon menitipkannya kepada petugas keamanan di luar kantor',
      'Menerima sementara dan melaporkannya bila ada pemeriksaan atasan',
    ],
    correctIdx: 1,
    explanation:
      'ASN wajib menolak gratifikasi yang berhubungan dengan jabatan secara santun dan tegas, karena pelayanan prima adalah tugas pokok yang sudah dibiayai negara.',
  },
  {
    id: 'tiu',
    kat: 'TIU',
    sub: 'Penalaran Induktif',
    prompt:
      'Selama 4 bulan terakhir, unit layanan A yang menerapkan antrean daring mengalami penurunan waktu tunggu dari 42 menit menjadi 14 menit. Unit B dan C dengan langkah serupa juga mencatat penurunan di atas 50%. Simpulan induktif yang paling tepat adalah...',
    options: [
      'Semua unit layanan publik di Indonesia pasti gagal tanpa antrean daring',
      'Penerapan sistem antrean daring cenderung efektif memangkas waktu tunggu layanan',
      'Waktu tunggu unit A turun semata-mata karena jumlah pemohon berkurang drastis',
      'Antrean daring menghapus seluruh kebutuhan loket tatap muka',
    ],
    correctIdx: 1,
    explanation:
      'Penalaran induktif menarik generalisasi proporsional dari beberapa observasi empiris. Kata "cenderung efektif" tepat tanpa melompat ke klaim mutlak.',
  },
  {
    id: 'tkp',
    kat: 'TKP',
    sub: 'Pelayanan Publik',
    prompt:
      'Lima menit sebelum jam loket tutup, seorang lansia datang dengan berkas yang kurang satu lembar fotokopi KTP. Tindakan terbaik Anda adalah...',
    options: [
      'Meminta beliau pulang dan kembali besok pagi karena jam layanan hampir berakhir',
      'Membantu memfotokopikan KTP atau mengarahkan solusi tercepat agar berkas tetap bisa diproses hari itu',
      'Menerima berkas tanpa KTP walaupun melanggar prosedur verifikasi',
      'Menyerahkan penanganan sepenuhnya kepada rekan kerja yang sedang sibuk',
    ],
    correctIdx: 1,
    scores: [2, 5, 1, 3],
    explanation:
      'Opsi B bernilai 5 poin karena memadukan empati terhadap kelompok rentan, kecepatan layanan, dan tetap patuh pada prosedur verifikasi.',
  },
];

export default function MiniTryout({ appUrl }: { appUrl: string }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  const q = SAMPLES[idx];
  const isTkp = q.kat === 'TKP' && Array.isArray(q.scores);
  const pickedScore = isTkp && picked != null && q.scores ? q.scores[picked] : null;
  const isRight = picked === q.correctIdx;

  const selectQuestion = (nextIdx: number) => {
    setIdx(nextIdx);
    setPicked(null);
  };

  return (
    <div className="try-card" aria-label="Contoh interaktif soal SKD 2026">
      <div className="try-header">
        <div className="try-tabs" role="tablist" aria-label="Pilih contoh subtes">
          {SAMPLES.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={i === idx}
              className={`try-tab${i === idx ? ' is-active' : ''}`}
              onClick={() => selectQuestion(i)}
            >
              {item.kat}
            </button>
          ))}
        </div>
        <span className="try-meta">{q.sub}</span>
      </div>

      <p className="try-prompt">{q.prompt}</p>

      <div className="try-options" role="radiogroup" aria-label={`Pilihan contoh soal ${q.kat}`}>
        {q.options.map((opt, oi) => {
          const letter = String.fromCharCode(65 + oi);
          let cls = 'try-opt';
          if (picked != null) {
            if (oi === q.correctIdx) cls += ' is-correct';
            else if (oi === picked) cls += ' is-wrong';
          }
          const score = picked != null && isTkp && q.scores ? q.scores[oi] : null;
          return (
            <button
              key={oi}
              type="button"
              role="radio"
              aria-checked={picked === oi}
              className={cls}
              onClick={() => setPicked(oi)}
            >
              <span className="try-letter">{letter}</span>
              <span className="try-opt-text">{opt}</span>
              {score != null && <span className="try-score">{score} pt</span>}
            </button>
          );
        })}
      </div>

      {picked != null ? (
        <div className="try-feedback" role="status">
          <div className={`try-feedback-head ${isRight || (pickedScore != null && pickedScore >= 4) ? 'ok' : 'err'}`}>
            {isTkp
              ? `Skor Anda: ${pickedScore}/5 · Opsi terbaik ${String.fromCharCode(65 + q.correctIdx)}`
              : isRight
                ? 'Jawaban tepat (+5 poin)'
                : `Belum tepat · Kunci jawaban ${String.fromCharCode(65 + q.correctIdx)}`}
          </div>
          <p>{q.explanation}</p>
        </div>
      ) : (
        <div className="try-hint">
          <span>Klik salah satu opsi untuk mencoba umpan balik instan.</span>
          <a href={appUrl} className="try-open-link">
            Buka 1.319 soal →
          </a>
        </div>
      )}
    </div>
  );
}
