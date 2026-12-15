import React from 'react';
import {
  Body1,
  Body2,
  Button,
  Caption1,
  Card,
  Divider,
  Field,
  Input,
  MessageBar,
  MessageBarBody,
  MessageBarTitle,
  Title2,
  Tooltip,
  makeStyles,
  shorthands,
  tokens,
} from '@fluentui/react-components';
import {
  ArrowLeft20Regular,
  Person20Regular,
  WeatherMoon20Regular,
  WeatherSunny20Regular,
} from '@fluentui/react-icons';
import { api } from '../api';
import type { AuthUser } from '../types';

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: {
          initialize: (opts: {
            client_id: string;
            callback: (resp: { credential?: string }) => void;
          }) => void;
          renderButton: (el: HTMLElement, opts: Record<string, unknown>) => void;
        };
      };
    };
  }
}

const useStyles = makeStyles({
  page: {
    minHeight: '100vh',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px 16px',
    backgroundColor: tokens.colorNeutralBackground2,
    position: 'relative',
  },
  backCorner: {
    position: 'fixed',
    top: '16px',
    left: '16px',
    zIndex: 10,
  },
  themeCorner: {
    position: 'fixed',
    top: '16px',
    right: '16px',
    zIndex: 10,
  },
  card: {
    width: '100%',
    maxWidth: '430px',
    padding: '32px 28px',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.shadow8,
    '@media (max-width: 480px)': {
      padding: '24px 20px',
    },
  },
  stack: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalL,
  },
  brandRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  brandBadge: {
    width: '44px',
    height: '44px',
    borderRadius: '14px',
    backgroundColor: tokens.colorBrandBackground2,
    ...shorthands.border('1px', 'solid', tokens.colorNeutralStroke2),
    padding: '6px',
    display: 'grid',
    placeItems: 'center',
    flexShrink: 0,
  },
  brandImg: {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    display: 'block',
  },
  googleBtn: {
    width: '100%',
    minHeight: '46px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    padding: '0 16px',
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorNeutralBackground1,
    color: tokens.colorNeutralForeground1,
    ...shorthands.border('1px', 'solid', tokens.colorNeutralStroke1),
    fontFamily: 'inherit',
    fontSize: '14.5px',
    fontWeight: tokens.fontWeightSemibold,
    cursor: 'pointer',
    transitionProperty: 'background-color, border-color, box-shadow',
    transitionDuration: '140ms',
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
      ...shorthands.borderColor(tokens.colorBrandStroke1),
      boxShadow: tokens.shadow2,
    },
  },
  gsiHost: {
    width: 'fit-content',
    maxWidth: '100%',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '44px',
    borderRadius: '9999px',
    overflow: 'hidden',
    colorScheme: 'light',
  },
  guestForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalM,
  },
  footerNote: {
    marginTop: '18px',
    textAlign: 'center',
    maxWidth: '420px',
    color: tokens.colorNeutralForeground3,
  },
});

function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.09A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.28a12 12 0 0 0 0 10.76l4-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.62l4 3.09c.95-2.84 3.6-4.95 6.72-4.95Z"
      />
    </svg>
  );
}

interface AuthViewProps {
  googleClientId: string | null;
  themeMode: 'light' | 'dark';
  onToggleTheme: () => void;
  onAuthenticated: (user: AuthUser) => void;
}

export const AuthView: React.FC<AuthViewProps> = ({
  googleClientId,
  themeMode,
  onToggleTheme,
  onAuthenticated,
}) => {
  const styles = useStyles();
  const gsiRef = React.useRef<HTMLDivElement | null>(null);
  const [guestName, setGuestName] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [showGoogleSetupInfo, setShowGoogleSetupInfo] = React.useState(false);

  React.useEffect(() => {
    if (!googleClientId || !gsiRef.current) return;
    let cancelled = false;

    const initGsi = () => {
      if (cancelled || !gsiRef.current || !window.google?.accounts?.id) return;
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: async (resp) => {
          if (!resp.credential) return;
          setBusy(true);
          setError(null);
          try {
            const { user } = await api.loginGoogle(resp.credential);
            onAuthenticated(user);
          } catch (e) {
            setError(e instanceof Error ? e.message : 'Gagal masuk dengan Google.');
          } finally {
            setBusy(false);
          }
        },
      });
      gsiRef.current.innerHTML = '';
      window.google.accounts.id.renderButton(gsiRef.current, {
        theme: themeMode === 'dark' ? 'filled_black' : 'outline',
        size: 'large',
        width: 360,
        text: 'continue_with',
        shape: 'pill',
        locale: 'id',
      });
    };

    if (window.google?.accounts?.id) {
      initGsi();
    } else {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = initGsi;
      document.head.appendChild(script);
    }

    return () => {
      cancelled = true;
    };
  }, [googleClientId, themeMode, onAuthenticated]);

  const handleGuestLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const { user } = await api.loginGuest(guestName.trim() || undefined);
      onAuthenticated(user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal masuk sebagai tamu.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.backCorner}>
        <Button
          as="a"
          href="/"
          appearance="subtle"
          icon={<ArrowLeft20Regular />}
        >
          Beranda
        </Button>
      </div>

      <div className={styles.themeCorner}>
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

      <Card className={styles.card}>
        <div className={styles.stack}>
          <div className={styles.brandRow}>
            <span className={styles.brandBadge}>
              <img className={styles.brandImg} src="./binpoin-logo.png" alt="" />
            </span>
            <div>
              <Title2 as="h1" block style={{ fontSize: '20px', lineHeight: '1.2' }}>
                Simulasi SKD 2026
              </Title2>
              <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
                Bintang Danuarta (binpoin.my.id)
              </Caption1>
            </div>
          </div>

          <Body2 block style={{ color: tokens.colorNeutralForeground2 }}>
            Masuk dengan Google untuk menyimpan identitas akun Anda, atau langsung mulai latihan sebagai tamu tanpa
            registrasi.
          </Body2>

          {error && (
            <MessageBar intent="error">
              <MessageBarBody>{error}</MessageBarBody>
            </MessageBar>
          )}

          {googleClientId ? (
            <div ref={gsiRef} className={styles.gsiHost} />
          ) : (
            <>
              <button
                type="button"
                className={styles.googleBtn}
                disabled={busy}
                onClick={() => setShowGoogleSetupInfo((v) => !v)}
              >
                <GoogleMark />
                <span>Daftar / Masuk dengan Google</span>
              </button>
              {showGoogleSetupInfo && (
                <MessageBar intent="info" layout="multiline">
                  <MessageBarBody>
                    <MessageBarTitle>Konfigurasi Google Sign-In</MessageBarTitle>
                    Jalankan server dengan environment variable <code>GOOGLE_CLIENT_ID</code> dari Google Cloud Console
                    agar tombol Google OAuth langsung aktif. Sementara ini Anda dapat langsung masuk sebagai Tamu di
                    bawah.
                  </MessageBarBody>
                </MessageBar>
              )}
            </>
          )}

          <Divider>atau</Divider>

          <form className={styles.guestForm} onSubmit={handleGuestLogin}>
            <Field label="Nama tampilan (opsional)" hint="Kosongkan untuk masuk langsung sebagai Tamu">
              <Input
                placeholder="Contoh: Bintang"
                value={guestName}
                onChange={(_, d) => setGuestName(d.value)}
                disabled={busy}
                maxLength={40}
              />
            </Field>
            <Button
              type="submit"
              appearance="primary"
              size="large"
              icon={<Person20Regular />}
              disabled={busy}
              style={{ width: '100%' }}
            >
              {busy ? 'Menyiapkan ruang belajar...' : 'Masuk sebagai Tamu'}
            </Button>
          </form>
        </div>
      </Card>

      <Caption1 block className={styles.footerNote}>
        <Body1 style={{ fontSize: '12px', color: tokens.colorNeutralForeground3 }}>
          Progres materi, kuis, dan riwayat simulasi tersimpan otomatis untuk sesi Anda.
        </Body1>
      </Caption1>
    </div>
  );
};
