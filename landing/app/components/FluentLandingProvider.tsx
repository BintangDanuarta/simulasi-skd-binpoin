'use client';

import React from 'react';
import {
  FluentProvider,
  createLightTheme,
  type BrandVariants,
  type Theme,
} from '@fluentui/react-components';

const binpoinEmeraldBrand: BrandVariants = {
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

const baseLight = createLightTheme(binpoinEmeraldBrand);

const binpoinLandingTheme: Theme = {
  ...baseLight,
  colorBrandBackground: '#106642',
  colorBrandBackgroundHover: '#0D5234',
  colorBrandBackgroundPressed: '#0A3E27',
  colorBrandBackground2: '#EAFBF3',
  colorBrandForeground1: '#106642',
  colorBrandForeground2: '#0D5234',
  colorBrandForegroundLink: '#106642',
  colorBrandForegroundLinkHover: '#0D5234',
  colorBrandStroke1: '#106642',
  colorNeutralBackground1: '#ffffff',
  colorNeutralBackground1Hover: '#f4f6f5',
  colorNeutralBackground2: '#f7f8f7',
  colorNeutralBackground3: '#eef1ef',
  colorNeutralForeground1: '#1a181a',
  colorNeutralForeground2: '#464646',
  colorNeutralForeground3: '#5d5d5d',
  colorNeutralStroke1: '#d5d1d1',
  colorNeutralStroke2: '#e3e0e0',
  borderRadiusSmall: '6px',
  borderRadiusMedium: '10px',
  borderRadiusLarge: '14px',
  borderRadiusXLarge: '18px',
  fontFamilyBase:
    '"Instrument Sans", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
};

export default function FluentLandingProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FluentProvider
      theme={binpoinLandingTheme}
      style={{ backgroundColor: '#141314', color: '#1a181a' }}
    >
      {children}
    </FluentProvider>
  );
}
