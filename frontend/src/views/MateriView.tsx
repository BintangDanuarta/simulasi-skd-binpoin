import React from 'react';
import {
  Body1,
  Body1Strong,
  Body2,
  Breadcrumb,
  BreadcrumbButton,
  BreadcrumbDivider,
  BreadcrumbItem,
  Button,
  Caption1,
  Caption1Strong,
  Card,
  CardFooter,
  CardHeader,
  CardPreview,
  Divider,
  DrawerBody,
  DrawerHeader,
  DrawerHeaderTitle,
  Field,
  Link,
  MessageBar,
  MessageBarActions,
  MessageBarBody,
  MessageBarTitle,
  OverlayDrawer,
  ProgressBar,
  Skeleton,
  SkeletonItem,
  Subtitle1,
  Subtitle2,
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
  ArrowLeft20Regular,
  ArrowRight20Regular,
  CheckmarkCircle20Filled,
  Circle20Regular,
  Dismiss20Regular,
  Navigation20Regular,
  Open16Regular,
  PlayCircle24Filled,
} from '@fluentui/react-icons';
import { api } from '../api';
import { getKuisDone, getMateriDone, setKuisDone, setMateriDone } from '../storage';
import type { Materi, Soal, VideoRef, VideoResponse } from '../types';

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
  tabsBar: {
    width: '100%',
    overflowX: 'auto',
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  progressStrip: {
    padding: '16px 20px',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.shadow2,
  },
  subjectList: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalL,
  },
  subjectCard: {
    padding: 0,
    overflow: 'hidden',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.shadow2,
  },
  subjectHeader: {
    padding: '18px 22px',
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  topicBlock: {
    padding: '16px 22px 18px',
    backgroundColor: tokens.colorNeutralBackground2,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    ':last-child': {
      borderBottom: 'none',
    },
    '@media (max-width: 768px)': {
      padding: '14px 16px 16px',
    },
  },
  topicHead: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: tokens.spacingHorizontalS,
    marginBottom: '10px',
  },
  lessonList: {
    borderRadius: tokens.borderRadiusLarge,
    overflow: 'hidden',
    ...shorthands.border('1px', 'solid', tokens.colorNeutralStroke2),
    backgroundColor: tokens.colorNeutralBackground1,
  },
  lessonBtn: {
    width: '100%',
    minHeight: '56px',
    display: 'grid',
    gridTemplateColumns: '24px minmax(0, 1fr) auto',
    alignItems: 'center',
    gap: tokens.spacingHorizontalM,
    textAlign: 'left',
    padding: '12px 16px',
    backgroundColor: 'transparent',
    color: tokens.colorNeutralForeground1,
    border: 'none',
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    cursor: 'pointer',
    fontFamily: 'inherit',
    ':last-child': {
      borderBottom: 'none',
    },
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
    ':focus-visible': {
      outlineStyle: 'solid',
      outlineWidth: '2px',
      outlineColor: tokens.colorStrokeFocus2,
      outlineOffset: '-2px',
    },
  },
  readerTopBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: tokens.spacingHorizontalS,
  },
  mobileDrawerBtn: {
    display: 'none',
    '@media (max-width: 900px)': {
      display: 'inline-flex',
    },
  },
  readerLayout: {
    display: 'grid',
    gridTemplateColumns: '280px minmax(0, 1fr)',
    gap: tokens.spacingHorizontalL,
    alignItems: 'start',
    '@media (max-width: 900px)': {
      gridTemplateColumns: '1fr',
    },
  },
  desktopSidebar: {
    padding: '16px',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.shadow2,
    position: 'sticky',
    top: '76px',
    '@media (max-width: 900px)': {
      display: 'none',
    },
  },
  sidebarList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    maxHeight: '520px',
    overflowY: 'auto',
    marginTop: '8px',
  },
  sideBtn: {
    width: '100%',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '8px',
    textAlign: 'left',
    padding: '9px 10px',
    border: 'none',
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: 'transparent',
    color: tokens.colorNeutralForeground1,
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontSize: '13px',
    lineHeight: '1.4',
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
    ':focus-visible': {
      outlineStyle: 'solid',
      outlineWidth: '2px',
      outlineColor: tokens.colorStrokeFocus2,
    },
  },
  sideBtnActive: {
    backgroundColor: tokens.colorBrandBackground2,
    fontWeight: tokens.fontWeightSemibold,
  },
  mainCard: {
    padding: '28px 32px',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.shadow2,
    minWidth: 0,
    '@media (max-width: 768px)': {
      padding: '18px 16px',
    },
  },
  mainStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalL,
  },
  videoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
    gap: tokens.spacingHorizontalM,
  },
  videoCard: {
    padding: 0,
    overflow: 'hidden',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.shadow2,
  },
  thumbLink: {
    position: 'relative',
    display: 'block',
    aspectRatio: '16 / 9',
    backgroundColor: tokens.colorNeutralBackground3,
    overflow: 'hidden',
  },
  thumbImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  playOverlay: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    color: '#ffffff',
  },
  videoBody: {
    padding: '14px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  sumberGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: tokens.spacingHorizontalM,
  },
  sumberCard: {
    padding: '20px',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.shadow2,
  },
  quizCard: {
    padding: '18px 20px',
    borderRadius: tokens.borderRadiusLarge,
    backgroundColor: tokens.colorNeutralBackground2,
    ...shorthands.border('1px', 'solid', tokens.colorNeutralStroke2),
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalM,
    '@media (max-width: 640px)': {
      padding: '14px',
    },
  },
  optBtn: {
    display: 'flex',
    width: '100%',
    minHeight: '46px',
    alignItems: 'flex-start',
    gap: '12px',
    textAlign: 'left',
    padding: '11px 14px',
    borderRadius: tokens.borderRadiusLarge,
    backgroundColor: tokens.colorNeutralBackground1,
    color: tokens.colorNeutralForeground1,
    ...shorthands.border('1px', 'solid', tokens.colorNeutralStroke1),
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontSize: '14px',
    lineHeight: '1.5',
    transitionProperty: 'background-color, border-color',
    transitionDuration: '140ms',
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
      ...shorthands.borderColor(tokens.colorBrandStroke1),
    },
    ':focus-visible': {
      outlineStyle: 'solid',
      outlineWidth: '2px',
      outlineColor: tokens.colorStrokeFocus2,
    },
  },
  optKey: {
    width: '24px',
    height: '24px',
    borderRadius: '6px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: tokens.fontWeightSemibold,
    backgroundColor: tokens.colorNeutralBackground2,
    color: tokens.colorNeutralForeground2,
    flexShrink: 0,
  },
  optFigGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(105px, 1fr))',
    gap: '8px',
  },
  optFigBtn: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
  },
  optBenar: {
    backgroundColor: tokens.colorPaletteGreenBackground1,
    ...shorthands.border('1.5px', 'solid', tokens.colorPaletteGreenBorder1),
  },
  optSalah: {
    backgroundColor: tokens.colorPaletteRedBackground1,
    ...shorthands.border('1.5px', 'solid', tokens.colorPaletteRedBorder1),
  },
  pembBox: {
    marginTop: '6px',
    padding: '12px 14px',
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorNeutralBackground1,
    ...shorthands.border('1px', 'solid', tokens.colorNeutralStroke2),
    fontSize: '13.5px',
    lineHeight: '1.6',
    whiteSpace: 'pre-wrap',
  },
  readerActions: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: tokens.spacingHorizontalS,
    paddingTop: tokens.spacingVerticalM,
    borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
    '@media (max-width: 640px)': {
      flexDirection: 'column',
      alignItems: 'stretch',
    },
  },
  readerNavPair: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
    '@media (max-width: 640px)': {
      display: 'grid',
      gridTemplateColumns: '44px 1fr',
      width: '100%',
    },
  },
  prevLabel: {
    '@media (max-width: 640px)': {
      display: 'none',
    },
  },
});

const OFFICIAL_SOURCES = [
  {
    name: 'JDIH KemenPAN-RB (KepmenPAN-RB 674/2026)',
    url: 'https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf',
    desc: 'Dokumen resmi mekanisme seleksi pengadaan PNS dan nilai ambang batas SKD Tahun Anggaran 2026.',
  },
  {
    name: 'Portal CAT BKN',
    url: 'https://cat.bkn.go.id/',
    desc: 'Simulasi Computer Assisted Test resmi dari Badan Kepegawaian Negara.',
  },
  {
    name: 'SSCASN BKN',
    url: 'https://sscasn.bkn.go.id/',
    desc: 'Portal resmi pendaftaran dan pengumuman seleksi CASN nasional.',
  },
  {
    name: 'Badan Kepegawaian Negara (BKN)',
    url: 'https://www.bkn.go.id/',
    desc: 'Informasi resmi jadwal, regulasi, dan layanan kepegawaian.',
  },
  {
    name: 'JDIH BPK (Database Peraturan)',
    url: 'https://peraturan.bpk.go.id/',
    desc: 'Referensi resmi UUD NRI 1945, UU No. 20/2023 tentang ASN, dan peraturan terkait.',
  },
];

interface MateriViewProps {
  initialLessonId?: string | null;
  onConsumeInitialLesson?: () => void;
  onProgressChange: () => void;
}

export const MateriView: React.FC<MateriViewProps> = ({
  initialLessonId,
  onConsumeInitialLesson,
  onProgressChange,
}) => {
  const styles = useStyles();
  const [materiList, setMateriList] = React.useState<Materi[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [tab, setTab] = React.useState<string>('ALL');
  const [activeLesson, setActiveLesson] = React.useState<Materi | null>(null);
  const [lessonLoading, setLessonLoading] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const [videoData, setVideoData] = React.useState<VideoResponse | null>(null);
  const [videoLoading, setVideoLoading] = React.useState(false);
  const [videoError, setVideoError] = React.useState<string | null>(null);

  const [quizMap, setQuizMap] = React.useState<Record<string, Soal[]>>({});
  const [quizAnswers, setQuizAnswers] = React.useState<Record<string, Record<number, number>>>({});
  const [doneMateri, setDoneMateri] = React.useState<Record<string, number>>(() => getMateriDone());
  const [doneKuis, setDoneKuis] = React.useState<Record<string, number>>(() => getKuisDone());

  const loadMateri = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await api.getMateri();
      setMateriList(list);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Materi gagal dimuat.');
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void loadMateri();
  }, [loadMateri]);

  React.useEffect(() => {
    if (tab !== 'VIDEO' || videoData) return;
    setVideoLoading(true);
    setVideoError(null);
    api
      .getVideo()
      .then((d) => setVideoData(d))
      .catch((e) => setVideoError(e instanceof Error ? e.message : 'Daftar video gagal dimuat.'))
      .finally(() => setVideoLoading(false));
  }, [tab, videoData]);

  const openLesson = React.useCallback(
    async (id: string) => {
      setDrawerOpen(false);
      setLessonLoading(true);
      setError(null);
      try {
        const m = await api.getMateriById(id);
        setActiveLesson(m);
        if (!quizMap[m.id]) {
          let seed = 2026;
          for (let i = 0; i < m.id.length; i++) seed = (seed * 31 + m.id.charCodeAt(i)) >>> 0;
          const bank = await api.getBank({ kat: m.kat, sub: m.sub || undefined, limit: 5, offset: 0, seed });
          setQuizMap((prev) => ({ ...prev, [m.id]: bank.soal }));
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Pelajaran gagal dibuka.');
      } finally {
        setLessonLoading(false);
      }
    },
    [quizMap],
  );

  React.useEffect(() => {
    if (!initialLessonId) return;
    void openLesson(initialLessonId);
    onConsumeInitialLesson?.();
  }, [initialLessonId, openLesson, onConsumeInitialLesson]);

  const handleAnswerQuiz = (materiId: string, qIdx: number, optIdx: number) => {
    setQuizAnswers((prev) => {
      const nextForMateri = { ...(prev[materiId] || {}), [qIdx]: optIdx };
      const soal = quizMap[materiId] || [];
      const answeredCount = soal.filter((_, i) => nextForMateri[i] != null).length;
      if (soal.length > 0 && answeredCount >= soal.length) {
        const updatedKuis = setKuisDone(materiId, true);
        setDoneKuis(updatedKuis);
        onProgressChange();
      }
      return { ...prev, [materiId]: nextForMateri };
    });
  };

  const handleToggleDone = (m: Materi) => {
    const isCurrentlyDone = Boolean(doneMateri[m.id]);
    const nextMateri = setMateriDone(m.id, !isCurrentlyDone);
    setDoneMateri(nextMateri);
    if (!isCurrentlyDone) {
      setDoneKuis(setKuisDone(m.id, true));
    }
    onProgressChange();
  };

  if (loading && !materiList.length) {
    return (
      <Skeleton aria-label="Memuat materi" className={styles.root}>
        <SkeletonItem size={28} style={{ width: '40%' }} />
        <Card className={styles.progressStrip}>
          <SkeletonItem size={16} style={{ width: '60%', marginBottom: '8px' }} />
          <SkeletonItem size={8} style={{ width: '100%' }} />
        </Card>
      </Skeleton>
    );
  }

  if (error && !materiList.length) {
    return (
      <MessageBar intent="error">
        <MessageBarBody>
          <MessageBarTitle>Materi belum dapat dimuat</MessageBarTitle>
          {error}
        </MessageBarBody>
        <MessageBarActions>
          <Button appearance="primary" size="small" onClick={loadMateri}>
            Coba muat ulang
          </Button>
        </MessageBarActions>
      </MessageBar>
    );
  }

  const totalDone = materiList.filter((m) => doneMateri[m.id]).length;
  const visibleCats = tab === 'ALL' ? (['TWK', 'TIU', 'TKP'] as const) : ([tab] as ('TWK' | 'TIU' | 'TKP')[]);

  const renderVideoGrid = (items: Array<VideoRef & { katLabel?: string }>) => (
    <div className={styles.videoGrid}>
      {items.map((v) => (
        <Card key={`${v.katLabel || ''}-${v.id}`} className={styles.videoCard}>
          <CardPreview>
            <a
              className={styles.thumbLink}
              href={`https://www.youtube.com/watch?v=${v.id}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Tonton ${v.judul} di YouTube`}
            >
              <img
                className={styles.thumbImg}
                src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                alt={`Thumbnail ${v.judul}`}
                loading="lazy"
              />
              <span className={styles.playOverlay}>
                <PlayCircle24Filled style={{ width: '44px', height: '44px' }} />
              </span>
            </a>
          </CardPreview>
          <div className={styles.videoBody}>
            <Caption1Strong block style={{ color: tokens.colorBrandForeground1 }}>
              {v.katLabel || v.topik || 'SKD 2026'}
            </Caption1Strong>
            <Subtitle2 block>{v.judul}</Subtitle2>
            <Link href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer">
              Tonton di YouTube <Open16Regular style={{ verticalAlign: 'middle' }} />
            </Link>
          </div>
        </Card>
      ))}
    </div>
  );

  const renderLessonSidebarContent = (group: Materi[], currentId: string, groupDone: number) => (
    <>
      <Field
        label={`${group[0]?.kat ?? ''} (${groupDone}/${group.length} selesai)`}
        validationState={groupDone === group.length && group.length > 0 ? 'success' : 'none'}
      >
        <ProgressBar value={group.length ? groupDone / group.length : 0} />
      </Field>
      <div className={styles.sidebarList}>
        {group.map((item, i) => {
          const isCur = item.id === currentId;
          const itemDone = Boolean(doneMateri[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              className={mergeClasses(styles.sideBtn, isCur && styles.sideBtnActive)}
              aria-current={isCur ? 'page' : undefined}
              onClick={() => openLesson(item.id)}
            >
              {itemDone ? (
                <CheckmarkCircle20Filled
                  primaryFill={tokens.colorPaletteGreenForeground1}
                  style={{ flexShrink: 0, marginTop: '1px' }}
                />
              ) : (
                <Circle20Regular style={{ flexShrink: 0, marginTop: '1px', opacity: 0.6 }} />
              )}
              <span>
                {i + 1}. {item.judul}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <Title2 as="h1" block>
          Materi Belajar SKD 2026
        </Title2>
        <Body2 block style={{ color: tokens.colorNeutralForeground2 }}>
          Rangkuman lengkap TWK, TIU, dan TKP dalam 23 modul terstruktur. Pilih topik mana saja untuk mulai belajar.
        </Body2>
      </div>

      {!activeLesson && (
        <div className={styles.tabsBar}>
          <TabList
            selectedValue={tab}
            onTabSelect={(_, d) => {
              setTab(String(d.value));
              setActiveLesson(null);
            }}
          >
            <Tab value="ALL">Semua</Tab>
            <Tab value="TWK">TWK</Tab>
            <Tab value="TIU">TIU</Tab>
            <Tab value="TKP">TKP</Tab>
            <Tab value="VIDEO">Video</Tab>
            <Tab value="SUMBER">Sumber Resmi</Tab>
          </TabList>
        </div>
      )}

      {error && (
        <MessageBar intent="error">
          <MessageBarBody>{error}</MessageBarBody>
        </MessageBar>
      )}

      {lessonLoading ? (
        <Skeleton aria-label="Membuka modul pelajaran">
          <Card className={styles.mainCard}>
            <SkeletonItem size={24} style={{ width: '55%', marginBottom: '12px' }} />
            <SkeletonItem size={14} style={{ width: '90%', marginBottom: '8px' }} />
            <SkeletonItem size={14} style={{ width: '80%' }} />
          </Card>
        </Skeleton>
      ) : activeLesson ? (
        (() => {
          const group = materiList.filter((m) => m.kat === activeLesson.kat);
          const idx = group.findIndex((m) => m.id === activeLesson.id);
          const prev = idx > 0 ? group[idx - 1] : null;
          const next = idx >= 0 && idx < group.length - 1 ? group[idx + 1] : null;
          const groupDone = group.filter((m) => doneMateri[m.id]).length;
          const quiz = quizMap[activeLesson.id] || [];
          const answers = quizAnswers[activeLesson.id] || {};
          const answeredCount = quiz.filter((_, i) => answers[i] != null).length;
          const quizComplete =
            Boolean(doneKuis[activeLesson.id]) || (quiz.length > 0 && answeredCount >= quiz.length);
          const isLessonDone = Boolean(doneMateri[activeLesson.id]);

          return (
            <>
              <div className={styles.readerTopBar}>
                <Breadcrumb aria-label="Lokasi pelajaran" size="small">
                  <BreadcrumbItem>
                    <BreadcrumbButton onClick={() => setActiveLesson(null)}>Materi</BreadcrumbButton>
                  </BreadcrumbItem>
                  <BreadcrumbDivider />
                  <BreadcrumbItem>
                    <BreadcrumbButton
                      onClick={() => {
                        setTab(activeLesson.kat);
                        setActiveLesson(null);
                      }}
                    >
                      {activeLesson.kat}
                    </BreadcrumbButton>
                  </BreadcrumbItem>
                  <BreadcrumbDivider />
                  <BreadcrumbItem>
                    <BreadcrumbButton current>{activeLesson.sub || activeLesson.modul}</BreadcrumbButton>
                  </BreadcrumbItem>
                </Breadcrumb>

                <Button
                  className={styles.mobileDrawerBtn}
                  appearance="secondary"
                  size="small"
                  icon={<Navigation20Regular />}
                  onClick={() => setDrawerOpen(true)}
                >
                  Daftar Modul ({idx + 1}/{group.length})
                </Button>
              </div>

              <OverlayDrawer open={drawerOpen} onOpenChange={(_, d) => setDrawerOpen(d.open)} position="start">
                <DrawerHeader>
                  <DrawerHeaderTitle
                    action={
                      <Button
                        appearance="subtle"
                        aria-label="Tutup daftar modul"
                        icon={<Dismiss20Regular />}
                        onClick={() => setDrawerOpen(false)}
                      />
                    }
                  >
                    Daftar Modul {activeLesson.kat}
                  </DrawerHeaderTitle>
                </DrawerHeader>
                <DrawerBody>{renderLessonSidebarContent(group, activeLesson.id, groupDone)}</DrawerBody>
              </OverlayDrawer>

              <div className={styles.readerLayout}>
                <Card className={styles.desktopSidebar}>
                  <Button
                    appearance="subtle"
                    size="small"
                    icon={<ArrowLeft20Regular />}
                    onClick={() => setActiveLesson(null)}
                  >
                    Kembali ke daftar
                  </Button>
                  <Divider />
                  {renderLessonSidebarContent(group, activeLesson.id, groupDone)}
                </Card>

                <Card className={styles.mainCard}>
                  <div className={styles.mainStack}>
                    <CardHeader
                      header={<Title2 as="h2" block>{activeLesson.judul}</Title2>}
                      description={
                        <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
                          {activeLesson.kat} · {activeLesson.sub || activeLesson.modul} · Pelajaran {idx + 1} dari{' '}
                          {group.length}
                        </Caption1>
                      }
                    />

                    {activeLesson.ringkas && (
                      <Body1 block style={{ color: tokens.colorNeutralForeground2 }}>
                        {activeLesson.ringkas}
                      </Body1>
                    )}

                    <Divider />

                    <div
                      className="materi-prose"
                      dangerouslySetInnerHTML={{ __html: activeLesson.html }}
                    />

                    {activeLesson.video && activeLesson.video.length > 0 && (
                      <>
                        <Divider />
                        <Title3 as="h3" block>
                          Video Pelengkap
                        </Title3>
                        {renderVideoGrid(activeLesson.video)}
                      </>
                    )}

                    <Divider />

                    <CardHeader
                      header={<Title3 as="h3" block>Kuis Pelajaran</Title3>}
                      description={
                        <Caption1 block style={{ color: tokens.colorNeutralForeground2 }}>
                          Jawab {quiz.length} soal latihan untuk menguji pemahaman topik {activeLesson.sub}.
                        </Caption1>
                      }
                      action={
                        <Caption1Strong style={{ color: tokens.colorNeutralForeground2, whiteSpace: 'nowrap' }}>
                          {answeredCount} / {quiz.length} dijawab
                        </Caption1Strong>
                      }
                    />

                    <ProgressBar
                      value={quiz.length ? answeredCount / quiz.length : 0}
                      color={quizComplete ? 'success' : 'brand'}
                    />

                    {quiz.length === 0 ? (
                      <Body2 block style={{ color: tokens.colorNeutralForeground3 }}>
                        Belum ada soal kuis untuk topik ini.
                      </Body2>
                    ) : (
                      quiz.map((q, qi) => {
                        const picked = answers[qi];
                        const showFb = picked != null;
                        const isTkp = q.kat === 'TKP' && Array.isArray(q.skor_pilihan);
                        const isFig = Array.isArray(q.opsi_svg) && q.opsi_svg.length === q.pilihan.length;
                        const poinPicked = isTkp && picked != null && q.skor_pilihan ? q.skor_pilihan[picked] : 0;
                        const isCorrect = picked === q.kunci;

                        return (
                          <div key={q.id} className={styles.quizCard}>
                            <Body1 block style={{ whiteSpace: 'pre-wrap' }}>
                              <b>{qi + 1}.</b> {q.teks}
                            </Body1>
                            {q.svg && (
                              <div className="soal-visual-box" dangerouslySetInnerHTML={{ __html: q.svg }} />
                            )}
                            <div
                              className={isFig ? styles.optFigGrid : undefined}
                              style={!isFig ? { display: 'flex', flexDirection: 'column', gap: '8px' } : undefined}
                            >
                              {q.pilihan.map((opt, oi) => {
                                let stateClass = '';
                                if (showFb) {
                                  if (oi === q.kunci) stateClass = styles.optBenar;
                                  else if (oi === picked)
                                    stateClass = isTkp && poinPicked >= 4 ? styles.optBenar : styles.optSalah;
                                }
                                const poin = showFb && isTkp && q.skor_pilihan ? q.skor_pilihan[oi] : null;
                                return (
                                  <button
                                    key={oi}
                                    type="button"
                                    className={mergeClasses(
                                      styles.optBtn,
                                      isFig && styles.optFigBtn,
                                      stateClass,
                                    )}
                                    onClick={() => handleAnswerQuiz(activeLesson.id, qi, oi)}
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
                                    {poin != null && (
                                      <Caption1Strong style={{ color: tokens.colorNeutralForeground2, whiteSpace: 'nowrap' }}>
                                        {poin} poin
                                      </Caption1Strong>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                            {showFb && (
                              <div>
                                <Body2
                                  block
                                  style={{
                                    fontWeight: 600,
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
                                    ? `Skor Anda: ${poinPicked}/5 · Opsi terbaik (5 poin): ${String.fromCharCode(65 + q.kunci)}`
                                    : isCorrect
                                      ? 'Benar (+5 poin)'
                                      : `Kurang tepat. Kunci jawaban: ${String.fromCharCode(65 + q.kunci)}`}
                                </Body2>
                                {q.pembahasan && <div className={styles.pembBox}>{q.pembahasan}</div>}
                              </div>
                            )}
                          </div>
                        );
                      })
                    )}

                    <div className={styles.readerActions}>
                      <Button
                        appearance={isLessonDone ? 'secondary' : 'primary'}
                        disabled={!isLessonDone && !quizComplete}
                        onClick={() => handleToggleDone(activeLesson)}
                      >
                        {isLessonDone
                          ? 'Tandai belum selesai'
                          : quizComplete
                            ? 'Tandai pelajaran selesai'
                            : `Jawab ${quiz.length - answeredCount} soal kuis lagi`}
                      </Button>
                      <div className={styles.readerNavPair}>
                        <Button
                          appearance="outline"
                          icon={<ArrowLeft20Regular />}
                          aria-label="Pelajaran sebelumnya"
                          disabled={!prev}
                          onClick={() => prev && openLesson(prev.id)}
                          style={{ minWidth: '44px' }}
                        >
                          <span className={styles.prevLabel}>Sebelumnya</span>
                        </Button>
                        <Button
                          appearance="primary"
                          icon={<ArrowRight20Regular />}
                          iconPosition="after"
                          onClick={() => (next ? openLesson(next.id) : setActiveLesson(null))}
                        >
                          {next ? 'Berikutnya' : 'Selesai'}
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </>
          );
        })()
      ) : tab === 'VIDEO' ? (
        videoLoading ? (
          <Skeleton aria-label="Memuat video">
            <SkeletonItem size={120} />
          </Skeleton>
        ) : videoError ? (
          <MessageBar intent="error">
            <MessageBarBody>{videoError}</MessageBarBody>
          </MessageBar>
        ) : (
          renderVideoGrid([
            ...(videoData?.TWK ?? []).map((v) => ({ ...v, katLabel: 'TWK' })),
            ...(videoData?.TIU ?? []).map((v) => ({ ...v, katLabel: 'TIU' })),
            ...(videoData?.TKP ?? []).map((v) => ({ ...v, katLabel: 'TKP' })),
          ])
        )
      ) : tab === 'SUMBER' ? (
        <div className={styles.sumberGrid}>
          {OFFICIAL_SOURCES.map((s) => (
            <Card key={s.url} className={styles.sumberCard}>
              <CardHeader header={<Subtitle2 block>{s.name}</Subtitle2>} />
              <Body2 block style={{ color: tokens.colorNeutralForeground2 }}>
                {s.desc}
              </Body2>
              <CardFooter>
                <Link href={s.url} target="_blank" rel="noopener noreferrer">
                  Buka tautan resmi <Open16Regular style={{ verticalAlign: 'middle' }} />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <>
          <Card className={styles.progressStrip}>
            <Field
              label={`Progres kurikulum: ${totalDone} dari ${materiList.length} modul selesai`}
              validationState={totalDone === materiList.length && materiList.length > 0 ? 'success' : 'none'}
              validationMessage={`${materiList.length ? Math.round((totalDone / materiList.length) * 100) : 0}% selesai`}
            >
              <ProgressBar value={materiList.length ? totalDone / materiList.length : 0} thickness="medium" />
            </Field>
          </Card>

          <div className={styles.subjectList}>
            {visibleCats.map((kat) => {
              const items = materiList.filter((m) => m.kat === kat);
              const completed = items.filter((m) => doneMateri[m.id]).length;
              const byTopic = new Map<string, Materi[]>();
              items.forEach((m) => {
                const key = m.modul || m.sub || kat;
                if (!byTopic.has(key)) byTopic.set(key, []);
                byTopic.get(key)!.push(m);
              });

              return (
                <Card key={kat} className={styles.subjectCard}>
                  <div className={styles.subjectHeader}>
                    <CardHeader
                      header={<Title3 as="h2" block>{kat}</Title3>}
                      description={
                        <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
                          Kelompok Subtes
                        </Caption1>
                      }
                      action={
                        <Caption1Strong style={{ color: tokens.colorNeutralForeground2 }}>
                          {completed} / {items.length} selesai
                        </Caption1Strong>
                      }
                    />
                  </div>

                  {Array.from(byTopic.entries()).map(([topic, lessons]) => (
                    <div key={topic} className={styles.topicBlock}>
                      <div className={styles.topicHead}>
                        <Subtitle1 block style={{ fontSize: '15px' }}>
                          {topic}
                        </Subtitle1>
                        <Caption1 style={{ color: tokens.colorNeutralForeground3, flexShrink: 0 }}>
                          {lessons.length} modul
                        </Caption1>
                      </div>
                      <div className={styles.lessonList}>
                        {lessons.map((m) => {
                          const isDone = Boolean(doneMateri[m.id]);
                          return (
                            <button
                              key={m.id}
                              type="button"
                              className={styles.lessonBtn}
                              onClick={() => openLesson(m.id)}
                            >
                              {isDone ? (
                                <CheckmarkCircle20Filled primaryFill={tokens.colorPaletteGreenForeground1} />
                              ) : (
                                <Circle20Regular style={{ opacity: 0.55 }} />
                              )}
                              <span style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
                                <Body1Strong block>{m.judul}</Body1Strong>
                                <Caption1 block style={{ color: tokens.colorNeutralForeground2 }}>
                                  {m.ringkas}
                                </Caption1>
                              </span>
                              <Caption1Strong
                                style={{
                                  color: isDone
                                    ? tokens.colorPaletteGreenForeground1
                                    : tokens.colorNeutralForeground3,
                                }}
                              >
                                {isDone ? 'Selesai' : 'Buka'}
                              </Caption1Strong>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </Card>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
