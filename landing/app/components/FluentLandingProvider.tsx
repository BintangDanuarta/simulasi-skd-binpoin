'use client';

import React from 'react';
import {
  FluentProvider,
  createLightTheme,
  type BrandVariants,
  type Theme,
} from '@fluentui/react-components';

const binpoinRoyalBrand: BrandVariants = {
  10: '#011230',
  20: '#011f52',
  30: '#012c73',
  40: '#013b94',
  50: '#0148b2',
  60: '#0154d0',
  70: '#1a68db',
  80: '#357ce3',
  90: '#5390ea',
  100: '#72a5f0',
  110: '#92bbf5',
  120: '#b1d0f9',
  130: '#cfe3fc',
  140: '#e2eefd',
  150: '#eef5fe',
  160: '#f7faff',
};

const baseLight = createLightTheme(binpoinRoyalBrand);

const binpoinLandingTheme: Theme = {
  ...baseLight,
  colorBrandBackground: '#0154d0',
  colorBrandBackgroundHover: '#013b94',
  colorBrandBackgroundPressed: '#012c73',
  colorBrandBackground2: '#e8f0fa',
  colorBrandForeground1: '#0154d0',
  colorBrandForeground2: '#013b94',
  colorBrandForegroundLink: '#0154d0',
  colorBrandForegroundLinkHover: '#013b94',
  colorBrandStroke1: '#0154d0',
  colorNeutralBackground1: '#ffffff',
  colorNeutralBackground1Hover: '#f8f5ee',
  colorNeutralBackground2: '#fbf9f5',
  colorNeutralBackground3: '#f5f1e8',
  colorNeutralForeground1: '#181512',
  colorNeutralForeground2: '#625c52',
  colorNeutralForeground3: '#7a7266',
  colorNeutralStroke1: '#e6e0d4',
  colorNeutralStroke2: '#eee9df',
  borderRadiusSmall: '6px',
  borderRadiusMedium: '10px',
  borderRadiusLarge: '14px',
  borderRadiusXLarge: '18px',
  fontFamilyBase:
    'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
};

export default function FluentLandingProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FluentProvider
      theme={binpoinLandingTheme}
      style={{ backgroundColor: '#fbf9f5', color: '#181512' }}
    >
      {children}
    </FluentProvider>
  );
}
