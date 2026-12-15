import React from 'react';
import {
  Body1,
  Body1Strong,
  Body2,
  Button,
  Caption1,
  Caption1Strong,
  Card,
  CardHeader,
  Divider,
  Field,
  ProgressBar,
  SearchBox,
  Tab,
  TabList,
  Title2,
  Title3,
  makeStyles,
  mergeClasses,
  shorthands,
  tokens,
} from '@fluentui/react-components';
import {
  CheckmarkCircle20Filled,
  DismissCircle20Filled,
  DocumentText20Regular,
  Home20Regular,
} from '@fluentui/react-icons';
import { fmtWaktu } from '../api';
import type { HasilUjian, ViewName } from '../types';

const useStyles = makeStyles({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalXL,
    minWidth: 0,
  },
  summaryCard: {
    padding: '24px 28px',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.shadow4,
    '@media (max-width: 768px)': {
      padding: '20px 18px',
    },
  },
  /* Explicit inner flex row so Fluent Card's default column direction never centers/stacks it weirdly */
  summaryInner: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: tokens.spacingHorizontalXL,
    width: '100%',
  },
  scoreBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    minWidth: 0,
  },
  statusRow: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    fontWeight: tokens.fontWeightSemibold,
  },
  bigScoreRow: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '10px',
    marginTop: '6px',
  },
  bigScore: {
    fontSize: '44px',
    fontWeight: tokens.fontWeightBold,
    lineHeight: '1.05',
    fontVariantNumeric: 'tabular-nums',
    color: tokens.colorNeutralForeground1,
  },
  actionRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: tokens.spacingHorizontalS,
    '@media (max-width: 640px)': {
      display: 'grid',
      gridTemplateColumns: '1fr',
      width: '100%',
      paddingTop: tokens.spacingVerticalM,
      borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
    },
  },
  sectionGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: tokens.spacingHorizontalM,
  },
  bagianCard: {
    padding: '20px 22px',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.shadow2,
  },
  bagianScore: {
    fontSize: '30px',
    fontWeight: tokens.fontWeightBold,
    fontVariantNumeric: 'tabular-nums',
    marginBottom: '6px',
  },
  reviewCard: {
    padding: '24px 28px',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.shadow2,
    '@media (max-width: 768px)': {
      padding: '18px 16px',
    },
  },
  reviewControls: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: tokens.spacingHorizontalM,
  },
  tabsScroll: {
    overflowX: 'auto',
    maxWidth: '100%',
  },
  reviewItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalM,
    paddingTop: tokens.spacingVerticalL,
    borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  reviewHead: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
  },
  qText: {
    fontSize: '15.5px',
    lineHeight: '1.65',
    whiteSpace: 'pre-wrap',
    maxWidth: '70ch',
  },
  optList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  optFigGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(112px, 1fr))',
    gap: '8px',
  },
  optRow: {
    padding: '10px 14px',
    borderRadius: tokens.borderRadiusLarge,
    backgroundColor: tokens.colorNeutralBackground2,
    ...shorthands.border('1px', 'solid', tokens.colorNeutralStroke2),
    fontSize: '14px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  optFigItem: {
    flexDirection: 'column',
    textAlign: 'center',
  },
  optKey: {
    backgroundColor: tokens.colorPaletteGreenBackground1,
    ...shorthands.border('1px', 'solid', tokens.colorPaletteGreenBorder1),
  },
  optWrong: {
    backgroundColor: tokens.colorPaletteRedBackground1,
    ...shorthands.border('1px', 'solid', tokens.colorPaletteRedBorder1),
  },
  pointText: {
    fontSize: '12px',
    fontWeight: tokens.fontWeightSemibold,
    fontVariantNumeric: 'tabular-nums',
    color: tokens.colorNeutralForeground2,
    whiteSpace: 'nowrap',
  },
  pembahasan: {
    padding: '14px 16px',
    borderRadius: tokens.borderRadiusLarge,
    backgroundColor: tokens.colorNeutralBackground2,
    ...shorthands.border('1px', 'solid', tokens.colorNeutralStroke2),
    fontSize: '14px',
    lineHeight: '1.62',
    whiteSpace: 'pre-wrap',
  },
});

interface ResultViewProps {
  hasil: HasilUjian;
  autoSubmitted: boolean;
  onNavigate: (view: ViewName) => void;
}

export const ResultView: React.FC<ResultViewProps> = ({ hasil, autoSubmitted, onNavigate }) => {
  const styles = useStyles();
  const [showReview, setShowReview] = React.useState(true);
  const [filter, setFilter] = React.useState<string>('ALL');
  const [query, setQuery] = React.useState('');

  const filteredDetail = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return hasil.detail.filter((d) => {
      if (filter === 'REVIEW') {
        if (d.kat === 'TKP' && d.skor >= 4) return false;
        if (d.kat !== 'TKP' && d.benar) return false;
      } else if (filter !== 'ALL' && d.kat !== filter) {
        return false;
      }
      if (!q) return true;
      return (
        d.sub.toLowerCase().includes(q) ||
        d.teks.toLowerCase().includes(q) ||
        String(d.no) === q
      );
    });
  }, [hasil.detail, filter, query]);

  const maxTotal = hasil.bagian.reduce((a, b) => a + b.jumlah * 5, 0);

  return (
    <div className={styles.root}>
      <Card className={styles.summaryCard}>
        <div className={styles.summaryInner}>
          <div className={styles.scoreBlock}>
            <div
              className={styles.statusRow}
              style={{
                color: hasil.lulus
                  ? tokens.colorPaletteGreenForeground1
                  : tokens.colorPaletteRedForeground1,
              }}
            >
              {hasil.lulus ? <CheckmarkCircle20Filled /> : <DismissCircle20Filled />}
              <span>{hasil.lulus ? 'Lulus ambang batas SKD' : 'Belum memenuhi ambang batas'}</span>
            </div>
            <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
              Simulasi {hasil.mode} · {hasil.waktu} · Durasi {fmtWaktu(hasil.durasi_pakai)}
              {autoSubmitted ? ' · Dikumpulkan otomatis' : ''}
            </Caption1>
            <div className={styles.bigScoreRow}>
              <span className={styles.bigScore}>{hasil.skor_total}</span>
              <Body2 style={{ color: tokens.colorNeutralForeground3 }}>
                / {maxTotal} skor maksimal
              </Body2>
            </div>
          </div>

          <div className={styles.actionRow}>
            <Button appearance="primary" icon={<Home20Regular />} onClick={() => onNavigate('home')}>
              Kembali ke Beranda
            </Button>
            <Button
              appearance="secondary"
              icon={<DocumentText20Regular />}
              onClick={() => setShowReview((v) => !v)}
            >
              {showReview ? 'Sembunyikan Pembahasan' : 'Lihat Pembahasan'}
            </Button>
          </div>
        </div>
      </Card>

      <div className={styles.sectionGrid}>
        {hasil.bagian.map((b) => {
          const maxScore = Math.max(1, b.jumlah * 5);
          const ratio = Math.min(1, b.skor / maxScore);
          const summaryMsg =
            b.kat === 'TKP'
              ? `Skor penuh (5 poin): ${b.benar}/${b.jumlah}${b.passing > 0 ? ` · PG ${b.passing}` : ''}`
              : `Benar: ${b.benar}/${b.jumlah}${b.passing > 0 ? ` · PG ${b.passing}` : ''}`;

          return (
            <Card key={b.kat} className={styles.bagianCard}>
              <CardHeader
                header={<Title3 block>{b.kat}</Title3>}
                action={
                  <Caption1Strong
                    style={{
                      color: b.lulus
                        ? tokens.colorPaletteGreenForeground1
                        : tokens.colorPaletteRedForeground1,
                    }}
                  >
                    {b.lulus ? 'Memenuhi PG' : 'Di bawah PG'}
                  </Caption1Strong>
                }
              />
              <div className={styles.bagianScore}>
                {b.skor}{' '}
                <Caption1 style={{ color: tokens.colorNeutralForeground3 }}>/ {maxScore}</Caption1>
              </div>
              <Field
                validationState={b.lulus ? 'success' : 'error'}
                validationMessage={summaryMsg}
              >
                <ProgressBar value={ratio} thickness="medium" color={b.lulus ? 'success' : 'error'} />
              </Field>
            </Card>
          );
        })}
      </div>

      {showReview && (
        <Card className={styles.reviewCard}>
          <CardHeader
            header={<Title2 as="h2" block style={{ fontSize: '20px' }}>Kunci Jawaban &amp; Pembahasan</Title2>}
            description={
              <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
                Menampilkan {filteredDetail.length} dari {hasil.detail.length} soal
              </Caption1>
            }
          />

          <div className={styles.reviewControls}>
            <div className={styles.tabsScroll}>
              <TabList
                selectedValue={filter}
                onTabSelect={(_, d) => setFilter(String(d.value))}
                size="small"
              >
                <Tab value="ALL">Semua</Tab>
                <Tab value="REVIEW">Perlu Evaluasi</Tab>
                {hasil.bagian.map((b) => (
                  <Tab key={b.kat} value={b.kat}>
                    {b.kat}
                  </Tab>
                ))}
              </TabList>
            </div>
            <SearchBox
              size="small"
              placeholder="Cari nomor atau sub-materi..."
              value={query}
              onChange={(_, d) => setQuery(d.value)}
            />
          </div>

          <Divider />

          {filteredDetail.length === 0 ? (
            <Body2 block style={{ color: tokens.colorNeutralForeground3, padding: '16px 0' }}>
              Tidak ada soal pada filter atau pencarian ini.
            </Body2>
          ) : (
            filteredDetail.map((d) => {
              const isTkp = d.kat === 'TKP' && Array.isArray(d.skor_pilihan);
              const isFig = Array.isArray(d.opsi_svg) && d.opsi_svg.length === d.pilihan.length;
              const jwLetter = d.jawaban != null ? String.fromCharCode(65 + d.jawaban) : 'Kosong';
              const keyLetter = String.fromCharCode(65 + d.kunci);
              const statusColor = isTkp
                ? d.skor >= 4
                  ? tokens.colorPaletteGreenForeground1
                  : tokens.colorPaletteMarigoldForeground1
                : d.benar
                  ? tokens.colorPaletteGreenForeground1
                  : tokens.colorPaletteRedForeground1;

              return (
                <article key={d.no} className={styles.reviewItem}>
                  <div className={styles.reviewHead}>
                    <Caption1 style={{ color: tokens.colorNeutralForeground3 }}>
                      <Body1Strong style={{ color: tokens.colorNeutralForeground1 }}>No. {d.no}</Body1Strong> ·{' '}
                      {d.kat} · {d.sub}
                    </Caption1>
                    <Caption1Strong style={{ color: statusColor }}>
                      {isTkp
                        ? `Skor ${d.skor}/5 · Jawaban ${jwLetter}`
                        : d.benar
                          ? `Benar (+5) · Jawaban ${jwLetter}`
                          : `Salah · Jawaban ${jwLetter} (Kunci ${keyLetter})`}
                    </Caption1Strong>
                  </div>

                  <div className={styles.qText}>{d.teks}</div>

                  {d.svg && (
                    <div className="soal-visual-box" dangerouslySetInnerHTML={{ __html: d.svg }} />
                  )}

                  <div className={isFig ? styles.optFigGrid : styles.optList}>
                    {d.pilihan.map((opt, idx) => {
                      const isKey = idx === d.kunci;
                      const isUser = idx === d.jawaban;
                      const showWrong = isUser && !isKey && (!isTkp || d.skor < 4);
                      const poin = isTkp && d.skor_pilihan ? d.skor_pilihan[idx] : null;
                      return (
                        <div
                          key={idx}
                          className={mergeClasses(
                            styles.optRow,
                            isFig && styles.optFigItem,
                            isKey && styles.optKey,
                            showWrong && styles.optWrong,
                          )}
                        >
                          <b>{String.fromCharCode(65 + idx)}.</b>
                          {isFig && d.opsi_svg ? (
                            <span
                              className="opsi-svg-tile"
                              dangerouslySetInnerHTML={{ __html: d.opsi_svg[idx] }}
                            />
                          ) : (
                            <span style={{ flex: 1 }}>{opt}</span>
                          )}
                          {poin != null && <span className={styles.pointText}>{poin} poin</span>}
                          {isKey && (
                            <CheckmarkCircle20Filled
                              primaryFill={tokens.colorPaletteGreenForeground1}
                              aria-label="Kunci jawaban"
                            />
                          )}
                          {showWrong && (
                            <DismissCircle20Filled
                              primaryFill={tokens.colorPaletteRedForeground1}
                              aria-label="Jawaban Anda"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {d.pembahasan && (
                    <div className={styles.pembahasan}>
                      <Caption1Strong block style={{ color: tokens.colorNeutralForeground2, marginBottom: '4px' }}>
                        Pembahasan
                      </Caption1Strong>
                      <Body1 block>{d.pembahasan}</Body1>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </Card>
      )}
    </div>
  );
};
