import React from 'react';
import {
  Avatar,
  Body1,
  Body1Strong,
  Button,
  Caption1,
  Caption2,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  Link,
  Menu,
  MenuDivider,
  MenuItem,
  MenuList,
  MenuPopover,
  MenuTrigger,
  Spinner,
  Tooltip,
  makeStyles,
  tokens,
} from '@fluentui/react-components';
import {
  ArrowLeft20Regular,
  SignOut20Regular,
  WeatherMoon20Regular,
  WeatherSunny20Regular,
} from '@fluentui/react-icons';
import { api } from './api';
import { AppNavbar } from './components/AppNavbar';
import type { AuthUser, HasilUjian, MetaResponse, UjianInfo, ViewName } from './types';
import { AuthView } from './views/AuthView';
import { ExamView } from './views/ExamView';
import { HomeView } from './views/HomeView';
import { LatihanView } from './views/LatihanView';
import { MateriView } from './views/MateriView';
import { ResultView } from './views/ResultView';
import { RiwayatView } from './views/RiwayatView';

const VIEW_TITLES: Record<ViewName, string> = {
  home: 'Beranda',
  materi: 'Materi Belajar',
  latihan: 'Latihan Fokus',
  riwayat: 'Riwayat Ujian',
  ujian: 'Simulasi CAT',
  hasil: 'Hasil & Pembahasan',
};

const useStyles = makeStyles({
  shell: {
    minHeight: '100vh',
    width: '100%',
    maxWidth: '100vw',
    overflowX: 'clip',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: tokens.colorNeutralBackground2,
    color: tokens.colorNeutralForeground1,
  },
  authLoading: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: tokens.colorNeutralBackground2,
  },
  mainColumn: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    minWidth: 0,
    marginLeft: '88px',
    '@media (max-width: 768px)': {
      marginLeft: 0,
    },
  },
  mainColumnExam: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    minWidth: 0,
    marginLeft: 0,
  },
  topbar: {
    position: 'sticky',
    top: 0,
    zIndex: 30,
    width: '100%',
    backgroundColor: tokens.colorNeutralBackground1,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  topbarInner: {
    width: '100%',
    maxWidth: '1120px',
    margin: '0 auto',
    padding: '8px 24px',
    minHeight: '58px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: tokens.spacingHorizontalM,
    '@media (max-width: 768px)': {
      padding: '8px 16px',
      minHeight: '54px',
    },
  },
  topbarIdentity: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    minWidth: 0,
  },
  topbarActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexShrink: 0,
  },
  mobileBrandMark: {
    display: 'none',
    '@media (max-width: 768px)': {
      display: 'grid',
      placeItems: 'center',
      width: '32px',
      height: '32px',
      borderRadius: '10px',
      backgroundColor: tokens.colorBrandBackground2,
      padding: '4px',
      flexShrink: 0,
    },
  },
  mobileBrandImg: {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    display: 'block',
  },
  mobileThemeBtn: {
    display: 'none',
    '@media (max-width: 768px)': {
      display: 'inline-flex',
    },
  },
  userMenuHeader: {
    padding: '8px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  main: {
    flex: 1,
    width: '100%',
    maxWidth: '1120px',
    margin: '0 auto',
    padding: '24px 24px 56px',
    minWidth: 0,
    '@media (max-width: 768px)': {
      padding: '16px 16px 32px',
    },
  },
  mainExam: {
    flex: 1,
    width: '100%',
    maxWidth: '100%',
    padding: 0,
    minWidth: 0,
  },
  footer: {
    borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
    backgroundColor: tokens.colorNeutralBackground1,
    '@media (max-width: 768px)': {
      paddingBottom: 'calc(86px + env(safe-area-inset-bottom, 0px))',
    },
  },
  footerInner: {
    width: '100%',
    maxWidth: '1120px',
    margin: '0 auto',
    padding: '16px 24px',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: tokens.spacingHorizontalM,
    '@media (max-width: 768px)': {
      padding: '16px',
    },
  },
  footerLinks: {
    display: 'flex',
    gap: tokens.spacingHorizontalM,
    flexWrap: 'wrap',
  },
});

interface AppProps {
  themeMode: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function App({ themeMode, onToggleTheme }: AppProps) {
  const styles = useStyles();
  const [authReady, setAuthReady] = React.useState(false);
  const [user, setUser] = React.useState<AuthUser | null>(null);
  const [googleClientId, setGoogleClientId] = React.useState<string | null>(null);

  const [view, setView] = React.useState<ViewName>('home');
  const [pendingLessonId, setPendingLessonId] = React.useState<string | null>(null);
  const [meta, setMeta] = React.useState<MetaResponse | null>(null);
  const [metaLoading, setMetaLoading] = React.useState(true);
  const [metaError, setMetaError] = React.useState<string | null>(null);

  const [riwayat, setRiwayat] = React.useState<HasilUjian[]>([]);
  const [riwayatLoading, setRiwayatLoading] = React.useState(false);
  const [riwayatError, setRiwayatError] = React.useState<string | null>(null);

  const [activeSession, setActiveSession] = React.useState<UjianInfo | null>(null);
  const [currentExam, setCurrentExam] = React.useState<UjianInfo | null>(null);
  const [currentResult, setCurrentResult] = React.useState<HasilUjian | null>(null);
  const [autoSubmitted, setAutoSubmitted] = React.useState(false);

  const [conflictMode, setConflictMode] = React.useState<string | null>(null);
  const [errorDialog, setErrorDialog] = React.useState<string | null>(null);
  const [, setProgressTick] = React.useState(0);

  React.useEffect(() => {
    api
      .getAuthMe()
      .then((res) => {
        setUser(res.user);
        setGoogleClientId(res.google_client_id);
      })
      .catch(() => {
        setUser(null);
      })
      .finally(() => setAuthReady(true));
  }, []);

  const refreshHomeData = React.useCallback(async () => {
    setMetaLoading(true);
    setMetaError(null);
    try {
      const [m, rw, aktif] = await Promise.all([
        api.getMeta(),
        api.getRiwayat().catch(() => [] as HasilUjian[]),
        api.getUjianAktif().catch(() => ({ ada: false as const })),
      ]);
      setMeta(m);
      setRiwayat(rw);
      setActiveSession(aktif.ada && aktif.sesi ? aktif.sesi : null);
    } catch (e) {
      setMetaError(e instanceof Error ? e.message : 'Gagal terhubung ke server.');
    } finally {
      setMetaLoading(false);
    }
  }, []);

  const refreshRiwayat = React.useCallback(async () => {
    setRiwayatLoading(true);
    setRiwayatError(null);
    try {
      const rw = await api.getRiwayat();
      setRiwayat(rw);
    } catch (e) {
      setRiwayatError(e instanceof Error ? e.message : 'Riwayat ujian gagal dimuat.');
    } finally {
      setRiwayatLoading(false);
    }
  }, []);

  React.useEffect(() => {
    if (user) {
      void refreshHomeData();
    }
  }, [user, refreshHomeData]);

  const navigate = React.useCallback(
    (next: ViewName) => {
      setView(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (next === 'home') void refreshHomeData();
      if (next === 'riwayat') void refreshRiwayat();
    },
    [refreshHomeData, refreshRiwayat],
  );

  const handleLogout = React.useCallback(async () => {
    try {
      await api.logout();
    } catch {
      // ignore network error on logout
    }
    setUser(null);
    setCurrentExam(null);
    setCurrentResult(null);
    setView('home');
  }, []);

  const startExam = React.useCallback(async (mode: string) => {
    try {
      const res = await api.startUjian(mode);
      setCurrentExam(res.sesi);
      setActiveSession(res.sesi);
      setView('ujian');
      window.scrollTo({ top: 0, behavior: 'auto' });
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Gagal memulai ujian.';
      if (msg === 'ada_sesi_aktif') {
        setConflictMode(mode);
      } else {
        setErrorDialog(msg);
      }
    }
  }, []);

  const resumeExam = React.useCallback(async () => {
    try {
      const res = await api.getUjianAktif();
      if (res.ada && res.sesi) {
        setCurrentExam(res.sesi);
        setActiveSession(res.sesi);
        setView('ujian');
      } else {
        setActiveSession(null);
      }
    } catch (e) {
      setErrorDialog(e instanceof Error ? e.message : 'Gagal melanjutkan sesi ujian.');
    }
  }, []);

  const handleAnswer = React.useCallback(
    async (no: number, pilihan: number | null) => {
      if (!currentExam) return;
      await api.jawabUjian(currentExam.id, no, pilihan);
      setCurrentExam((prev) => {
        if (!prev) return prev;
        const nextJ = { ...prev.jawaban };
        if (pilihan == null) delete nextJ[String(no)];
        else nextJ[String(no)] = pilihan;
        return { ...prev, jawaban: nextJ };
      });
    },
    [currentExam],
  );

  const handleToggleRagu = React.useCallback(
    async (no: number, ragu: boolean) => {
      if (!currentExam) return;
      await api.raguUjian(currentExam.id, no, ragu);
      setCurrentExam((prev) => {
        if (!prev) return prev;
        const nextR = ragu ? Array.from(new Set([...prev.ragu, no])) : prev.ragu.filter((x) => x !== no);
        return { ...prev, ragu: nextR };
      });
    },
    [currentExam],
  );

  const handleSubmitExam = React.useCallback(
    async (auto: boolean) => {
      if (!currentExam) return;
      try {
        const hasil = await api.kumpulUjian(currentExam.id);
        setCurrentExam(null);
        setActiveSession(null);
        setCurrentResult(hasil);
        setAutoSubmitted(auto);
        setView('hasil');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (e) {
        setErrorDialog(e instanceof Error ? e.message : 'Gagal mengumpulkan jawaban.');
      }
    },
    [currentExam],
  );

  const handleCancelExam = React.useCallback(async () => {
    if (!currentExam) return;
    try {
      await api.batalkanUjian(currentExam.id);
    } catch {
      // ignore if already ended
    }
    setCurrentExam(null);
    setActiveSession(null);
    navigate('home');
  }, [currentExam, navigate]);

  if (!authReady) {
    return (
      <div className={styles.authLoading}>
        <Spinner size="medium" label="Memeriksa sesi..." />
      </div>
    );
  }

  if (!user) {
    return (
      <AuthView
        googleClientId={googleClientId}
        themeMode={themeMode}
        onToggleTheme={onToggleTheme}
        onAuthenticated={(u) => setUser(u)}
      />
    );
  }

  const navTabValue: ViewName = view === 'hasil' ? 'riwayat' : view;
  const isExam = view === 'ujian';

  return (
    <div className={styles.shell}>
      <a className="skip-link" href="#main-content">
        Lewati ke konten utama
      </a>

      {!isExam && (
        <AppNavbar
          activeView={navTabValue}
          themeMode={themeMode}
          onSelect={navigate}
          onToggleTheme={onToggleTheme}
        />
      )}

      <div className={isExam ? styles.mainColumnExam : styles.mainColumn}>
        {!isExam && (
          <header className={styles.topbar}>
            <div className={styles.topbarInner}>
              <div className={styles.topbarIdentity}>
                {view === 'hasil' ? (
                  <Button
                    appearance="subtle"
                    size="small"
                    icon={<ArrowLeft20Regular />}
                    aria-label="Kembali ke Riwayat"
                    onClick={() => navigate('riwayat')}
                  />
                ) : (
                  <span className={styles.mobileBrandMark} aria-hidden="true">
                    <img className={styles.mobileBrandImg} src="./binpoin-logo.png" alt="" />
                  </span>
                )}
                <div>
                  <Body1Strong block>{VIEW_TITLES[view]}</Body1Strong>
                  <Caption2 block style={{ color: tokens.colorNeutralForeground3 }}>
                    Simulasi SKD CPNS 2026 · by binpoin
                  </Caption2>
                </div>
              </div>

              <div className={styles.topbarActions}>
                <div className={styles.mobileThemeBtn}>
                  <Tooltip
                    content={themeMode === 'dark' ? 'Beralih ke tema terang' : 'Beralih ke tema gelap'}
                    relationship="label"
                  >
                    <Button
                      appearance="subtle"
                      icon={themeMode === 'dark' ? <WeatherSunny20Regular /> : <WeatherMoon20Regular />}
                      aria-label={themeMode === 'dark' ? 'Beralih ke tema terang' : 'Beralih ke tema gelap'}
                      onClick={onToggleTheme}
                    />
                  </Tooltip>
                </div>

                <Menu positioning="below-end">
                  <MenuTrigger disableButtonEnhancement>
                    <Button
                      appearance="subtle"
                      aria-label={`Akun ${user.name}`}
                      style={{ padding: '4px 8px', gap: '8px' }}
                    >
                      <Avatar
                        name={user.name}
                        image={user.avatar ? { src: user.avatar } : undefined}
                        color="brand"
                        size={28}
                      />
                    </Button>
                  </MenuTrigger>
                  <MenuPopover>
                    <MenuList>
                      <div className={styles.userMenuHeader}>
                        <Body1Strong block>{user.name}</Body1Strong>
                        <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
                          {user.role === 'google' ? user.email || 'Akun Google' : 'Mode Tamu'}
                        </Caption1>
                      </div>
                      <MenuDivider />
                      <MenuItem icon={<SignOut20Regular />} onClick={handleLogout}>
                        {user.role === 'guest' ? 'Ganti akun / Keluar' : 'Keluar'}
                      </MenuItem>
                    </MenuList>
                  </MenuPopover>
                </Menu>
              </div>
            </div>
          </header>
        )}

        <main id="main-content" className={isExam ? styles.mainExam : styles.main} tabIndex={-1}>
          {view === 'home' && (
            <HomeView
              user={user}
              meta={meta}
              riwayat={riwayat}
              loading={metaLoading}
              error={metaError}
              activeSession={activeSession}
              onRetry={refreshHomeData}
              onStartExam={startExam}
              onResumeExam={resumeExam}
              onNavigate={navigate}
              onOpenLesson={(lessonId) => {
                setPendingLessonId(lessonId);
                setView('materi');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenResult={(h) => {
                setCurrentResult(h);
                setAutoSubmitted(false);
                setView('hasil');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {view === 'materi' && (
            <MateriView
              initialLessonId={pendingLessonId}
              onConsumeInitialLesson={() => setPendingLessonId(null)}
              onProgressChange={() => setProgressTick((t) => t + 1)}
            />
          )}

          {view === 'latihan' && <LatihanView meta={meta} />}

          {view === 'riwayat' && (
            <RiwayatView
              items={riwayat}
              loading={riwayatLoading}
              error={riwayatError}
              onRetry={refreshRiwayat}
              onOpenDetail={(h) => {
                setCurrentResult(h);
                setAutoSubmitted(false);
                setView('hasil');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onStartExam={startExam}
            />
          )}

          {view === 'ujian' && currentExam && (
            <ExamView
              session={currentExam}
              onAnswer={handleAnswer}
              onToggleRagu={handleToggleRagu}
              onSubmit={handleSubmitExam}
              onCancel={handleCancelExam}
            />
          )}

          {view === 'hasil' && currentResult && (
            <ResultView
              hasil={currentResult}
              autoSubmitted={autoSubmitted}
              onNavigate={navigate}
            />
          )}
        </main>

        {!isExam && (
          <footer className={styles.footer}>
            <div className={styles.footerInner}>
              <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
                <b>Simulasi SKD adalah alat latihan mandiri.</b> Bukan situs resmi BKN dan tidak berafiliasi dengan
                Badan Kepegawaian Negara.
              </Caption1>
              <div className={styles.footerLinks}>
                <Link href="https://cat.bkn.go.id/" target="_blank" rel="noopener noreferrer">
                  CAT BKN
                </Link>
                <Link href="https://sscasn.bkn.go.id/" target="_blank" rel="noopener noreferrer">
                  SSCASN
                </Link>
                <Link href="https://www.bkn.go.id/" target="_blank" rel="noopener noreferrer">
                  BKN
                </Link>
              </div>
            </div>
          </footer>
        )}
      </div>

      <Dialog open={conflictMode !== null} onOpenChange={(_, d) => !d.open && setConflictMode(null)}>
        <DialogSurface>
          <DialogBody>
            <DialogTitle>Ada sesi ujian tertunda</DialogTitle>
            <DialogContent>
              <Body1 block>
                Anda masih memiliki sesi ujian yang berjalan. Pilih lanjutkan untuk meneruskan ujian lama, atau batalkan
                sesi lama untuk memulai ujian baru.
              </Body1>
            </DialogContent>
            <DialogActions>
              <Button appearance="subtle" onClick={() => setConflictMode(null)}>
                Tutup
              </Button>
              <Button
                appearance="secondary"
                onClick={async () => {
                  setConflictMode(null);
                  await resumeExam();
                }}
              >
                Lanjutkan ujian lama
              </Button>
              <Button
                appearance="primary"
                onClick={async () => {
                  const targetMode = conflictMode;
                  setConflictMode(null);
                  try {
                    const aktif = await api.getUjianAktif();
                    if (aktif.ada && aktif.sesi) await api.batalkanUjian(aktif.sesi.id);
                    if (targetMode) await startExam(targetMode);
                  } catch (e) {
                    setErrorDialog(e instanceof Error ? e.message : 'Gagal mengganti sesi ujian.');
                  }
                }}
              >
                Batalkan lama &amp; mulai baru
              </Button>
            </DialogActions>
          </DialogBody>
        </DialogSurface>
      </Dialog>

      <Dialog open={errorDialog !== null} onOpenChange={(_, d) => !d.open && setErrorDialog(null)}>
        <DialogSurface>
          <DialogBody>
            <DialogTitle>Terjadi Kesalahan</DialogTitle>
            <DialogContent>
              <Body1 block>{errorDialog}</Body1>
            </DialogContent>
            <DialogActions>
              <Button appearance="primary" onClick={() => setErrorDialog(null)}>
                OK
              </Button>
            </DialogActions>
          </DialogBody>
        </DialogSurface>
      </Dialog>
    </div>
  );
}
