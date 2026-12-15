import React from 'react';
import {
  Body1Strong,
  Body2,
  Button,
  Caption1,
  Caption1Strong,
  Card,
  CardFooter,
  CardHeader,
  Divider,
  MessageBar,
  MessageBarActions,
  MessageBarBody,
  MessageBarTitle,
  Skeleton,
  SkeletonItem,
  Subtitle1,
  Title2,
  makeStyles,
  shorthands,
  tokens,
} from '@fluentui/react-components';
import { ArrowRight20Regular, Play20Filled } from '@fluentui/react-icons';
import { fmtWaktu } from '../api';
import type { HasilUjian } from '../types';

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
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalM,
  },
  rowCard: {
    padding: '20px 22px',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.shadow2,
    '@media (max-width: 768px)': {
      padding: '16px',
    },
  },
  cardStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalM,
    width: '100%',
  },
  scoreAction: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    textAlign: 'right',
    gap: '2px',
    flexShrink: 0,
  },
  scoreNum: {
    fontSize: '24px',
    lineHeight: '1.1',
    fontWeight: tokens.fontWeightBold,
    fontVariantNumeric: 'tabular-nums',
    color: tokens.colorNeutralForeground1,
  },
  partsStrip: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(92px, 1fr))',
    gap: '8px',
    padding: '10px 12px',
    borderRadius: tokens.borderRadiusLarge,
    backgroundColor: tokens.colorNeutralBackground2,
    ...shorthands.border('1px', 'solid', tokens.colorNeutralStroke2),
  },
  partCell: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    minWidth: 0,
  },
  partScoreLine: {
    fontSize: '15px',
    fontWeight: tokens.fontWeightSemibold,
    fontVariantNumeric: 'tabular-nums',
  },
  footerRow: {
    display: 'flex',
    justifyContent: 'flex-end',
    width: '100%',
    '@media (max-width: 640px)': {
      display: 'grid',
      gridTemplateColumns: '1fr',
    },
  },
  emptyCard: {
    padding: '40px 24px',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.shadow2,
  },
  emptyInner: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: tokens.spacingVerticalM,
  },
});

interface RiwayatViewProps {
  items: HasilUjian[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  onOpenDetail: (hasil: HasilUjian) => void;
  onStartExam: (mode: string) => void;
}

export const RiwayatView: React.FC<RiwayatViewProps> = ({
  items,
  loading,
  error,
  onRetry,
  onOpenDetail,
  onStartExam,
}) => {
  const styles = useStyles();

  if (loading && items.length === 0) {
    return (
      <Skeleton aria-label="Memuat riwayat ujian" className={styles.list}>
        {[0, 1, 2].map((k) => (
          <Card key={k} className={styles.rowCard}>
            <SkeletonItem size={16} style={{ width: '40%', marginBottom: '8px' }} />
            <SkeletonItem size={12} style={{ width: '65%' }} />
          </Card>
        ))}
      </Skeleton>
    );
  }

  if (error) {
    return (
      <MessageBar intent="error">
        <MessageBarBody>
          <MessageBarTitle>Riwayat ujian gagal dimuat</MessageBarTitle>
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

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <Title2 as="h1" block>
          Riwayat Ujian
        </Title2>
        <Body2 block style={{ color: tokens.colorNeutralForeground2 }}>
          Semua hasil simulasi yang sudah Anda kumpulkan tersimpan otomatis untuk bahan evaluasi.
        </Body2>
      </div>

      {items.length === 0 ? (
        <Card className={styles.emptyCard}>
          <div className={styles.emptyInner}>
            <Subtitle1 block>Belum ada riwayat ujian</Subtitle1>
            <Body2 block style={{ color: tokens.colorNeutralForeground2, maxWidth: '46ch' }}>
              Setelah Anda menyelesaikan simulasi SKD atau tryout subtes, skor dan pembahasannya akan muncul di sini.
            </Body2>
            <Button appearance="primary" icon={<Play20Filled />} onClick={() => onStartExam('SKD')}>
              Mulai Simulasi SKD Pertama
            </Button>
          </div>
        </Card>
      ) : (
        <div className={styles.list}>
          {items.map((h, idx) => (
            <Card key={`${h.waktu}-${idx}`} className={styles.rowCard}>
              <div className={styles.cardStack}>
                <CardHeader
                  header={<Body1Strong block>Simulasi {h.mode}</Body1Strong>}
                  description={
                    <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
                      {h.waktu} · Durasi {fmtWaktu(h.durasi_pakai)}
                    </Caption1>
                  }
                  action={
                    <div className={styles.scoreAction}>
                      <Caption1Strong
                        block
                        style={{
                          color: h.lulus
                            ? tokens.colorPaletteGreenForeground1
                            : tokens.colorPaletteRedForeground1,
                        }}
                      >
                        {h.lulus ? 'LULUS PG' : 'BELUM PG'}
                      </Caption1Strong>
                      <span className={styles.scoreNum}>{h.skor_total}</span>
                    </div>
                  }
                />

                <div className={styles.partsStrip}>
                  {h.bagian.map((b) => (
                    <div key={b.kat} className={styles.partCell}>
                      <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
                        {b.kat}
                      </Caption1>
                      <span className={styles.partScoreLine}>
                        <span
                          style={{
                            color: b.lulus
                              ? tokens.colorPaletteGreenForeground1
                              : tokens.colorPaletteRedForeground1,
                          }}
                        >
                          {b.skor}
                        </span>
                        {b.passing > 0 && (
                          <Caption1 style={{ color: tokens.colorNeutralForeground3 }}> / {b.passing}</Caption1>
                        )}
                      </span>
                    </div>
                  ))}
                </div>

                <Divider />

                <CardFooter>
                  <div className={styles.footerRow}>
                    <Button
                      appearance="secondary"
                      icon={<ArrowRight20Regular />}
                      iconPosition="after"
                      onClick={() => onOpenDetail(h)}
                    >
                      Lihat Pembahasan
                    </Button>
                  </div>
                </CardFooter>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
