import React from 'react';
import {
  Body1,
  Body1Strong,
  Body2,
  Button,
  Caption1,
  Caption1Strong,
  Card,
  CardFooter,
  CardHeader,
  Divider,
  Field,
  Menu,
  MenuItem,
  MenuList,
  MenuPopover,
  MenuTrigger,
  MessageBar,
  MessageBarActions,
  MessageBarBody,
  MessageBarTitle,
  ProgressBar,
  Skeleton,
  SkeletonItem,
  SplitButton,
  Subtitle2,
  Title2,
  Title3,
  makeStyles,
  shorthands,
  tokens,
} from '@fluentui/react-components';
import type { MenuButtonProps } from '@fluentui/react-components';
import {
  ArrowRight20Regular,
  BookOpen20Regular,
  CheckmarkCircle20Filled,
  Circle20Regular,
  Play20Filled,
  TargetArrow20Regular,
} from '@fluentui/react-icons';
import { fmtWaktu } from '../api';
import { getKuisDone, getMateriDone } from '../storage';
import type { AuthUser, HasilUjian, MetaResponse, UjianInfo, ViewName } from '../types';

const PG = { TWK: 65, TIU: 80, TKP: 166 } as const;
const MAX_SCORE = { TWK: 150, TIU: 175, TKP: 225 } as const;

const useStyles = makeStyles({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalXL,
    minWidth: 0,
  },
  welcomeCard: {
    padding: '24px 26px',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.shadow4,
    '@media (max-width: 768px)': {
      padding: '18px 16px',
    },
  },
  welcomeInner: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: tokens.spacingHorizontalXL,
    width: '100%',
  },
  welcomeCopy: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    minWidth: 0,
  },
  ctaRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: tokens.spacingHorizontalS,
    '@media (max-width: 560px)': {
      display: 'grid',
      gridTemplateColumns: '1fr',
      width: '100%',
    },
  },
  splitBtn: {
    '@media (max-width: 560px)': {
      width: '100%',
      display: 'flex',
    },
  },
  twoCol: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 1fr)',
    gap: tokens.spacingHorizontalL,
    alignItems: 'start',
    '@media (max-width: 900px)': {
      gridTemplateColumns: '1fr',
    },
  },
  panelCard: {
    padding: '22px 24px',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.shadow2,
    minWidth: 0,
    '@media (max-width: 768px)': {
      padding: '18px 16px',
    },
  },
  stack: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalM,
  },
  kpiStrip: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: '10px',
    padding: '12px 14px',
    borderRadius: tokens.borderRadiusLarge,
    backgroundColor: tokens.colorNeutralBackground2,
    ...shorthands.border('1px', 'solid', tokens.colorNeutralStroke2),
  },
  kpiCell: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    minWidth: 0,
  },
  kpiNum: {
    fontSize: '22px',
    fontWeight: tokens.fontWeightBold,
    fontVariantNumeric: 'tabular-nums',
    lineHeight: '1.15',
    color: tokens.colorNeutralForeground1,
  },
  recommendationBox: {
    padding: '12px 14px',
    borderRadius: tokens.borderRadiusLarge,
    backgroundColor: tokens.colorBrandBackground2,
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  lessonQueue: {
    display: 'flex',
    flexDirection: 'column',
    borderRadius: tokens.borderRadiusLarge,
    overflow: 'hidden',
    ...shorthands.border('1px', 'solid', tokens.colorNeutralStroke2),
    backgroundColor: tokens.colorNeutralBackground1,
  },
  lessonRow: {
    width: '100%',
    minHeight: '54px',
    display: 'grid',
    gridTemplateColumns: '22px minmax(0, 1fr) auto',
    alignItems: 'center',
    gap: '12px',
    padding: '11px 14px',
    textAlign: 'left',
    border: 'none',
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    backgroundColor: 'transparent',
    color: tokens.colorNeutralForeground1,
    cursor: 'pointer',
    fontFamily: 'inherit',
    ':last-child': {
      borderBottom: 'none',
    },
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  quickGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: tokens.spacingHorizontalM,
    '@media (max-width: 720px)': {
      gridTemplateColumns: '1fr',
      gap: tokens.spacingVerticalS,
    },
  },
  quickCard: {
    padding: '16px 18px',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.shadow2,
  },
  recentList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  recentRow: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    padding: '12px 14px',
    borderRadius: tokens.borderRadiusLarge,
    backgroundColor: tokens.colorNeutralBackground2,
    ...shorthands.border('1px', 'solid', tokens.colorNeutralStroke2),
    cursor: 'pointer',
    fontFamily: 'inherit',
    textAlign: 'left',
    color: tokens.colorNeutralForeground1,
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  tabular: {
    fontVariantNumeric: 'tabular-nums',
  },
});

interface HomeViewProps {
  user: AuthUser;
  meta: MetaResponse | null;
  riwayat: HasilUjian[];
  loading: boolean;
  error: string | null;
  activeSession: UjianInfo | null;
  onRetry: () => void;
  onStartExam: (mode: string) => void;
  onResumeExam: () => void;
  onNavigate: (view: ViewName) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenResult: (hasil: HasilUjian) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  user,
  meta,
  riwayat,
  loading,
  error,
  activeSession,
  onRetry,
  onStartExam,
  onResumeExam,
  onNavigate,
  onOpenLesson,
  onOpenResult,
}) => {
  const styles = useStyles();

  if (loading && !meta) {
    return (
      <Skeleton aria-label="Memuat ruang belajar" className={styles.root}>
        <Card className={styles.welcomeCard}>
          <SkeletonItem size={24} style={{ width: '42%', marginBottom: '10px' }} />
          <SkeletonItem size={14} style={{ width: '68%' }} />
        </Card>
        <div className={styles.twoCol}>
          <Card className={styles.panelCard}>
            <SkeletonItem size={20} style={{ width: '50%', marginBottom: '12px' }} />
            <SkeletonItem size={48} style={{ width: '100%' }} />
          </Card>
          <Card className={styles.panelCard}>
            <SkeletonItem size={20} style={{ width: '50%', marginBottom: '12px' }} />
            <SkeletonItem size={48} style={{ width: '100%' }} />
          </Card>
        </div>
      </Skeleton>
    );
  }

  if (error && !meta) {
    return (
      <MessageBar intent="error">
        <MessageBarBody>
          <MessageBarTitle>Ruang belajar belum dapat dimuat</MessageBarTitle>
          {error}
        </MessageBarBody>
        <MessageBarActions>
          <Button appearance="primary" size="small" onClick={onRetry}>
            Coba muat ulang
          </Button>
        </MessageBarActions>
      </MessageBar>
    );
  }

  const allMateri = meta?.materi ?? [];
  const doneMateriMap = getMateriDone();
  const doneMateriCount = allMateri.filter((m) => doneMateriMap[m.id]).length;
  const doneKuisCount = Object.keys(getKuisDone()).length;
  const nextLessons = allMateri.filter((m) => !doneMateriMap[m.id]).slice(0, 3);

  // Compute personal readiness analytics from riwayat
  const skdRuns = riwayat.filter((r) => r.mode === 'SKD');
  const bestTotal = skdRuns.length > 0 ? Math.max(...skdRuns.map((r) => r.skor_total)) : riwayat.length > 0 ? Math.max(...riwayat.map((r) => r.skor_total)) : 0;
  const avgTotal =
    riwayat.length > 0
      ? Math.round(riwayat.reduce((acc, r) => acc + r.skor_total, 0) / riwayat.length)
      : 0;
  const passedCount = riwayat.filter((r) => r.lulus).length;

  const bestSub: Record<'TWK' | 'TIU' | 'TKP', number | null> = { TWK: null, TIU: null, TKP: null };
  for (const h of riwayat) {
    for (const b of h.bagian) {
      if (b.kat === 'TWK' || b.kat === 'TIU' || b.kat === 'TKP') {
        if (bestSub[b.kat] === null || b.skor > (bestSub[b.kat] as number)) {
          bestSub[b.kat] = b.skor;
        }
      }
    }
  }

  // Find weakest subtest vs passing grade for actionable recommendation
  let weakest: { kat: 'TWK' | 'TIU' | 'TKP'; gap: number } | null = null;
  for (const k of ['TWK', 'TIU', 'TKP'] as const) {
    const sc = bestSub[k];
    if (sc !== null && sc < PG[k]) {
      const gap = PG[k] - sc;
      if (!weakest || gap > weakest.gap) weakest = { kat: k, gap };
    }
  }

  const activeAnswered = activeSession ? Object.keys(activeSession.jawaban).length : 0;
  const activeSisa = activeSession
    ? Math.max(0, activeSession.deadline - Math.floor(Date.now() / 1000))
    : 0;

  return (
    <div className={styles.root}>
      {activeSession && (
        <MessageBar intent="warning" layout="multiline">
          <MessageBarBody>
            <MessageBarTitle>Simulasi {activeSession.mode} sedang berjalan</MessageBarTitle>
            Terjawab {activeAnswered} dari {activeSession.soal.length} soal, sisa waktu {fmtWaktu(activeSisa)}.
          </MessageBarBody>
          <MessageBarActions>
            <Button appearance="primary" size="small" onClick={onResumeExam}>
              Lanjutkan
            </Button>
          </MessageBarActions>
        </MessageBar>
      )}

      {/* Personal Action Header (no marketing repetition) */}
      <Card className={styles.welcomeCard}>
        <div className={styles.welcomeInner}>
          <div className={styles.welcomeCopy}>
            <Title2 as="h1" block>
              Halo, {user.name}
            </Title2>
            <Body2 block style={{ color: tokens.colorNeutralForeground2 }}>
              {riwayat.length > 0
                ? `${riwayat.length} sesi selesai · ${doneMateriCount}/${allMateri.length} modul dipelajari`
                : 'Mulai tryout diagnostik pertama atau lanjutkan modul belajar hari ini.'}
            </Body2>
          </div>

          <div className={styles.ctaRow}>
            <Menu positioning="below-end">
              <MenuTrigger disableButtonEnhancement>
                {(triggerProps: MenuButtonProps) => (
                  <SplitButton
                    className={styles.splitBtn}
                    appearance="primary"
                    size="large"
                    icon={<Play20Filled />}
                    menuButton={triggerProps}
                    primaryActionButton={{
                      style: { flex: 1 },
                      onClick: () => onStartExam('SKD'),
                    }}
                  >
                    Mulai Simulasi SKD
                  </SplitButton>
                )}
              </MenuTrigger>
              <MenuPopover>
                <MenuList>
                  <MenuItem onClick={() => onStartExam('SKD')}>SKD Penuh (110 soal · 100 menit)</MenuItem>
                  <MenuItem onClick={() => onStartExam('TWK')}>Tryout TWK (25 soal · 30 menit)</MenuItem>
                  <MenuItem onClick={() => onStartExam('TIU')}>Tryout TIU (25 soal · 30 menit)</MenuItem>
                  <MenuItem onClick={() => onStartExam('TKP')}>Tryout TKP (25 soal · 30 menit)</MenuItem>
                </MenuList>
              </MenuPopover>
            </Menu>

            <Button
              appearance="secondary"
              size="large"
              icon={<TargetArrow20Regular />}
              onClick={() => onNavigate('latihan')}
            >
              Latihan Fokus
            </Button>
          </div>
        </div>
      </Card>

      {/* Main Personal Workspace: Readiness Analytics + Continue Learning */}
      <div className={styles.twoCol}>
        <Card className={styles.panelCard}>
          <div className={styles.stack}>
            <CardHeader
              header={<Title3 as="h2" block>Kesiapan Passing Grade Anda</Title3>}
              description={
                <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
                  Perbandingan skor terbaik Anda terhadap ambang batas SKD 2026
                </Caption1>
              }
            />

            <div className={styles.kpiStrip}>
              <div className={styles.kpiCell}>
                <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
                  Skor Terbaik
                </Caption1>
                <span className={styles.kpiNum}>{riwayat.length ? bestTotal : '–'}</span>
              </div>
              <div className={styles.kpiCell}>
                <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
                  Rata-rata
                </Caption1>
                <span className={styles.kpiNum}>{riwayat.length ? avgTotal : '–'}</span>
              </div>
              <div className={styles.kpiCell}>
                <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
                  Lulus PG
                </Caption1>
                <span className={styles.kpiNum}>
                  {passedCount}/{riwayat.length}
                </span>
              </div>
            </div>

            {(['TWK', 'TIU', 'TKP'] as const).map((kat) => {
              const sc = bestSub[kat];
              const pg = PG[kat];
              const ratio = sc != null ? Math.min(1, sc / MAX_SCORE[kat]) : 0;
              const passed = sc != null && sc >= pg;
              return (
                <Field
                  key={kat}
                  label={`${kat} · Target PG ${pg}`}
                  validationState={sc === null ? 'none' : passed ? 'success' : 'error'}
                  validationMessage={
                    sc === null
                      ? 'Belum ada data skor'
                      : passed
                        ? `Skor terbaik ${sc} (Memenuhi PG)`
                        : `Skor terbaik ${sc} (Kurang ${pg - sc} poin dari PG)`
                  }
                >
                  <ProgressBar
                    value={ratio}
                    thickness="medium"
                    color={sc === null ? 'brand' : passed ? 'success' : 'error'}
                  />
                </Field>
              );
            })}

            <div className={styles.recommendationBox}>
              <Caption1Strong block style={{ color: tokens.colorBrandForeground1 }}>
                Rekomendasi Fokus Hari Ini
              </Caption1Strong>
              <Body2 block style={{ color: tokens.colorNeutralForeground1 }}>
                {weakest
                  ? `Prioritaskan latihan ${weakest.kat} untuk mengejar selisih ${weakest.gap} poin menuju ambang batas ${PG[weakest.kat]}.`
                  : riwayat.length > 0
                    ? 'Seluruh subtes terbaik Anda sudah melampaui ambang batas. Pertahankan konsistensi dengan simulasi penuh.'
                    : 'Kerjakan 1 sesi Simulasi SKD atau Tryout Subtes untuk memetakan kekuatan awal TWK, TIU, dan TKP Anda.'}
              </Body2>
            </div>
          </div>
        </Card>

        <Card className={styles.panelCard}>
          <div className={styles.stack}>
            <CardHeader
              header={<Title3 as="h2" block>Lanjutkan Belajar</Title3>}
              description={
                <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
                  {doneMateriCount} dari {allMateri.length} modul selesai · {doneKuisCount} kuis dikerjakan
                </Caption1>
              }
              action={
                <Button
                  appearance="subtle"
                  size="small"
                  icon={<BookOpen20Regular />}
                  onClick={() => onNavigate('materi')}
                >
                  Semua
                </Button>
              }
            />

            <ProgressBar
              value={allMateri.length ? doneMateriCount / allMateri.length : 0}
              thickness="medium"
              color={doneMateriCount === allMateri.length && allMateri.length > 0 ? 'success' : 'brand'}
            />

            {nextLessons.length === 0 ? (
              <Body2 block style={{ color: tokens.colorPaletteGreenForeground1 }}>
                Semua modul kurikulum 2026 sudah selesai dipelajari.
              </Body2>
            ) : (
              <div className={styles.lessonQueue}>
                {nextLessons.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={styles.lessonRow}
                    onClick={() => onOpenLesson(m.id)}
                  >
                    <Circle20Regular style={{ opacity: 0.55 }} />
                    <span style={{ minWidth: 0 }}>
                      <Body1Strong block>{m.judul}</Body1Strong>
                      <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
                        {m.kat} · {m.modul}
                      </Caption1>
                    </span>
                    <ArrowRight20Regular style={{ color: tokens.colorNeutralForeground3 }} />
                  </button>
                ))}
              </div>
            )}

            <Divider />

            <Subtitle2 block>Aktivitas Terakhir</Subtitle2>
            {riwayat.length === 0 ? (
              <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
                Belum ada riwayat ujian. Hasil tryout Anda akan muncul di sini.
              </Caption1>
            ) : (
              <div className={styles.recentList}>
                {riwayat.slice(0, 3).map((h, i) => (
                  <button
                    key={`${h.waktu}-${i}`}
                    type="button"
                    className={styles.recentRow}
                    onClick={() => onOpenResult(h)}
                  >
                    <span style={{ minWidth: 0 }}>
                      <Body1Strong block>Simulasi {h.mode}</Body1Strong>
                      <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
                        {h.waktu}
                      </Caption1>
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                      <Body1Strong className={styles.tabular}>{h.skor_total}</Body1Strong>
                      {h.lulus && (
                        <CheckmarkCircle20Filled primaryFill={tokens.colorPaletteGreenForeground1} />
                      )}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Quick Subtest Drills */}
      <div>
        <Subtitle2 block style={{ marginBottom: '12px' }}>
          Tryout Cepat Per Subtes (25 Soal · 30 Menit)
        </Subtitle2>
        <div className={styles.quickGrid}>
          {([
            {
              kat: 'TWK',
              title: 'Latih TWK',
              desc: 'Nasionalisme, Integritas, Bela Negara, Empat Konsensus, Bahasa Indonesia.',
            },
            {
              kat: 'TIU',
              title: 'Latih TIU',
              desc: 'Silogisme, Penalaran Induktif, Kuantitatif, Deret, dan Figural Matriks.',
            },
            {
              kat: 'TKP',
              title: 'Latih TKP',
              desc: 'Pelayanan Publik, Jejaring Kerja, TIK, Profesionalisme, dan Anti Radikalisme.',
            },
          ] as const).map((item) => (
            <Card key={item.kat} className={styles.quickCard}>
              <CardHeader header={<Body1Strong block>{item.title}</Body1Strong>} />
              <Body1 block style={{ fontSize: '13.5px', color: tokens.colorNeutralForeground2 }}>
                {item.desc}
              </Body1>
              <CardFooter>
                <Button
                  appearance="secondary"
                  size="small"
                  icon={<Play20Filled />}
                  onClick={() => onStartExam(item.kat)}
                >
                  Mulai {item.kat}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
