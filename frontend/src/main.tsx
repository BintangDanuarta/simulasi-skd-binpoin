import React from 'react';
import ReactDOM from 'react-dom/client';
import { FluentProvider } from '@fluentui/react-components';
import App from './App';
import { getThemePref, setThemePref } from './storage';
import { binpoinDarkTheme, binpoinLightTheme } from './theme';
import './global.css';

function syncRootTheme(mode: 'light' | 'dark') {
  const bg = mode === 'dark' ? '#0f1416' : '#f7f8f7';
  const fg = mode === 'dark' ? '#f3f6f5' : '#111827';
  document.documentElement.setAttribute('data-theme', mode);
  document.documentElement.style.backgroundColor = bg;
  document.documentElement.style.color = fg;
  document.documentElement.style.colorScheme = mode;
  document.body.style.backgroundColor = bg;
  document.body.style.color = fg;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', bg);
}

function Root() {
  const [themeMode, setThemeMode] = React.useState<'light' | 'dark'>(() => getThemePref());

  React.useEffect(() => {
    syncRootTheme(themeMode);
  }, [themeMode]);

  const toggleTheme = React.useCallback(() => {
    setThemeMode((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      setThemePref(next);
      return next;
    });
  }, []);

  return (
    <FluentProvider
      theme={themeMode === 'dark' ? binpoinDarkTheme : binpoinLightTheme}
      style={{ minHeight: '100vh', backgroundColor: themeMode === 'dark' ? '#0f1416' : '#f7f8f7' }}
    >
      <App themeMode={themeMode} onToggleTheme={toggleTheme} />
    </FluentProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
);
