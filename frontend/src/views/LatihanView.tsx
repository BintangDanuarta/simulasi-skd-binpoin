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
  Checkbox,
  Divider,
  Field,
  MessageBar,
  MessageBarBody,
  ProgressBar,
  Subtitle1,
  Subtitle2,
  Tab,
  TabList,
  Title2,
  Toolbar,
  ToolbarButton,
  makeStyles,
  mergeClasses,
  shorthands,
  tokens,
} from '@fluentui/react-components';
import { ArrowClockwise20Regular, Play20Filled } from '@fluentui/react-icons';
import { api } from '../api';
import type { MetaResponse, Soal } from '../types';

const useStyles = makeStyles({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalL,
    minWidth: 0,
  },
  header: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  configCard: {
    padding: '22px 24px',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.shadow2,
    '@media (max-width: 768px)': {
      padding: '18px 16px',
    },
  },
  stack: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalM,
  },
  topBarRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: tokens.spacingHorizontalM,
  },
  subGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '8px',
  },
  subItem: {
    padding: '6px 12px',
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorNeutralBackground2,
    ...shorthands.border('1px', 'solid', tokens.colorNeutralStroke2),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
  },
  subCount: {
    fontSize: '12px',
    color: tokens.colorNeutralForeground3,
    fontVariantNumeric: 'tabular-nums',
  },
  countRow: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '8px',
  },
  qCard: {
    padding: '22px 26px',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.shadow2,
    '@media (max-width: 768px)': {
      padding: '18px 16px',
    },
  },
  optBtn: {
    display: 'flex',
    width: '100%',
    minHeight: '48px',
    alignItems: 'flex-start',
    gap: '12px',
    textAlign: 'left',
    padding: '12px 14px',
    borderRadius: tokens.borderRadiusLarge,
    backgroundColor: tokens.colorNeutralBackground1,
    color: tokens.colorNeutralForeground1,
    ...shorthands.border('1px', 'solid', tokens.colorNeutralStroke1),
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontSize: '14.5px',
    lineHeight: '1.55',
    transitionProperty: 'background-color, border-color',
    transitionDuration: '140ms',
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
      ...shorthands.borderColor(tokens.colorBrandStroke1),
    },
  },
  optKey: {
    width: '26px',
    height: '26px',
    borderRadius: '7px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12.5px',
    fontWeight: tokens.fontWeightSemibold,
    backgroundColor: tokens.colorNeutralBackground2,
    color: tokens.colorNeutralForeground2,
    flexShrink: 0,
  },
  optFigGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(105px, 1fr))',
    gap: '10px',
  },
  optFigBtn: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '12px 8px',
  },
  optBenar: {
    backgroundColor: tokens.colorPaletteGreenBackground1,
    ...shorthands.border('1.5px', 'solid', tokens.colorPaletteGreenBorder1),
  },
  optSalah: {
    backgroundColor: tokens.colorPaletteRedBackground1,
    ...shorthands.border('1.5px', 'solid', tokens.colorPaletteRedBorder1),
  },
  pointText: {
    fontSize: '12px',
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground2,
    fontVariantNumeric: 'tabular-nums',
    whiteSpace: 'nowrap',
    marginLeft: 'auto',
    paddingTop: '3px',
  },
  feedbackPanel: {
    padding: '14px 16px',
    borderRadius: tokens.borderRadiusLarge,
    backgroundColor: tokens.colorNeutralBackground2,
    ...shorthands.border('1px', 'solid', tokens.colorNeutralStroke2),
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
});

const COUNTS = [5, 10, 15, 25, 40];

interface LatihanViewProps {
  meta: MetaResponse | null;
}

export const LatihanView: React.FC<LatihanViewProps> = ({ meta }) => {
  const styles = useStyles();
  const [kat, setKat] = React.useState<'TWK' | 'TIU' | 'TKP'>('TIU');
  const [selectedSubs, setSelectedSubs] = React.useState<string[]>([]);
  const [jumlah, setJumlah] = React.useState<number>(10);
  const [soal, setSoal] = React.useState<Soal[] | null>(null);
  const [answers, setAnswers] = React.useState<Record<number, number>>({});
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const availableSubs = React.useMemo(() => meta?.subs[kat] ?? [], [meta, kat]);

  React.useEffect(() => {
    setSelectedSubs(availableSubs.map(([name]) => name));
  }, [availableSubs]);

  const toggleSub = (name: string) => {
    setSelectedSubs((prev) =>
      prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name],
    );
  };

  const startPractice = async () => {
    setError(null);
    setLoading(true);
    try {
      const res = await api.startLatihan(kat, selectedSubs, jumlah);
      setSoal(res.soal);
      setAnswers({});
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal memulai latihan mandiri.');
    } finally {
      setLoading(false);
    }
  };

  const answeredCount = soal ? soal.filter((_, i) => answers[i] != null).length : 0;
  const totalScore = soal
    ? soal.reduce((acc, q, i) => {
        const picked = answers[i];
        if (picked == null) return acc;
        if (q.kat === 'TKP' && Array.isArray(q.skor_pilihan)) {
          return acc + (q.skor_pilihan[picked] ?? 1);
        }
        return acc + (picked === q.kunci ? 5 : 0);
      }, 0)
    : 0;

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <Title2 as="h1" block>
          Latihan Fokus Per Sub-Materi
        </Title2>
        <Body2 block style={{ color: tokens.colorNeutralForeground2 }}>
          Latih topik tertentu tanpa timer dengan kunci jawaban dan pembahasan instan di setiap nomor.
        </Body2>
      </div>

      {error && (
        <MessageBar intent="error">
          <MessageBarBody>{error}</MessageBarBody>
        </MessageBar>
      )}

      {!soal ? (
        <Card className={styles.configCard}>
          <div className={styles.stack}>
            <div className={styles.topBarRow}>
              <TabList
                selectedValue={kat}
                onTabSelect={(_, d) => setKat(d.value as 'TWK' | 'TIU' | 'TKP')}
              >
                <Tab value="TWK">TWK</Tab>
                <Tab value="TIU">TIU</Tab>
                <Tab value="TKP">TKP</Tab>
              </TabList>
              <Toolbar size="small">
                <ToolbarButton onClick={() => setSelectedSubs(availableSubs.map(([n]) => n))}>
                  Pilih semua
                </ToolbarButton>
                <ToolbarButton onClick={() => setSelectedSubs([])}>Kosongkan</ToolbarButton>
              </Toolbar>
            </div>

            <Divider />

            <Subtitle2 block>Sub-Materi ({selectedSubs.length} dipilih)</Subtitle2>
            <div className={styles.subGrid}>
              {availableSubs.map(([name, count]) => (
                <div key={name} className={styles.subItem}>
                  <Checkbox
                    label={name}
                    checked={selectedSubs.includes(name)}
                    onChange={() => toggleSub(name)}
                  />
                  <span className={styles.subCount}>{count}</span>
                </div>
              ))}
            </div>

            <Divider />

            <div className={styles.countRow}>
              <Subtitle2 style={{ marginRight: '8px' }}>Jumlah soal</Subtitle2>
              {COUNTS.map((n) => (
                <Button
                  key={n}
                  size="small"
                  appearance={jumlah === n ? 'primary' : 'outline'}
                  onClick={() => setJumlah(n)}
                >
                  {n}
                </Button>
              ))}
            </div>

            <div style={{ display: 'flex' }}>
              <Button
                appearance="primary"
                size="large"
                icon={<Play20Filled />}
                disabled={loading || selectedSubs.length === 0}
                onClick={startPractice}
                style={{ width: '100%', maxWidth: '360px' }}
              >
                {loading ? 'Menyiapkan soal...' : `Mulai Latihan ${kat} (${jumlah} soal)`}
              </Button>
            </div>
          </div>
        </Card>
      ) : (
        <>
          <Card className={styles.configCard}>
            <div className={styles.stack}>
              <CardHeader
                header={<Subtitle1 block>Latihan {kat}</Subtitle1>}
                description={
                  <Caption1 block style={{ color: tokens.colorNeutralForeground2 }}>
                    Terjawab {answeredCount} dari {soal.length} · Skor sementara {totalScore} / {soal.length * 5}
                  </Caption1>
                }
                action={
                  <Toolbar size="small">
                    <ToolbarButton icon={<ArrowClockwise20Regular />} onClick={startPractice}>
                      Acak baru
                    </ToolbarButton>
                    <ToolbarButton onClick={() => setSoal(null)}>Ganti topik</ToolbarButton>
                  </Toolbar>
                }
              />
              <Field>
                <ProgressBar value={soal.length ? answeredCount / soal.length : 0} thickness="medium" />
              </Field>
            </div>
          </Card>

          {soal.map((q, qi) => {
            const picked = answers[qi];
            const showFb = picked != null;
            const isTkp = q.kat === 'TKP' && Array.isArray(q.skor_pilihan);
            const isFig = Array.isArray(q.opsi_svg) && q.opsi_svg.length === q.pilihan.length;
            const poinPicked = isTkp && picked != null && q.skor_pilihan ? q.skor_pilihan[picked] : 0;
            const isCorrect = picked === q.kunci;

            return (
              <Card key={q.id} className={styles.qCard}>
                <div className={styles.stack}>
                  <CardHeader
                    header={<Body1Strong block>Soal {qi + 1}</Body1Strong>}
                    description={
                      <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
                        {q.kat} · {q.sub}
                      </Caption1>
                    }
                    action={
                      showFb ? (
                        <Caption1Strong
                          style={{
                            color: isTkp
                              ? poinPicked >= 4
                                ? tokens.colorPaletteGreenForeground1
                                : tokens.colorPaletteMarigoldForeground1
                              : isCorrect
                                ? tokens.colorPaletteGreenForeground1
                                : tokens.colorPaletteRedForeground1,
                          }}
                        >
                          {isTkp
                            ? `Poin ${poinPicked}/5`
                            : isCorrect
                              ? 'Benar (+5)'
                              : `Kunci ${String.fromCharCode(65 + q.kunci)}`}
                        </Caption1Strong>
                      ) : undefined
                    }
                  />

                  <Divider />

                  <Body1 block style={{ whiteSpace: 'pre-wrap', fontSize: '15.5px', lineHeight: '1.68', maxWidth: '70ch' }}>
                    {q.teks}
                  </Body1>

                  {q.svg && (
                    <div className="soal-visual-box" dangerouslySetInnerHTML={{ __html: q.svg }} />
                  )}

                  <div
                    className={isFig ? styles.optFigGrid : undefined}
                    style={!isFig ? { display: 'flex', flexDirection: 'column', gap: '8px' } : undefined}
                  >
                    {q.pilihan.map((opt, oi) => {
                      let cls = '';
                      if (showFb) {
                        if (oi === q.kunci) cls = styles.optBenar;
                        else if (oi === picked) cls = isTkp && poinPicked >= 4 ? styles.optBenar : styles.optSalah;
                      }
                      const poin = showFb && isTkp && q.skor_pilihan ? q.skor_pilihan[oi] : null;
                      return (
                        <button
                          key={oi}
                          type="button"
                          className={mergeClasses(styles.optBtn, isFig && styles.optFigBtn, cls)}
                          onClick={() => setAnswers((prev) => ({ ...prev, [qi]: oi }))}
                        >
                          <span className={styles.optKey}>{String.fromCharCode(65 + oi)}</span>
                          {isFig && q.opsi_svg ? (
                            <span
                              className="opsi-svg-tile"
                              dangerouslySetInnerHTML={{ __html: q.opsi_svg[oi] }}
                            />
                          ) : (
                            <span style={{ flex: 1, paddingTop: '2px' }}>{opt}</span>
                          )}
                          {poin != null && <span className={styles.pointText}>{poin} poin</span>}
                        </button>
                      );
                    })}
                  </div>

                  {showFb && q.pembahasan && (
                    <div className={styles.feedbackPanel}>
                      <Caption1Strong block style={{ color: tokens.colorNeutralForeground2 }}>
                        Pembahasan
                      </Caption1Strong>
                      <Body1 block style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
                        {q.pembahasan}
                      </Body1>
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </>
      )}
    </div>
  );
};
