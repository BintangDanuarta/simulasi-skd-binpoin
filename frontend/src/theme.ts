import {
  createDarkTheme,
  createLightTheme,
  type BrandVariants,
  type Theme,
} from '@fluentui/react-components';

/**
 * Distinct academic Emerald/Pine brand ramp for Simulasi SKD by Binpoin.
 * Calm, authoritative, high-contrast for long reading and CAT exam sessions.
 */
const binpoinBrand: BrandVariants = {
  10: '#041A10',
  20: '#072B1B',
  30: '#0A3E27',
  40: '#0D5234',
  50: '#106642',
  60: '#147A50',
  70: '#188F5E',
  80: '#1FA36D',
  90: '#2DB67D',
  100: '#47C691',
  110: '#6AD4A7',
  120: '#8FE0BD',
  130: '#B5ECD3',
  140: '#D6F5E7',
  150: '#EAFBF3',
  160: '#F5FDF9',
};

const SOFT_RADII = {
  borderRadiusNone: '0px',
  borderRadiusSmall: '8px',
  borderRadiusMedium: '10px',
  borderRadiusLarge: '14px',
  borderRadiusXLarge: '18px',
  borderRadiusCircular: '9999px',
};

const baseLight = createLightTheme(binpoinBrand);
const baseDark = createDarkTheme(binpoinBrand);

export const binpoinLightTheme: Theme = {
  ...baseLight,
  ...SOFT_RADII,
  colorNeutralBackground1: '#ffffff',
  colorNeutralBackground1Hover: '#f4f6f5',
  colorNeutralBackground2: '#f7f8f7',
  colorNeutralBackground3: '#eef1ef',
  colorNeutralStroke1: 'rgba(17, 24, 39, 0.14)',
  colorNeutralStroke2: 'rgba(17, 24, 39, 0.08)',
  colorNeutralForeground1: '#111827',
  colorNeutralForeground2: '#4b5563',
  colorNeutralForeground3: '#6b7280',
  shadow2: '0 1px 2px rgba(17, 24, 39, 0.04), 0 1px 3px rgba(17, 24, 39, 0.03)',
  shadow4: '0 4px 14px rgba(17, 24, 39, 0.05), 0 1px 3px rgba(17, 24, 39, 0.03)',
  shadow8: '0 10px 26px rgba(17, 24, 39, 0.07), 0 2px 6px rgba(17, 24, 39, 0.04)',
  shadow16: '0 18px 42px rgba(17, 24, 39, 0.10), 0 4px 12px rgba(17, 24, 39, 0.05)',
  shadow28: '0 24px 56px rgba(17, 24, 39, 0.13), 0 6px 18px rgba(17, 24, 39, 0.06)',
};

export const binpoinDarkTheme: Theme = {
  ...baseDark,
  ...SOFT_RADII,
  colorNeutralBackground1: '#151b1e',
  colorNeutralBackground1Hover: '#1d262a',
  colorNeutralBackground2: '#0f1416',
  colorNeutralBackground3: '#1c2428',
  colorNeutralStroke1: 'rgba(243, 246, 245, 0.14)',
  colorNeutralStroke2: 'rgba(243, 246, 245, 0.08)',
  colorNeutralForeground1: '#f3f6f5',
  colorNeutralForeground2: '#a6b3ae',
  colorNeutralForeground3: '#7f8f89',
  shadow2: '0 1px 3px rgba(0, 0, 0, 0.25)',
  shadow4: '0 4px 16px rgba(0, 0, 0, 0.34)',
  shadow8: '0 10px 28px rgba(0, 0, 0, 0.42)',
  shadow16: '0 18px 44px rgba(0, 0, 0, 0.50)',
  shadow28: '0 24px 60px rgba(0, 0, 0, 0.58)',
};
