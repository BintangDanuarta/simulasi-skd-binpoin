import React from 'react';
import {
  Avatar,
  Body1Strong,
  Caption1,
  Menu,
  MenuDivider,
  MenuItem,
  MenuList,
  MenuPopover,
  MenuTrigger,
  tokens,
} from '@fluentui/react-components';
import {
  BookOpen24Filled,
  BookOpen24Regular,
  History24Filled,
  History24Regular,
  Home24Filled,
  Home24Regular,
  SignOut20Regular,
  TargetArrow24Filled,
  TargetArrow24Regular,
  WeatherMoon20Regular,
  WeatherSunny20Regular,
} from '@fluentui/react-icons';
import type { AuthUser, ViewName } from '../types';

export interface NavItemDef {
  value: ViewName;
  label: string;
  icon: React.ReactNode;
  activeIcon: React.ReactNode;
}

export const NAV_ITEMS: NavItemDef[] = [
  { value: 'home', label: 'Beranda', icon: <Home24Regular />, activeIcon: <Home24Filled /> },
  { value: 'materi', label: 'Materi', icon: <BookOpen24Regular />, activeIcon: <BookOpen24Filled /> },
  { value: 'latihan', label: 'Latihan', icon: <TargetArrow24Regular />, activeIcon: <TargetArrow24Filled /> },
  { value: 'riwayat', label: 'Riwayat', icon: <History24Regular />, activeIcon: <History24Filled /> },
];

interface AppNavbarProps {
  activeView: ViewName;
  themeMode: 'light' | 'dark';
  user: AuthUser;
  onSelect: (next: ViewName) => void;
  onToggleTheme: () => void;
  onLogout: () => void;
}

/**
 * Custom navigation architecture:
 * - Desktop (>768px): fixed 88px left Navigation Rail with pill icon indicators + theme & profile in footer
 * - Mobile (<=768px): floating frosted-glass capsule dock with spring sliding active pill
 */
export const AppNavbar: React.FC<AppNavbarProps> = ({
  activeView,
  themeMode,
  user,
  onSelect,
  onToggleTheme,
  onLogout,
}) => {
  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.value === activeView),
  );

  return (
    <>
      {/* Desktop Left Rail */}
      <aside className="skd-rail" aria-label="Menu navigasi desktop">
        <button
          type="button"
          className="skd-rail-brand"
          title="Simulasi SKD 2026 — Bintang Danuarta (binpoin.my.id)"
          aria-label="Beranda Simulasi SKD 2026"
          onClick={() => onSelect('home')}
        >
          <span className="skd-brand-badge">
            <img src="./binpoin-logo.png" alt="" />
          </span>
        </button>

        <nav className="skd-rail-nav" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => {
            const isActive = item.value === activeView;
            return (
              <button
                key={item.value}
                type="button"
                className={`skd-rail-item${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onSelect(item.value)}
              >
                <span className="skd-rail-icon" aria-hidden="true">
                  {isActive ? item.activeIcon : item.icon}
                </span>
                <span className="skd-rail-label">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="skd-rail-footer">
          <button
            type="button"
            className="skd-rail-action"
            onClick={onToggleTheme}
            aria-label={themeMode === 'dark' ? 'Beralih ke tema terang' : 'Beralih ke tema gelap'}
            title={themeMode === 'dark' ? 'Tema terang' : 'Tema gelap'}
          >
            {themeMode === 'dark' ? <WeatherSunny20Regular /> : <WeatherMoon20Regular />}
          </button>

          <Menu positioning="after-bottom">
            <MenuTrigger disableButtonEnhancement>
              <button
                type="button"
                className="skd-rail-action"
                aria-label={`Akun ${user.name}`}
                title={`${user.name} (${user.role === 'google' ? user.email || 'Google' : 'Mode Tamu'})`}
                style={{ padding: 0, overflow: 'hidden' }}
              >
                <Avatar
                  name={user.name}
                  image={user.avatar ? { src: user.avatar } : undefined}
                  color="brand"
                  size={32}
                />
              </button>
            </MenuTrigger>
            <MenuPopover>
              <MenuList>
                <div style={{ padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <Body1Strong block>{user.name}</Body1Strong>
                  <Caption1 block style={{ color: tokens.colorNeutralForeground3 }}>
                    {user.role === 'google' ? user.email || 'Akun Google' : 'Mode Tamu'}
                  </Caption1>
                </div>
                <MenuDivider />
                <MenuItem icon={<SignOut20Regular />} onClick={onLogout}>
                  {user.role === 'guest' ? 'Ganti akun / Keluar' : 'Keluar'}
                </MenuItem>
              </MenuList>
            </MenuPopover>
          </Menu>
        </div>
      </aside>

      {/* Mobile Floating Frosted Pill Dock with Sliding Indicator */}
      <div className="skd-floating-dock" data-theme={themeMode}>
        <nav
          className="skd-floating-nav"
          aria-label="Navigasi seluler"
          style={
            {
              '--tab-count': NAV_ITEMS.length,
              '--active-index': activeIndex,
            } as React.CSSProperties
          }
        >
          <span className="skd-nav-sliding-pill" aria-hidden="true" />
          {NAV_ITEMS.map((item) => {
            const isActive = item.value === activeView;
            return (
              <button
                key={item.value}
                type="button"
                className={`skd-floating-nav-item${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                aria-label={item.label}
                onClick={() => onSelect(item.value)}
              >
                <span className="skd-floating-nav-icon" aria-hidden="true">
                  {isActive ? item.activeIcon : item.icon}
                </span>
                <span className="skd-floating-nav-label">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
};
