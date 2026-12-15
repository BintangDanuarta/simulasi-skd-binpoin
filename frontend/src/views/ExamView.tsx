import React from 'react';
import {
  Body1,
  Body1Strong,
  Body2,
  Button,
  Caption1,
  Card,
  CardFooter,
  CardHeader,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  Divider,
  DrawerBody,
  DrawerHeader,
  DrawerHeaderTitle,
  MessageBar,
  MessageBarBody,
  OverlayDrawer,
  ProgressBar,
  Subtitle2,
  ToggleButton,
  Toolbar,
  ToolbarButton,
  ToolbarDivider,
  Tooltip,
  makeStyles,
  mergeClasses,
  shorthands,
  tokens,
} from '@fluentui/react-components';
import {
  ArrowLeft20Regular,
  ArrowRight20Regular,
  Checkmark20Regular,
  Clock20Regular,
  Dismiss20Regular,
  Eraser20Regular,
  Flag20Filled,
  Flag20Regular,
  FullScreenMaximize20Regular,
  FullScreenMinimize20Regular,
  Grid20Regular,
} from '@fluentui/react-icons';
import { fmtWaktu } from '../api';
import type { UjianInfo } from '../types';

const useStyles = makeStyles({
  shell: {
    minHeight: '100vh',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: tokens.colorNeutralBackground2,
  },
  topBar: {
    position: 'sticky',
    top: 0,
    zIndex: 40,
    width: '100%',
    backgroundColor: tokens.colorNeutralBackground1,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  topBarInner: {
    maxWidth: '1160px',
    margin: '0 auto',
    padding: '8px 24px',
    minHeight: '56px',
    display: 'grid',
    gridTemplateColumns: 'auto minmax(80px, 1fr) auto',
    alignItems: 'center',
    gap: tokens.spacingHorizontalM,
    '@media (max-width: 768px)': {
      padding: '8px 12px',
      gap: tokens.spacingHorizontalS,
    },
    '@media (max-width: 560px)': {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
  },
  topCenterMobile: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: tokens.spacingHorizontalM,
    minWidth: 0,
  },
  topRightBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: '4px',
    flexShrink: 0,
  },
  topLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  progressWrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    maxWidth: '360px',
    width: '100%',
    justifySelf: 'center',
    '@media (max-width: 560px)': {
      display: 'none',
    },
  },
  progressLabel: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '12px',
    color: tokens.colorNeutralForeground3,
    fontVariantNumeric: 'tabular-nums',
  },
  timerGroup: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 10px',
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorNeutralBackground2,
    fontSize: '14px',
    fontWeight: tokens.fontWeightSemibold,
    fontVariantNumeric: 'tabular-nums',
    color: tokens.colorNeutralForeground1,
  },
  timerWarn: {
    backgroundColor: tokens.colorPaletteRedBackground1,
    color: tokens.colorPaletteRedForeground1,
  },
  mobileGridBtn: {
    display: 'none',
    '@media (max-width: 920px)': {
      display: 'inline-flex',
    },
  },
  desktopOnlyBtn: {
    '@media (max-width: 640px)': {
      display: 'none',
    },
  },
  workspace: {
    width: '100%',
    maxWidth: '1160px',
    margin: '0 auto',
    padding: '24px 24px 56px',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) 296px',
    gap: tokens.spacingHorizontalXL,
    alignItems: 'start',
    '@media (max-width: 920px)': {
      gridTemplateColumns: '1fr',
      padding: '16px 14px 40px',
      gap: tokens.spacingVerticalM,
    },
    '@media (max-width: 640px)': {
      paddingBottom: 'calc(88px + env(safe-area-inset-bottom, 0px))',
    },
  },
  questionCard: {
    padding: '24px 28px',
    minHeight: '440px',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.shadow2,
    '@media (max-width: 768px)': {
      padding: '18px 16px',
      minHeight: 'auto',
    },
  },
  questionStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalL,
    flex: 1,
  },
  questionText: {
    fontSize: '16px',
    lineHeight: '1.7',
    whiteSpace: 'pre-wrap',
    color: tokens.colorNeutralForeground1,
    maxWidth: '68ch',
  },
  optionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  optionsFiguralGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(108px, 1fr))',
    gap: '10px',
  },
  optionBtn: {
    display: 'flex',
    width: '100%',
    minHeight: '52px',
    alignItems: 'flex-start',
    gap: '14px',
    textAlign: 'left',
    padding: '13px 16px',
    borderRadius: tokens.borderRadiusLarge,
    backgroundColor: tokens.colorNeutralBackground1,
    color: tokens.colorNeutralForeground1,
    ...shorthands.border('1px', 'solid', tokens.colorNeutralStroke1),
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontSize: '15px',
    lineHeight: '1.55',
    transitionProperty: 'background-color, border-color, box-shadow',
    transitionDuration: '140ms',
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
      ...shorthands.borderColor(tokens.colorBrandStroke1),
    },
    ':focus-visible': {
      outlineStyle: 'solid',
      outlineWidth: '2px',
      outlineColor: tokens.colorStrokeFocus2,
      outlineOffset: '2px',
    },
  },
  optionFiguralBtn: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '12px',
    gap: '8px',
  },
  optionSelected: {
    backgroundColor: tokens.colorBrandBackground2,
    ...shorthands.border('1.5px', 'solid', tokens.colorBrandStroke1),
    boxShadow: `0 0 0 3px ${tokens.colorBrandBackground2}`,
  },
  optionKeyCap: {
    width: '28px',
    height: '28px',
    borderRadius: '8px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '13px',
    fontWeight: tokens.fontWeightSemibold,
    backgroundColor: tokens.colorNeutralBackground2,
    color: tokens.colorNeutralForeground2,
    ...shorthands.border('1px', 'solid', tokens.colorNeutralStroke2),
    flexShrink: 0,
    marginTop: '1px',
  },
  optionKeyCapSelected: {
    backgroundColor: tokens.colorBrandBackground,
    color: tokens.colorNeutralForegroundOnBrand,
    ...shorthands.border('1px', 'solid', tokens.colorBrandBackground),
  },
  desktopFooterWrap: {
    width: '100%',
    '@media (max-width: 640px)': {
      display: 'none',
    },
  },
  navFooterInner: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    width: '100%',
    paddingTop: '14px',
    borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  nextBtn: {
    marginLeft: 'auto',
  },
  /* Mobbin iOS/Android best practice: sticky thumb-zone bottom bar on mobile */
  mobileBottomBar: {
    display: 'none',
    '@media (max-width: 640px)': {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      position: 'fixed',
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 50,
      backgroundColor: tokens.colorNeutralBackground1,
      borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
      boxShadow: tokens.shadow8,
      paddingTop: '10px',
      paddingLeft: '14px',
      paddingRight: '14px',
      paddingBottom: 'max(12px, env(safe-area-inset-bottom, 0px))',
    },
  },
  mobileSquareBtn: {
    minWidth: '44px',
    width: '44px',
    height: '44px',
    padding: 0,
    flexShrink: 0,
  },
  mobilePrimaryBtn: {
    flex: 1,
    minWidth: 0,
    height: '44px',
  },
  desktopSidebar: {
    position: 'sticky',
    top: '76px',
    '@media (max-width: 920px)': {
      display: 'none',
    },
  },
  panelCard: {
    padding: '18px 20px',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.shadow2,
  },
  panelStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalM,
  },
  navGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: '6px',
    maxHeight: '340px',
    overflowY: 'auto',
    padding: '2px',
  },
  gridTile: {
    minHeight: '40px',
    borderRadius: '9px',
    ...shorthands.border('1px', 'solid', tokens.colorNeutralStroke2),
    backgroundColor: tokens.colorNeutralBackground1,
    color: tokens.colorNeutralForeground2,
    fontFamily: 'inherit',
    fontSize: '13px',
    fontWeight: tokens.fontWeightSemibold,
    fontVariantNumeric: 'tabular-nums',
    cursor: 'pointer',
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
    ':focus-visible': {
      outlineStyle: 'solid',
      outlineWidth: '2px',
      outlineColor: tokens.colorStrokeFocus2,
      outlineOffset: '1px',
    },
  },
  tileAnswered: {
    backgroundColor: tokens.colorBrandBackground,
    ...shorthands.border('1px', 'solid', tokens.colorBrandBackground),
    color: tokens.colorNeutralForegroundOnBrand,
    ':hover': {
      backgroundColor: tokens.colorBrandBackgroundHover,
    },
  },
  tileMarked: {
    backgroundColor: '#fef3c7',
    ...shorthands.border('1px', 'solid', '#d97706'),
    color: '#92400e',
    ':hover': {
      backgroundColor: '#fde68a',
    },
  },
  tileCurrent: {
    outlineStyle: 'solid',
    outlineWidth: '2px',
    outlineColor: tokens.colorNeutralForeground1,
    outlineOffset: '1px',
  },
  legend: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    fontSize: '12px',
    color: tokens.colorNeutralForeground3,
  },
  legendItem: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
  },
  swatch: {
    width: '10px',
    height: '10px',
    borderRadius: '3px',
    display: 'inline-block',
  },
  unansweredGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(42px, 1fr))',
    gap: '6px',
    maxHeight: '180px',
    overflowY: 'auto',
    marginTop: '10px',
  },
  unansweredChip: {
    textAlign: 'center',
    padding: '4px',
    borderRadius: '6px',
    backgroundColor: tokens.colorNeutralBackground3,
    fontSize: '13px',
    fontVariantNumeric: 'tabular-nums',
  },
});

interface ExamViewProps {
  session: UjianInfo;
  onAnswer: (no: number, pilihan: number | null) => Promise<void>;
  onToggleRagu: (no: number, ragu: boolean) => Promise<void>;
  onSubmit: (auto: boolean) => Promise<void>;
  onCancel: () => Promise<void>;
}

export const ExamView: React.FC<ExamViewProps> = ({
  session,
  onAnswer,
  onToggleRagu,
  onSubmit,
  onCancel,
}) => {
  const styles = useStyles();
  const [curIdx, setCurIdx] = React.useState(0);
  const [sisa, setSisa] = React.useState(() =>
    Math.max(0, session.deadline - Math.floor(Date.now() / 1000)),
  );
  const [isFullscreen, setIsFullscreen] = React.useState(Boolean(document.fullscreenElement));
  const [navDrawerOpen, setNavDrawerOpen] = React.useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = React.useState(false);
  const [confirmCancelOpen, setConfirmCancelOpen] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [actionError, setActionError] = React.useState<string | null>(null);
  const autoSubmittedRef = React.useRef(false);

  const curSoal = session.soal[curIdx];
  const total = session.soal.length;
  const curNo = curIdx + 1;
  const curJawaban = session.jawaban[String(curNo)];
  const curRagu = session.ragu.includes(curNo);
  const answeredCount = Object.keys(session.jawaban).length;

  React.useEffect(() => {
    setCurIdx(0);
    autoSubmittedRef.current = false;
  }, [session.id]);

  React.useEffect(() => {
    const tick = () => {
      const rem = Math.max(0, session.deadline - Math.floor(Date.now() / 1000));
      setSisa(rem);
      if (rem <= 0 && !autoSubmittedRef.current) {
        autoSubmittedRef.current = true;
        onSubmit(true);
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [session.deadline, onSubmit]);

  React.useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const handleSelectOption = React.useCallback(
    async (optIndex: number) => {
      setActionError(null);
      try {
        const nextVal = curJawaban === optIndex ? null : optIndex;
        await onAnswer(curNo, nextVal);
      } catch (e) {
        setActionError(e instanceof Error ? e.message : 'Gagal menyimpan jawaban.');
      }
    },
    [curJawaban, curNo, onAnswer],
  );

  const handleClear = React.useCallback(async () => {
    if (curJawaban == null) return;
    setActionError(null);
    try {
      await onAnswer(curNo, null);
    } catch (e) {
      setActionError(e instanceof Error ? e.message : 'Gagal menghapus pilihan.');
    }
  }, [curJawaban, curNo, onAnswer]);

  const handleRagu = React.useCallback(async () => {
    setActionError(null);
    try {
      await onToggleRagu(curNo, !curRagu);
    } catch (e) {
      setActionError(e instanceof Error ? e.message : 'Gagal menandai ragu-ragu.');
    }
  }, [curNo, curRagu, onToggleRagu]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (confirmSubmitOpen || confirmCancelOpen || navDrawerOpen) return;
      if (e.key === 'ArrowLeft') {
        setCurIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'ArrowRight') {
        setCurIdx((i) => Math.min(total - 1, i + 1));
      } else if (/^[a-e]$/i.test(e.key)) {
        const idx = e.key.toUpperCase().charCodeAt(0) - 65;
        if (curSoal && idx < curSoal.pilihan.length) {
          void handleSelectOption(idx);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [confirmSubmitOpen, confirmCancelOpen, navDrawerOpen, total, curSoal, handleSelectOption]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  if (!curSoal) return null;
  const isFigural = Array.isArray(curSoal.opsi_svg) && curSoal.opsi_svg.length === curSoal.pilihan.length;
  const unansweredNums: number[] = [];
  for (let n = 1; n <= total; n++) {
    if (!(String(n) in session.jawaban)) unansweredNums.push(n);
  }

  const renderNavigatorContent = (closeAfterPick: boolean) => (
    <div className={styles.panelStack}>
      <CardHeader
        header={<Subtitle2 block>Nomor Soal</Subtitle2>}
        description={
          <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
            Dijawab {answeredCount} · Ragu {session.ragu.length} · Kosong {total - answeredCount}
          </Caption1>
        }
      />

      <div className={styles.navGrid}>
        {session.soal.map((_, i) => {
          const no = i + 1;
          const answered = String(no) in session.jawaban;
          const marked = session.ragu.includes(no);
          const isCur = i === curIdx;
          return (
            <button
              key={no}
              type="button"
              className={mergeClasses(
                styles.gridTile,
                answered && !marked && styles.tileAnswered,
                marked && styles.tileMarked,
                isCur && styles.tileCurrent,
              )}
              aria-label={`Soal nomor ${no}${marked ? ', ditandai ragu' : answered ? ', sudah dijawab' : ', belum dijawab'}`}
              aria-current={isCur ? 'step' : undefined}
              onClick={() => {
                setCurIdx(i);
                if (closeAfterPick) setNavDrawerOpen(false);
              }}
            >
              {no}
            </button>
          );
        })}
      </div>

      <div className={styles.legend}>
        <span className={styles.legendItem}>
          <span className={styles.swatch} style={{ background: tokens.colorBrandBackground }} />
          Dijawab
        </span>
        <span className={styles.legendItem}>
          <span className={styles.swatch} style={{ background: '#f59e0b' }} />
          Ragu
        </span>
        <span className={styles.legendItem}>
          <span
            className={styles.swatch}
            style={{
              background: tokens.colorNeutralBackground1,
              border: `1px solid ${tokens.colorNeutralStroke1}`,
            }}
          />
          Kosong
        </span>
      </div>

      <Button
        appearance="primary"
        size="large"
        icon={<Checkmark20Regular />}
        onClick={() => {
          setNavDrawerOpen(false);
          setConfirmSubmitOpen(true);
        }}
      >
        Kumpulkan Jawaban
      </Button>

      <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
        Pintasan: tombol A sampai E untuk menjawab, panah kiri/kanan untuk pindah soal.
      </Caption1>
    </div>
  );

  return (
    <div className={styles.shell}>
      <div className={styles.topBar} role="region" aria-label="Status dan kontrol ujian">
        <div className={styles.topBarInner}>
          <div className={styles.topLeft}>
            <Tooltip content="Batalkan sesi ujian" relationship="label">
              <Button
                appearance="subtle"
                size="small"
                icon={<Dismiss20Regular />}
                aria-label="Batalkan ujian"
                onClick={() => setConfirmCancelOpen(true)}
              />
            </Tooltip>
            <Body1Strong>{session.mode}</Body1Strong>
          </div>

          <div className={styles.topCenterMobile}>
            <div className={styles.progressWrap}>
              <div className={styles.progressLabel}>
                <span>
                  Soal {curNo} / {total}
                </span>
                <span>{answeredCount} terjawab</span>
              </div>
              <ProgressBar value={total ? answeredCount / total : 0} thickness="medium" />
            </div>
            <div
              className={mergeClasses(styles.timerGroup, sisa < 300 && styles.timerWarn)}
              aria-live="off"
              aria-label={`Sisa waktu ${fmtWaktu(sisa)}`}
            >
              <Clock20Regular />
              <span>{fmtWaktu(sisa)}</span>
            </div>
          </div>

          <div className={styles.topRightBar}>
            <Toolbar size="small" aria-label="Kontrol ujian">
              <ToolbarButton
                className={styles.desktopOnlyBtn}
                icon={isFullscreen ? <FullScreenMinimize20Regular /> : <FullScreenMaximize20Regular />}
                aria-label={isFullscreen ? 'Keluar layar penuh' : 'Mode layar penuh'}
                onClick={toggleFullscreen}
              />
              <ToolbarDivider className={styles.mobileGridBtn} style={{ display: 'none' }} />
              <ToolbarButton
                className={styles.mobileGridBtn}
                icon={<Grid20Regular />}
                aria-label="Buka navigasi nomor soal"
                onClick={() => setNavDrawerOpen(true)}
              >
                {curNo}/{total}
              </ToolbarButton>
            </Toolbar>
          </div>
        </div>
      </div>

      <OverlayDrawer open={navDrawerOpen} onOpenChange={(_, d) => setNavDrawerOpen(d.open)} position="end">
        <DrawerHeader>
          <DrawerHeaderTitle
            action={
              <Button
                appearance="subtle"
                aria-label="Tutup navigasi soal"
                icon={<Dismiss20Regular />}
                onClick={() => setNavDrawerOpen(false)}
              />
            }
          >
            Navigasi Ujian
          </DrawerHeaderTitle>
        </DrawerHeader>
        <DrawerBody>{renderNavigatorContent(true)}</DrawerBody>
      </OverlayDrawer>

      <div className={styles.workspace}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0 }}>
          {actionError && (
            <MessageBar intent="error">
              <MessageBarBody>{actionError}</MessageBarBody>
            </MessageBar>
          )}

          <Card className={styles.questionCard}>
            <div className={styles.questionStack}>
              <CardHeader
                header={<Body1Strong block>Soal {curNo} dari {total}</Body1Strong>}
                description={
                  <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
                    {curSoal.kat} · {curSoal.sub}
                  </Caption1>
                }
                action={
                  <ToggleButton
                    appearance="subtle"
                    size="small"
                    checked={curRagu}
                    icon={curRagu ? <Flag20Filled /> : <Flag20Regular />}
                    onClick={handleRagu}
                  >
                    {curRagu ? 'Ragu' : 'Tandai ragu'}
                  </ToggleButton>
                }
              />

              <Divider />

              <div className={styles.questionText}>{curSoal.teks}</div>

              {curSoal.svg && (
                <div className="soal-visual-box" dangerouslySetInnerHTML={{ __html: curSoal.svg }} />
              )}

              <div
                className={isFigural ? styles.optionsFiguralGrid : styles.optionsList}
                role="radiogroup"
                aria-label={`Pilihan jawaban soal nomor ${curNo}`}
              >
                {curSoal.pilihan.map((opt, idx) => {
                  const selected = curJawaban === idx;
                  const letter = String.fromCharCode(65 + idx);
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      aria-label={`${letter}. ${opt}`}
                      className={mergeClasses(
                        styles.optionBtn,
                        isFigural && styles.optionFiguralBtn,
                        selected && styles.optionSelected,
                      )}
                      onClick={() => handleSelectOption(idx)}
                    >
                      <span
                        className={mergeClasses(
                          styles.optionKeyCap,
                          selected && styles.optionKeyCapSelected,
                        )}
                      >
                        {letter}
                      </span>
                      {isFigural && curSoal.opsi_svg ? (
                        <span
                          className="opsi-svg-tile"
                          dangerouslySetInnerHTML={{ __html: curSoal.opsi_svg[idx] }}
                        />
                      ) : (
                        <span style={{ flex: 1, paddingTop: '2px' }}>{opt}</span>
                      )}
                    </button>
                  );
                })}
              </div>

              <CardFooter className={styles.desktopFooterWrap}>
                <div className={styles.navFooterInner}>
                  <Button
                    appearance="secondary"
                    icon={<ArrowLeft20Regular />}
                    disabled={curIdx === 0}
                    onClick={() => setCurIdx((i) => Math.max(0, i - 1))}
                  >
                    Sebelumnya
                  </Button>
                  <Button
                    appearance="subtle"
                    icon={<Eraser20Regular />}
                    disabled={curJawaban == null}
                    onClick={handleClear}
                  >
                    Hapus
                  </Button>
                  <Button
                    className={styles.nextBtn}
                    appearance="primary"
                    icon={<ArrowRight20Regular />}
                    iconPosition="after"
                    disabled={curIdx === total - 1}
                    onClick={() => setCurIdx((i) => Math.min(total - 1, i + 1))}
                  >
                    {curIdx === total - 1 ? 'Soal terakhir' : 'Selanjutnya'}
                  </Button>
                </div>
              </CardFooter>
            </div>
          </Card>
        </div>

        <aside className={styles.desktopSidebar} aria-label="Navigasi dan pengumpulan ujian">
          <Card className={styles.panelCard}>{renderNavigatorContent(false)}</Card>
        </aside>
      </div>

      <div className={styles.mobileBottomBar} role="region" aria-label="Navigasi soal cepat">
        <Button
          className={styles.mobileSquareBtn}
          appearance="secondary"
          icon={<ArrowLeft20Regular />}
          aria-label="Soal sebelumnya"
          disabled={curIdx === 0}
          onClick={() => setCurIdx((i) => Math.max(0, i - 1))}
        />
        <Button
          className={styles.mobileSquareBtn}
          appearance="subtle"
          icon={<Eraser20Regular />}
          aria-label="Hapus pilihan"
          disabled={curJawaban == null}
          onClick={handleClear}
        />
        {curIdx === total - 1 ? (
          <Button
            className={styles.mobilePrimaryBtn}
            appearance="primary"
            icon={<Checkmark20Regular />}
            onClick={() => setConfirmSubmitOpen(true)}
          >
            Kumpulkan Jawaban
          </Button>
        ) : (
          <Button
            className={styles.mobilePrimaryBtn}
            appearance="primary"
            icon={<ArrowRight20Regular />}
            iconPosition="after"
            onClick={() => setCurIdx((i) => Math.min(total - 1, i + 1))}
          >
            Selanjutnya
          </Button>
        )}
      </div>

      <Dialog open={confirmSubmitOpen} onOpenChange={(_, d) => setConfirmSubmitOpen(d.open)}>
        <DialogSurface>
          <DialogBody>
            <DialogTitle>Kumpulkan Jawaban?</DialogTitle>
            <DialogContent>
              <Body1 block>
                Anda telah menjawab <b>{answeredCount}</b> dari <b>{total}</b> soal. Setelah dikumpulkan, ujian tidak
                dapat dilanjutkan kembali.
              </Body1>
              {unansweredNums.length > 0 && (
                <div style={{ marginTop: '12px' }}>
                  <Body2 block style={{ color: tokens.colorPaletteRedForeground1 }}>
                    <b>{unansweredNums.length} soal belum dijawab:</b>
                  </Body2>
                  <div className={styles.unansweredGrid}>
                    {unansweredNums.map((n) => (
                      <span key={n} className={styles.unansweredChip}>
                        {n}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </DialogContent>
            <DialogActions>
              <Button appearance="secondary" onClick={() => setConfirmSubmitOpen(false)} disabled={submitting}>
                Kembali mengerjakan
              </Button>
              <Button
                appearance="primary"
                disabled={submitting}
                onClick={async () => {
                  setSubmitting(true);
                  setConfirmSubmitOpen(false);
                  try {
                    await onSubmit(false);
                  } finally {
                    setSubmitting(false);
                  }
                }}
              >
                Ya, kumpulkan
              </Button>
            </DialogActions>
          </DialogBody>
        </DialogSurface>
      </Dialog>

      <Dialog open={confirmCancelOpen} onOpenChange={(_, d) => setConfirmCancelOpen(d.open)}>
        <DialogSurface>
          <DialogBody>
            <DialogTitle>Batalkan Ujian?</DialogTitle>
            <DialogContent>
              <Body1 block>Semua jawaban pada sesi ini akan dibuang dan ujian dihentikan tanpa nilai.</Body1>
            </DialogContent>
            <DialogActions>
              <Button appearance="secondary" onClick={() => setConfirmCancelOpen(false)}>
                Tidak
              </Button>
              <Button
                appearance="primary"
                onClick={async () => {
                  setConfirmCancelOpen(false);
                  await onCancel();
                }}
              >
                Ya, batalkan
              </Button>
            </DialogActions>
          </DialogBody>
        </DialogSurface>
      </Dialog>
    </div>
  );
};
